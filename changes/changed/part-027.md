# Changed — Bundle Modifications Report (Part 027 / 099)

- **Updated at**: `2026-12-24T01:04 JST`
- **Part**: `27 / 99` (**314** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 026](part-026.md) · [Part 028 →](part-028.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/214.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/214.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25)

#### 10. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L44` → after: `L5610-L5619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R5610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L5610-L5619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L5610-L5619) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/214.js#L44)

```diff
-           return "USER_NOT_CONSENTED" !== (null === mk || void 0 === mk ? void 0 : mk.code) && console.error("Failed to get the signed-in MSN Play player:", mk), null
+           return console.error("Failed to parse", VV), void console.error(iV)
+         }
+         if ("DISPATCH" === kV.cmd) this.eventBus.emit(kV.evt, kV.data);
+         else {
+           if (kV.evt === ji) {
+             if (null != kV.nonce) return null === (GV = this.pendingCommands.get(kV.nonce)) || void 0 === GV || GV.reject(kV.data), void this.pendingCommands.delete(kV.nonce);
+             this.eventBus.emit("error", new pl(kV.data.code, kV.data.message))
+           }
+           if (null == kV.nonce) return void console.error("Missing nonce", VV);
+           null === (FV = this.pendingCommands.get(kV.nonce)) || void 0 === FV || FV.resolve(kV), this.pendingCommands.delete(kV.nonce)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L47-L49` → after: `L5622-L5623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R5622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L5622-L5623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L5622-L5623) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/214.js#L47-L49)

```diff
-       async signIn() {
-         var kk;
-         return null !== (kk = (0, Hk.d)()) && void 0 !== kk ? kk : await window.$msstart.signInAsync()
+       _getSearch() {
+         return "undefined" === typeof window ? "" : window.location.search
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L51-L55` → after: `L5625-L5799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R5625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L5625-L5799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L5625-L5799) · [Before (L51-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/214.js#L51-L55)

```diff
-       async iap() {
-         var kk;
-         await Zk();
-         const mk = null === (kk = window.$msstart) || void 0 === kk ? void 0 : kk.iap;
-         if (void 0 === mk) throw new Error("MSN Play's SDK has no in-app purchases");
+     }
+     var rl, Zl = 1e9,
+       Wl = !0,
+       vl = "[DecimalError] ",
+       Sl = vl + "Invalid argument: ",
+       Pl = vl + "Exponent out of range: ",
+       Hl = Math.floor,
+       nl = Math.pow,
+       xl = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
+       sl = 1e7,
+       Nl = 9007199254740991,
+       zl = Hl(1286742750677284.5),
+       bl = {};
+ 
+     function hl(VV, GV) {
+       var FV, kV, iV, lV, fV, KV, yV, IV, dV = VV.constructor,
+ ... (159 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L59-L107` → after: `L5886-L6242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R5886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L5886-L6242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L5886-L6242) · [Before (L59-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/214.js#L59-L107)

```diff
-     const Mk = 20,
-       nk = {
-         top: [{
-           width: 970,
-           height: 250
-         }, {
-           width: 728,
-           height: 90
-         }, {
-           width: 320,
-           height: 50
-         }],
-         right: [{
-           width: 300,
-           height: 600
-         }, {
- ... (33 more removed lines; see GitHub link above)
+ 
+     function kf(VV) {
+       for (var GV = 7 * VV.e, FV = VV.d[0]; FV >= 10; FV /= 10) GV++;
+       return GV
+     }
+ 
+     function lf(VV, GV, FV) {
+       if (GV > VV.LN10.sd()) throw Wl = !0, FV && (VV.precision = FV), Error(vl + "LN10 precision limit exceeded");
+       return If(new VV(VV.LN10), GV)
+     }
+ 
+     function ff(VV) {
+       for (var GV = ""; VV--;) GV += "0";
+       return GV
+     }
+ 
+ ... (341 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L110-L112` → after: `L6248-L6292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R6248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L6248-L6292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L6248-L6292) · [Before (L110-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/214.js#L110-L112)

```diff
-     class Xk extends Qk.d {
-       constructor() {
-         super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
+     Yf || (Yf = 1, function(VV, GV) {
+       var FV = "__lodash_hash_undefined__",
+         kV = 9007199254740991,
+         lV = "[object Arguments]",
+         fV = "[object Array]",
+         KV = "[object Boolean]",
+         yV = "[object Date]",
+         IV = "[object Error]",
+         dV = "[object Function]",
+         XV = "[object Map]",
+         MV = "[object Number]",
+         LV = "[object Object]",
+         jV = "[object Promise]",
+         RV = "[object RegExp]",
+         eV = "[object Set]",
+         gV = "[object String]",
+ ... (29 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L114-L115` → after: `L6294-L6298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R6294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L6294-L6298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L6294-L6298) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/214.js#L114-L115)

```diff
-       static async setup() {
-         return await Zk(), new Xk
+ 
+       function WV(VV, GV) {
+         for (var FV = -1, kV = VV ? VV.length : 0; ++FV < kV;)
+           if (GV(VV[FV], FV, VV)) return !0;
+         return !1
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L117-L118` → after: `L6300-L6306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R6300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L6300-L6306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L6300-L6306) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/214.js#L117-L118)

```diff
-       playVideoAd(kk, mk) {
-         this.playVideoOrRewarded("video", kk, kk)
+ 
+       function vV(VV) {
+         var GV = !1;
+         if (null != VV && "function" != typeof VV.toString) try {
+           GV = !!(VV + "")
+         } catch (FV) {}
+         return GV
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L120-L121` → after: `L6308-L6314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R6308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L6308-L6314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L6308-L6314) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/214.js#L120-L121)

```diff
-       playRewarded(kk, mk) {
-         this.playVideoOrRewarded("rewarded", kk, mk)
+ 
+       function SV(VV) {
+         var GV = -1,
+           FV = Array(VV.size);
+         return VV.forEach((function(VV, kV) {
+           FV[++GV] = [kV, VV]
+         })), FV
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L123-L126` → after: `L6316-L6320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R6316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L6316-L6320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L6316-L6320) · [Before (L123-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/214.js#L123-L126)

```diff
-       canShowBloxdAd(kk) {
-         for (const mk in ek)
-           if (kk.adId in ek[mk]) return !1;
-         return !0
+ 
+       function PV(VV, GV) {
+         return function(FV) {
+           return VV(GV(FV))
+         }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L128-L142` → after: `L6322-L6575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R6322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L6322-L6575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L6322-L6575) · [Before (L128-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/214.js#L128-L142)

```diff
-       async renderBanner(kk) {
-         if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,ck.c)(kk)}: msn placement is already showing so not requesting`);
-         const mk = ek[kk.adType][kk.adId];
-         if ((0, xk.F)(mk)) return void console.warn(`AD ${(0,ck.c)(kk)}: no msn placement is configured for this bloxd placement so not showing any ad`);
-         const Gk = [];
-         for (const Qk of mk)
-           for (const kk of nk[Qk])
-             if (kk.width <= window.innerWidth - 40 && kk.height <= window.innerHeight - 40) {
-               const mk = {
-                 placement: Qk,
-                 width: kk.width,
-                 height: kk.height
-               };
-               if (!Gk.some((kk => gk(mk, kk)))) {
-                 Gk.push(mk);
+ 
+       function HV(VV) {
+         var GV = -1,
+           FV = Array(VV.size);
+         return VV.forEach((function(VV) {
+           FV[++GV] = VV
+         })), FV
+       }
+       var nV = Array.prototype,
+         xV = Function.prototype,
+         sV = Object.prototype,
+         NV = CV["__core-js_shared__"],
+         zV = function() {
+           var VV = /[^.]+$/.exec(NV && NV.keys && NV.keys.IE_PROTO || "");
+           return VV ? "Symbol(src)_1." + VV : ""
+         }(),
+ ... (238 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L145-L154` → after: `L6578-L6639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R6578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L6578-L6639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L6578-L6639) · [Before (L145-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/214.js#L145-L154)

```diff
-             } if (Gk.length > 0) {
-           console.log(`AD ${(0,ck.c)(kk)}: Attempting to show msn units: `, Gk);
-           const mk = Gk.map((kk => `${kk.placement}:${kk.width}x${kk.height}`));
-           this.currentlyShowingBannerPlacement = {
-             placementId: (0, ck.c)(kk),
-             renderPromise: window.$msstart.showDisplayAdsAsync(mk).then((() => {
-               console.log(`AD ${(0,ck.c)(kk)}: Successfully request msn banner ad`)
-             })).catch((mk => {
-               console.log(`AD ${(0,ck.c)(kk)}: Error while requesting msn banner ad`, mk)
-             }))
+               RV || (RV = "constructor" == MV)
+             }
+             if (jV && !RV) {
+               var wV = VV.constructor,
+                 oV = GV.constructor;
+               wV == oV || !("constructor" in VV) || !("constructor" in GV) || "function" == typeof wV && wV instanceof wV && "function" == typeof oV && oV instanceof oV || (jV = !1)
+             }
+             return lV.delete(VV), lV.delete(GV), jV
+           }(VV, GV, FV, kV, iV, dV))
+         }(VV, GV, UG, FV, kV, iV))
+       }
+ 
+       function JG(VV) {
+         return !(!iF(VV) || (GV = VV, zV && zV in GV)) && (FF(VV) || vV(VV) ? VG : pV).test(zG(VV));
+         var GV
+       }
+ ... (46 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L156` → after: `L6641-L6651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R6641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L6641-L6651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L6641-L6651) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/214.js#L156)

```diff
-         } else console.warn(`AD ${(0,ck.c)(kk)}: couldn't find an msn unit that fit screen size`)
+         }(VV) : function(VV) {
+           return HG(VV) ? (GV = NG(VV), function(VV) {
+             return null == VV ? void 0 : VV[GV]
+           }) : function(VV) {
+             return function(GV) {
+               return DG(GV, VV)
+             }
+           }(VV);
+           var GV
+         }(VV);
+         var GV, FV
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L158-L159` → after: `L6653-L6662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R6653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L6653-L6662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L6653-L6662) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/214.js#L158-L159)

```diff
-       async clearBanner(kk) {
-         null !== this.currentlyShowingBannerPlacement && (0, ck.c)(kk) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,ck.c)(kk)}: Attempting to clear msn banner ads for banner`, kk), await this.clearAllBannerAds())
+ 
+       function uG(VV) {
+         if (! function(VV) {
+             var GV = VV && VV.constructor,
+               FV = "function" == typeof GV && GV.prototype || sV;
+             return VV === FV
+           }(VV)) return KG(VV);
+         var GV = [];
+         for (var FV in Object(VV)) hV.call(VV, FV) && "constructor" != FV && GV.push(FV);
+         return GV
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L161-L168` → after: `L6664-L6784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R6664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L6664-L6784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L6664-L6784) · [Before (L161-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/214.js#L161-L168)

```diff
-       async clearAllBannerAds() {
-         try {
-           if (this.isCurrentlyClearingAllBanners) return;
-           this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
-         } catch (kk) {
-           console.log("AD: Error while clearing all msn banner ads", kk)
-         } finally {
-           this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
+ 
+       function rG(VV) {
+         return VF(VV) ? VV : sG(VV)
+       }
+ 
+       function ZG(VV, GV, FV, kV, iV, lV) {
+         var fV = 2 & iV,
+           KV = VV.length,
+           yV = GV.length;
+         if (KV != yV && !(fV && yV > KV)) return !1;
+         var IV = lV.get(VV);
+         if (IV && lV.get(GV)) return IV == GV;
+         var dV = -1,
+           XV = !0,
+           MV = 1 & iV ? new TG : void 0;
+         for (lV.set(VV, GV), lV.set(GV, VV); ++dV < KV;) {
+ ... (105 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L171-L173` → after: `L6788-L6797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R6788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L6788-L6797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L6788-L6797) · [Before (L171-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/214.js#L171-L173)

```diff
-       playVideoOrRewarded(kk, mk, Gk) {
-         const Qk = mk => {
-           console.error(`AD: Error while playing MSN ${kk} ad: `, mk), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), Gk()
+ 
+       function bG(VV, GV) {
+         if ("function" != typeof VV || GV && "function" != typeof GV) throw new TypeError("Expected a function");
+         var FV = function() {
+           var kV = arguments,
+             iV = GV ? GV.apply(this, kV) : kV[0],
+             lV = FV.cache;
+           if (lV.has(iV)) return lV.get(iV);
+           var fV = VV.apply(this, kV);
+           return FV.cache = lV.set(iV, fV), fV
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L175-L189` → after: `L6799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R6799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L6799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L6799) · [Before (L175-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/214.js#L175-L189)

```diff
-         if (window.$msstart) {
-           console.log(`AD: Attempting to play MSN ${kk} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
-           const Gk = async () => {
-             try {
-               const Gk = await window.$msstart.loadAdsAsync("rewarded" === kk),
-                 Qk = await window.$msstart.showAdsAsync(Gk.instanceId);
-               this.clearAllBannerAds(), await Qk.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${kk} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), mk()
-             } catch (Gk) {
-               Qk(Gk)
-             }
-           };
-           window.adStartSoPause(null, {
-             preventMovement: !0
-           }), Gk()
-         } else Qk(`AD: Can't play MSN ${kk} ad because sdk is not loaded`)
+         return FV.cache = new(bG.Cache || AG), FV
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L193-L203` → after: `L6802-L6803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R6802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L6802-L6803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L6802-L6803) · [Before (L193-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/214.js#L193-L203)

```diff
-     function Uk(kk) {
-       let mk, Gk;
-       switch (kk.placement) {
-         case "top":
-           mk = (window.innerWidth - kk.width) / 2, Gk = Mk;
-           break;
-         case "right":
-           mk = window.innerWidth - kk.width - Mk, Gk = window.innerHeight / 2 - kk.height / 2 - 10;
-           break;
-         case "left":
-           mk = Mk, Gk = window.innerHeight / 2 - kk.height / 2 - 10
+       function hG(VV, GV) {
+         return VV === GV || VV !== VV && GV !== GV
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L205-L209` → after: `L6805-L6809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R6805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L6805-L6809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L6805-L6809) · [Before (L205-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/214.js#L205-L209)

```diff
-       return {
-         x1: mk,
-         y1: Gk,
-         x2: mk + kk.width,
-         y2: Gk + kk.height
+ 
+       function QG(VV) {
+         return function(VV) {
+           return lF(VV) && GF(VV)
+         }(VV) && hV.call(VV, "callee") && (!lG.call(VV, "callee") || QV.call(VV) == lV)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L211` → after: `L6811-L6812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R6811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L6811-L6812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L6811-L6812) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/214.js#L211)

```diff
-     }
+       bG.Cache = AG;
+       var VF = Array.isArray;
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L213-L217` → after: `L6814-L6867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R6814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L6814-L6867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L6814-L6867) · [Before (L213-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/214.js#L213-L217)

```diff
-     function gk(kk, mk) {
-       const Gk = Uk(kk),
-         Qk = Uk(mk);
-       return !(Gk.x2 <= Qk.x1 || Qk.x2 <= Gk.x1 || Gk.y2 <= Qk.y1 || Qk.y2 <= Gk.y1)
-     }
+       function GF(VV) {
+         return null != VV && kF(VV.length) && !FF(VV)
+       }
+ 
+       function FF(VV) {
+         var GV = iF(VV) ? QV.call(VV) : "";
+         return GV == dV || "[object GeneratorFunction]" == GV
+       }
+ 
+       function kF(VV) {
+         return "number" == typeof VV && VV > -1 && VV % 1 == 0 && VV <= kV
+       }
+ 
+       function iF(VV) {
+         var GV = typeof VV;
+         return !!VV && ("object" == GV || "function" == GV)
+ ... (38 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/215.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/215.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166)

#### 1. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/215.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/215.js#L4)

```diff
-   10512: (kk, mk, Gk) => {
+   10519: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/215.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/215.js#L6)

```diff
-       GameDistributionSdkAdaptor: () => ck
+       BloxdMsnAccountSdk: () => XV,
+       MsnSdkAdaptor: () => RV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L8-L13` → after: `L9-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L9-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/215.js#L9-L24) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/215.js#L8-L13)

```diff
-     var Qk = Gk(1715),
-       hk = Gk(1403);
-     class ck extends Qk.d {
-       constructor(kk) {
-         super(), this.setOnEndCb = kk, this.name = "gamedistribution"
-       }
+     var kV = FV(1835),
+       iV = FV(1526),
+       lV = FV(6499),
+       fV = FV(472),
+       KV = FV(2404);
+     const yV = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
+     let IV = null;
+ 
+     function dV() {
+       return IV ??= async function() {
+         await (0, iV.e)(yV, {}, !1);
+         for (let VV = 0; VV < 50 && !window.$msstart; VV++) await (0, fV.J)(100)
+       }(), IV
+     }
+     class XV {
+       constructor() {}
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L15-L46` → after: `L26-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L26-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/215.js#L26-L183) · [Before (L15-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/215.js#L15-L46)

```diff
-         let kk;
-         let mk;
-         return window.GD_OPTIONS = {
-           gameId: "b35b336d21654aa5a378480d13ed7225",
-           onEvent: Gk => {
-             const Qk = () => {
-               mk && (window.adCompleteSoResume(), mk = !1), kk && (kk(), kk = null)
-             };
-             switch (Gk.name) {
-               case "SDK_GAME_START":
-                 console.log("Gamedis SDK_GAME_START"), mk = !1, kk ? (kk(), kk = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
-                 break;
-               case "SDK_GAME_PAUSE":
-                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
-                   preventMovement: !0
-                 }), mk = !0;
- ... (16 more removed lines; see GitHub link above)
+         if (null !== (0, KV.d)()) return new XV;
+         try {
+           await Promise.race([dV(), (0, fV.J)(1e4).then((() => {
+             throw new Error("Not loaded after 10000ms")
+           }))])
+         } catch (VV) {
+           return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", VV), null
+         }
+         return window.$msstart ? new XV : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
+       }
+       async getSignedInUser() {
+         const VV = (0, KV.d)();
+         if (null !== VV) return VV;
+         try {
+           return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, fV.J)(1e4).then((() => {
+             throw new Error("No answer after 10000ms")
+ ... (142 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L48-L65` → after: `L185-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L185-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/215.js#L185-L216) · [Before (L48-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/215.js#L48-L65)

```diff
-           }
-         }, await (0, hk.d)("https://html5.api.gamedistribution.com/main.min.js", {
-           id: "gamedistribution-jssdk"
-         }), new ck((mk => {
-           kk = mk
-         }))
-       }
-       playVideoAd(kk, mk) {
-         this.setOnEndCb(kk), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
-       }
-       willRequestBanner() {
-         return void 0 !== window.gdsdk.AdType.Display
-       }
-       renderBanner(kk) {
-         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(kk.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, kk.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
-           containerId: kk.divId
- ... (2 more removed lines; see GitHub link above)
+           };
+           window.adStartSoPause(null, {
+             preventMovement: !0
+           }), FV()
+         } else kV(`AD: Can't play MSN ${VV} ad because sdk is not loaded`)
+       }
+     }
+ 
+     function eV(VV) {
+       let GV, FV;
+       switch (VV.placement) {
+         case "top":
+           GV = (window.innerWidth - VV.width) / 2, FV = MV;
+           break;
+         case "right":
+           GV = window.innerWidth - VV.width - MV, FV = window.innerHeight / 2 - VV.height / 2 - 10;
+ ... (16 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/216.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/216.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800)

#### 1. `bundles/preprod.bloxd.io/chunks/js/216.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/216.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/216.js#L4)

```diff
-   10516: (kk, mk, Gk) => {
+   10521: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/216.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/216.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/216.js#L6)

```diff
-       CoolMathGamesSdkAdaptor: () => ck
+       GameDistributionSdkAdaptor: () => lV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/216.js` (Changed code · before: `L8-L24` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/216.js#L8-L12) · [Before (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/216.js#L8-L24)

```diff
-     var Qk = Gk(1715),
-       hk = Gk(1403);
-     class ck extends Qk.d {
-       constructor() {
-         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
-           console.error("adBreakStartCallback not set")
-         }, this.adBreakCompleteCallback = () => {
-           console.error("adBreakCompleteCallback not set")
-         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
-       }
-       doAdBreakStart() {
-         this.adBreakStartCallback();
-         const kk = document.getElementsByClassName("ads-popup");
-         for (const mk of kk) mk instanceof HTMLElement && (mk.style.position = "fixed")
-       }
-       doAdBreakComplete() {
- ... (1 more removed lines; see GitHub link above)
+     var kV = FV(1835),
+       iV = FV(1526);
+     class lV extends kV.c {
+       constructor(VV) {
+         super(), this.setOnEndCb = VV, this.name = "gamedistribution"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/216.js` (Changed code · before: `L27` → after: `L15-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800) · [After (L15-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/216.js#L15-L53) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/216.js#L27)

```diff
-         return await (0, hk.d)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, hk.d)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new ck
+         let VV;
+         let GV;
+         return window.GD_OPTIONS = {
+           gameId: "b35b336d21654aa5a378480d13ed7225",
+           onEvent: FV => {
+             const kV = () => {
+               GV && (window.adCompleteSoResume(), GV = !1), VV && (VV(), VV = null)
+             };
+             switch (FV.name) {
+               case "SDK_GAME_START":
+                 console.log("Gamedis SDK_GAME_START"), GV = !1, VV ? (VV(), VV = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
+                 break;
+               case "SDK_GAME_PAUSE":
+                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
+                   preventMovement: !0
+                 }), GV = !0;
+ ... (23 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/216.js` (Changed code · before: `L30-L36` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/216.js#L56) · [Before (L30-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/216.js#L30-L36)

```diff
-         this.adBreakStartCallback = () => {
-           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
-             preventMovement: !0
-           })
-         }, this.adBreakCompleteCallback = () => {
-           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), kk()
-         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
+         this.setOnEndCb(VV), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/216.js` (Changed code · before: `L38-L43` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/216.js#L58-L59) · [Before (L38-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/216.js#L38-L43)

```diff
-       onGameplayStart() {
-         try {
-           window.parent.cmgGameEvent("start")
-         } catch {
-           console.log("Couldn't access cmgGameEvent on parent")
-         }
+       willRequestBanner() {
+         return void 0 !== window.gdsdk.AdType.Display
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/216.js` (Changed code · before: `L45-L51` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800) · [After (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/216.js#L61-L64) · [Before (L45-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/216.js#L45-L51)

```diff
-       onGameplayStop() {}
-       onGameEntered() {
-         try {
-           window.parent.cmgGameEvent("start")
-         } catch {
-           console.log("Couldn't access cmgGameEvent on parent")
-         }
+       renderBanner(VV) {
+         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(VV.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, VV.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
+           containerId: VV.divId
+         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((VV => console.info(VV)))) : console.error("window.gdsdk.AdType.Display is undefined")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/217.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/217.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/217.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/217.js#L4)

```diff
-   10523: (kk, mk, Gk) => {
+   10528: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/217.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/217.js#L6)

```diff
-       AdMobSdkAdaptor: () => wk
+       CoolMathGamesSdkAdaptor: () => lV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L8-L31` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/217.js#L8-L16) · [Before (L8-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/217.js#L8-L31)

```diff
-     var Qk = Gk(1715),
-       hk = Gk(19),
-       ck = Gk(7193),
-       xk = Gk(2231),
-       Hk = Gk(2266),
-       Jk = Gk(902),
-       dk = Gk(10528),
-       Zk = Gk(1943),
-       jk = Gk(1953),
-       Mk = Gk(1946);
- 
-     function nk(kk, mk, Gk) {
-       try {
-         (0, jk.reportClientAnalyticsEvent)({
-           type: "milestone",
-           milestone: kk,
- ... (8 more removed lines; see GitHub link above)
+     var kV = FV(1835),
+       iV = FV(1526);
+     class lV extends kV.c {
+       constructor() {
+         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
+           console.error("adBreakStartCallback not set")
+         }, this.adBreakCompleteCallback = () => {
+           console.error("adBreakCompleteCallback not set")
+         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L33-L88` → after: `L18-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/217.js#L18-L21) · [Before (L33-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/217.js#L33-L88)

```diff
-     }
-     const ek = new Set(["busy", "unsupported", "notInApp"]);
-     const Xk = [];
-     let Uk = !1;
- 
-     function gk(kk) {
-       const mk = Xk.find((mk => mk.requestName === kk));
-       void 0 === mk || mk.opened || (mk.opened = !0, nk("app_ad_opened", performance.now() - mk.requestedAtMs))
-     }
- 
-     function lk(kk, mk, Gk, Qk, hk) {
-       const ck = performance.now();
-       queueMicrotask((() => {
-         ! function(kk, mk, Gk, Qk, hk, ck) {
-           nk("app_ad_requested", Gk, kk), Uk || (Uk = !0, (0, xk.observeAppRequestProgress)(gk));
-           const Jk = {
- ... (40 more removed lines; see GitHub link above)
+       doAdBreakStart() {
+         this.adBreakStartCallback();
+         const VV = document.getElementsByClassName("ads-popup");
+         for (const GV of VV) GV instanceof HTMLElement && (GV.style.position = "fixed")
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L90-L91` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/217.js#L23-L24) · [Before (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/217.js#L90-L91)

```diff
-       requested(kk, mk) {
-         mk ? this.Ej(kk, "load", "superseded", null) : this.lastEventAtMs.set(kk, performance.now())
+       doAdBreakComplete() {
+         this.adBreakCompleteCallback()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L93-L94` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/217.js#L26-L27) · [Before (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/217.js#L93-L94)

```diff
-       closed(kk, mk) {
-         mk && this.Ej(kk, "load", "closed", null)
+       static async setup() {
+         return await (0, iV.e)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, iV.e)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new lV
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L96-L113` → after: `L29-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L29-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/217.js#L29-L36) · [Before (L96-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/217.js#L96-L113)

```diff
-       answered(kk, mk, Gk, Qk) {
-         let {
-           answersLoad: hk,
-           up: ck,
-           Sj: xk
-         } = mk;
-         if (!ck && !hk) return;
-         let Hk = "refresh";
-         ck ? hk ? Hk = "load" : xk && (Hk = "hidden") : Hk = "late";
-         const Jk = function(kk, mk) {
-           var Gk, Qk;
-           if (kk) return "filled";
-           if (null === mk) return "other";
-           if (Lk.has(mk)) return "kept_dropped";
-           const hk = null === (Gk = ik.exec(mk)) || void 0 === Gk || null === (Qk = Gk[1]) || void 0 === Qk ? void 0 : Qk.replaceAll("-", "_");
-           return void 0 !== hk && Ik.has(hk) ? hk : "other"
- ... (2 more removed lines; see GitHub link above)
+       playVideoAd(VV, GV) {
+         this.adBreakStartCallback = () => {
+           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
+             preventMovement: !0
+           })
+         }, this.adBreakCompleteCallback = () => {
+           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), VV()
+         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L115-L136` → after: `L38-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L38-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/217.js#L38-L42) · [Before (L115-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/217.js#L115-L136)

```diff
-       Ej(kk, mk, Qk, hk) {
-         const ck = this.slotByPlacement.get(kk);
-         var xk, Hk;
-         if (Pk && void 0 !== ck) try {
-           var dk;
-           const nk = performance.now();
-           (0, jk.reportClientAnalyticsEvent)({
-             type: "milestone",
-             milestone: "app_banner_answer",
-             durationMs: (0, Mk.c)(nk - (null !== (dk = this.lastEventAtMs.get(kk)) && void 0 !== dk ? dk : nk), Jk._),
-             elementValue: `${ck}:${mk}:${Qk}`,
-             ...(0, Zk.b)()
-           }), null !== hk && "kept_dropped" !== Qk && (xk = `${ck}_${Qk}`, Hk = hk, Promise.resolve().then((() => Gk(2349))).then((kk => {
-             let {
-               reportClientError: mk
-             } = kk;
- ... (6 more removed lines; see GitHub link above)
+       onGameplayStart() {
+         try {
+           window.parent.cmgGameEvent("start")
+         } catch {
+           console.log("Couldn't access cmgGameEvent on parent")
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L139-L172` → after: `L45-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L45-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/217.js#L45-L51) · [Before (L139-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/217.js#L139-L172)

```diff
-     }
-     var vk = Gk(5774),
-       Sk = Gk(450),
-       uk = Gk(6068);
- 
-     function Dk(kk, mk, Gk, Qk) {
-       const hk = (kk + mk - Gk) / 2,
-         ck = Gk >= Qk ? (Qk - Gk) / 2 : Sk.d.clamp(hk, 0, Qk - Gk);
-       return Sk.d.clamp(ck, Math.min(kk, mk - Gk), Math.max(kk, mk - Gk))
-     }
-     const ak = {
-       mobileAndroid: {
-         banners: {
-           leaderboard_1: "ca-app-pub-5991928098122027/7081016880",
-           leaderboard_4: "ca-app-pub-5991928098122027/6301601920",
-           leaderboard_5: "ca-app-pub-5991928098122027/7592152779",
- ... (18 more removed lines; see GitHub link above)
+       onGameplayStop() {}
+       onGameEntered() {
+         try {
+           window.parent.cmgGameEvent("start")
+         } catch {
+           console.log("Couldn't access cmgGameEvent on parent")
+         }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L174-L386` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/217.js#L53) · [Before (L174-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/217.js#L174-L386)

```diff
-     };
-     class wk extends Qk.d {
-       constructor(kk) {
-         super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.loadedUnitByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this … [truncated]
-           const mk = this.unsettledInterstitials[0];
-           var Gk;
-           "ads.showInterstitial" !== kk || void 0 === mk || mk.opened || (mk.opened = !0, null === (Gk = mk.onCovers) || void 0 === Gk || Gk.call(mk))
-         })), xk.appBridge.on("ads.bannerStatus", (kk => {
-           let {
-             placementId: mk,
-             shown: Gk,
-             error: Qk
-           } = kk;
-           const hk = this.loadsAwaitingAnswer.delete(mk),
-             ck = this.isPlacementUp(mk);
-           if (this.answers.answered(mk, {
- ... (197 more removed lines; see GitHub link above)
+       onGameExited() {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/218.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/218.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82)

#### 1. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/218.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/218.js#L4)

```diff
-   10542: (kk, mk, Gk) => {
+   10536: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/218.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/218.js#L6)

```diff
-       AdsenseForGamesSdkAdaptor: () => ck
+       AdMobSdkAdaptor: () => UV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L8-L12` → after: `L8-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L8-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/218.js#L8-L196) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/218.js#L8-L12)

```diff
-     var Qk = Gk(1715),
-       hk = Gk(1403);
-     class ck extends Qk.d {
-       constructor() {
-         super(), this.name = "adsense"
+     var kV = FV(1835),
+       iV = FV(21),
+       lV = FV(7234),
+       fV = FV(2366),
+       KV = FV(2394),
+       yV = FV(940),
+       IV = FV(10541),
+       dV = FV(2005),
+       XV = FV(2013),
+       MV = FV(2008);
+ 
+     function LV(VV, GV, FV) {
+       try {
+         (0, XV.reportClientAnalyticsEvent)({
+           type: "milestone",
+           milestone: VV,
+ ... (173 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L15-L48` → after: `L199-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L199-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/218.js#L199-L325) · [Before (L15-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/218.js#L15-L48)

```diff
-         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(kk) {
-           window.adsbygoogle.push(kk)
-         }, window.adConfig({
-           preloadAdBreaks: "on",
-           sound: "on",
-           onReady: () => {
-             console.log("adsense for games ready")
-           }
-         }), await (0, hk.d)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
-           "data-ad-client": "ca-pub-5991928098122027",
-           "data-ad-frequency-hint": "120s",
-           type: "text/javascript"
-         }), console.log("Loaded adsense for games"), new ck
-       }
-       playVideoAd(kk, mk) {
-         console.log("playPreroll requested");
- ... (18 more removed lines; see GitHub link above)
+         const VV = "mobileIos" === oV.siteUsed ? "mobileIos" : "mobileAndroid";
+         return console.log(`AD: AdMobSDK initialised for ${VV}`), new UV(VV)
+       }
+       muteGameDuring(VV) {
+         return this.fullScreenAdsInFlight++, iV.e.set({
+           soundOnFromAd: !1
+         }), VV.finally((() => {
+           this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (iV.e.set({
+             soundOnFromAd: !0
+           }), lV.b.recoverAudio())
+         }))
+       }
+       playRewarded(VV, GV) {
+         const FV = this.adUnitIds.rewarded,
+           kV = fV.appBridge.request("ads.showRewarded", {
+             placementId: FV
+ ... (111 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/219.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/219.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/219.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/219.js#L4)

```diff
-   10548: (kk, mk, Gk) => {
+   10553: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/219.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/219.js#L6)

```diff
-       AditudeSdkAdaptor: () => xk
+       AdsenseForGamesSdkAdaptor: () => lV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L8-L14` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/219.js#L8-L10) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/219.js#L8-L14)

```diff
-     var Qk = Gk(1715),
-       hk = Gk(1403);
-     const ck = {
-       video: "pb-slot-interstitial-video",
-       rewarded: "pb-slot-rewarded-video"
-     };
-     class xk extends Qk.d {
+     var kV = FV(1835),
+       iV = FV(1526);
+     class lV extends kV.c {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L16` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/219.js#L12) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/219.js#L16)

```diff
-         super(), this.name = "aditude"
+         super(), this.name = "adsense"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L19-L21` → after: `L15-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L15-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/219.js#L15-L27) · [Before (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/219.js#L19-L21)

```diff
-         return window.tude = window.tude || {
-           cmd: []
-         }, await (0, hk.d)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new xk
+         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(VV) {
+           window.adsbygoogle.push(VV)
+         }, window.adConfig({
+           preloadAdBreaks: "on",
+           sound: "on",
+           onReady: () => {
+             console.log("adsense for games ready")
+           }
+         }), await (0, iV.e)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
+           "data-ad-client": "ca-pub-5991928098122027",
+           "data-ad-frequency-hint": "120s",
+           type: "text/javascript"
+         }), console.log("Loaded adsense for games"), new lV
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L24-L42` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/219.js#L30) · [Before (L24-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/219.js#L24-L42)

```diff
-         this.playVideoOrRewarded("video", kk, kk)
-       }
-       playRewarded(kk, mk) {
-         this.playVideoOrRewarded("rewarded", kk, mk)
-       }
-       renderBanner(kk) {
-         const mk = this.getBaseDivId(kk.adId, kk.width, kk.height);
-         window.tude.cmd.push((function() {
-           window.tude.refreshAdsViaDivMappings([{
-             divId: kk.divId,
-             baseDivId: mk
-           }])
-         }))
-       }
-       getBaseDivId(kk, mk, Gk) {
-         return `pb-slot-bloxdio-${mk}-${Gk}${kk>1?`-${kk}`:""}`
- ... (3 more removed lines; see GitHub link above)
+         console.log("playPreroll requested");
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L44-L45` → after: `L32-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L32-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/219.js#L32-L41) · [Before (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/219.js#L44-L45)

```diff
-         const xk = () => {
-             document.getElementById("GenericVideoWrapper").style.display = "none", hk = !0
+         const kV = setTimeout((() => {
+           console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), FV = !0, VV()
+         }), 3e3);
+         window.adBreak({
+           type: "video_start" === GV ? "start" : "next",
+           name: GV,
+           beforeAd: () => {
+             console.log("beforeAd called"), clearTimeout(kV), window.adStartSoPause(null, {
+               preventMovement: !0
+             })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L47-L76` → after: `L43-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L43-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/219.js#L43-L47) · [Before (L47-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/219.js#L47-L76)

```diff
-           Hk = (kk, mk) => {
-             console.error(`AD: Error while playing Aditude video ad: ${kk}:`, mk), xk(), Gk()
-           };
-         if (console.log(`AD: Requesting Aditude ${kk} ad`), void 0 === (null === (Qk = window.tude) || void 0 === Qk ? void 0 : Qk.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${kk} ad playing`), void Hk("Aditude ad lib not loaded", null);
-         document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
-           console.log("AD: Inside Aditude window.tude.cmd.push");
-           try {
-             window.tude.requestInstreamPlayer({
-               code: ck[kk],
-               divId: "GenericVideoInner",
-               mode: "adOnly"
-             }).then((Gk => {
-               console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), Gk.on("playerClose", ((Gk, Qk) => {
-                 console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${kk} ad`), xk(), mk()
-               })).on("adPrefetchError", ((kk, mk) => {
-                 console.log("AD: Inside Aditude player.on adPrefetchError"), Hk("Prefetch error", mk)
- ... (14 more removed lines; see GitHub link above)
+           afterAd: () => {
+             console.log("afterAd called"), window.adCompleteSoResume()
+           },
+           adBreakDone: GV => {
+             console.log("adBreakDone called", GV), clearTimeout(kV), FV || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), VV())
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L78` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/219.js#L49) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/219.js#L78)

```diff
-         }))
+         })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/220.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/220.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557)

#### 1. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L5-L3041` → after: `L4-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L4-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/220.js#L4-L80) · [Before (L5-L3041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/220.js#L5-L3041)

```diff
-   10580: (kk, mk, Gk) => {
-     var Qk = Gk(10584);
-     mk.d = {
-       prefix: Qk.prefix,
-       iconName: Qk.iconName,
-       icon: [Qk.width, Qk.height, Qk.aliases, Qk.unicode, Qk.svgPathData]
-     }, mk.e = mk.d, Qk.prefix, Qk.iconName, Qk.width, Qk.height, Qk.aliases, Qk.unicode, Qk.svgPathData, Qk.aliases
-   },
-   10588: (kk, mk) => {
-     var Gk = "alarm-clock",
-       Qk = [9200],
-       hk = "f34e",
-       ck = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
-     mk.e = {
-       prefix: "fas",
-       iconName: Gk,
- ... (3021 more removed lines; see GitHub link above)
+   10556: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       AditudeSdkAdaptor: () => fV
+     });
+     var kV = FV(1835),
+       iV = FV(1526);
+     const lV = {
+       video: "pb-slot-interstitial-video",
+       rewarded: "pb-slot-rewarded-video"
+     };
+     class fV extends kV.c {
+       constructor() {
+         super(), this.name = "aditude"
+       }
+       static async setup() {
+         return window.tude = window.tude || {
+ ... (61 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/221.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/221.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L4-L8` → after: `L5-L2591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L5-L2591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L5-L2591) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L4-L8)

```diff
-   12177: (kk, mk) => {
-     var Gk = "youtube",
-       Qk = [61802],
-       hk = "f167",
-       ck = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
+   10582: (VV, GV, FV) => {
+     var kV = FV(10590);
+     GV.d = {
+       prefix: kV.prefix,
+       iconName: kV.iconName,
+       icon: [kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData]
+     }, GV.g = GV.d, kV.prefix, kV.iconName, kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData, kV.aliases
+   },
+   10598: (VV, GV) => {
+     var FV = "alarm-clock",
+       kV = [9200],
+       iV = "f34e",
+       lV = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
+     GV.d = {
+       prefix: "fas",
+       iconName: FV,
+ ... (2571 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L10` → after: `L2593-L2604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2593-L2604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2593-L2604) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L10)

```diff
-       prefix: "fab",
+       prefix: "fas",
+       iconName: FV,
+       icon: [512, 512, kV, iV, lV]
+     }, GV.f = GV.b
+   },
+   11867: (VV, GV) => {
+     var FV = "terminal",
+       kV = [],
+       iV = "f120",
+       lV = "M9.4 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L146.7 256 9.4 118.6zM224 384l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z";
+     GV.c = {
+       prefix: "fas",
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L12-L13` → after: `L2606-L2607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2606-L2607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2606-L2607) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L12-L13)

```diff
-       icon: [576, 512, Qk, hk, ck]
-     }, mk.f = mk.b
+       icon: [512, 512, kV, iV, lV]
+     }, GV.e = GV.c
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L15-L20` → after: `L2609-L2625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2609-L2625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2609-L2625) · [Before (L15-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L15-L20)

```diff
-   41517: (kk, mk) => {
-     var Gk = "anchor",
-       Qk = [9875],
-       hk = "f13d",
-       ck = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
-     mk.e = {
+   11871: (VV, GV) => {
+     var FV = "thumbs-up",
+       kV = [128077, 61575],
+       iV = "f164",
+       lV = "M80 160c17.7 0 32 14.3 32 32l0 256c0 17.7-14.3 32-32 32l-48 0c-17.7 0-32-14.3-32-32L0 192c0-17.7 14.3-32 32-32l48 0zM270.6 16C297.9 16 320 38.1 320 65.4l0 4.2c0 6.8-1.3 13.6-3.8 19.9L288 160 448 160c26.5 0 48 21.5 48 48 0 19.7-11.9 36.6-28.9 44 17 7.4 28.9 24.3 28.9 4 … [truncated]
+     GV.d = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [512, 512, kV, iV, lV]
+     }, GV.f = GV.d
+   },
+   11877: (VV, GV) => {
+     var FV = "ticket-perforated",
+       kV = [],
+       iV = "e63e",
+       lV = "M0 128C0 92.7 28.7 64 64 64l448 0c35.3 0 64 28.7 64 64l0 64c0 8.8-7.4 15.7-15.7 18.6-18.8 6.5-32.3 24.4-32.3 45.4s13.5 38.9 32.3 45.4c8.3 2.9 15.7 9.8 15.7 18.6l0 64c0 35.3-28.7 64-64 64L64 448c-35.3 0-64-28.7-64-64L0 128zm416 56a24 24 0 1 0 0-48 24 24 0 1 0 0 48zm0 9 … [truncated]
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L24` → after: `L2629-L2637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2629-L2637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2629-L2637) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L24)

```diff
-     }, mk.f = mk.e
+     }, GV.g = GV.c
+   },
+   11886: (VV, GV, FV) => {
+     var kV = FV(11890);
+     GV.b = {
+       prefix: kV.prefix,
+       iconName: kV.iconName,
+       icon: [kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData]
+     }, GV.f = GV.b, kV.prefix, kV.iconName, kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData, kV.aliases
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L26` → after: `L2639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2639) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L26)

```diff
-   10744: (kk, mk) => {
+   11890: (VV, GV) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L30-L33` → after: `L2643-L2646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2643-L2646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2643-L2646) · [Before (L30-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L30-L33)

```diff
-     var Gk = "bolt",
-       Qk = [9889, "zap"],
-       hk = "f0e7",
-       ck = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     var FV = "trash-can",
+       kV = [61460, "trash-alt"],
+       iV = "f2ed",
+       lV = "M136.7 5.9C141.1-7.2 153.3-16 167.1-16l113.9 0c13.8 0 26 8.8 30.4 21.9L320 32 416 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l96 0 8.7-26.1zM32 144l384 0 0 304c0 35.3-28.7 64-64 64L96 512c-35.3 0-64-28.7-64-64l0-304zm88 64c-13.3 0-24 … [truncated]
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L38` → after: `L2651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2651) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L38)

```diff
-     }, mk.faBolt = mk.definition, mk.prefix = "fas", mk.iconName = Gk, mk.width = 448, mk.height = 512, mk.ligatures = Qk, mk.unicode = hk, mk.svgPathData = ck, mk.aliases = Qk
+     }, GV.faTrashCan = GV.definition, GV.prefix = "fas", GV.iconName = FV, GV.width = 448, GV.height = 512, GV.ligatures = kV, GV.unicode = iV, GV.svgPathData = lV, GV.aliases = kV
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L40-L45` → after: `L2653-L2658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2653-L2658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2653-L2658) · [Before (L40-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L40-L45)

```diff
-   10837: (kk, mk) => {
-     var Gk = "circle",
-       Qk = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       hk = "f111",
-       ck = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     mk.e = {
+   11894: (VV, GV) => {
+     var FV = "tree-christmas",
+       kV = [127876],
+       iV = "f7db",
+       lV = "M403.8 170.2l1.8 2.6c3.7 6.2 4.2 13.9 1 20.6-3.6 7.6-11.3 12.5-19.7 12.5l-27.8 0 91.2 106.6c6.1 7.1 7.5 17.1 3.6 25.6-3.9 8.5-12.5 14-21.8 14l-53 0 103.2 120.4 2.1 2.8c4.3 6.8 5 15.4 1.5 22.8-3.9 8.5-12.5 14-21.8 14L48 512c-9.4 0-17.9-5.5-21.8-14-3.9-8.5-2.5-18.5 3.6- … [truncated]
+     GV.b = {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L49` → after: `L2662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2662) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L49)

```diff
-     }, mk.i = mk.e
+     }, GV.e = GV.b
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L51-L56` → after: `L2664-L2672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2664-L2672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2664-L2672) · [Before (L51-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L51-L56)

```diff
-   41519: (kk, mk) => {
-     var Gk = "cloud",
-       Qk = [9729],
-       hk = "f0c2",
-       ck = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
-     mk.e = {
+   11063: (VV, GV) => {
+     Object.defineProperty(GV, "__esModule", {
+       value: !0
+     });
+     var FV = "triangle-exclamation",
+       kV = [9888, "exclamation-triangle", "warning"],
+       iV = "f071",
+       lV = "M256 0c14.7 0 28.2 8.1 35.2 21l216 400c6.7 12.4 6.4 27.4-.8 39.5S486.1 480 472 480L40 480c-14.1 0-27.2-7.4-34.4-19.5s-7.5-27.1-.8-39.5l216-400c7-12.9 20.5-21 35.2-21zm0 352a32 32 0 1 0 0 64 32 32 0 1 0 0-64zm0-192c-18.2 0-32.7 15.5-31.4 33.7l7.4 104c.9 12.5 11.4 22.3  … [truncated]
+     GV.definition = {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L59-L60` → after: `L2675-L2676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2675-L2676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2675-L2676) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L59-L60)

```diff
-       icon: [576, 512, Qk, hk, ck]
-     }, mk.i = mk.e
+       icon: [512, 512, kV, iV, lV]
+     }, GV.faTriangleExclamation = GV.definition, GV.prefix = "fas", GV.iconName = FV, GV.width = 512, GV.height = 512, GV.ligatures = kV, GV.unicode = iV, GV.svgPathData = lV, GV.aliases = kV
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L62-L67` → after: `L2678-L2683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2678-L2683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2678-L2683) · [Before (L62-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L62-L67)

```diff
-   41525: (kk, mk) => {
-     var Gk = "club",
-       Qk = [9827],
-       hk = "f327",
-       ck = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
-     mk.c = {
+   11903: (VV, GV) => {
+     var FV = "trophy",
+       kV = [127942],
+       iV = "f091",
+       lV = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
+     GV.d = {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L71` → after: `L2687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2687) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L71)

```diff
-     }, mk.g = mk.c
+     }, GV.f = GV.d
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L73-L78` → after: `L2689-L2694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2689-L2694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2689-L2694) · [Before (L73-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L73-L78)

```diff
-   41534: (kk, mk) => {
-     var Gk = "diamond",
-       Qk = [9830],
-       hk = "f219",
-       ck = "M17 215L215 17C225.9 6.1 240.6 0 256 0s30.1 6.1 41 17L495 215c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41L297 495c-10.9 10.9-25.6 17-41 17s-30.1-6.1-41-17L17 297C6.1 286.1 0 271.4 0 256s6.1-30.1 17-41z";
-     mk.c = {
+   11909: (VV, GV) => {
+     var FV = "truck",
+       kV = [128666, 9951],
+       iV = "f0d1",
+       lV = "M0 96C0 60.7 28.7 32 64 32l288 0c35.3 0 64 28.7 64 64l0 32 50.7 0c17 0 33.3 6.7 45.3 18.7L557.3 192c12 12 18.7 28.3 18.7 45.3L576 384c0 35.3-28.7 64-64 64l-3.3 0c-10.4 36.9-44.4 64-84.7 64s-74.2-27.1-84.7-64l-102.6 0c-10.4 36.9-44.4 64-84.7 64s-74.2-27.1-84.7-64L64 44 … [truncated]
+     GV.e = {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L81-L82` → after: `L2697-L2698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2697-L2698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2697-L2698) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L81-L82)

```diff
-       icon: [512, 512, Qk, hk, ck]
-     }, mk.d = mk.c
+       icon: [576, 512, kV, iV, lV]
+     }, GV.g = GV.e
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L84-L89` → after: `L2700-L2705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2700-L2705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2700-L2705) · [Before (L84-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L84-L89)

```diff
-   11161: (kk, mk) => {
-     var Gk = "flag",
-       Qk = [127988, 61725],
-       hk = "f024",
-       ck = "M64 32C64 14.3 49.7 0 32 0S0 14.3 0 32L0 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-121.6 62.7-18.8c41.9-12.6 87.1-8.7 126.2 10.9 42.7 21.4 92.5 24 137.2 7.2l37.1-13.9c12.5-4.7 20.8-16.6 20.8-30l0-247.7c0-23-24.2-38-44.8-27.7l-11.8 5.9c-44.9 22.5-97.8 22.5-142.8 0-36.4- … [truncated]
-     mk.e = {
+   11915: (VV, GV) => {
+     var FV = "up-from-bracket",
+       kV = [],
+       iV = "e590",
+       lV = "M241 7c-9.4-9.4-24.6-9.4-33.9 0L63 151c-6.9 6.9-8.9 17.2-5.2 26.2S70.3 192 80 192l80 0 0 112c0 26.5 21.5 48 48 48l32 0c26.5 0 48-21.5 48-48l0-112 80 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2L241 7zM64 352c0-17.7-14.3-32-32-32S0 334.3 0 352l0 64c0 53 43 96 96 96l256 … [truncated]
+     GV.b = {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L93` → after: `L2709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2709) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L93)

```diff
-     }, mk.i = mk.e
+     }, GV.e = GV.b
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L95-L99` → after: `L2711-L2715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2711-L2715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2711-L2715) · [Before (L95-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L95-L99)

```diff
-   11304: (kk, mk) => {
-     var Gk = "heart",
-       Qk = [128153, 128154, 128155, 128156, 128420, 129293, 129294, 129505, 9829, 10084, 61578],
-       hk = "f004",
-       ck = "M241 87.1l15 20.7 15-20.7C296 52.5 336.2 32 378.9 32 452.4 32 512 91.6 512 165.1l0 2.6c0 112.2-139.9 242.5-212.9 298.2-12.4 9.4-27.6 14.1-43.1 14.1s-30.8-4.6-43.1-14.1C139.9 410.2 0 279.9 0 167.7l0-2.6C0 91.6 59.6 32 133.1 32 175.8 32 216 52.5 241 87.1z";
+   11920: (VV, GV) => {
+     var FV = "upload",
+       kV = [],
+       iV = "f093",
+       lV = "M256 109.3L256 320c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-210.7-41.4 41.4c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3l96-96c12.5-12.5 32.8-12.5 45.3 0l96 96c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L256 109.3zM224 400c44.2 0 80-35.8 80-80l80 0c35.3 0 64 28.7 64 64 … [truncated]
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L103-L104` → after: `L2719-L2720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2719-L2720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2719-L2720) · [Before (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L103-L104)

```diff
-       icon: [512, 512, Qk, hk, ck]
-     }, mk.f = mk.b
+       icon: [448, 512, kV, iV, lV]
+     }, GV.c = GV.b
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L106-L111` → after: `L2722-L2727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2722-L2727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2722-L2727) · [Before (L106-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L106-L111)

```diff
-   41543: (kk, mk) => {
-     var Gk = "hexagon",
-       Qk = [11043],
-       hk = "f312",
-       ck = "M33.5 220.3c-12.7 22.2-12.7 49.4 0 71.5l96.2 168.1c12.8 22.4 36.7 36.2 62.5 36.2l191.6 0c25.8 0 49.7-13.8 62.5-36.2l96.2-168.1c12.7-22.2 12.7-49.4 0-71.5L446.3 52.2C433.5 29.8 409.6 16 383.8 16L192.2 16c-25.8 0-49.7 13.8-62.5 36.2L33.5 220.3z";
-     mk.c = {
+   11929: (VV, GV) => {
+     var FV = "user",
+       kV = [128100, 62144, 62470, "user-alt", "user-large"],
+       iV = "f007",
+       lV = "M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z";
+     GV.d = {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L114-L115` → after: `L2730-L2731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2730-L2731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2730-L2731) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L114-L115)

```diff
-       icon: [576, 512, Qk, hk, ck]
-     }, mk.f = mk.c
+       icon: [448, 512, kV, iV, lV]
+     }, GV.f = GV.d
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L117-L122` → after: `L2733-L2738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2733-L2738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2733-L2738) · [Before (L117-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L117-L122)

```diff
-   11535: (kk, mk) => {
-     var Gk = "moon",
-       Qk = [127769, 9214],
-       hk = "f186",
-       ck = "M256 0C114.6 0 0 114.6 0 256S114.6 512 256 512c68.8 0 131.3-27.2 177.3-71.4 7.3-7 9.4-17.9 5.3-27.1s-13.7-14.9-23.8-14.1c-4.9 .4-9.8 .6-14.8 .6-101.6 0-184-82.4-184-184 0-72.1 41.5-134.6 102.1-164.8 9.1-4.5 14.3-14.3 13.1-24.4S322.6 8.5 312.7 6.3C294.4 2.2 275.4 0 256 … [truncated]
-     mk.c = {
+   11933: (VV, GV) => {
+     var FV = "user-astronaut",
+       kV = [],
+       iV = "f4fb",
+       lV = "M224 336c74.6 0 138.4-46.4 164-112l4 0c13.3 0 24-10.7 24-24l0-80c0-13.3-10.7-24-24-24l-4 0C362.4 30.4 298.6-16 224-16S85.6 30.4 60 96l-4 0c-13.3 0-24 10.7-24 24l0 80c0 13.3 10.7 24 24 24l4 0c25.6 65.6 89.4 112 164 112zM208 80l32 0c53 0 96 43 96 96s-43 96-96 96l-32 0c- … [truncated]
+     GV.b = {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L125-L126` → after: `L2741-L2742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2741-L2742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2741-L2742) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L125-L126)

```diff
-       icon: [512, 512, Qk, hk, ck]
-     }, mk.e = mk.c
+       icon: [448, 512, kV, iV, lV]
+     }, GV.c = GV.b
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L128-L129` → after: `L2744-L2745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2744-L2745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2744-L2745) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L128-L129)

```diff
-   11613: (kk, mk) => {
-     var Gk = "person-military-pointing",
+   11941: (VV, GV) => {
+     var FV = "user-check",
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L131-L133` → after: `L2747-L2749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2747-L2749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2747-L2749) · [Before (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L131-L133)

```diff
-       hk = "e54a",
-       ck = "M214.9 14.1C202 15.2 192 26 192 39 192 52.8 203.2 64 217 64l151 0c8.8 0 16-7.2 16-16l0-30.6C384 8 376 .7 366.7 1.4L214.9 14.1zM208 112c0 44.2 35.8 80 80 80s80-35.8 80-80c0-5.5-.6-10.8-1.6-16L209.6 96c-1 5.2-1.6 10.5-1.6 16zM40 224c-22.1 0-40 17.9-40 40s17.9 40 40 40l1 … [truncated]
-     mk.c = {
+       iV = "f4fc",
+       lV = "M286 304c98.5 0 178.3 79.8 178.3 178.3 0 16.4-13.3 29.7-29.7 29.7L78 512c-16.4 0-29.7-13.3-29.7-29.7 0-98.5 79.8-178.3 178.3-178.3l59.4 0zM585.7 105.9c7.8-10.7 22.8-13.1 33.5-5.3s13.1 22.8 5.3 33.5L522.1 274.9c-4.2 5.7-10.7 9.4-17.7 9.8s-14-2.2-18.9-7.3l-46.4-48c-9.2- … [truncated]
+     GV.e = {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L136-L137` → after: `L2752-L2772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2752-L2772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2752-L2772) · [Before (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L136-L137)

```diff
-       icon: [512, 512, Qk, hk, ck]
-     }, mk.d = mk.c
+       icon: [640, 512, kV, iV, lV]
+     }, GV.h = GV.e
+   },
+   11943: (VV, GV) => {
+     var FV = "user-clock",
+       kV = [],
+       iV = "f4fd",
+       lV = "M224 8a120 120 0 1 1 0 240 120 120 0 1 1 0-240zM194.3 304l59.4 0c3.9 0 7.9 .1 11.8 .4-16.2 28.2-25.5 60.8-25.5 95.6 0 41.8 13.4 80.5 36 112L45.7 512C29.3 512 16 498.7 16 482.3 16 383.8 95.8 304 194.3 304zM288 400a144 144 0 1 1 288 0 144 144 0 1 1 -288 0zm144-80c-8.8 0 … [truncated]
+     GV.e = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [576, 512, kV, iV, lV]
+     }, GV.g = GV.e
+   },
+   11950: (VV, GV, FV) => {
+     var kV = FV(11953);
+ ... (5 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L139` → after: `L2774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2774) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L139)

```diff
-   10584: (kk, mk) => {
+   11953: (VV, GV) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L143-L145` → after: `L2778-L2781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2778-L2781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2778-L2781) · [Before (L143-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L143-L145)

```diff
-     var Gk = "plus",
-       Qk = [10133, 61543, "add"],
-       hk = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
+     var FV = "user-group",
+       kV = [128101, "user-friends"],
+       iV = "f500",
+       lV = "M64 128a112 112 0 1 1 224 0 112 112 0 1 1 -224 0zM0 464c0-97.2 78.8-176 176-176s176 78.8 176 176l0 6c0 23.2-18.8 42-42 42L42 512c-23.2 0-42-18.8-42-42l0-6zM432 64a96 96 0 1 1 0 192 96 96 0 1 1 0-192zm0 240c79.5 0 144 64.5 144 144l0 22.4c0 23-18.6 41.6-41.6 41.6l-144.8 … [truncated]
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L149-L150` → after: `L2785-L2786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2785-L2786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2785-L2786) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L149-L150)

```diff
-       icon: [448, 512, Qk, "2b", hk]
-     }, mk.faPlus = mk.definition, mk.prefix = "fas", mk.iconName = Gk, mk.width = 448, mk.height = 512, mk.ligatures = Qk, mk.unicode = "2b", mk.svgPathData = hk, mk.aliases = Qk
+       icon: [576, 512, kV, iV, lV]
+     }, GV.faUserGroup = GV.definition, GV.prefix = "fas", GV.iconName = FV, GV.width = 576, GV.height = 512, GV.ligatures = kV, GV.unicode = iV, GV.svgPathData = lV, GV.aliases = kV
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L152-L157` → after: `L2788-L2796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2788-L2796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2788-L2796) · [Before (L152-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L152-L157)

```diff
-   11770: (kk, mk) => {
-     var Gk = "snowflake",
-       Qk = [10052, 10054],
-       hk = "f2dc",
-       ck = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
-     mk.d = {
+   11955: (VV, GV) => {
+     Object.defineProperty(GV, "__esModule", {
+       value: !0
+     });
+     var FV = "user-group-crown",
+       kV = ["users-crown"],
+       iV = "f6a5",
+       lV = "M240 128c0 35.3-28.7 64-64 64s-64-28.7-64-64l128 0zM64 25.9L64 128c0 61.9 50.1 112 112 112s112-50.1 112-112l0-102.1c0-11.9-12.5-19.6-23.2-14.3L234.3 26.8c-6.2 3.1-13.6 1.9-18.5-3L187.3-4.7c-6.2-6.2-16.4-6.2-22.6 0L136.2 23.8c-4.9 4.9-12.3 6.1-18.5 3L87.2 11.6C76.5 6.3 … [truncated]
+     GV.definition = {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L160-L161` → after: `L2799-L2800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2799-L2800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2799-L2800) · [Before (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L160-L161)

```diff
-       icon: [512, 512, Qk, hk, ck]
-     }, mk.h = mk.d
+       icon: [576, 512, kV, iV, lV]
+     }, GV.faUserGroupCrown = GV.definition, GV.prefix = "fas", GV.iconName = FV, GV.width = 576, GV.height = 512, GV.ligatures = kV, GV.unicode = iV, GV.svgPathData = lV, GV.aliases = kV
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L163-L168` → after: `L2802-L2807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2802-L2807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2802-L2807) · [Before (L163-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L163-L168)

```diff
-   41546: (kk, mk) => {
-     var Gk = "spade",
-       Qk = [9824],
-       hk = "f2f4",
-       ck = "M220.6 14.9C230.1 5.3 243 0 256.5 0s26.4 5.3 35.9 14.9L475 197.5c50 50 50 131 0 181s-131 50-181 0l-5.5-5.5 0 75 32 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-128 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l32 0 0-75-5.5 5.5c-50 50-131 50-181 0s-50-131 0-181L220.6 14.9z";
-     mk.b = {
+   11959: (VV, GV) => {
+     var FV = "user-magnifying-glass",
+       kV = [],
+       iV = "e5c5",
+       lV = "M224 248c20.9 0 40.5-5.3 57.7-14.7 10.7-12.2 23.2-22.9 37.1-31.6 15.8-20.3 25.2-45.9 25.2-73.6 0-66.3-53.7-120-120-120S104 61.7 104 128 157.7 248 224 248zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c.6 0 1.1 0 1.7 0-90.9-2.1-164-76.5-164-168 … [truncated]
+     GV.c = {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L171-L172` → after: `L2810-L2811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2810-L2811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2810-L2811) · [Before (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L171-L172)

```diff
-       icon: [512, 512, Qk, hk, ck]
-     }, mk.e = mk.b
+       icon: [576, 512, kV, iV, lV]
+     }, GV.d = GV.c
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L174-L175` → after: `L2813-L2814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2813-L2814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2813-L2814) · [Before (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L174-L175)

```diff
-   11776: (kk, mk) => {
-     var Gk = "sparkle",
+   11961: (VV, GV) => {
+     var FV = "user-minus",
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L177-L179` → after: `L2816-L2818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2816-L2818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2816-L2818) · [Before (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L177-L179)

```diff
-       hk = "e5d6",
-       ck = "M278.5 15.6C275 6.2 266 0 256 0s-19 6.2-22.5 15.6L174.2 174.2 15.6 233.5C6.2 237 0 246 0 256s6.2 19 15.6 22.5l158.6 59.4 59.4 158.6C237 505.8 246 512 256 512s19-6.2 22.5-15.6l59.4-158.6 158.6-59.4C505.8 275 512 266 512 256s-6.2-19-15.6-22.5L337.8 174.2 278.5 15.6z";
-     mk.d = {
+       iV = "f503",
+       lV = "M285.7 304c98.5 0 178.3 79.8 178.3 178.3 0 16.4-13.3 29.7-29.7 29.7L77.7 512C61.3 512 48 498.7 48 482.3 48 383.8 127.8 304 226.3 304l59.4 0zM256 248a120 120 0 1 1 0-240 120 120 0 1 1 0 240zm344-96c13.3 0 24 10.7 24 24s-10.7 24-24 24l-144 0c-13.3 0-24-10.7-24-24s10.7-2 … [truncated]
+     GV.e = {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L182-L183` → after: `L2821-L2822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2821-L2822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2821-L2822) · [Before (L182-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L182-L183)

```diff
-       icon: [512, 512, Qk, hk, ck]
-     }, mk.f = mk.d
+       icon: [640, 512, kV, iV, lV]
+     }, GV.g = GV.e
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L185-L190` → after: `L2824-L2840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2824-L2840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2824-L2840) · [Before (L185-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L185-L190)

```diff
-   41554: (kk, mk) => {
-     var Gk = "square",
-       Qk = [9632, 9723, 9724, 61590],
-       hk = "f0c8",
-       ck = "M64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32z";
-     mk.c = {
+   11968: (VV, GV) => {
+     var FV = "user-plus",
+       kV = [],
+       iV = "f234",
+       lV = "M285.7 304c98.5 0 178.3 79.8 178.3 178.3 0 16.4-13.3 29.7-29.7 29.7L77.7 512C61.3 512 48 498.7 48 482.3 48 383.8 127.8 304 226.3 304l59.4 0zM528 80c13.3 0 24 10.7 24 24l0 48 48 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-48 0 0 48c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-48-4 … [truncated]
+     GV.b = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [640, 512, kV, iV, lV]
+     }, GV.d = GV.b
+   },
+   11973: (VV, GV) => {
+     var FV = "user-secret",
+       kV = [128373],
+       iV = "f21b",
+       lV = "M171-16c-36.4 0-57.8 58.3-68.3 112L72 96c-13.3 0-24 10.7-24 24s10.7 24 24 24l24 0 0 32c0 17 3.3 33.2 9.3 48l-9.3 0 0 0-20.5 0c-15.2 0-27.5 12.3-27.5 27.5 0 3 .5 5.9 1.4 8.7l28.9 86.6C40.2 379.6 16 428.1 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7 … [truncated]
+ ... (1 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L194` → after: `L2844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2844) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L194)

```diff
-     }, mk.f = mk.c
+     }, GV.e = GV.b
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L196-L200` → after: `L2846-L2850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2846-L2850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2846-L2850) · [Before (L196-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L196-L200)

```diff
-   11791: (kk, mk) => {
-     var Gk = "star",
-       Qk = [11088, 61446],
-       hk = "f005",
-       ck = "M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 1 … [truncated]
+   11981: (VV, GV) => {
+     var FV = "user-slash",
+       kV = [62714, "user-alt-slash", "user-large-slash"],
+       iV = "f506",
+       lV = "M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L311.5 245.7c55-10.9 96.5-59.5 96.5-117.7 0-66.3-53.7-120-120-120-58.2 0-106.8 41.5-117.7 96.5L41-24.9zM235.6 305.4C147.9 316.6 80 391.5 80 482.3 80 498.7 93.3 512 109.7 512 … [truncated]
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L207-L210` → after: `L2857-L2861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2857-L2861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2857-L2861) · [Before (L207-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L207-L210)

```diff
-   41557: (kk, mk) => {
-     var Gk = [9728],
-       Qk = "f185",
-       hk = "M288-32c8.4 0 16.3 4.4 20.6 11.7L364.1 72.3 468.9 46c8.2-2 16.9 .4 22.8 6.3S500 67 498 75.1l-26.3 104.7 92.7 55.5c7.2 4.3 11.7 12.2 11.7 20.6s-4.4 16.3-11.7 20.6L471.7 332.1 498 436.8c2 8.2-.4 16.9-6.3 22.8S477 468 468.9 466l-104.7-26.3-55.5 92.7c-4.3 7.2-12.2 11.7-20 … [truncated]
+   11983: (VV, GV) => {
+     var FV = "user-unlock",
+       kV = [],
+       iV = "e058",
+       lV = "M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l259.6 0c-.9-5.2-1.3-10.6-1.3-16.1l0-96c0-28.5 12.4-54 32-71.5l0-4.3c-24.6-12.8-52.6-20.1-82.3-20.1l-59.4 0zM496 304l48 0c0-44.2-35.8-80-80-80s-80 35.8-80 8 … [truncated]
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L213` → after: `L2864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2864) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L213)

```diff
-       iconName: "sun",
+       iconName: FV,
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L215` → after: `L2866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2866) · [Before (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L215)

```diff
-     }, mk.e = mk.d
+     }, GV.h = GV.d
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L217-L222` → after: `L2868-L2881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2868-L2881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2868-L2881) · [Before (L217-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L217-L222)

```diff
-   41566: (kk, mk) => {
-     var Gk = "triangle",
-       Qk = [9650],
-       hk = "f2ec",
-       ck = "M291.2 21C284.2 8.1 270.7 0 256 0s-28.2 8.1-35.2 21L4.8 421c-6.7 12.4-6.4 27.4 .8 39.5S25.9 480 40 480l432 0c14.1 0 27.1-7.4 34.4-19.5s7.5-27.1 .8-39.5L291.2 21z";
-     mk.b = {
+   11987: (VV, GV, FV) => {
+     var kV = FV(11955);
+     GV.e = {
+       prefix: kV.prefix,
+       iconName: kV.iconName,
+       icon: [kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData]
+     }, GV.f = GV.e, kV.prefix, kV.iconName, kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData, kV.aliases
+   },
+   11990: (VV, GV) => {
+     var FV = "users-gear",
+       kV = ["users-cog"],
+       iV = "f509",
+       lV = "M320 224a104 104 0 1 0 0-208 104 104 0 1 0 0 208zM96 232a72 72 0 1 0 0-144 72 72 0 1 0 0 144zM0 416l0 32c0 17.7 14.3 32 32 32l86.7 0c-4.3-9.8-6.7-20.6-6.7-32l0-16c0-53.2 20-101.8 52.9-138.6-11.7-3.5-24.1-5.4-36.9-5.4-70.7 0-128 57.3-128 128zM616 160a72 72 0 1 0 -144 0 … [truncated]
+     GV.e = {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L225-L226` → after: `L2884-L2885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2884-L2885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2884-L2885) · [Before (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L225-L226)

```diff
-       icon: [512, 512, Qk, hk, ck]
-     }, mk.c = mk.b
+       icon: [640, 512, kV, iV, lV]
+     }, GV.h = GV.e
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L228-L233` → after: `L2887-L2917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2887-L2917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2887-L2917) · [Before (L228-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L228-L233)

```diff
-   11888: (kk, mk) => {
-     var Gk = "trophy",
-       Qk = [127942],
-       hk = "f091",
-       ck = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
-     mk.b = {
+   11999: (VV, GV) => {
+     Object.defineProperty(GV, "__esModule", {
+       value: !0
+     });
+     var FV = "video",
+       kV = ["video-camera"],
+       iV = "f03d",
+       lV = "M96 64c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64l256 0c35.3 0 64-28.7 64-64l0-256c0-35.3-28.7-64-64-64L96 64zM464 336l73.5 58.8c4.2 3.4 9.4 5.2 14.8 5.2 13.1 0 23.7-10.6 23.7-23.7l0-240.6c0-13.1-10.6-23.7-23.7-23.7-5.4 0-10.6 1.8-14.8 5.2L464 176 464 336z";
+     GV.definition = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [576, 512, kV, iV, lV]
+     }, GV.faVideo = GV.definition, GV.prefix = "fas", GV.iconName = FV, GV.width = 576, GV.height = 512, GV.ligatures = kV, GV.unicode = iV, GV.svgPathData = lV, GV.aliases = kV
+   },
+   12001: (VV, GV, FV) => {
+     var kV = FV(11999);
+ ... (15 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L237` → after: `L2921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2921) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L237)

```diff
-     }, mk.f = mk.b
+     }, GV.faVolume = GV.definition, GV.prefix = "fas", GV.iconName = FV, GV.width = 512, GV.height = 512, GV.ligatures = kV, GV.unicode = iV, GV.svgPathData = lV, GV.aliases = kV
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L239-L243` → after: `L2923-L2924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2923-L2924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2923-L2924) · [Before (L239-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L239-L243)

```diff
-   11905: (kk, mk) => {
-     var Gk = "user",
-       Qk = [128100, 62144, 62470, "user-alt", "user-large"],
-       hk = "f007",
-       ck = "M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z";
+   12014: (VV, GV, FV) => {
+     var kV = FV(12020);
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L248` → after: `L2943-L2981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2943-L2981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2943-L2981) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L248)

```diff
-     }, mk.g = mk.d
+     }, GV.faVolumeLow = GV.definition, GV.prefix = "fas", GV.iconName = FV, GV.width = 448, GV.height = 512, GV.ligatures = kV, GV.unicode = iV, GV.svgPathData = lV, GV.aliases = kV
+   },
+   12026: (VV, GV, FV) => {
+     var kV = FV(12005);
+     GV.e = {
+       prefix: kV.prefix,
+       iconName: kV.iconName,
+       icon: [kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData]
+     }, GV.f = GV.e, kV.prefix, kV.iconName, kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData, kV.aliases
+   },
+   12032: (VV, GV) => {
+     var FV = "volume-slash",
+       kV = [128263],
+       iV = "f2e2",
+       lV = "M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-249-249 0-187.3c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L179.8 114 41-24.9zM90.2 160L80 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48l48 0 134.1 119.2c6.4  … [truncated]
+     GV.d = {
+ ... (23 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L250` → after: `L2983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2983) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L250)

```diff
-   12023: (kk, mk) => {
+   12049: (VV, GV) => {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L264` → after: `L2997-L3013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2997-L3013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2997-L3013) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L264)

```diff
-   12041: (kk, mk) => {
+   12055: (VV, GV, FV) => {
+     var kV = FV(12049);
+     GV.d = {
+       prefix: kV.prefix,
+       iconName: kV.iconName,
+       icon: [kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData]
+     }, GV.e = GV.d, kV.prefix, kV.iconName, kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData, kV.aliases
+   },
+   12060: (VV, GV, FV) => {
+     var kV = FV(12049);
+     GV.c = {
+       prefix: kV.prefix,
+       iconName: kV.iconName,
+       icon: [kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData]
+     }, GV.f = GV.c, kV.prefix, kV.iconName, kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData, kV.aliases
+   },
+ ... (1 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L269` → after: `L3018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R3018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L3018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L3018) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L269)

```diff
-     mk.b = {
+     GV.d = {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L273` → after: `L3022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R3022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L3022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L3022) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L273)

```diff
-     }, mk.e = mk.b
+     }, GV.f = GV.d
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L275-L277` → after: `L3024-L3046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R3024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L3024-L3046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L3024-L3046) · [Before (L275-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L275-L277)

```diff
-   12055: (kk, mk, Gk) => {
-     var Qk = Gk(10744);
-     mk.d = {
+   12073: (VV, GV) => {
+     var FV = [120],
+       kV = "M376.6 84.5c11.3-13.6 9.5-33.8-4.1-45.1s-33.8-9.5-45.1 4.1L192 206 56.6 43.5C45.3 29.9 25.1 28.1 11.5 39.4S-3.9 70.9 7.4 84.5L150.3 256 7.4 427.5c-11.3 13.6-9.5 33.8 4.1 45.1s33.8 9.5 45.1-4.1L192 306 327.4 468.5c11.3 13.6 31.5 15.4 45.1 4.1s15.4-31.5 4.1-45.1L233.7 2 … [truncated]
+     GV.b = {
+       prefix: "fas",
+       iconName: "x",
+       icon: [384, 512, FV, "58", kV]
+     }, GV.f = GV.b
+   },
+   12080: (VV, GV) => {
+     var FV = "xmark",
+       kV = [128473, 10005, 10006, 10060, 215, "close", "multiply", "remove", "times"],
+       iV = "f00d",
+       lV = "M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 … [truncated]
+     GV.c = {
+       prefix: "fas",
+ ... (7 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L281` → after: `L3050-L3063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R3050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L3050-L3063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L3050-L3063) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/221.js#L281)

```diff
-     }, mk.f = mk.d, Qk.prefix, Qk.iconName, Qk.width, Qk.height, Qk.aliases, Qk.unicode, Qk.svgPathData, Qk.aliases
+     }, GV.h = GV.e, kV.prefix, kV.iconName, kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData, kV.aliases
+   },
+   12090: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => iV,
+       e: () => lV
+     });
+     var kV = {
+         prefix: "fas",
+         iconName: "shirt",
+         icon: [640, 512, [128085, "t-shirt", "tshirt"], "f553", "M320.2 112c44.2 0 80-35.8 80-80l53.5 0c17 0 33.3 6.7 45.3 18.7L617.6 169.4c12.5 12.5 12.5 32.8 0 45.3l-50.7 50.7c-12.5 12.5-32.8 12.5-45.3 0l-41.4-41.4 0 224c0 35.3-28.7 64-64 64l-192 0c-35.3 0-64-28.7-64-64l0-224-4 … [truncated]
+       },
+       iV = kV,
+       lV = kV
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/222.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/222.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L4-L131` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L4-L13) · [Before (L4-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/222.js#L4-L131)

```diff
-   12859: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       b: () => gk,
-       f: () => Xk,
-       i: () => Uk,
-       l: () => ek,
-       m: () => nk,
-       p: () => Mk
-     });
-     Gk(68);
-     var Qk = Gk(1291),
-       hk = Gk.n(Qk),
-       ck = Gk(767),
-       xk = Gk(3307),
-       Hk = Gk(1424),
-       Jk = Gk(4999),
- ... (112 more removed lines; see GitHub link above)
+   12210: (VV, GV) => {
+     var FV = "youtube",
+       kV = [61802],
+       iV = "f167",
+       lV = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
+     GV.d = {
+       prefix: "fab",
+       iconName: FV,
+       icon: [576, 512, kV, iV, lV]
+     }, GV.f = GV.d
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L133-L324` → after: `L15-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L15-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L15-L24) · [Before (L133-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/222.js#L133-L324)

```diff
-   12857: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       e: () => Sk,
-       f: () => Ik,
-       h: () => Tk
-     });
-     var Qk = Gk(68),
-       hk = Gk(6946),
-       ck = Gk(1355),
-       xk = Gk(1905),
-       Hk = Gk(27),
-       Jk = Gk(6413),
-       dk = Gk(3307),
-       Zk = Gk(767),
-       jk = Gk(2579),
-       Mk = Gk(2629),
- ... (176 more removed lines; see GitHub link above)
+   41553: (VV, GV) => {
+     var FV = "anchor",
+       kV = [9875],
+       iV = "f13d",
+       lV = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+     GV.e = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [576, 512, kV, iV, lV]
+     }, GV.g = GV.e
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L326-L329` → after: `L26-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L26-L28) · [Before (L326-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/222.js#L326-L329)

```diff
-   12807: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => xk,
-       h: () => ck
+   10735: (VV, GV) => {
+     Object.defineProperty(GV, "__esModule", {
+       value: !0
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L331-L334` → after: `L30-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L30-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L30-L38) · [Before (L331-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/222.js#L331-L334)

```diff
-     var Qk = Gk(2563);
-     const hk = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
-       ck = kk => "string" === typeof kk.icon && "" !== kk.icon && "string" === typeof kk.keycode && hk.test(kk.keycode),
-       xk = kk => "Space" === kk ? "_" : Qk.i[kk]
+     var FV = "bolt",
+       kV = [9889, "zap"],
+       iV = "f0e7",
+       lV = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     GV.definition = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [448, 512, kV, iV, lV]
+     }, GV.faBolt = GV.definition, GV.prefix = "fas", GV.iconName = FV, GV.width = 448, GV.height = 512, GV.ligatures = kV, GV.unicode = iV, GV.svgPathData = lV, GV.aliases = kV
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L336-L344` → after: `L40-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L40-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L40-L49) · [Before (L336-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/222.js#L336-L344)

```diff
-   12876: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => hk
-     });
-     var Qk = Gk(19);
- 
-     function hk() {
-       return !Qk.b.get("isTouchScreen") && null !== document.pointerLockElement
-     }
+   10825: (VV, GV) => {
+     var FV = "circle",
+       kV = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
+       iV = "f111",
+       lV = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
+     GV.b = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [512, 512, kV, iV, lV]
+     }, GV.c = GV.b
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L346-L512` → after: `L51-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L51-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L51-L60) · [Before (L346-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/222.js#L346-L512)

```diff
-   12902: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => jk,
-       e: () => Xk,
-       f: () => ek,
-       i: () => pk,
-       k: () => Uk,
-       n: () => lk,
-       p: () => gk
-     });
-     var Qk = Gk(68),
-       hk = Gk(4252),
-       ck = Gk(27),
-       xk = Gk(19),
-       Hk = Gk(12910),
-       Jk = Gk(12899),
- ... (151 more removed lines; see GitHub link above)
+   41556: (VV, GV) => {
+     var FV = "cloud",
+       kV = [9729],
+       iV = "f0c2",
+       lV = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
+     GV.c = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [576, 512, kV, iV, lV]
+     }, GV.g = GV.c
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L514-L550` → after: `L62-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L62-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L62-L71) · [Before (L514-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/222.js#L514-L550)

```diff
-   12867: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       A: () => Mk,
-       C: () => nk,
-       c: () => ck,
-       f: () => Hk,
-       h: () => dk,
-       l: () => Jk,
-       p: () => xk,
-       q: () => hk,
-       s: () => Qk,
-       t: () => ek,
-       v: () => jk,
-       z: () => Zk
-     });
-     const Qk = 14,
- ... (21 more removed lines; see GitHub link above)
+   41559: (VV, GV) => {
+     var FV = "club",
+       kV = [9827],
+       iV = "f327",
+       lV = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
+     GV.c = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [512, 512, kV, iV, lV]
+     }, GV.f = GV.c
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L552-L650` → after: `L73-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L73-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L73-L82) · [Before (L552-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/222.js#L552-L650)

```diff
-   12893: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       c: () => jk,
-       e: () => nk,
-       f: () => ek
-     });
-     var Qk = Gk(68),
-       hk = Gk(19),
-       ck = Gk(12899),
-       xk = Gk(12902),
-       Hk = Gk(4965),
-       Jk = Gk(12859),
-       dk = Gk(12910),
-       Zk = Gk(1612);
-     const jk = 150,
-       Mk = 1e3;
- ... (83 more removed lines; see GitHub link above)
+   41562: (VV, GV) => {
+     var FV = "diamond",
+       kV = [9830],
+       iV = "f219",
+       lV = "M17 215L215 17C225.9 6.1 240.6 0 256 0s30.1 6.1 41 17L495 215c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41L297 495c-10.9 10.9-25.6 17-41 17s-30.1-6.1-41-17L17 297C6.1 286.1 0 271.4 0 256s6.1-30.1 17-41z";
+     GV.b = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [512, 512, kV, iV, lV]
+     }, GV.e = GV.b
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L652-L666` → after: `L84-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L84-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L84-L93) · [Before (L652-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/222.js#L652-L666)

```diff
-   12952: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       e: () => xk
-     });
-     var Qk = Gk(68),
-       hk = Gk(12837),
-       ck = Gk(4249);
- 
-     function xk() {
-       const kk = (0, ck.n)("shopInfo"),
-         [, mk] = (0, Qk.useState)((() => (0, hk.b)(kk)));
-       return (0, ck.k)("shopInfo", (kk => {
-         mk((0, hk.b)(kk))
-       })), !(0, hk.b)(kk)
-     }
+   11174: (VV, GV) => {
+     var FV = "flag",
+       kV = [127988, 61725],
+       iV = "f024",
+       lV = "M64 32C64 14.3 49.7 0 32 0S0 14.3 0 32L0 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-121.6 62.7-18.8c41.9-12.6 87.1-8.7 126.2 10.9 42.7 21.4 92.5 24 137.2 7.2l37.1-13.9c12.5-4.7 20.8-16.6 20.8-30l0-247.7c0-23-24.2-38-44.8-27.7l-11.8 5.9c-44.9 22.5-97.8 22.5-142.8 0-36.4- … [truncated]
+     GV.d = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [448, 512, kV, iV, lV]
+     }, GV.f = GV.d
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L668-L710` → after: `L95-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L95-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L95-L104) · [Before (L668-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/222.js#L668-L710)

```diff
-   12805: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       b: () => ck,
-       d: () => xk,
-       h: () => Hk,
-       i: () => hk
-     });
-     var Qk = Gk(12807);
-     const hk = kk => {
-         const mk = [];
-         kk.holdingGun && mk.push({
-           kind: "reload"
-         }), kk.touchscreenActionButton && mk.push({
-           kind: "touchButton",
-           label: kk.touchscreenActionButton
-         });
- ... (27 more removed lines; see GitHub link above)
+   11293: (VV, GV) => {
+     var FV = "heart",
+       kV = [128153, 128154, 128155, 128156, 128420, 129293, 129294, 129505, 9829, 10084, 61578],
+       iV = "f004",
+       lV = "M241 87.1l15 20.7 15-20.7C296 52.5 336.2 32 378.9 32 452.4 32 512 91.6 512 165.1l0 2.6c0 112.2-139.9 242.5-212.9 298.2-12.4 9.4-27.6 14.1-43.1 14.1s-30.8-4.6-43.1-14.1C139.9 410.2 0 279.9 0 167.7l0-2.6C0 91.6 59.6 32 133.1 32 175.8 32 216 52.5 241 87.1z";
+     GV.d = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [512, 512, kV, iV, lV]
+     }, GV.e = GV.d
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L712-L758` → after: `L106-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L106-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L106-L115) · [Before (L712-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/222.js#L712-L758)

```diff
-   12798: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       c: () => Zk,
-       f: () => nk,
-       g: () => jk,
-       i: () => ek
-     });
-     var Qk = Gk(68),
-       hk = Gk(27),
-       ck = Gk(1905),
-       xk = Gk(12805),
-       Hk = Gk(12812);
-     let Jk = null;
-     const dk = () => Jk,
-       Zk = kk => {
-         (0, xk.h)(Jk, kk) || (Jk = kk, hk.l.Ij(Hk.g, Jk))
- ... (31 more removed lines; see GitHub link above)
+   41566: (VV, GV) => {
+     var FV = "hexagon",
+       kV = [11043],
+       iV = "f312",
+       lV = "M33.5 220.3c-12.7 22.2-12.7 49.4 0 71.5l96.2 168.1c12.8 22.4 36.7 36.2 62.5 36.2l191.6 0c25.8 0 49.7-13.8 62.5-36.2l96.2-168.1c12.7-22.2 12.7-49.4 0-71.5L446.3 52.2C433.5 29.8 409.6 16 383.8 16L192.2 16c-25.8 0-49.7 13.8-62.5 36.2L33.5 220.3z";
+     GV.c = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [576, 512, kV, iV, lV]
+     }, GV.d = GV.c
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L760-L791` → after: `L117-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L117-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L117-L126) · [Before (L760-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/222.js#L760-L791)

```diff
-   12747: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       e: () => xk,
-       g: () => ck,
-       k: () => Jk,
-       n: () => Hk
-     });
-     var Qk = Gk(1905),
-       hk = Gk(1849);
-     const ck = "controllerInventoryCursorChanged",
-       xk = {
-         showing: !1,
-         kind: null,
-         holding: !1,
-         slotHasItem: !1,
-         pressHints: null,
- ... (16 more removed lines; see GitHub link above)
+   11505: (VV, GV) => {
+     var FV = "moon",
+       kV = [127769, 9214],
+       iV = "f186",
+       lV = "M256 0C114.6 0 0 114.6 0 256S114.6 512 256 512c68.8 0 131.3-27.2 177.3-71.4 7.3-7 9.4-17.9 5.3-27.1s-13.7-14.9-23.8-14.1c-4.9 .4-9.8 .6-14.8 .6-101.6 0-184-82.4-184-184 0-72.1 41.5-134.6 102.1-164.8 9.1-4.5 14.3-14.3 13.1-24.4S322.6 8.5 312.7 6.3C294.4 2.2 275.4 0 256 … [truncated]
+     GV.e = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [512, 512, kV, iV, lV]
+     }, GV.i = GV.e
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L793-L827` → after: `L128-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L128-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L128-L137) · [Before (L793-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/222.js#L793-L827)

```diff
-   12740: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => Mk,
-       g: () => Hk,
-       k: () => Jk,
-       m: () => xk,
-       p: () => ck,
-       r: () => Zk,
-       t: () => jk
-     });
-     let Qk = null;
-     const hk = new Set,
-       ck = kk => (Qk = kk, () => {
-         if (Qk === kk) {
-           Qk = null;
-           for (const kk of hk) kk()
- ... (19 more removed lines; see GitHub link above)
+   11588: (VV, GV) => {
+     var FV = "person-military-pointing",
+       kV = [],
+       iV = "e54a",
+       lV = "M214.9 14.1C202 15.2 192 26 192 39 192 52.8 203.2 64 217 64l151 0c8.8 0 16-7.2 16-16l0-30.6C384 8 376 .7 366.7 1.4L214.9 14.1zM208 112c0 44.2 35.8 80 80 80s80-35.8 80-80c0-5.5-.6-10.8-1.6-16L209.6 96c-1 5.2-1.6 10.5-1.6 16zM40 224c-22.1 0-40 17.9-40 40s17.9 40 40 40l1 … [truncated]
+     GV.c = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [512, 512, kV, iV, lV]
+     }, GV.f = GV.c
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L829-L832` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L139-L141) · [Before (L829-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/222.js#L829-L832)

```diff
-   12749: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => ck,
-       f: () => xk
+   10590: (VV, GV) => {
+     Object.defineProperty(GV, "__esModule", {
+       value: !0
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L834-L852` → after: `L143-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L143-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L143-L150) · [Before (L834-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/222.js#L834-L852)

```diff
-     var Qk = Gk(68);
-     const hk = new WeakMap,
-       ck = kk => {
-         var mk, Gk;
-         return null !== (mk = null === (Gk = hk.get(kk)) || void 0 === Gk ? void 0 : Gk.current) && void 0 !== mk ? mk : null
-       },
-       xk = (kk, mk) => {
-         const Gk = (0, Qk.useRef)(mk);
-         Gk.current = mk;
-         const ck = (0, Qk.useRef)(null);
-         (0, Qk.useEffect)((() => {
-           const mk = kk.current,
-             Qk = ck.current;
-           mk !== Qk && (Qk && hk.get(Qk) === Gk && hk.delete(Qk), ck.current = mk, mk && hk.set(mk, Gk))
-         })), (0, Qk.useEffect)((() => () => {
-           const kk = ck.current;
- ... (3 more removed lines; see GitHub link above)
+     var FV = "plus",
+       kV = [10133, 61543, "add"],
+       iV = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
+     GV.definition = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [448, 512, kV, "2b", iV]
+     }, GV.faPlus = GV.definition, GV.prefix = "fas", GV.iconName = FV, GV.width = 448, GV.height = 512, GV.ligatures = kV, GV.unicode = "2b", GV.svgPathData = iV, GV.aliases = kV
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L854-L870` → after: `L152-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L152-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L152-L161) · [Before (L854-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/222.js#L854-L870)

```diff
-   12936: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => xk,
-       h: () => Jk,
-       k: () => Hk
-     });
-     Gk(27);
-     var Qk = Gk(2573),
-       hk = Gk(1849),
-       ck = Gk(1830);
-     const xk = kk => {
-         var mk, Gk;
-         return (0, ck.j)() && null !== (mk = null === (Gk = (0, hk.f)()) || void 0 === Gk ? void 0 : Gk.getGlyphForNoaAction(kk)) && void 0 !== mk ? mk : null
-       },
-       Hk = "controllerGlyph:",
-       Jk = kk => kk.startsWith(Hk);
- ... (1 more removed lines; see GitHub link above)
+   11773: (VV, GV) => {
+     var FV = "snowflake",
+       kV = [10052, 10054],
+       iV = "f2dc",
+       lV = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
+     GV.e = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [512, 512, kV, iV, lV]
+     }, GV.f = GV.e
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L872-L931` → after: `L163-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L163-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L163-L172) · [Before (L872-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/222.js#L872-L931)

```diff
-   12206: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       c: () => xk,
-       d: () => Jk,
-       e: () => ck
-     });
-     const Qk = (kk, mk) => {
-         var Gk, Qk;
-         return null !== (Gk = kk && (null === (Qk = Object.getOwnPropertyDescriptor(kk, mk)) || void 0 === Qk ? void 0 : Qk.get)) && void 0 !== Gk ? Gk : null
-       },
-       hk = kk => {
-         const mk = kk.vendorName;
-         return "string" === typeof mk ? mk : void 0
-       },
-       ck = kk => {
-         const mk = kk;
- ... (44 more removed lines; see GitHub link above)
+   41575: (VV, GV) => {
+     var FV = "spade",
+       kV = [9824],
+       iV = "f2f4",
+       lV = "M220.6 14.9C230.1 5.3 243 0 256.5 0s26.4 5.3 35.9 14.9L475 197.5c50 50 50 131 0 181s-131 50-181 0l-5.5-5.5 0 75 32 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-128 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l32 0 0-75-5.5 5.5c-50 50-131 50-181 0s-50-131 0-181L220.6 14.9z";
+     GV.b = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [512, 512, kV, iV, lV]
+     }, GV.f = GV.b
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L933-L974` → after: `L174-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L174-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L174-L183) · [Before (L933-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/222.js#L933-L974)

```diff
-   12203: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => xk,
-       e: () => Qk,
-       h: () => ck,
-       j: () => hk
-     });
-     const Qk = {
-         min: .1,
-         max: .3
-       },
-       hk = 1e3,
-       ck = 100;
-     class xk {
-       constructor() {
-         this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
- ... (26 more removed lines; see GitHub link above)
+   11783: (VV, GV) => {
+     var FV = "sparkle",
+       kV = [],
+       iV = "e5d6",
+       lV = "M278.5 15.6C275 6.2 266 0 256 0s-19 6.2-22.5 15.6L174.2 174.2 15.6 233.5C6.2 237 0 246 0 256s6.2 19 15.6 22.5l158.6 59.4 59.4 158.6C237 505.8 246 512 256 512s19-6.2 22.5-15.6l59.4-158.6 158.6-59.4C505.8 275 512 266 512 256s-6.2-19-15.6-22.5L337.8 174.2 278.5 15.6z";
+     GV.d = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [512, 512, kV, iV, lV]
+     }, GV.e = GV.d
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L976-L1014` → after: `L185-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L185-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L185-L194) · [Before (L976-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/222.js#L976-L1014)

```diff
-   12208: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       b: () => hk
-     });
-     const Qk = kk => ({
-         pressed: kk,
-         value: kk ? 1 : 0
-       }),
-       hk = kk => {
-         const mk = mk => {
-             var Gk;
-             return null !== (Gk = kk.buttons[mk]) && void 0 !== Gk ? Gk : Qk(!1)
-           },
-           Gk = mk => {
-             var Gk;
-             return null !== (Gk = kk.axes[mk]) && void 0 !== Gk ? Gk : 0
- ... (23 more removed lines; see GitHub link above)
+   41579: (VV, GV) => {
+     var FV = "square",
+       kV = [9632, 9723, 9724, 61590],
+       iV = "f0c8",
+       lV = "M64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32z";
+     GV.e = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [448, 512, kV, iV, lV]
+     }, GV.i = GV.e
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L1016-L1035` → after: `L196-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L196-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L196-L205) · [Before (L1016-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/222.js#L1016-L1035)

```diff
-   12884: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => hk,
-       h: () => xk,
-       k: () => ck,
-       n: () => Qk,
-       p: () => Hk,
-       q: () => dk,
-       u: () => Zk
-     });
-     const Qk = "controllerActionWheelOpen",
-       hk = "controllerActionWheelAim",
-       ck = "controllerActionWheelCommit",
-       xk = "controllerActionWheelClose",
-       Hk = "controllerActionWheelPick";
-     let Jk = !1;
- ... (4 more removed lines; see GitHub link above)
+   11797: (VV, GV) => {
+     var FV = "star",
+       kV = [11088, 61446],
+       iV = "f005",
+       lV = "M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 1 … [truncated]
+     GV.d = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [576, 512, kV, iV, lV]
+     }, GV.e = GV.d
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L1037-L1046` → after: `L207-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L207-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L207-L215) · [Before (L1037-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/222.js#L1037-L1046)

```diff
-   12880: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => ck,
-       g: () => hk
-     });
-     let Qk = 0;
-     const hk = () => {
-         Qk++
-       },
-       ck = () => Qk
+   41584: (VV, GV) => {
+     var FV = [9728],
+       kV = "f185",
+       iV = "M288-32c8.4 0 16.3 4.4 20.6 11.7L364.1 72.3 468.9 46c8.2-2 16.9 .4 22.8 6.3S500 67 498 75.1l-26.3 104.7 92.7 55.5c7.2 4.3 11.7 12.2 11.7 20.6s-4.4 16.3-11.7 20.6L471.7 332.1 498 436.8c2 8.2-.4 16.9-6.3 22.8S477 468 468.9 466l-104.7-26.3-55.5 92.7c-4.3 7.2-12.2 11.7-20 … [truncated]
+     GV.c = {
+       prefix: "fas",
+       iconName: "sun",
+       icon: [576, 512, FV, kV, iV]
+     }, GV.g = GV.c
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L1048-L1065` → after: `L217-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L217-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L217-L226) · [Before (L1048-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/222.js#L1048-L1065)

```diff
-   12764: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       e: () => Jk,
-       h: () => hk,
-       i: () => xk,
-       m: () => ck,
-       n: () => Qk,
-       r: () => dk
-     });
-     const Qk = "controllerQuickChatWheelOpen",
-       hk = "controllerQuickChatWheelAim",
-       ck = "controllerQuickChatWheelCommit",
-       xk = "controllerQuickChatWheelClose";
-     let Hk = !1;
-     const Jk = () => Hk,
-       dk = kk => {
- ... (2 more removed lines; see GitHub link above)
+   41590: (VV, GV) => {
+     var FV = "triangle",
+       kV = [9650],
+       iV = "f2ec",
+       lV = "M291.2 21C284.2 8.1 270.7 0 256 0s-28.2 8.1-35.2 21L4.8 421c-6.7 12.4-6.4 27.4 .8 39.5S25.9 480 40 480l432 0c14.1 0 27.1-7.4 34.4-19.5s7.5-27.1 .8-39.5L291.2 21z";
+     GV.e = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [512, 512, kV, iV, lV]
+     }, GV.i = GV.e
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L1067-L1078` → after: `L228-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L228-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L228-L237) · [Before (L1067-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/222.js#L1067-L1078)

```diff
-   12923: (kk, mk, Gk) => {
-     function Qk(kk, mk) {
-       return 0 === kk.length ? 0 : kk[Math.min(kk.length - 1, Math.floor(mk * kk.length))]
-     }
- 
-     function hk(kk) {
-       return kk.toFixed(1)
-     }
-     Gk.d(mk, {
-       c: () => hk,
-       d: () => Qk
-     })
+   11903: (VV, GV) => {
+     var FV = "trophy",
+       kV = [127942],
+       iV = "f091",
+       lV = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
+     GV.d = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [512, 512, kV, iV, lV]
+     }, GV.f = GV.d
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L1080-L1237` → after: `L239-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L239-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L239-L248) · [Before (L1080-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/222.js#L1080-L1237)

```diff
-   12910: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       C: () => lk,
-       F: () => pk,
-       I: () => ek,
-       M: () => Sk,
-       O: () => nk,
-       b: () => Uk,
-       d: () => Xk,
-       h: () => qk,
-       l: () => Ek,
-       o: () => gk,
-       r: () => Dk,
-       v: () => wk,
-       y: () => Lk
-     });
- ... (142 more removed lines; see GitHub link above)
+   11929: (VV, GV) => {
+     var FV = "user",
+       kV = [128100, 62144, 62470, "user-alt", "user-large"],
+       iV = "f007",
+       lV = "M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z";
+     GV.d = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [448, 512, kV, iV, lV]
+     }, GV.f = GV.d
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L1239-L1241` → after: `L250-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L250-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L250-L252) · [Before (L1239-L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/222.js#L1239-L1241)

```diff
-   12899: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       e: () => Uk
+   12049: (VV, GV) => {
+     Object.defineProperty(GV, "__esModule", {
+       value: !0
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L1243-L1323` → after: `L254-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L254-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L254-L262) · [Before (L1243-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/222.js#L1243-L1323)

```diff
-     var Qk = Gk(1542),
-       hk = Gk(2308),
-       ck = Gk(12206),
-       xk = Gk(1852),
-       Hk = Gk(12203),
-       Jk = Gk(1865),
-       dk = Gk(12208),
-       Zk = Gk(1181);
-     const jk = 2e3,
-       Mk = 300,
-       nk = .25,
-       ek = ["keydown", "keyup", "pointerdown", "pointerup", "pointercancel", "touchstart", "wheel"],
-       Xk = ["pointermove", "touchmove"];
- 
-     function Uk() {
-       let kk = performance.now();
- ... (65 more removed lines; see GitHub link above)
+     var FV = "wifi",
+       kV = ["wifi-3", "wifi-strong"],
+       iV = "f1eb",
+       lV = "M288 96c-90.9 0-173.2 36-233.7 94.6-12.7 12.3-33 12-45.2-.7s-12-33 .7-45.2C81.7 74.9 179.9 32 288 32S494.3 74.9 566.3 144.7c12.7 12.3 13 32.6 .7 45.2s-32.6 13-45.2 .7C461.2 132 378.9 96 288 96zM240 432a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM168 326.2c-11.7 13.3-31.9 14.5 … [truncated]
+     GV.definition = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [576, 512, kV, iV, lV]
+     }, GV.faWifi = GV.definition, GV.prefix = "fas", GV.iconName = FV, GV.width = 576, GV.height = 512, GV.ligatures = kV, GV.unicode = iV, GV.svgPathData = lV, GV.aliases = kV
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L1325-L1344` → after: `L264-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L264-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L264-L273) · [Before (L1325-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/222.js#L1325-L1344)

```diff
-   12837: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       b: () => xk
-     });
-     var Qk = Gk(12840),
-       hk = Gk(745),
-       ck = Gk(822);
- 
-     function xk(kk) {
-       var mk, Gk;
-       if ((0, hk.F)(kk)) return !0;
-       const xk = null !== (mk = null === (Gk = ck.siteUsedData[ck.siteUsed]) || void 0 === Gk ? void 0 : Gk.adConfig.showRewardedAds) && void 0 !== mk && mk;
-       for (const hk in kk) {
-         const mk = kk[hk];
-         if (null !== mk && void 0 !== mk && mk.items)
-           for (const kk in mk.items)
- ... (4 more removed lines; see GitHub link above)
+   12068: (VV, GV) => {
+     var FV = "wrench",
+       kV = [128295],
+       iV = "f0ad",
+       lV = "M509.4 98.6c7.6-7.6 20.3-5.7 24.1 4.3 6.8 17.7 10.5 37 10.5 57.1 0 88.4-71.6 160-160 160-17.5 0-34.4-2.8-50.2-8L146.9 498.9c-28.1 28.1-73.7 28.1-101.8 0s-28.1-73.7 0-101.8L232 210.2c-5.2-15.8-8-32.6-8-50.2 0-88.4 71.6-160 160-160 20.1 0 39.4 3.7 57.1 10.5 10 3.8 11.8  … [truncated]
+     GV.d = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [576, 512, kV, iV, lV]
+     }, GV.f = GV.d
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L1346` → after: `L275-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L275-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L275-L282) · [Before (L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/222.js#L1346)

```diff
-   12928: () => {}
+   12082: (VV, GV, FV) => {
+     var kV = FV(10735);
+     GV.e = {
+       prefix: kV.prefix,
+       iconName: kV.iconName,
+       icon: [kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData]
+     }, GV.h = GV.e, kV.prefix, kV.iconName, kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData, kV.aliases
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/223.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/223.js` (63 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L4)

```diff
-   42350: (kk, mk, Gk) => {
+   12899: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L6-L8) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L6-L8)

```diff
-       e: () => Uk,
-       g: () => lk,
-       i: () => nk,
+       c: () => gV,
+       d: () => RV,
+       f: () => eV,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L10-L12` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L10-L11) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L10-L12)

```diff
-       l: () => Mk,
-       o: () => pk,
-       q: () => gk
+       m: () => LV,
+       p: () => MV
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L14-L22` → after: `L13-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L13-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L13-L21) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L14-L22)

```diff
-     var Qk = Gk(39111),
-       hk = Gk(4287),
-       ck = Gk(4290),
-       xk = Gk(12767),
-       Hk = Gk(1905),
-       Jk = Gk(6615),
-       dk = Gk(68),
-       Zk = Gk(87),
-       jk = Gk(1322);
+     FV(76);
+     var kV = FV(1414),
+       iV = FV.n(kV),
+       lV = FV(799),
+       fV = FV(3319),
+       KV = FV(1565),
+       yV = FV(5029),
+       IV = FV(12907),
+       dV = FV(1444);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L24-L28` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L23-L24) · [Before (L24-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L24-L28)

```diff
-     function Mk() {
-       var kk;
-       return (0, Hk.k)(hk.f, (0, hk.D)()), (0, jk.jsx)(jk.Fragment, {
-         children: null === (kk = (0, hk.D)()) || void 0 === kk ? void 0 : kk.content
-       })
+     function XV(VV) {
+       return (0, IV.q)(VV, lV.j, IV.g, IV.i, IV.j)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L32-L38` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L28-L29) · [Before (L32-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L32-L38)

```diff
-       var mk;
-       let {
-         show: Gk
-       } = kk;
-       (0, Hk.k)(hk.f, (0, hk.D)());
-       const Jk = null === (mk = (0, hk.D)()) || void 0 === mk ? void 0 : mk.menu;
-       return (0, dk.useEffect)((() => {
+       const GV = [];
+       for (let kV = 0; kV < lV.j; kV++) {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L40-L45` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L31-L33) · [Before (L40-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L40-L45)

```diff
-         Gk || (null === Jk || void 0 === Jk || null === (kk = Jk.onClose) || void 0 === kk || kk.call(Jk), (0, ck.p)())
-       }), [Gk, Jk]), (0, dk.useEffect)((() => Gk ? (0, xk.g)(ck.y, ck.e) : void 0), [Gk]), (0, jk.jsx)(Qk.d, {
-         showing: Gk,
-         globallyUniqueKey: "clientGameMenu",
-         children: null === Jk || void 0 === Jk ? void 0 : Jk.content
-       })
+         GV.push(null !== (FV = VV[kV]) && void 0 !== FV ? FV : null)
+       }
+       return GV
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L50-L51` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L37) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L50-L51)

```diff
-       let mk = ek.get(kk);
-       return mk || (mk = new Jk.e, ek.set(kk, mk)), mk
+       return VV.findIndex((VV => null !== VV))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L56` → after: `L42-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L42-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L42-L45) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L56)

```diff
-         placement: mk = "bottom"
+         closed: GV,
+         closedDrawing: FV,
+         closedHighlight: kV,
+         pad: lV = !1
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L58-L64` → after: `L47-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L47-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L47-L51) · [Before (L58-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L58-L64)

```diff
-       const Gk = (0, dk.useRef)(null);
-       return (0, dk.useLayoutEffect)((() => Xk(mk).claim(Gk.current)), [mk]), (0, jk.jsx)("div", {
-         ref: Gk,
-         id: `clientGameHud-${mk}`,
-         style: {
-           display: "contents"
-         }
+       return iV()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
+         EmoteWheelOverlayPad: lV,
+         EmoteWheelOverlayClosed: GV,
+         EmoteWheelOverlayClosedDrawing: GV && FV,
+         EmoteWheelOverlayClosedHighlight: GV && kV
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L69` → after: `L56-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L56-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L56-L64) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L69)

```diff
-       return (0, Jk.i)(Xk(kk))
+       return VV.flatMap((VV => {
+         const GV = null !== VV ? (0, yV.g)("emote", VV) : null;
+         return null !== GV ? [GV] : []
+       }))
+     }
+ 
+     function eV(VV, GV, FV) {
+       const kV = null !== GV ? VV[GV] : null;
+       return null !== kV ? (0, fV.i)(kV).displayName : FV("emotes:pickEmote")
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L74-L75` → after: `L69-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L69-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L69-L72) · [Before (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L74-L75)

```diff
-         children: mk,
-         placement: Gk = "bottom"
+         slots: GV,
+         highlightedSlotIdx: FV,
+         centreLabel: kV,
+         onSelect: MV
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L77-L78` → after: `L74-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L74-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L74-L130) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L77-L78)

```diff
-       const Qk = gk(Gk);
-       return Qk ? (0, Zk.createPortal)(mk, Qk) : null
+       const {
+         t: LV
+       } = (0, KV.D)();
+       return (0, dV.jsxs)("div", {
+         className: "EmoteWheel",
+         style: {
+           width: 2 * IV.p + "rem",
+           height: 2 * IV.p + "rem"
+         },
+         children: [(0, dV.jsxs)("svg", {
+           className: "EmoteWheelSvg",
+           viewBox: `0 0 ${IV.l} ${IV.l}`,
+           children: [GV.map(((VV, GV) => (0, dV.jsx)("path", {
+             d: XV(GV),
+             className: iV()("EmoteWheelWedge", {
+               EmoteWheelWedgeHighlighted: GV === FV,
+ ... (41 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L80` → after: `L132-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L132-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L132-L161) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L80)

```diff
-     const pk = new Jk.e;
+   },
+   12894: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => BV,
+       c: () => cV,
+       d: () => pV
+     });
+     var kV = FV(76),
+       iV = FV(7008),
+       lV = FV(1472),
+       fV = FV(1966),
+       KV = FV(27),
+       yV = FV(6432),
+       IV = FV(3319),
+       dV = FV(799),
+       XV = FV(2645),
+ ... (14 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L83` → after: `L164-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L164-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L164-L302) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L83)

```diff
-       const kk = (0, Jk.i)(pk);
+       return null !== TV
+     }
+ 
+     function pV() {
+       return "pad" === TV
+     }
+ 
+     function aV() {
+       return "inGame" === jV.e.get("gameState") && !(0, RV.n)()
+     }
+     const BV = (0, kV.memo)((function() {
+       const {
+         t: VV
+       } = (0, LV.D)(), {
+         userContext: GV
+       } = (0, lV.e)(), [FV, jV] = (0, kV.useState)(null), [pV, BV] = (0, kV.useState)(null), mV = (0, kV.useRef)(null), DV = (0, kV.useCallback)((VV => {
+ ... (123 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L85-L87` → after: `L304-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L304-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L304-L313) · [Before (L85-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L85-L87)

```diff
-         className: "ClientGameTopCentre",
-         style: null === kk ? void 0 : {
-           "--top-hud-floor": `${kk}px`
+         ref: EV,
+         className: (0, eV.j)({
+           closed: hV,
+           closedDrawing: vV,
+           closedHighlight: null !== SV,
+           pad: "pad" === FV
+         }),
+         "aria-hidden": !!hV || void 0,
+         onMouseDown: hV ? void 0 : VV => {
+           VV.target === VV.currentTarget && NV()
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L89-L91` → after: `L315-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L315-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L315-L322) · [Before (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L89-L91)

```diff
-         children: (0, jk.jsx)(Uk, {
-           placement: "topCentre"
-         })
+         children: (0, AV.jsx)(eV.c, {
+           slots: ZV,
+           highlightedSlotIdx: VG,
+           centreLabel: GG,
+           onSelect: hV ? void 0 : VV => {
+             NV(), zV(VV)
+           }
+         }, PV)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L93` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L324) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L93)

```diff
-     }
+     }))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L95` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L326) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L95)

```diff
-   39111: (kk, mk, Gk) => {
+   12846: (VV, GV, FV) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L97` → after: `L328-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L328-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L328-L329) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L97)

```diff
-       d: () => ck
+       d: () => fV,
+       f: () => lV
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L99-L100` → after: `L331-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L331-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L331-L340) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L99-L100)

```diff
-     var Qk = Gk(6957),
-       hk = Gk(6946);
+     var kV = FV(2626);
+     const iV = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
+       lV = VV => "string" === typeof VV.icon && "" !== VV.icon && "string" === typeof VV.keycode && iV.test(VV.keycode),
+       fV = VV => "Space" === VV ? "_" : kV.h[VV]
+   },
+   12912: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => iV
+     });
+     var kV = FV(21);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L102-L111` → after: `L342-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L342-L343) · [Before (L102-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L102-L111)

```diff
-     function ck(kk) {
-       let {
-         children: mk,
-         showing: Gk,
-         globallyUniqueKey: ck,
-         alwaysMountChildren: xk = !1,
-         doGameplayStartStopOnShow: Hk = !0,
-         keepsMovement: Jk = !1
-       } = kk;
-       return (0, hk.e)(!0, Gk, ck, Jk), (0, Qk.b)(Hk, Gk), Gk || xk ? mk : null
+     function iV() {
+       return !kV.e.get("isTouchScreen") && null !== document.pointerLockElement
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L114` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L346) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L114)

```diff
-   13034: (kk, mk, Gk) => {
+   12934: (VV, GV, FV) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L116-L124` → after: `L348-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L348-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L348-L349) · [Before (L116-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L116-L124)

```diff
-       A: () => Mk,
-       C: () => Xk,
-       E: () => Pk,
-       I: () => Lk,
-       K: () => ik,
-       N: () => Uk,
-       O: () => Sk,
-       S: () => ek,
-       e: () => Rk,
+       b: () => XV,
+       d: () => RV,
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L126` → after: `L351-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L351-L352) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L126)

```diff
-       j: () => nk,
+       g: () => wV,
+       h: () => eV,
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L128-L132` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L354) · [Before (L128-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L128-L132)

```diff
-       o: () => qk,
-       s: () => Zk,
-       t: () => Jk,
-       v: () => dk,
-       y: () => jk
+       p: () => gV
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L134-L136` → after: `L356-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L356-L357) · [Before (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L134-L136)

```diff
-     var Qk = Gk(68),
-       hk = Gk(5009),
-       ck = Gk(4408),
+     var kV = FV(76),
+       iV = FV(4307),
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L138-L144` → after: `L359-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L359-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L359-L366) · [Before (L138-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L138-L144)

```diff
-       Hk = Gk(6603);
-     const Jk = 8,
-       dk = "InGameHeaderContainer",
-       Zk = "TopLeftStack",
-       jk = `.${dk}, .${Zk}`,
-       Mk = "TopRightElements",
-       nk = "--InGameHeaderRowsHeight";
+       fV = FV(21),
+       KV = FV(12943),
+       yV = FV(12930),
+       IV = FV(971),
+       dV = FV(5006);
+     const XV = 2e3,
+       MV = 2,
+       LV = 8;
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L146-L149` → after: `L368-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L368-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L368-L374) · [Before (L146-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L146-L149)

```diff
-     function ek(kk, mk, Gk) {
-       const Qk = new ResizeObserver((() => {
-         const Qk = `${kk.offsetHeight}px`;
-         mk.style.getPropertyValue(Gk) !== Qk && mk.style.setProperty(Gk, Qk)
+     function jV(VV, GV) {
+       let {
+         lowPriority: FV = !1
+       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const kV = VV.map((VV => {
+         const GV = new Image;
+         return FV && (GV.fetchPriority = "low"), GV.src = VV, GV.decode().catch((() => {}))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L151-L153` → after: `L376-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L376-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L376-L383) · [Before (L151-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L151-L153)

```diff
-       return Qk.observe(kk), () => {
-         Qk.disconnect(), mk.style.removeProperty(Gk)
-       }
+       return new Promise((VV => {
+         const FV = setTimeout((() => {
+           VV("timed out")
+         }), GV);
+         Promise.all(kV).then((() => {
+           clearTimeout(FV), VV("decoded")
+         }))
+       }))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L158-L188` → after: `L387-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L387-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L387-L394) · [Before (L158-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L158-L188)

```diff
-       const [mk] = (0, hk.d)(), [Gk, ck] = (0, Qk.useState)(!1);
-       return (0, Qk.useLayoutEffect)((() => {
-         if (!kk) return;
-         const mk = document.querySelector(jk),
-           Gk = document.querySelector(`.${Mk}`),
-           Qk = () => {
-             const Qk = kk.getBoundingClientRect(),
-               hk = mk ? mk.getBoundingClientRect().right : 0,
-               xk = Gk ? Gk.getBoundingClientRect().left : window.innerWidth,
-               Hk = Qk.left < hk + Jk,
-               dk = Qk.right > xk - Jk;
-             ck(Hk || dk)
-           };
-         Qk();
-         const hk = new ResizeObserver(Qk);
-         return hk.observe(kk), mk && hk.observe(mk), Gk && hk.observe(Gk), () => {
- ... (15 more removed lines; see GitHub link above)
+       let GV = 0,
+         FV = 0;
+       const kV = () => {
+         GV++, GV > MV ? VV() : FV = requestAnimationFrame(kV)
+       };
+       return FV = requestAnimationFrame(kV), () => {
+         cancelAnimationFrame(FV)
+       }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L191-L192` → after: `L397-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L397-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L397-L406) · [Before (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L191-L192)

```diff
-     function Lk(kk, mk) {
-       return Ik(kk).some((kk => Tk(kk, mk)))
+     function eV(VV) {
+       let GV = () => {};
+       const FV = () => {
+         GV = (0, IV.d)((GV => {
+           GV.timeRemaining() < LV ? FV() : VV()
+         }))
+       };
+       return FV(), () => {
+         GV()
+       }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L196` → after: `L410-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L410-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L410-L418) · [Before (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L196)

```diff
-       return Ik(kk).some((kk => {
+       let FV = () => {},
+         kV = null;
+       const iV = () => {
+         FV = VV((() => {
+           const VV = (0, dV.d)();
+           null !== VV ? (kV = VV, GV(VV)) : FV = (0, dV.q)(iV)
+         }))
+       };
+       return iV(), () => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L198-L203` → after: `L420-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L420-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L420-L421) · [Before (L198-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L198-L203)

```diff
-         return kk.getBoundingClientRect().bottom > mk.top && 0 !== (null === (Gk = kk.closest(`.${Hk.i}-exit`)) || void 0 === Gk ? void 0 : Gk.getBoundingClientRect().height) && Tk(kk, mk)
-       }))
-     }
- 
-     function Ik(kk) {
-       return Array.from(kk.querySelectorAll(`:scope > .${Hk.i} .NotificationToast`))
+         FV(), null === (VV = kV) || void 0 === VV || VV()
+       }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L207-L235` → after: `L425-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L425-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L425-L432) · [Before (L207-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L207-L235)

```diff
-       const Gk = kk.getBoundingClientRect(),
-         Qk = new DOMMatrixReadOnly(getComputedStyle(kk).transform).m41;
-       return Gk.width > 0 && mk.left < Gk.right - Qk + Jk && mk.right > Gk.left - Qk - Jk
-     }
-     const vk = {
-       top: null,
-       bottom: null,
-       belowToasts: null
-     };
- 
-     function Sk(kk) {
-       let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk,
-         Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         hk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const [Hk, dk] = (0, Qk.useState)(vk), Zk = (0, Qk.useRef)(null);
-       return (0, Qk.useLayoutEffect)((() => {
- ... (13 more removed lines; see GitHub link above)
+       return gV((GV => function(VV, GV) {
+         let FV, kV = !1,
+           iV = () => {};
+         const lV = () => {
+           if (kV) return;
+           const fV = VV.pollMsUntilIdle();
+           fV > 0 ? FV = setTimeout(lV, fV) : iV = (0, IV.d)((FV => {
+             kV || (FV.timeRemaining() < LV || VV.pollMsUntilIdle() > 0 ? lV() : GV())
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L239-L275` → after: `L441-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L441-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L441-L509) · [Before (L239-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L239-L275)

```diff
-         function nk(kk) {
-           var Gk, Qk;
-           const hk = null !== (Gk = null === mk || void 0 === mk || null === (Qk = mk.offsetParent) || void 0 === Qk ? void 0 : Qk.getBoundingClientRect().top) && void 0 !== Gk ? Gk : 0;
-           return Math.ceil(kk + Jk / 2) - Math.round(hk)
-         }
- 
-         function ek() {
-           var mk;
-           const ck = kk.getBoundingClientRect(),
-             xk = Math.ceil(ck.bottom),
-             dk = function() {
-               var kk, mk;
-               const Gk = lk.map((kk => document.querySelector(kk))).filter((kk => null !== kk));
-               jk = hk ? document.querySelector(qk) : null;
-               const ck = null === (kk = jk) || void 0 === kk ? void 0 : kk.closest(pk),
-                 xk = null === (mk = jk) || void 0 === mk ? void 0 : mk.closest(`.${Xk}`);
- ... (21 more removed lines; see GitHub link above)
+     function wV(VV, GV) {
+       let {
+         drawsOnShow: FV = !1,
+         keepsWatching: IV = !1
+       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const dV = FV || IV,
+         XV = (0, iV.k)(),
+         [MV, LV] = (0, kV.useState)((() => XV.shown || !dV && fV.e.get("isAppSkipped"))),
+         [jV, eV] = (0, kV.useState)(!1);
+       return (0, kV.useEffect)((() => {
+         if (MV) return;
+         let FV, kV = !1,
+           iV = () => {},
+           jV = performance.now(),
+           gV = () => {},
+           wV = !dV,
+ ... (53 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L277-L280` → after: `L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L511) · [Before (L277-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L277-L280)

```diff
-       }), [kk, mk, Gk, hk]), (0, Qk.useLayoutEffect)((() => {
-         var kk;
-         null === (kk = Zk.current) || void 0 === kk || kk.call(Zk)
-       }), [Hk.top, Hk.belowToasts]), Hk
+       }), []), !MV && !jV
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L283` → after: `L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L514) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L283)

```diff
-   42359: (kk, mk, Gk) => {
+   12907: (VV, GV, FV) => {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L285` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L516) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L285)

```diff
-       c: () => xk,
+       D: () => LV,
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L287` → after: `L518-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L518-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L518-L527) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L287)

```diff
-       g: () => ck
+       g: () => KV,
+       i: () => IV,
+       j: () => yV,
+       l: () => fV,
+       o: () => iV,
+       p: () => kV,
+       q: () => jV,
+       t: () => XV,
+       v: () => dV,
+       z: () => MV
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L289-L297` → after: `L529-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L529-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L529-L567) · [Before (L289-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L289-L297)

```diff
-     var Qk = Gk(68);
- 
-     function hk(kk) {
-       return Hk(kk, Jk)
-     }
- 
-     function ck(kk) {
-       return Hk(kk, dk)
-     }
+     const kV = 14,
+       iV = 6,
+       lV = (kV + iV) / 2,
+       fV = 200,
+       KV = fV / 2,
+       yV = fV / 2 - 1,
+       IV = iV / kV * (fV / 2),
+       dV = (VV, GV) => -Math.PI / 2 + 2 * VV * Math.PI / GV,
+       XV = (VV, GV, FV) => {
+         const kV = 2 * Math.PI / FV;
+         return (Math.round((Math.atan2(GV, VV) + Math.PI / 2) / kV) % FV + FV) % FV
+       },
+       MV = .5,
+       LV = (VV, GV, FV) => Math.hypot(VV.x, VV.y) < MV ? FV : XV(VV.x, VV.y, GV),
+       jV = (VV, GV, FV, kV, iV) => {
+         const lV = Math.PI / GV,
+ ... (23 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L299-L300` → after: `L569-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L569-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L569-L571) · [Before (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L299-L300)

```diff
-     function xk(kk) {
-       return `${Math.floor(kk/60)}:${String(kk%60).padStart(2,"0")}`
+     function LV() {
+       const VV = (0, dV.n)("wheelClosedDraw");
+       return "zero" === VV || "off" === VV ? VV : "nearZero"
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L304` → after: `L575-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L575-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L575-L587) · [Before (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L304)

```diff
-       const [, Gk] = (0, Qk.useState)(null);
+       const [FV, dV] = (0, kV.useState)(!1), [jV, RV] = (0, kV.useState)(!1), [eV, gV] = (0, kV.useState)(null), [YV, wV] = (0, kV.useState)(0), oV = (0, kV.useRef)(null), OV = (0, kV.useRef)(VV);
+       OV.current = VV;
+       const tV = (0, kV.useRef)(GV);
+       tV.current = GV;
+       const qV = (0, kV.useRef)(!1),
+         AV = (0, kV.useCallback)((() => {
+           qV.current && (qV.current = !1, (0, IV.j)(OV.current))
+         }), []);
+       (0, kV.useEffect)((() => AV), [AV]);
+       const TV = (0, kV.useCallback)((VV => {
+         const GV = oV.current;
+         qV.current = !0, (0, IV.r)(VV, OV.current, null !== GV), null !== GV && (GV(), wV((VV => VV + 1))), dV(!0)
+       }), []);
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L306-L311` → after: `L589-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L589-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L589-L637) · [Before (L306-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L306-L311)

```diff
-         if (0 === kk) return;
-         const Qk = window.setInterval((() => {
-           const Qk = mk(kk);
-           Gk((mk => (null === mk || void 0 === mk ? void 0 : mk.endsAt) === kk && mk.value === Qk ? mk : {
-             endsAt: kk,
-             value: Qk
+         const VV = LV();
+         if ("off" === VV) return void(0, IV.i)();
+         const GV = "nearZero" === VV,
+           FV = GV ? "closed draw" : "closed raster at opacity 0",
+           kV = (0, lV.d)(),
+           jV = performance.now();
+         let eV, YV = !1,
+           wV = () => {},
+           qV = () => {};
+         const AV = () => {
+             wV(), qV(), clearTimeout(eV)
+           },
+           TV = VV => {
+             YV = !0, kV.stop(), (0, IV.m)(VV, performance.now() - jV, GV ? .004 : 0)
+           },
+           cV = VV => {
+ ... (33 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L313-L315` → after: `L639-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L639-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L639-L640) · [Before (L313-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L313-L315)

```diff
-         }), 250);
-         return () => {
-           window.clearInterval(Qk)
+         })), () => {
+           YV = !0, AV(), kV.stop(), oV.current = null
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L317-L321` → after: `L642-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L642-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L642-L649) · [Before (L317-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L317-L321)

```diff
-       }), [kk, mk]), mk(kk)
-     }
- 
-     function Jk(kk) {
-       return (kk - performance.now()) / 1e3
+       }), []), {
+         keptInPlace: FV,
+         closedDrawing: jV,
+         closedHighlightSlotIdx: eV,
+         faceKey: YV,
+         noteOpen: TV,
+         noteClose: AV
+       }
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L324-L325` → after: `L660-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L660-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L660-L665) · [Before (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L324-L325)

```diff
-     function dk(kk) {
-       return Math.max(0, Math.ceil(Jk(kk)))
+     function fV() {
+       const VV = (0, lV.l)("shopInfo"),
+         [, GV] = (0, kV.useState)((() => (0, iV.b)(VV)));
+       return (0, lV.h)("shopInfo", (VV => {
+         GV((0, iV.b)(VV))
+       })), !(0, iV.b)(VV)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L328` → after: `L668-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L668-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L668-L712) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L328)

```diff
-   12767: (kk, mk, Gk) => {
+   12838: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => lV,
+       f: () => fV,
+       h: () => KV,
+       j: () => iV
+     });
+     var kV = FV(12846);
+     const iV = VV => {
+         const GV = [];
+         VV.holdingGun && GV.push({
+           kind: "reload"
+         }), VV.touchscreenActionButton && GV.push({
+           kind: "touchButton",
+           label: VV.touchscreenActionButton
+         });
+ ... (29 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L331` → after: `L715-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L715-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L715-L1019) · [Before (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L331)

```diff
-       g: () => hk
+       g: () => LV,
+       j: () => XV,
+       k: () => jV
+     });
+     var kV = FV(76),
+       iV = FV(27),
+       lV = FV(1966),
+       fV = FV(12838),
+       KV = FV(12854);
+     let yV = null;
+     const IV = () => yV,
+       dV = VV => {
+         (0, fV.h)(yV, VV) || (yV = VV, iV.i.wX(KV.e, yV))
+       },
+       XV = () => {
+         const [VV, GV] = (0, kV.useState)(IV);
+ ... (289 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L348` → after: `L1036-L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L1036-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L1036-L1068) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L348)

```diff
-   65289: (kk, mk, Gk) => {
+   12922: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => iV,
+       c: () => fV,
+       f: () => lV,
+       i: () => kV,
+       j: () => KV,
+       l: () => IV,
+       m: () => dV
+     });
+     const kV = "controllerActionWheelOpen",
+       iV = "controllerActionWheelAim",
+       lV = "controllerActionWheelCommit",
+       fV = "controllerActionWheelClose",
+       KV = "controllerActionWheelPick";
+     let yV = !1;
+ ... (17 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L351-L352` → after: `L1107-L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L1107-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L1107-L1114) · [Before (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L351-L352)

```diff
-       h: () => Hk,
-       j: () => hk
+       i: () => oV,
+       j: () => JV,
+       m: () => gV,
+       o: () => DV,
+       r: () => UV,
+       s: () => AV,
+       w: () => YV,
+       x: () => wV
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L354` → after: `L1116-L1160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L1116-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L1116-L1160) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L354)

```diff
-     const Qk = 1 / .6;
+     var kV = FV(27),
+       iV = FV(12947),
+       lV = FV(12951),
+       fV = FV(1754);
+     const KV = 40;
+     let yV = !1,
+       IV = null,
+       dV = null,
+       XV = 0;
+ 
+     function MV() {
+       let VV = 0;
+       return GV => {
+         VV >= KV || (VV++, (0, fV.l)("frame", `${GV} at ${(0,lV.b)(performance.now())} ms${VV===KV?" (last of these lines)":""}`))
+       }
+     }
+ ... (29 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L357-L360` → after: `L1163-L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L1163-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L1163-L1165) · [Before (L357-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L357-L360)

```diff
-       return {
-         at: kk,
-         colours: [mk, Gk],
-         alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
+       if ((0, fV.o)("frame")) {
+         const kV = "menu" === FV ? "for the menu's tiles" : "for a player present";
+         (0, fV.l)("frame", `chat effect prewarm drew ${VV} ${kV} after ${Math.round(GV)} ms, at ${(0,lV.b)(performance.now())} ms`)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L363-L365` → after: `L1168-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR1168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L1168-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L1168-L1175) · [Before (L363-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L363-L365)

```diff
-     const ck = {
-       kind: "smokePuff"
-     };
+ 
+     function gV(VV, GV, FV) {
+       (0, fV.o)("frame") && (0, fV.l)("frame", `emote wheel drawn closed (opacity ${FV}) ${VV} after ${Math.round(GV)} ms, at ${(0,lV.b)(performance.now())} ms`)
+     }
+ 
+     function YV(VV, GV, FV) {
+       (0, fV.o)("frame") && (0, fV.l)("frame", `join wait prewarm ${VV} ${GV} after ${Math.round(FV)} ms, at ${(0,lV.b)(performance.now())} ms`)
+     }
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L368-L385` → after: `L1178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L1178) · [Before (L368-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L368-L385)

```diff
-       const [
-         [mk, Gk, Qk],
-         [hk, ck, xk]
-       ] = kk.colours, [Hk, Jk] = "number" === typeof kk.alpha ? [kk.alpha, kk.alpha] : kk.alpha, dk = {
-         minColor: [mk, Gk, Qk, Hk],
-         maxColor: [hk, ck, xk, Jk]
-       }, Zk = [{
-         timeFraction: 0,
-         ...dk
-       }];
-       return kk.hold && Zk.push({
-         timeFraction: kk.hold,
-         ...dk
-       }), Zk.push({
-         timeFraction: 1,
-         minColor: [mk, Gk, Qk, 0],
- ... (2 more removed lines; see GitHub link above)
+       (0, fV.o)("frame") && (0, fV.l)("frame", `join wait prewarm off (${VV}), at ${(0,lV.b)(performance.now())} ms`)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L387-L446` → after: `L1180-L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L1180-L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L1180-L1213) · [Before (L387-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L387-L446)

```diff
-     class Hk {
-       constructor(kk, mk, Gk) {
-         this.style = kk, this.capacity = mk, this.half = Gk, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
-       }
-       emit(kk, mk, Gk) {
-         var Qk;
-         let hk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
-         if (Gk === this.lastFrame) return !1;
-         if (this.lastFrame = Gk, this.hidden) return !0;
-         this.particles && !this.particles.isLive() && this.dispose();
-         const ck = null !== (Qk = this.particles) && void 0 !== Qk ? Qk : this.make(kk, mk, Gk);
-         return ck && (ck.moveTo(mk, this.half), ck.emit(hk)), !0
-       }
-       make(kk, mk, Gk) {
-         if (Gk - this.failedFrame < this.retryFrames && Gk >= this.failedFrame) return null;
-         const hk = kk.createParticles(function(kk, mk) {
- ... (44 more removed lines; see GitHub link above)
+ 
+     function oV() {
+       (0, fV.o)("frame") && (0, fV.l)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,lV.b)(performance.now())} ms`)
+     }
+     const OV = 1e3,
+       tV = 5e3,
+       qV = {
+         watching: !1,
+         longestMs: 0,
+         frames: 0
+       };
+ 
+     function AV(VV) {
+       var GV;
+       qV.watching && (qV.frames++, qV.longestMs = Math.max(qV.longestMs, VV), null !== (GV = pV) && void 0 !== GV && GV.tailOver && CV())
+     }
+ ... (18 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L450` → after: `L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR1259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L1259) · [Before (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L450)

```diff
-   65842: (kk, mk, Gk) => {
+   12930: (VV, GV, FV) => {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L452` → after: `L1261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L1261) · [Before (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L452)

```diff
-       b: () => hk
+       d: () => eV
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L454-L503` → after: `L1263-L1341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR1263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L1263-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L1263-L1341) · [Before (L454-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L454-L503)

```diff
-     var Qk = Gk(110);
-     class hk {
-       constructor(kk, mk) {
-         this.api = kk, this.style = mk, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, Qk.isMobile)() ? mk.touch : mk.d … [truncated]
-         const {
-           half: Gk,
-           low: hk,
-           high: ck
-         } = mk.box;
-         this.boxHalfExtents = [Gk, (ck - hk) / 2, Gk]
-       }
-       onAfterRender(kk) {
-         let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         const Gk = performance.now(),
-           Qk = 0 === this.lastMs ? 0 : Math.min(Gk - this.lastMs, 250) / 1e3;
-         this.lastMs = Gk;
- ... (34 more removed lines; see GitHub link above)
+     var kV = FV(1690),
+       iV = FV(2429),
+       lV = FV(12237),
+       fV = FV(1922),
+       KV = FV(12232),
+       yV = FV(1935),
+       IV = FV(12241),
+       dV = FV(1266);
+     const XV = 2e3,
+       MV = 300,
+       LV = .25,
+       jV = ["keydown", "keyup", "pointerdown", "pointerup", "pointercancel", "touchstart", "wheel"],
+       RV = ["pointermove", "touchmove"];
+ 
+     function eV() {
+       let VV = performance.now();
+ ... (63 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L507` → after: `L1345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR1345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L1345) · [Before (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L507)

```diff
-   65848: (kk, mk, Gk) => {
+   12874: (VV, GV, FV) => {
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L509-L510` → after: `L1347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L1347) · [Before (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L509-L510)

```diff
-       d: () => jk,
-       h: () => Jk
+       b: () => fV
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L512-L597` → after: `L1349-L1361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR1349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L1349-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L1349-L1361) · [Before (L512-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L512-L597)

```diff
-     var Qk = Gk(3922),
-       hk = Gk(65289);
- 
-     function ck(kk, mk, Gk, Qk) {
-       let [hk, ck, xk] = kk;
-       return [{
-         timeFraction: 0,
-         minColor: [hk, ck, xk, 0]
-       }, {
-         timeFraction: Gk,
-         minColor: [hk, ck, xk, mk]
-       }, {
-         timeFraction: Qk,
-         minColor: [hk, ck, xk, mk]
-       }, {
-         timeFraction: 1,
- ... (70 more removed lines; see GitHub link above)
+     var kV = FV(12876),
+       iV = FV(472),
+       lV = FV(862);
+ 
+     function fV(VV) {
+       var GV, FV;
+       if ((0, iV.E)(VV)) return !0;
+       const fV = null !== (GV = null === (FV = lV.siteUsedData[lV.siteUsed]) || void 0 === FV ? void 0 : FV.adConfig.showRewardedAds) && void 0 !== GV && GV;
+       for (const iV in VV) {
+         const GV = VV[iV];
+         if (null !== GV && void 0 !== GV && GV.items)
+           for (const VV in GV.items)
+             if ((0, kV.n)(GV.items[VV], fV)) return !1
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L599` → after: `L1363-L1366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR1363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L1363-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L1363-L1366) · [Before (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/223.js#L599)

```diff
-   }
+       return !0
+     }
+   },
+   12955: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/224.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/224.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/224.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/224.js#L4)

```diff
-   42350: (kk, mk, Gk) => {
+   42367: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/224.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/224.js#L7)

```diff
-       g: () => lk,
+       f: () => YV,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L9-L10` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/224.js#L9) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/224.js#L9-L10)

```diff
-       j: () => qk,
-       l: () => Mk,
+       m: () => oV,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L12-L22` → after: `L11-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L11-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/224.js#L11-L22) · [Before (L12-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/224.js#L12-L22)

```diff
-       q: () => gk
-     });
-     var Qk = Gk(39111),
-       hk = Gk(4287),
-       ck = Gk(4290),
-       xk = Gk(12767),
-       Hk = Gk(1905),
-       Jk = Gk(6615),
-       dk = Gk(68),
-       Zk = Gk(87),
-       jk = Gk(1322);
+       q: () => wV,
+       t: () => gV
+     });
+     var kV = FV(39246),
+       iV = FV(4327),
+       lV = FV(4334),
+       fV = FV(12809),
+       KV = FV(1966),
+       yV = FV(6679),
+       IV = FV(76),
+       dV = FV(89),
+       XV = FV(1444);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L26-L27` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/224.js#L26-L27) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/224.js#L26-L27)

```diff
-       return (0, Hk.k)(hk.f, (0, hk.D)()), (0, jk.jsx)(jk.Fragment, {
-         children: null === (kk = (0, hk.D)()) || void 0 === kk ? void 0 : kk.content
+       return (0, KV.f)(iV.d, (0, iV.A)()), (0, XV.jsx)(XV.Fragment, {
+         children: null === (VV = (0, iV.A)()) || void 0 === VV ? void 0 : VV.content
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/224.js#L36-L37) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/224.js#L36-L37)

```diff
-       (0, Hk.k)(hk.f, (0, hk.D)());
-       const Jk = null === (mk = (0, hk.D)()) || void 0 === mk ? void 0 : mk.menu;
+       (0, KV.f)(iV.d, (0, iV.A)());
+       const yV = null === (GV = (0, iV.A)()) || void 0 === GV ? void 0 : GV.menu;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/224.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/224.js#L41)

```diff
-       }), [Gk, Jk]), (0, dk.useEffect)((() => Gk ? (0, xk.g)(ck.y, ck.e) : void 0), [Gk]), (0, jk.jsx)(Qk.d, {
+       }), [FV, yV]), (0, IV.useEffect)((() => FV ? (0, fV.h)(lV.w, lV.i) : void 0), [FV]), (0, XV.jsx)(kV.b, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/224.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/224.js#L51)

```diff
-       return mk || (mk = new Jk.e, ek.set(kk, mk)), mk
+       return GV || (GV = new yV.b, jV.set(VV, GV)), GV
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/224.js#L61) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/224.js#L61)

```diff
-         id: `clientGameHud-${mk}`,
+         id: `clientGameHud-${GV}`,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/224.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/224.js#L69)

```diff
-       return (0, Jk.i)(Xk(kk))
+       return (0, yV.f)(RV(VV))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/224.js#L80) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/224.js#L80)

```diff
-     const pk = new Jk.e;
+     const wV = new yV.b;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/224.js#L83) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/224.js#L83)

```diff
-       const kk = (0, Jk.i)(pk);
+       const VV = (0, yV.f)(wV);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/224.js#L87) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/224.js#L87)

```diff
-           "--top-hud-floor": `${kk}px`
+           "--top-hud-floor": `${VV}px`
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L95-L100` → after: `L95-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L95-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/224.js#L95-L100) · [Before (L95-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/224.js#L95-L100)

```diff
-   39111: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => ck
-     });
-     var Qk = Gk(6957),
-       hk = Gk(6946);
+   39246: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => lV
+     });
+     var kV = FV(7025),
+       iV = FV(7008);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L111-L124` → after: `L111-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L111-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/224.js#L111-L116) · [Before (L111-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/224.js#L111-L124)

```diff
-       return (0, hk.e)(!0, Gk, ck, Jk), (0, Qk.b)(Hk, Gk), Gk || xk ? mk : null
-     }
-   },
-   13034: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       A: () => Mk,
-       C: () => Xk,
-       E: () => Pk,
-       I: () => Lk,
-       K: () => ik,
-       N: () => Uk,
-       O: () => Sk,
-       S: () => ek,
-       e: () => Rk,
+       return (0, iV.e)(!0, FV, lV, yV), (0, kV.d)(KV, FV), FV || fV ? GV : null
+     }
+   },
+   42374: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => fV,
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L126-L174` → after: `L118-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L118-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/224.js#L118-L146) · [Before (L126-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/224.js#L126-L174)

```diff
-       j: () => nk,
-       l: () => pk,
-       o: () => qk,
-       s: () => Zk,
-       t: () => Jk,
-       v: () => dk,
-       y: () => jk
-     });
-     var Qk = Gk(68),
-       hk = Gk(5009),
-       ck = Gk(4408),
-       xk = Gk(27),
-       Hk = Gk(6603);
-     const Jk = 8,
-       dk = "InGameHeaderContainer",
-       Zk = "TopLeftStack",
- ... (33 more removed lines; see GitHub link above)
+       j: () => lV
+     });
+     var kV = FV(76);
+ 
+     function iV(VV) {
+       return KV(VV, yV)
+     }
+ 
+     function lV(VV) {
+       return KV(VV, IV)
+     }
+ 
+     function fV(VV) {
+       return `${Math.floor(VV/60)}:${String(VV%60).padStart(2,"0")}`
+     }
+ 
+ ... (13 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L176-L286` → after: `L148-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L148-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/224.js#L148-L162) · [Before (L176-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/224.js#L176-L286)

```diff
-       }), [kk, mk]), Gk
-     }
-     const gk = `.InGameUi .${dk}, .InGameUi .${Zk}`,
-       lk = [gk, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
-       pk = `.InGameUi .${Mk}`,
-       qk = `${pk} .${Hk.b}`,
-       Ck = "cornerPushed",
-       Rk = 1e3;
- 
-     function Pk(kk, mk, Gk) {
-       for (const Qk of Gk) mk.includes(Qk) || kk.observe(Qk);
-       for (const Qk of mk) Gk.includes(Qk) || kk.unobserve(Qk);
-       return Gk
-     }
- 
-     function Lk(kk, mk) {
- ... (95 more removed lines; see GitHub link above)
+       }), [VV, GV]), GV(VV)
+     }
+ 
+     function yV(VV) {
+       return (VV - performance.now()) / 1e3
+     }
+ 
+     function IV(VV) {
+       return Math.max(0, Math.ceil(yV(VV)))
+     }
+   },
+   12809: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => lV,
+       h: () => iV
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L303-L306` → after: `L179-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L179-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/224.js#L179-L212) · [Before (L303-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/224.js#L303-L306)

```diff
-   65323: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => Jk,
-       h: () => xk,
+   65278: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => iV
+     });
+     const kV = 1e3;
+ 
+     function iV(VV, GV) {
+       const FV = performance.now() + VV;
+       return 0 !== GV && Math.abs(FV - GV) < kV ? GV : FV
+     }
+   },
+   65282: (VV, GV, FV) => {
+     FV.d(GV, {
+       c: () => fV
+     });
+     var kV = FV(2696),
+ ... (18 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L308-L319` → after: `L214-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L214-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/224.js#L214-L519) · [Before (L308-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/224.js#L308-L319)

```diff
-       m: () => dk,
-       n: () => jk,
-       p: () => Mk,
-       r: () => Zk
-     });
-     const Qk = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
-       hk = [0, 1, 2, 0, 2, 3],
-       ck = [4, 5];
- 
-     function xk(kk, mk, Gk, Qk, hk) {
-       for (let xk = 0; xk < 6; xk++) ck.includes(xk) === hk && nk(kk, mk, Gk, Qk, xk)
-     }
+       m: () => tV
+     });
+     var kV = FV(76),
+       iV = FV(1414),
+       lV = FV.n(iV),
+       fV = FV(1897),
+       KV = FV(1649),
+       yV = FV(6669),
+       IV = FV(1463),
+       dV = FV(42374),
+       XV = FV(1186),
+       MV = FV(21),
+       LV = FV(1565),
+       jV = FV(27),
+       RV = FV(65299),
+       eV = FV(65309),
+ ... (290 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L322-L353` → after: `L522-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L522-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/224.js#L522-L558) · [Before (L322-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/224.js#L322-L353)

```diff
-       for (let hk = 0; hk < 6; hk++) nk(kk, mk, Gk, Qk, hk)
-     }
- 
-     function Jk(kk, mk, Gk, Qk, hk) {
-       for (let ck = 0; ck < 3; ck++) {
-         const [xk, Jk] = [(ck + 1) % 3, (ck + 2) % 3];
-         for (const dk of [-1, 1])
-           for (const Zk of [-1, 1]) {
-             const jk = [Gk[0], Gk[1], Gk[2]];
-             jk[xk] += dk * Qk[xk] / 2, jk[Jk] += Zk * Qk[Jk] / 2;
-             const Mk = [hk, hk, hk];
-             Mk[ck] = Qk[ck] + hk, Hk(kk, mk, jk, Mk)
-           }
-       }
-     }
- 
- ... (16 more removed lines; see GitHub link above)
+       const yV = (0, kV.useRef)(KV);
+       yV.current = KV, (0, kV.useLayoutEffect)((() => {
+         if (!VV) return;
+         const {
+           offsetVar: GV,
+           gapRem: kV,
+           find: KV,
+           watch: IV
+         } = FV, dV = VV => {
+           const FV = null === VV ? "" : `${VV}px`;
+           document.body.style.getPropertyValue(GV) !== FV && (document.body.style.setProperty(GV, FV), lV.i.wX(iV.d))
+         }, XV = new ResizeObserver((() => {
+           LV()
+         }));
+         XV.observe(VV);
+         let MV = [];
+ ... (21 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L355` → after: `L560-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L560-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/224.js#L560-L577) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/224.js#L355)

```diff
-     }
+       }), [VV, GV, FV])
+     }
+   },
+   65299: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => fV
+     });
+     var kV = FV(6669),
+       iV = FV(65304);
+     const lV = {
+       offsetVar: "--clientGameToastsOffset",
+       gapRem: .6,
+       find: VV => {
+         const GV = document.querySelector(kV.k);
+         return GV && (0, kV.B)(GV, VV) ? GV : null
+       },
+ ... (2 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L358-L659` → after: `L580-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L580-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/224.js#L580-L581) · [Before (L358-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/224.js#L358-L659)

```diff
-       const Qk = [mk[0] - kk[0], mk[1] - kk[1], mk[2] - kk[2]],
-         hk = [(kk[0] + mk[0]) / 2, (kk[1] + mk[1]) / 2, (kk[2] + mk[2]) / 2],
-         ck = [];
-       for (let xk = 0; xk < 3; xk++) {
-         const Hk = (xk + 1) % 3,
-           Jk = (xk + 2) % 3;
-         for (const dk of [kk[Hk], mk[Hk]])
-           for (const Zk of [kk[Jk], mk[Jk]]) {
-             const kk = [0, 0, 0],
-               mk = [Gk, Gk, Gk];
-             kk[xk] = hk[xk], mk[xk] = Qk[xk] + Gk, kk[Hk] = dk, kk[Jk] = Zk, ck.push([kk, mk])
-           }
-       }
-       return ck
-     }
- 
- ... (286 more removed lines; see GitHub link above)
+       (0, iV.d)(VV, GV, lV, FV && (VV => {
+         FV(null !== VV && (0, kV.E)(VV.part, VV.rect))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/225.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/225.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/225.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/225.js#L4)

```diff
-   42350: (kk, mk, Gk) => {
+   42367: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/225.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/225.js#L7)

```diff
-       g: () => lk,
+       f: () => YV,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L9-L10` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/225.js#L9) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/225.js#L9-L10)

```diff
-       j: () => qk,
-       l: () => Mk,
+       m: () => oV,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L12-L22` → after: `L11-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L11-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/225.js#L11-L22) · [Before (L12-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/225.js#L12-L22)

```diff
-       q: () => gk
-     });
-     var Qk = Gk(39111),
-       hk = Gk(4287),
-       ck = Gk(4290),
-       xk = Gk(12767),
-       Hk = Gk(1905),
-       Jk = Gk(6615),
-       dk = Gk(68),
-       Zk = Gk(87),
-       jk = Gk(1322);
+       q: () => wV,
+       t: () => gV
+     });
+     var kV = FV(39246),
+       iV = FV(4327),
+       lV = FV(4334),
+       fV = FV(12809),
+       KV = FV(1966),
+       yV = FV(6679),
+       IV = FV(76),
+       dV = FV(89),
+       XV = FV(1444);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L26-L27` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/225.js#L26-L27) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/225.js#L26-L27)

```diff
-       return (0, Hk.k)(hk.f, (0, hk.D)()), (0, jk.jsx)(jk.Fragment, {
-         children: null === (kk = (0, hk.D)()) || void 0 === kk ? void 0 : kk.content
+       return (0, KV.f)(iV.d, (0, iV.A)()), (0, XV.jsx)(XV.Fragment, {
+         children: null === (VV = (0, iV.A)()) || void 0 === VV ? void 0 : VV.content
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/225.js#L36-L37) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/225.js#L36-L37)

```diff
-       (0, Hk.k)(hk.f, (0, hk.D)());
-       const Jk = null === (mk = (0, hk.D)()) || void 0 === mk ? void 0 : mk.menu;
+       (0, KV.f)(iV.d, (0, iV.A)());
+       const yV = null === (GV = (0, iV.A)()) || void 0 === GV ? void 0 : GV.menu;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/225.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/225.js#L41)

```diff
-       }), [Gk, Jk]), (0, dk.useEffect)((() => Gk ? (0, xk.g)(ck.y, ck.e) : void 0), [Gk]), (0, jk.jsx)(Qk.d, {
+       }), [FV, yV]), (0, IV.useEffect)((() => FV ? (0, fV.h)(lV.w, lV.i) : void 0), [FV]), (0, XV.jsx)(kV.b, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/225.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/225.js#L51)

```diff
-       return mk || (mk = new Jk.e, ek.set(kk, mk)), mk
+       return GV || (GV = new yV.b, jV.set(VV, GV)), GV
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/225.js#L61) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/225.js#L61)

```diff
-         id: `clientGameHud-${mk}`,
+         id: `clientGameHud-${GV}`,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/225.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/225.js#L69)

```diff
-       return (0, Jk.i)(Xk(kk))
+       return (0, yV.f)(RV(VV))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/225.js#L80) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/225.js#L80)

```diff
-     const pk = new Jk.e;
+     const wV = new yV.b;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/225.js#L83) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/225.js#L83)

```diff
-       const kk = (0, Jk.i)(pk);
+       const VV = (0, yV.f)(wV);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/225.js#L87) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/225.js#L87)

```diff
-           "--top-hud-floor": `${kk}px`
+           "--top-hud-floor": `${VV}px`
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L95-L100` → after: `L95-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L95-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/225.js#L95-L100) · [Before (L95-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/225.js#L95-L100)

```diff
-   39111: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => ck
-     });
-     var Qk = Gk(6957),
-       hk = Gk(6946);
+   39246: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => lV
+     });
+     var kV = FV(7025),
+       iV = FV(7008);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L111-L117` → after: `L111-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L111-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/225.js#L111-L117) · [Before (L111-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/225.js#L111-L117)

```diff
-       return (0, hk.e)(!0, Gk, ck, Jk), (0, Qk.b)(Hk, Gk), Gk || xk ? mk : null
-     }
-   },
-   12767: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       e: () => ck,
-       g: () => hk
+       return (0, iV.e)(!0, FV, lV, yV), (0, kV.d)(KV, FV), FV || fV ? GV : null
+     }
+   },
+   12809: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => lV,
+       h: () => iV
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L134-L163` → after: `L134-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L134-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/225.js#L134-L182) · [Before (L134-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/225.js#L134-L163)

```diff
-   68002: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       Smp2OnboardingUi: () => Uk
-     });
-     var Qk = Gk(68),
-       hk = Gk(1291),
-       ck = Gk.n(hk),
-       xk = Gk(65585),
-       Hk = Gk(27),
-       Jk = Gk(42350),
-       dk = Gk(3973),
-       Zk = Gk(2748),
-       jk = Gk(1500),
-       Mk = Gk(5408),
-       nk = Gk(1298),
-       ek = Gk(65578),
- ... (14 more removed lines; see GitHub link above)
+   65217: (VV, GV, FV) => {
+     FV.d(GV, {
+       c: () => yV,
+       g: () => fV,
+       j: () => KV,
+       l: () => IV,
+       m: () => XV,
+       p: () => MV,
+       r: () => dV
+     });
+     const kV = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
+       iV = [0, 1, 2, 0, 2, 3],
+       lV = [4, 5];
+ 
+     function fV(VV, GV, FV, kV, iV) {
+       for (let fV = 0; fV < 6; fV++) lV.includes(fV) === iV && LV(VV, GV, FV, kV, fV)
+ ... (33 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L165-L197` → after: `L184-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L184-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/225.js#L184-L508) · [Before (L165-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/225.js#L165-L197)

```diff
-           }), [kk]), mk
-         }(mk),
-         hk = (0, Mk.e)(),
-         ck = (0, nk.j)().length > 0,
-         xk = !hk && !ck;
-       (0, Qk.useEffect)((() => {
-         mk.setShowing(xk)
-       }), [mk, xk]);
-       const Uk = Boolean(Gk.path);
-       return (0, Qk.useEffect)((() => {
-         if (Uk) return (0, dk.g)()
-       }), [Uk]), xk ? (0, Xk.jsxs)(Xk.Fragment, {
-         children: [Gk.path && (0, Xk.jsx)(Jk.g, {
-           placement: "topRight",
-           children: (0, Xk.jsx)(gk, {
-             path: Gk.path
- ... (17 more removed lines; see GitHub link above)
+           for (const VV of iV) GV.push(MV + VV)
+         }
+     }
+ 
+     function dV(VV, GV, FV) {
+       const kV = [GV[0] - VV[0], GV[1] - VV[1], GV[2] - VV[2]],
+         iV = [(VV[0] + GV[0]) / 2, (VV[1] + GV[1]) / 2, (VV[2] + GV[2]) / 2],
+         lV = [];
+       for (let fV = 0; fV < 3; fV++) {
+         const KV = (fV + 1) % 3,
+           yV = (fV + 2) % 3;
+         for (const IV of [VV[KV], GV[KV]])
+           for (const dV of [VV[yV], GV[yV]]) {
+             const VV = [0, 0, 0],
+               GV = [FV, FV, FV];
+             VV[fV] = iV[fV], GV[fV] = kV[fV] + FV, VV[KV] = IV, VV[yV] = dV, lV.push([VV, GV])
+ ... (309 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L199-L251` → after: `L510-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L510-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/225.js#L510-L569) · [Before (L199-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/225.js#L199-L251)

```diff
-           }), (0, Xk.jsxs)("div", {
-             className: "Smp2RewardText",
-             children: [(0, Xk.jsx)("strong", {
-               children: Gk.reward.title
-             }), (0, Xk.jsx)("span", {
-               children: Gk.reward.text
-             })]
-           })]
-         }, Gk.reward.id)]
-       }) : null
-     }
- 
-     function gk(kk) {
-       let {
-         path: mk
-       } = kk;
- ... (37 more removed lines; see GitHub link above)
+       }
+       return OV.get(VV)
+     }
+     const qV = new Map(Array.from({
+       length: lV.f + 1
+     }, ((VV, GV) => [(0, lV.k)(GV), GV])));
+ 
+     function AV(VV, GV, FV, iV, lV, fV) {
+       return eV.some(((KV, yV) => {
+         var IV, dV, XV;
+         let [MV, LV, jV] = KV;
+         if (0 === (fV >> yV & 1)) return !1;
+         const RV = null !== (IV = null === (dV = kV.l[VV(GV + MV, FV + LV, iV + jV)]) || void 0 === dV ? void 0 : dV.name) && void 0 !== IV ? IV : "",
+           eV = tV(RV);
+         return eV ? eV.gM === lV && eV.full : (null !== (XV = function(VV) {
+           var GV;
+ ... (44 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/226.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/226.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843)

#### 1. `bundles/preprod.bloxd.io/chunks/js/226.js` (Changed code · before: `L4` → after: `L4-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843) · [After (L4-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/226.js#L4-L95) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/226.js#L4)

```diff
-   12837: (kk, mk, Gk) => {
+   42367: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => eV,
+       f: () => YV,
+       i: () => LV,
+       m: () => oV,
+       o: () => MV,
+       q: () => wV,
+       t: () => gV
+     });
+     var kV = FV(39246),
+       iV = FV(4327),
+       lV = FV(4334),
+       fV = FV(12809),
+       KV = FV(1966),
+       yV = FV(6679),
+ ... (76 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/226.js` (Changed code · before: `L8-L22` → after: `L99-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843) · [After (L99-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/226.js#L99-L111) · [Before (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/226.js#L8-L22)

```diff
-     var Qk = Gk(12840),
-       hk = Gk(745),
-       ck = Gk(822);
- 
-     function xk(kk) {
-       var mk, Gk;
-       if ((0, hk.F)(kk)) return !0;
-       const xk = null !== (mk = null === (Gk = ck.siteUsedData[ck.siteUsed]) || void 0 === Gk ? void 0 : Gk.adConfig.showRewardedAds) && void 0 !== mk && mk;
-       for (const hk in kk) {
-         const mk = kk[hk];
-         if (null !== mk && void 0 !== mk && mk.items)
-           for (const kk in mk.items)
-             if ((0, Qk.i)(mk.items[kk], xk)) return !1
-       }
-       return !0
+     var kV = FV(7025),
+       iV = FV(7008);
+ 
+     function lV(VV) {
+       let {
+         children: GV,
+         showing: FV,
+         globallyUniqueKey: lV,
+         alwaysMountChildren: fV = !1,
+         doGameplayStartStopOnShow: KV = !0,
+         keepsMovement: yV = !1
+       } = VV;
+       return (0, iV.e)(!0, FV, lV, yV), (0, kV.d)(KV, FV), FV || fV ? GV : null
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/226.js` (Changed code · before: `L25-L57` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/226.js#L114) · [Before (L25-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/226.js#L25-L57)

```diff
-   65253: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       getClientGameLeaderboardKey: () => Qk.x,
-       getClientGameMapKey: () => Qk.z,
-       shopIsEmpty: () => hk.b
-     });
-     var Qk = Gk(4287),
-       hk = Gk(12837)
-   },
-   12840: (kk, mk, Gk) => {
-     function Qk(kk, mk) {
-       return !kk.hidden && (mk || !kk.isRewardedAd)
-     }
- 
-     function hk(kk) {
-       return "object" === typeof kk ? kk.option : kk
- ... (17 more removed lines; see GitHub link above)
+   12809: (VV, GV, FV) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/226.js` (Changed code · before: `L60-L63` → after: `L117-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843) · [After (L117-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/226.js#L117-L252) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/226.js#L60-L63)

```diff
-       e: () => hk,
-       f: () => xk,
-       i: () => Qk
-     })
+       h: () => iV
+     });
+     let kV = null;
+     const iV = function(VV) {
+         const GV = {
+           cycle: VV,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return kV = GV, () => {
+           kV === GV && (kV = null)
+         }
+       },
+       lV = () => {
+         var VV;
+         return null !== (VV = kV) && void 0 !== VV && VV.canCycle() ? kV.cycle : null
+       }
+ ... (120 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/227.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/227.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L4-L246` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/227.js#L4) · [Before (L4-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/227.js#L4-L246)

```diff
-   39343: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => Rk,
-       h: () => Lk,
-       j: () => Pk
-     });
-     var Qk = Gk(68),
-       hk = Gk(439),
-       ck = Gk(4249),
-       xk = Gk(1500),
-       Hk = Gk(1913),
-       Jk = Gk(1807),
-       dk = Gk(1424),
-       Zk = Gk(19),
-       jk = Gk(1307),
-       Mk = Gk(39345),
- ... (227 more removed lines; see GitHub link above)
+   12874: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L250-L265` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/227.js#L8-L10) · [Before (L250-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/227.js#L250-L265)

```diff
-     var Qk = Gk(2629),
-       hk = Gk(6585);
- 
-     function ck() {
-       const kk = (0, hk.i)(),
-         mk = (0, Qk.j)("replay", (kk => null !== kk));
-       return kk || mk
-     }
-   },
-   42397: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => xk
-     });
-     var Qk = Gk(12781),
-       hk = Gk(2629),
-       ck = Gk(1905);
+     var kV = FV(12876),
+       iV = FV(472),
+       lV = FV(862);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L268-L292` → after: `L13-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L13-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/227.js#L13-L20) · [Before (L268-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/227.js#L268-L292)

```diff
-       (0, hk.e)("shotDamageToShow", kk);
-       const mk = (0, Qk.i)(kk);
-       (0, ck.h)("yourAttackHit", mk), (0, ck.h)("localGunHitmarker", kk), (0, ck.h)("damagedByOtherPlayer", mk)
-     }
-   },
-   42354: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       c: () => Jk
-     });
-     var Qk = Gk(128),
-       hk = Gk(19),
-       ck = Gk(2629),
-       xk = Gk(1707),
-       Hk = Gk(1976);
- 
-     function Jk() {
- ... (9 more removed lines; see GitHub link above)
+       var GV, FV;
+       if ((0, iV.E)(VV)) return !0;
+       const fV = null !== (GV = null === (FV = lV.siteUsedData[lV.siteUsed]) || void 0 === FV ? void 0 : FV.adConfig.showRewardedAds) && void 0 !== GV && GV;
+       for (const iV in VV) {
+         const GV = VV[iV];
+         if (null !== GV && void 0 !== GV && GV.items)
+           for (const VV in GV.items)
+             if ((0, kV.n)(GV.items[VV], fV)) return !1
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L296-L298` → after: `L25-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L25-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/227.js#L25-L29) · [Before (L296-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/227.js#L296-L298)

```diff
-   12959: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       e: () => Jk
+   65160: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       getClientGameLeaderboardKey: () => kV.t,
+       getClientGameMapKey: () => kV.u,
+       shopIsEmpty: () => iV.b
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L300-L316` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/227.js#L31-L32) · [Before (L300-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/227.js#L300-L316)

```diff
-     var Qk = Gk(19),
-       hk = Gk(2997),
-       ck = Gk(1757),
-       xk = Gk(1830),
-       Hk = Gk(6642);
-     const Jk = async () => {
-       if ((0, xk.j)()) {
-         if (!0 !== await ck.NotificationProvider.showPromptPopup({
-             title: "controller:menusLeaveGameTitle",
-             confirmText: "controller:menusLeaveGameLeave",
-             cancelText: "controller:menusLeaveGameStay",
-             tone: "destructive"
-           }).getResult() || "inGame" !== Qk.b.get("gameState")) return
-       }
-       const kk = await (0, Hk.c)();
-       "stay" !== kk && "inGame" === Qk.b.get("gameState") && ("save" === kk && (0, Hk.h)(), (0, hk.d)())
- ... (1 more removed lines; see GitHub link above)
+     var kV = FV(4327),
+       iV = FV(12874)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L318-L352` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/227.js#L34) · [Before (L318-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/227.js#L318-L352)

```diff
-   65372: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       c: () => mG
-     });
-     var Qk = Gk(68);
-     const hk = "bedwarsLobby";
-     var ck = Gk(4287),
-       xk = Gk(65380),
-       Hk = Gk(1291),
-       Jk = Gk.n(Hk),
-       dk = Gk(439),
-       Zk = Gk(434),
-       jk = Gk(722),
-       Mk = Gk(1298),
-       nk = Gk(12959),
-       ek = Gk(2629),
- ... (19 more removed lines; see GitHub link above)
+   12876: (VV, GV, FV) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L354-L374` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/227.js#L36) · [Before (L354-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/227.js#L354-L374)

```diff
-       return kk(Tk["player" === mk ? "other" : mk])
-     }
- 
-     function Sk(kk, mk) {
-       const [, Gk, Qk, hk, ck] = mk;
-       return "spectated" === Gk ? "" === hk ? kk(`${Ik}matchOver`) : kk(`${Ik}teamWins`, {
-         team: (0, Lk.m)(kk, hk)
-       }) : "win" === Gk ? kk(`${Ik}victory`) : 0 === Qk || ck.length <= 2 ? kk(`${Ik}defeat`) : kk(`${Ik}placeTitle`, {
-         place: String(Qk)
-       })
-     }
- 
-     function uk(kk) {
-       var mk;
-       const Gk = null === (mk = (0, Pk.e)(kk, "hud").wire) || void 0 === mk ? void 0 : mk[0],
-         {
- ... (5 more removed lines; see GitHub link above)
+       return !VV.hidden && (GV || !VV.isRewardedAd)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L378-L552` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/227.js#L40) · [Before (L378-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/227.js#L378-L552)

```diff
-       let {
-         result: mk
-       } = kk;
-       const {
-         t: Gk
-       } = (0, lk.F)(), Qk = mk[3];
-       return (0, ik.jsxs)("div", {
-         className: Jk()("BedwarsResultHeading", {
-           Won: "win" === mk[1]
-         }),
-         children: [(0, ik.jsx)("div", {
-           className: "BedwarsResultHeadingTitle FullyFancyText",
-           children: Sk(Gk, mk)
-         }), "" !== Qk && (0, ik.jsx)("div", {
-           className: "BedwarsResultHeadingWinner SmallTextBold",
-           style: (0, Lk.n)(Qk),
- ... (159 more removed lines; see GitHub link above)
+       return "object" === typeof VV ? VV.option : VV
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L557-L1424` → after: `L45-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L45-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/227.js#L45-L48) · [Before (L557-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/227.js#L557-L1424)

```diff
-       if ((null === kk || void 0 === kk ? void 0 : kk.name) !== mk) return mk;
-       const Qk = null === (Gk = kk.cosmetics) || void 0 === Gk ? void 0 : Gk.nameColour;
-       return (0, ik.jsx)(Uk.d, {
-         text: (0, Zk.k)(kk.ranks, mk, Qk === jk.c ? void 0 : Qk)
-       })
-     }
- 
-     function Kk(kk) {
-       var mk, Gk;
-       const Qk = null === kk || void 0 === kk || null === (mk = kk.values) || void 0 === mk ? void 0 : mk.rank,
-         hk = null === kk || void 0 === kk || null === (Gk = kk.values) || void 0 === Gk ? void 0 : Gk.mmrDisplay;
-       return void 0 === Qk || void 0 === hk ? null : (0, ik.jsxs)(ik.Fragment, {
-         children: [(0, ik.jsx)(Uk.d, {
-           text: Qk
-         }), " \xb7 ", (0, ik.jsx)(Uk.d, {
-           text: hk
- ... (852 more removed lines; see GitHub link above)
+       if ("dropdown" === (null === (FV = VV.userInput) || void 0 === FV ? void 0 : FV.type) && "object" === typeof VV.userInput.dropdownOptions[0]) {
+         for (const FV of VV.userInput.dropdownOptions)
+           if (iV(FV) === GV) return "object" === typeof FV ? FV.cost : VV.cost;
+         console.error("Didn't find matching option for dropdown item. Item:", VV, "input:", GV)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L1428-L1692` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/227.js#L53) · [Before (L1428-L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/227.js#L1428-L1692)

```diff
-     function um(kk) {
-       var mk, Gk;
-       return new Map((null !== (mk = null === (Gk = kk.wire) || void 0 === Gk ? void 0 : Gk[6]) && void 0 !== mk ? mk : []).map(((mk, Gk) => {
-         let [Qk] = mk;
-         return [Qk, kk.scheduleAt[Gk]]
-       })))
-     }
- 
-     function Dm(kk) {
-       let {
-         store: mk,
-         mode: Gk
-       } = kk;
-       const hk = (0, Pk.e)(mk, "hud"),
-         ck = (0, qk.m)(),
-         [xk, Hk] = (0, Qk.useState)(!1),
- ... (249 more removed lines; see GitHub link above)
+     function fV(VV, GV, FV) {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L1694-L1913` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/227.js#L55-L56) · [Before (L1694-L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/227.js#L1694-L1913)

```diff
-       let {
-         store: Gk
-       } = kk;
-       const hk = (0, Pk.e)(Gk, "roundEnd"),
-         [ck, , , xk = ""] = null !== (mk = (0, Pk.e)(Gk, "hud").wire) && void 0 !== mk ? mk : [],
-         Hk = (0, ek.l)("localPlayerAlive"),
-         Jk = (0, Rk.g)(hk.lobbyAt),
-         dk = (0, qk.m)(),
-         [Zk, jk] = (0, Qk.useState)(0),
-         {
-           isUiHidden: Mk
-         } = (0, rk.o)(["isUiHidden"]),
-         nk = !1 === (0, Bm.j)(),
-         Xk = "roundEnd" === hk.wire[0] && "ended" === ck && Hk && Jk > 0 && !dk && Zk !== hk.lobbyAt && !Mk && nk;
-       return (0, wm.r)(Xk), (0, ik.jsx)(Wm.d, {
-         showing: Xk,
- ... (204 more removed lines; see GitHub link above)
+       const iV = null !== (kV = FV.excludedPlayers) && void 0 !== kV ? kV : [GV];
+       return VV.filter((VV => !iV.includes(VV)))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L1957-L2112` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/227.js#L62) · [Before (L1957-L2112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/227.js#L1957-L2112)

```diff
-       m: () => dk,
-       n: () => xk,
-       o: () => Xk,
-       p: () => Uk,
-       r: () => pk,
-       v: () => nk,
-       z: () => Mk
-     });
-     var Qk = Gk(450);
-     const hk = "bedwarsHud:",
-       ck = ["Coal", "Iron Bar", "Diamond", "Moonstone"];
- 
-     function xk(kk) {
-       if ("" !== kk) return {
-         "--team": (0, Qk.J)(kk),
-         "--teamText": (0, Qk.M)(kk)
- ... (140 more removed lines; see GitHub link above)
+       n: () => kV
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/228.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/228.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/228.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/228.js#L4)

```diff
-   13111: (kk, mk, Gk) => {
+   39492: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L7` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/228.js#L8) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/228.js#L7)

```diff
-       f: () => Hk
+       e: () => qV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L9-L11` → after: `L10-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L10-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/228.js#L10-L582) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/228.js#L9-L11)

```diff
-     var Qk = Gk(902),
-       hk = Gk(2182);
-     class ck {
+     var kV = FV(76),
+       iV = FV(481),
+       lV = FV(4304),
+       fV = FV(1649),
+       KV = FV(1979),
+       yV = FV(1897),
+       IV = FV(1565),
+       dV = FV(21),
+       XV = FV(1428),
+       MV = FV(39499),
+       LV = FV(10200),
+       jV = FV(39504);
+     const RV = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];
+ 
+     function eV(VV, GV) {
+       const FV = 0 === VV.kills ? null : GV(1 === VV.kills && VV.finalKill ? "postMatch:potgFinalKill" : RV[Math.min(VV.kills, RV.length - 1)]);
+ ... (557 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L13` → after: `L584-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L584-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/228.js#L584-L608) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/228.js#L13)

```diff
-         this.marks = new Map, this.asks = new Map, this.fromTap = !1
+         super(vV, {
+           hud: {
+             wire: null,
+             scheduleAt: [],
+             shrinkAt: 0,
+             matchEventAt: 0
+           },
+           lobby: {
+             wire: ["none"],
+             startsAt: 0
+           },
+           roundEnd: {
+             wire: ["none"],
+             lobbyAt: 0
+           },
+           leaderboard: [],
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L15-L17` → after: `L610-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L610-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/228.js#L610-L636) · [Before (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/228.js#L15-L17)

```diff
-       mark(kk) {
-         let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
-         this.marks.has(kk) || this.marks.set(kk, mk)
+       WX(VV, GV) {
+         switch (VV) {
+           case "bedwarsHud":
+             return this.receiveHud(GV), !0;
+           case iV: {
+             const VV = GV;
+             return this.set("lobby", {
+               wire: VV,
+               startsAt: "lobby" === VV[0] ? (0, ZV.e)(VV[2], this.get("lobby").startsAt) : 0
+             }), !0
+           }
+           case "bedwarsRoundEnd": {
+             const VV = GV;
+             return this.set("roundEnd", {
+               wire: VV,
+               lobbyAt: "roundEnd" === VV[0] ? performance.now() + VV[9] : 0
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L19-L24` → after: `L638-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L638-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/228.js#L638-L662) · [Before (L19-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/228.js#L19-L24)

```diff
-       markAnswer(kk, mk) {
-         this.mark("ahead" === kk ? "phase_ahead_answered" : "phase_own_answered", mk.at);
-         const Gk = "ahead" === kk ? "phase_ahead_arrived" : "phase_own_arrived";
-         void 0 === mk.askedAt || this.asks.has(Gk) || this.asks.set(Gk, {
-           sentAtMs: mk.askedAt,
-           readAtMs: mk.at
+       receiveHud(VV) {
+         var GV, FV;
+         const kV = this.get("hud"),
+           iV = (null === (GV = kV.wire) || void 0 === GV ? void 0 : GV[0]) === VV[0];
+         if (kV.wire && !iV && "lobby" === VV[0]) {
+           for (const VV of WV) this.set(VV, null);
+           this.set("eliminations", [])
+         }
+         const lV = new Map(iV && kV.wire ? kV.wire[6].map(((VV, GV) => {
+             let [FV] = VV;
+             return [FV, kV.scheduleAt[GV]]
+           })) : []),
+           [fV, KV] = VV[7],
+           yV = VV[8],
+           IV = iV ? null === (FV = kV.wire) || void 0 === FV ? void 0 : FV[8] : null,
+           dV = null !== yV && (null === IV || void 0 === IV ? void 0 : IV[0]) === yV[0] && IV[1] === yV[1];
+ ... (9 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L27-L34` → after: `L665-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L665-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/228.js#L665-L686) · [Before (L27-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/228.js#L27-L34)

```diff
-       arrivals() {
-         return Qk.P.flatMap((kk => {
-           const mk = this.asks.get(kk),
-             Gk = void 0 === mk ? void 0 : (0, hk.e)(mk.sentAtMs, mk.readAtMs);
-           return void 0 === Gk ? [] : [
-             [kk, Gk]
-           ]
-         }))
+       receiveEvent(VV) {
+         switch (VV[0]) {
+           case "finalKill":
+             this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(VV)]);
+             break;
+           case "bedDestroyed":
+             this.set("bedDestroyed", this.entry(VV));
+             break;
+           case "teamEliminated": {
+             const GV = this.entry(VV);
+             this.set("teamEliminated", GV), this.set("eliminations", [...this.get("eliminations"), GV]);
+             break
+           }
+           case "upgrade":
+             this.set("upgrade", this.entry(VV));
+             break;
+ ... (6 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L36-L42` → after: `L688-L1317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L688-L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/228.js#L688-L1317) · [Before (L36-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/228.js#L36-L42)

```diff
-       marked() {
-         return Qk.P.flatMap((kk => {
-           var mk;
-           const Gk = null !== (mk = this.marks.get(kk)) && void 0 !== mk ? mk : xk.marks.get(kk);
-           return void 0 === Gk ? [] : [
-             [kk, Gk]
-           ]
+     }
+     var PV = FV(65282),
+       HV = FV(65290),
+       nV = FV(65313);
+ 
+     function xV(VV) {
+       let {
+         store: GV,
+         votes: FV,
+         mode: kV
+       } = VV;
+       const iV = (0, qV.h)(GV, "lobby");
+       if ("lobby" !== iV.wire[0]) return null;
+       const lV = iV.wire;
+       return (0, TV.jsx)(PV.c, {
+         status: (0, TV.jsx)(sV, {
+ ... (614 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L49` → after: `L1429-L1945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R1429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L1429-L1945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/228.js#L1429-L1945) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/228.js#L49)

```diff
-       xk.mark(kk)
+       var GV, FV;
+       return new Map((null !== (GV = null === (FV = VV.wire) || void 0 === FV ? void 0 : FV[6]) && void 0 !== GV ? GV : []).map(((GV, FV) => {
+         let [kV] = GV;
+         return [kV, VV.scheduleAt[FV]]
+       })))
+     }
+ 
+     function mG(VV) {
+       let {
+         store: GV,
+         mode: FV
+       } = VV;
+       const iV = (0, qV.h)(GV, "hud"),
+         lV = (0, oV.o)(),
+         [fV, KV] = (0, kV.useState)(!1),
+         yV = aG(GV, fV),
+ ... (501 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L52-L57` → after: `L1948-L1963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R1948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L1948-L1963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/228.js#L1948-L1963) · [Before (L52-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/228.js#L52-L57)

```diff
-   13108: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       importClientLoad: () => nk,
-       loadWasmPlay: () => pk,
-       loadWasmPlayAhead: () => qk,
-       loadWasmPreviews: () => Ck
+   39306: (VV, GV, FV) => {
+     FV.d(GV, {
+       B: () => LV,
+       C: () => MV,
+       E: () => yV,
+       F: () => dV,
+       H: () => YV,
+       d: () => lV,
+       e: () => iV,
+       f: () => KV,
+       i: () => XV,
+       m: () => IV,
+       q: () => fV,
+       r: () => RV,
+       u: () => eV,
+       y: () => wV
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L59-L68` → after: `L1965-L1967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R1965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L1965-L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/228.js#L1965-L1967) · [Before (L59-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/228.js#L59-L68)

```diff
-     var Qk = Gk(6143),
-       hk = Gk(3252),
-       ck = Gk(3003),
-       xk = Gk(7193),
-       Hk = Gk(5240),
-       Jk = Gk(7225),
-       dk = Gk(13111),
-       Zk = Gk(5969),
-       jk = Gk(27);
-     let Mk = null;
+     var kV = FV(169);
+     const iV = "bedwarsHud:",
+       lV = ["Coal", "Iron Bar", "Diamond", "Moonstone"];
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L70-L71` → after: `L1969-L1973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R1969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L1969-L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/228.js#L1969-L1973) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/228.js#L70-L71)

```diff
-     function nk() {
-       return Promise.all([Gk.e(104), Gk.e(119), Gk.e(303), Gk.e(203), Gk.e(168), Gk.e(286), Gk.e(310), Gk.e(200), Gk.e(309), Gk.e(82)]).then((() => Gk(44057)))
+     function fV(VV) {
+       if ("" !== VV) return {
+         "--team": (0, kV.I)(VV),
+         "--teamText": (0, kV.M)(VV)
+       }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L74-L75` → after: `L1976-L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R1976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L1976-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/228.js#L1976-L1977) · [Before (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/228.js#L74-L75)

```diff
-     function ek() {
-       return Promise.all([Gk.e(101), Gk.e(104), Gk.e(119), Gk.e(162), Gk.e(303), Gk.e(203), Gk.e(168), Gk.e(286), Gk.e(310), Gk.e(285), Gk.e(200), Gk.e(345), Gk.e(331), Gk.e(306), Gk.e(317), Gk.e(309), Gk.e(346), Gk.e(121), Gk.e(89)]).then((() => Gk(44103)))
+     function KV(VV) {
+       return `${(0,kV.E)(VV)} Bed`
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L78-L79` → after: `L1980-L1982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R1980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L1980-L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/228.js#L1980-L1982) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/228.js#L78-L79)

```diff
-     function Xk() {
-       Promise.all([Gk.e(100), Gk.e(102), Gk.e(101), Gk.e(103), Gk.e(99), Gk.e(119), Gk.e(343), Gk.e(344), Gk.e(109), Gk.e(331), Gk.e(311), Gk.e(302), Gk.e(121), Gk.e(63)]).then((() => Gk(44313))).catch((() => {}))
+     function yV(VV) {
+       const GV = /^_?(\w+) Bed$/.exec(VV);
+       return GV ? (0, kV.w)(GV[1]) : null
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L84-L89` → after: `L1985-L1986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R1985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L1985-L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/228.js#L1985-L1986) · [Before (L84-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/228.js#L84-L89)

```diff
-     function lk() {
-       Gk.e(348).then((() => Gk(44373))).then((kk => {
-         kk.loadIconPack()
-       }), (kk => {
-         console.warn("[bloxd-wasm-client] the packed icon files did not load", kk)
-       }))
+     function IV(VV, GV) {
+       return VV(`${iV}team_${GV}`)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L92-L113` → after: `L1989-L1996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R1989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L1989-L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/228.js#L1989-L1996) · [Before (L92-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/228.js#L92-L113)

```diff
-     function pk() {
-       return xk.e.cancelDownloadForJoin(), (0, Hk.d)(), (0, hk.e)(), (0, Jk.d)(), (0, ck.l)(), Uk = null, (0, Zk.k)() && (0, ck.w)(lk), (0, Zk.g)() && (gk || (gk = !0, jk.l.subscribe("gameJoined", (() => {
-         Uk = null
-       })), jk.l.subscribe("gamePlayable", (() => {
-         Uk = performance.now()
-       }))), Gk.e(52).then((() => Gk(44375))).then((kk => {
-         let {
-           startJsHeapCutReport: mk
-         } = kk;
-         mk(Uk)
-       })).catch((kk => {
-         console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", kk)
-       }))), Xk(), nk().then((kk => {
-         let {
-           startJoinLoad: mk
-         } = kk;
- ... (6 more removed lines; see GitHub link above)
+     function dV(VV, GV) {
+       return [...VV.filter((VV => {
+         let [FV] = VV;
+         return FV === GV
+       })), ...VV.filter((VV => {
+         let [FV] = VV;
+         return FV !== GV
+       }))]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L116-L118` → after: `L1999-L2064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R1999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L1999-L2064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/228.js#L1999-L2064) · [Before (L116-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/228.js#L116-L118)

```diff
-     function qk() {
-       return Xk(), Gk.e(157).then((() => Gk(44377))).catch((() => {})), ek().then((() => {
-         (0, dk.f)("phase_chunk")
+     function XV(VV, GV) {
+       return VV(`${iV}phase_${GV}`)
+     }
+ 
+     function MV(VV) {
+       switch (VV) {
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
+ ... (50 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L123-L125` → after: `L2077-L2098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R2077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L2077-L2098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/228.js#L2077-L2098) · [Before (L123-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/228.js#L123-L125)

```diff
-       return ek().then((kk => {
-         kk.startWasmPreviews(), kk.prefetchWasmPreviews()
-       }))
+       let VV;
+       return {
+         onCreate(GV) {
+           VV = GV
+         },
+         altVetoBlocks: lV,
+         onPlayerAttemptAltAction(GV, FV, kV, lV, fV, KV) {
+           var yV, IV;
+           if ((0, iV.b)(VV.getMetaInfo(fV).rootName) && (!VV.isEntityInteractable(KV) && (function(VV) {
+               return "CubeBlock" === VV || "SlabBlock" === VV || "StairsBlock" === VV
+             }(IV = null === (yV = VV.uE(GV)) || void 0 === yV ? void 0 : yV.typeObj.type) || "TwoDBlock" === IV))) return "preventAction"
+         }
+       }
+     }
+   },
+   42640: (VV, GV, FV) => {
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/229.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/229.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/229.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/229.js#L2)

```diff
- export const ids = [228, 229];
+ export const ids = [229];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/229.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/229.js#L4)

```diff
-   13111: (kk, mk, Gk) => {
+   13144: (VV, GV, FV) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/229.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/229.js#L7)

```diff
-       f: () => Hk
+       d: () => KV
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/229.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/229.js#L9-L10)

```diff
-     var Qk = Gk(902),
-       hk = Gk(2182);
+     var kV = FV(940),
+       iV = FV(2295);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/229.js#L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/229.js#L28)

```diff
-         return Qk.P.flatMap((kk => {
+         return kV.W.flatMap((VV => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/229.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/229.js#L30)

```diff
-             Gk = void 0 === mk ? void 0 : (0, hk.e)(mk.sentAtMs, mk.readAtMs);
+             FV = void 0 === GV ? void 0 : (0, iV.c)(GV.sentAtMs, GV.readAtMs);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L37` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/229.js#L37) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/229.js#L37)

```diff
-         return Qk.P.flatMap((kk => {
+         return kV.W.flatMap((VV => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/229.js#L39) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/229.js#L39)

```diff
-           const Gk = null !== (mk = this.marks.get(kk)) && void 0 !== mk ? mk : xk.marks.get(kk);
+           const FV = null !== (GV = this.marks.get(VV)) && void 0 !== GV ? GV : fV.marks.get(VV);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L52-L90` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/229.js#L52) · [Before (L52-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/229.js#L52-L90)

```diff
-   13128: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       c: () => dk,
-       g: () => ck,
-       j: () => Hk,
-       m: () => xk,
-       q: () => Jk
-     });
-     let Qk = null,
-       hk = 0;
- 
-     function ck(kk, mk) {
-       return `${mk}\n${null!==kk&&void 0!==kk?kk:""}`
-     }
- 
-     function xk(kk) {
- ... (23 more removed lines; see GitHub link above)
+   13140: (VV, GV, FV) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L98-L104` → after: `L60-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L60-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/229.js#L60-L66) · [Before (L98-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/229.js#L98-L104)

```diff
-       hk = Gk(3252),
-       ck = Gk(3003),
-       xk = Gk(7193),
-       Hk = Gk(5240),
-       Jk = Gk(7225),
-       dk = Gk(13111),
-       Zk = Gk(5969),
+       iV = FV(3270),
+       lV = FV(3036),
+       fV = FV(7234),
+       KV = FV(5241),
+       yV = FV(7282),
+       IV = FV(13144),
+       dV = FV(5951),
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L109` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/229.js#L71) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/229.js#L109)

```diff
-       return Promise.all([Gk.e(104), Gk.e(119), Gk.e(303), Gk.e(203), Gk.e(168), Gk.e(286), Gk.e(310), Gk.e(200), Gk.e(309), Gk.e(82)]).then((() => Gk(44057)))
+       return Promise.all([FV.e(104), FV.e(119), FV.e(302), FV.e(204), FV.e(170), FV.e(286), FV.e(309), FV.e(201), FV.e(308), FV.e(82)]).then((() => FV(44034)))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L113` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/229.js#L75) · [Before (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/229.js#L113)

```diff
-       return Promise.all([Gk.e(101), Gk.e(104), Gk.e(119), Gk.e(162), Gk.e(303), Gk.e(203), Gk.e(168), Gk.e(286), Gk.e(310), Gk.e(285), Gk.e(200), Gk.e(345), Gk.e(331), Gk.e(306), Gk.e(317), Gk.e(309), Gk.e(346), Gk.e(121), Gk.e(89)]).then((() => Gk(44103)))
+       return Promise.all([FV.e(101), FV.e(104), FV.e(119), FV.e(164), FV.e(302), FV.e(204), FV.e(170), FV.e(286), FV.e(309), FV.e(285), FV.e(201), FV.e(344), FV.e(330), FV.e(305), FV.e(316), FV.e(308), FV.e(345), FV.e(121), FV.e(89)]).then((() => FV(44096)))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L117` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/229.js#L79) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/229.js#L117)

```diff
-       Promise.all([Gk.e(100), Gk.e(102), Gk.e(101), Gk.e(103), Gk.e(99), Gk.e(119), Gk.e(343), Gk.e(344), Gk.e(109), Gk.e(331), Gk.e(311), Gk.e(302), Gk.e(121), Gk.e(63)]).then((() => Gk(44313))).catch((() => {}))
+       Promise.all([FV.e(100), FV.e(102), FV.e(101), FV.e(103), FV.e(99), FV.e(119), FV.e(342), FV.e(343), FV.e(109), FV.e(330), FV.e(310), FV.e(301), FV.e(121), FV.e(63)]).then((() => FV(44289))).catch((() => {}))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L123` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/229.js#L85) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/229.js#L123)

```diff
-       Gk.e(348).then((() => Gk(44373))).then((kk => {
+       FV.e(347).then((() => FV(44347))).then((VV => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L131` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/229.js#L93) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/229.js#L131)

```diff
-       return xk.e.cancelDownloadForJoin(), (0, Hk.d)(), (0, hk.e)(), (0, Jk.d)(), (0, ck.l)(), Uk = null, (0, Zk.k)() && (0, ck.w)(lk), (0, Zk.g)() && (gk || (gk = !0, jk.l.subscribe("gameJoined", (() => {
+       return fV.b.cancelDownloadForJoin(), (0, KV.e)(), (0, iV.i)(), (0, yV.f)(), (0, lV.j)(), eV = null, (0, dV.q)() && (0, lV.r)(YV), (0, dV.m)() && (gV || (gV = !0, XV.i.subscribe("gameJoined", (() => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L133` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/229.js#L95) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/229.js#L133)

```diff
-       })), jk.l.subscribe("gamePlayable", (() => {
+       })), XV.i.subscribe("gamePlayable", (() => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L135` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/229.js#L97) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/229.js#L135)

```diff
-       }))), Gk.e(52).then((() => Gk(44375))).then((kk => {
+       }))), FV.e(52).then((() => FV(44351))).then((VV => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L147-L148` → after: `L109-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/229.js#L109-L110) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/229.js#L147-L148)

```diff
-       }), (() => {})), Mk ??= ek().then((kk => ((0, dk.f)("phase_chunk"), kk.startWasmPlay(), (0, dk.f)("phase_start"), kk.followPageUiPack((kk => {
-         Qk.b.showGamePack(kk)
+       }), (() => {})), MV ??= jV().then((VV => ((0, IV.d)("phase_chunk"), VV.startWasmPlay(), (0, IV.d)("phase_start"), VV.followPageUiPack((VV => {
+         kV.e.showGamePack(VV)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L155-L156` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/229.js#L117-L118) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/229.js#L155-L156)

```diff
-       return Xk(), Gk.e(157).then((() => Gk(44377))).catch((() => {})), ek().then((() => {
-         (0, dk.f)("phase_chunk")
+       return RV(), FV.e(159).then((() => FV(44358))).catch((() => {})), jV().then((() => {
+         (0, IV.d)("phase_chunk")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/230.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/230.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341)

#### 1. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/230.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/230.js#L2)

```diff
- export const ids = [230];
+ export const ids = [229, 230];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L4` → after: `L4-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L4-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/230.js#L4-L90) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/230.js#L4)

```diff
-   13156: (kk, mk, Gk) => {
+   13144: (VV, GV, FV) => {
+     FV.d(GV, {
+       c: () => lV,
+       d: () => KV
+     });
+     var kV = FV(940),
+       iV = FV(2295);
+     class lV {
+       constructor() {
+         this.marks = new Map, this.asks = new Map, this.fromTap = !1
+       }
+       mark(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
+         this.marks.has(VV) || this.marks.set(VV, GV)
+       }
+       markAnswer(VV, GV) {
+ ... (71 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L6-L41` → after: `L92-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L92-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/230.js#L92-L298) · [Before (L6-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/230.js#L6-L41)

```diff
-       pageBody: () => Qk
-     });
-     const Qk = {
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
- ... (20 more removed lines; see GitHub link above)
+       importClientLoad: () => LV,
+       loadWasmPlay: () => wV,
+       loadWasmPlayAhead: () => oV,
+       loadWasmPreviews: () => OV
+     });
+     var kV = FV(6143),
+       iV = FV(3270),
+       lV = FV(3036),
+       fV = FV(7234),
+       KV = FV(5241),
+       yV = FV(7282),
+       IV = FV(13144),
+       dV = FV(5951),
+       XV = FV(27);
+     let MV = null;
+ 
+ ... (191 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/231.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/231.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/231.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/231.js#L4)

```diff
-   13163: (kk, mk, Gk) => {
+   13173: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/231.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/231.js#L9-L13)

```diff
-       whatIs: ["What if every sword, block and piece of armour came from a Lucky Block? Lucky Bedwars is the Bedwars mode where they do. Four teams of up to four players each get their own base and a bed to protect. Open Lucky Blocks for random weapons, armour, blocks and wild su … [truncated]
-       howToPlay: ["Before the match, your lobby votes on a map. You start with four Lucky Blocks. The first Basic Building and Basic Weapon blocks you open give you team wool and a weapon, so you're ready to go. Generators at your base and in the centre of the map keep the loot c … [truncated]
-       features: ["4 Teams of up to 4 Players", "Building, Weapon, Armour and Food Lucky Blocks in Basic, Rare and Super Rarities", "Evil Lucky Blocks with Nasty Surprises", "Wild Items: Lucky Bombs, Swap Orbs, Fireballs, Iceballs, Toxin Balls and Void Nets", "Random Events: Blood … [truncated]
-       tips: ["Open your four starting Lucky Blocks straight away to get wool and a weapon", "Chip in for the Bed Trap early. Evil Lucky Blocks around your bed can seal raiders in obsidian, poison them or send them home", "Save any Obsidian from Super Building blocks for your bed, … [truncated]
-       similarGames: ["bedwars", "luckyTowers", "skywars"],
+       whatIs: ["Protect your bed, destroy theirs. That's the whole idea of Bedwars, the team PvP strategy mode that's free to play online. Every team starts on its own floating island with a bed to protect. Collect resources, buy gear and team upgrades, then bridge across to the  … [truncated]
+       howToPlay: ["Play Bedwars Solos, Duos, Trios, 4v4, 4v4v4v4 or 1v1. Generators on your island drop Coal, Iron Bars and Diamond. Spend them at the Item Shop on blocks, weapons, armour and tools, or at the Upgrades shopkeeper on team upgrades like Protection, Damage, Feather F … [truncated]
+       features: ["Solos, Duos, Trios, 4v4v4v4 and 4v4", "Ranked Bedwars Lobby", "Team Upgrades: Protection, Damage, Feather Falling, Health Regeneration and Alarm", "Match Modifiers like Lucky Chaos, Weapon Roulette, Treasure Guardians and Specialists", "Dozens of Maps", "Leaderb … [truncated]
+       tips: ["Rush other teams' beds before they can upgrade their defences", "Split up attack and defence with your team", "Upgrade your gear in the shop before leaving your island", "Bridging backwards is faster than ez bridging", "Fight for the centre generators, because Diamo … [truncated]
+       similarGames: ["luckyBedwars", "skywars", "luckyTowers"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/231.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/231.js#L15-L16)

```diff
-         question: "What is Bloxd Lucky Bedwars?",
-         answer: "It's Bedwars with a twist: all your gear comes from Lucky Blocks. Four teams of up to four players defend their beds and try to be the last team standing."
+         question: "What is Bedwars?",
+         answer: "Bedwars is a team PvP strategy game where you protect your bed and destroy everyone else's. Bloxd's version adds team upgrades, match modifiers and a Ranked lobby."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/231.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/231.js#L18-L19)

```diff
-         question: "How do you play Lucky Bedwars?",
-         answer: "Open Lucky Blocks for weapons, armour and blocks, protect your bed and break the other teams' beds. You respawn while your bed stands. Without it, one death makes you a spectator."
+         question: "How do you win Bedwars?",
+         answer: "Be the last team standing. Destroy the other teams' beds so they can't respawn, then eliminate them before the arena shrinks."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/231.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/231.js#L21-L22)

```diff
-         question: "How is Lucky Bedwars different from normal Bedwars?",
-         answer: "Your loot comes from Lucky Blocks, so every match is random. You earn Clovers to buy more Lucky Blocks and team upgrades, and random events change up each game."
+         question: "What happens after your bed is destroyed?",
+         answer: "You can't respawn. If you die after your bed is gone, you become a spectator."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/231.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/231.js#L24-L25)

```diff
-         question: "What are Clovers in Lucky Bedwars?",
-         answer: "Clovers are the in-game currency. Earn them by opening Lucky Blocks, getting kills, breaking beds, recycling loot and surviving events. Spend them at the Lucky Trader or on team upgrades."
+         question: "What do the Bedwars generators do?",
+         answer: "Your island's generators drop Coal, Iron Bars and Diamond for items and upgrades. The generators in the centre drop Diamond and Moonstone for the most powerful items."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/231.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/231.js#L27-L28)

```diff
-         question: "What's inside Evil Lucky Blocks?",
-         answer: "Bad luck! The Bed Trap upgrade puts Evil Lucky Blocks around your bed. Anyone who opens one could get trapped in obsidian, dropped in lava, webbed, poisoned, blinded, chased by guard dogs or sent home."
+         question: "What modes can I play in Bloxd Bedwars?",
+         answer: "Solos, Duos, Trios, 4v4, 4v4v4v4 and 1v1. There's also a Ranked Bedwars lobby if you want to climb the leaderboards."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L30-L31` → after: `L30-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L30-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/231.js#L30-L40) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/231.js#L30-L31)

```diff
-         question: "What are the Lucky Bedwars events?",
-         answer: "Twice a match a random event starts: Blood Moon, Lucky Crown, Masquerade, Simon Says, Lucky Storm or Tiny Titans. You get a 30-second warning, and beds can't be broken while an event runs."
+         question: "What are match modifiers?",
+         answer: "Some matches add a twist. In Supercharged, every generator starts at Level 2. In Boom, explosives are half price. Weapon Roulette gives you a new random weapon every respawn, and in Specialists you pick a role with special perks."
+       }, {
+         question: "Can I attack my teammates?",
+         answer: "No, you can't attack players on your own team."
+       }, {
+         question: "How many Bedwars maps are there?",
+         answer: "Dozens, including Scary Hollow, Wood Factory, Ahoy!, Colosseum and Rooftops."
+       }, {
+         question: "What's the difference between Bedwars and Lucky Bedwars?",
+         answer: "In Bedwars you collect Coal, Iron Bars, Diamond and Moonstone from generators and choose what to buy. Lucky Bedwars hands out gear through Lucky Blocks instead, so no two matches play out the same."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/232.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/232.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/232.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/232.js#L4)

```diff
-   13165: (kk, mk, Gk) => {
+   13176: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/232.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/232.js#L9-L13)

```diff
-       whatIs: ["In Bloxd Skywars, everyone starts on their own island in the sky. Only one player is still there at the end. Loot your chests for weapons, armour and blocks, bridge over to your rivals and knock them into the void. It's free-for-all PvP for up to 12 players, and t … [truncated]
-       howToPlay: ["Each match starts with you in a glass cage on your own island. The cage opens after about 3 seconds, and you can't use items while you're stuck inside. Once you're out, loot your island's chests quickly, because your gear is split between them. Then build a bri … [truncated]
-       features: ["Free-for-All Matches for Up to 12 Players", "Around 30 Kits, from Archer and Builder to Ghost, Sniper, Catapult and Salmon", "Killstreak Perks You Can Buy and Upgrade, like Bridger, Leech and Inferno", "Chests That Refill Every 2.5 Minutes", "A Compass That Trac … [truncated]
-       tips: ["Open every chest on your island before you leave, since your gear is spread across them", "Take your time bridging. One wrong step and you're in the void", "When the chests refill, try to get back to them before your rivals do", "Fight near the edges and use knockba … [truncated]
-       similarGames: ["bedwars", "luckyTowers", "skyIslands"],
+       whatIs: ["What if every sword, block and piece of armour came from a Lucky Block? Lucky Bedwars is the Bedwars mode where they do. Four teams of up to four players each get their own base and a bed to protect. Open Lucky Blocks for random weapons, armour, blocks and wild su … [truncated]
+       howToPlay: ["Before the match, your lobby votes on a map. You start with four Lucky Blocks. The first Basic Building and Basic Weapon blocks you open give you team wool and a weapon, so you're ready to go. Generators at your base and in the centre of the map keep the loot c … [truncated]
+       features: ["4 Teams of up to 4 Players", "Building, Weapon, Armour and Food Lucky Blocks in Basic, Rare and Super Rarities", "Evil Lucky Blocks with Nasty Surprises", "Wild Items: Lucky Bombs, Swap Orbs, Fireballs, Iceballs, Toxin Balls and Void Nets", "Random Events: Blood … [truncated]
+       tips: ["Open your four starting Lucky Blocks straight away to get wool and a weapon", "Chip in for the Bed Trap early. Evil Lucky Blocks around your bed can seal raiders in obsidian, poison them or send them home", "Save any Obsidian from Super Building blocks for your bed, … [truncated]
+       similarGames: ["bedwars", "luckyTowers", "skywars"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/232.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/232.js#L15-L16)

```diff
-         question: "What is Bloxd Skywars?",
-         answer: "It's a PvP mode on Bloxd.io where every player starts on a floating island. You loot chests, bridge across to your rivals and try to be the last one standing."
+         question: "What is Bloxd Lucky Bedwars?",
+         answer: "It's Bedwars with a twist: all your gear comes from Lucky Blocks. Four teams of up to four players defend their beds and try to be the last team standing."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/232.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/232.js#L18-L19)

```diff
-         question: "How do you win in Skywars?",
-         answer: "Be the last player alive. Knock everyone else out, or push them off their islands into the void. Winning gets you 20 Gold."
+         question: "How do you play Lucky Bedwars?",
+         answer: "Open Lucky Blocks for weapons, armour and blocks, protect your bed and break the other teams' beds. You respawn while your bed stands. Without it, one death makes you a spectator."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/232.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/232.js#L21-L22)

```diff
-         question: "Can I play Skywars in my browser?",
-         answer: "Yep. Bloxd.io Skywars runs right in your browser, so you can jump into a match without installing anything."
+         question: "How is Lucky Bedwars different from normal Bedwars?",
+         answer: "Your loot comes from Lucky Blocks, so every match is random. You earn Clovers to buy more Lucky Blocks and team upgrades, and random events change up each game."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/232.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/232.js#L24-L25)

```diff
-         question: "What are the best Skywars kits?",
-         answer: "Honestly, it depends how you like to play. Sniper has a one-shot crossbow and Catapult can knock enemies off the map. Ghost can turn invisible, and Builder starts with extra blocks for bridging. You unlock more kits with Gold and Gems."
+         question: "What are Clovers in Lucky Bedwars?",
+         answer: "Clovers are the in-game currency. Earn them by opening Lucky Blocks, getting kills, breaking beds, recycling loot and surviving events. Spend them at the Lucky Trader or on team upgrades."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/232.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/232.js#L27-L28)

```diff
-         question: "What do perks do in Bloxd Skywars?",
-         answer: "Perks give you bonuses while you play. Maniac gives you more damage after kills, Bridger gives you a chance to get placed blocks back and Leech heals you after kills. You can upgrade them to make them stronger."
+         question: "What's inside Evil Lucky Blocks?",
+         answer: "Bad luck! The Bed Trap upgrade puts Evil Lucky Blocks around your bed. Anyone who opens one could get trapped in obsidian, dropped in lava, webbed, poisoned, blinded, chased by guard dogs or sent home."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L30-L37` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/232.js#L30-L31) · [Before (L30-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/232.js#L30-L37)

```diff
-         question: "How do I get Gold in Skywars?",
-         answer: "Every kill earns Gold, and you get an extra 20 Gold for winning a match."
-       }, {
-         question: "How many players fit in one Skywars match?",
-         answer: "Up to 12 players fight it out in each free-for-all match."
-       }, {
-         question: "What does the compass do in Skywars?",
-         answer: "After 7 minutes, or once only two players are left, everyone still alive gets a compass that points to the nearest player."
+         question: "What are the Lucky Bedwars events?",
+         answer: "Twice a match a random event starts: Blood Moon, Lucky Crown, Masquerade, Simon Says, Lucky Storm or Tiny Titans. You get a 30-second warning, and beds can't be broken while an event runs."
```
