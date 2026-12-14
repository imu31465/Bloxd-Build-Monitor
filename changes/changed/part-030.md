# Changed — Bundle Modifications Report (Part 030 / 106)

- **Updated at**: `2026-12-15T01:35 JST`
- **Part**: `30 / 106` (**297** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 029](part-029.md) · [Part 031 →](part-031.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/191.js` (li2brt.08939313 → wzxp2c.0107583b · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/191.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff)

#### 8. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L29-L32` → after: `L2945-L2977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2945-L2977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/191.js#L2945-L2977) · [Before (L29-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/191.js#L29-L32)

```diff
-       playVideoAd(TT, wT) {
-         this.adBreakStartCallback = () => {
-           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
-             preventMovement: !0
+     }
+     class Eo extends Gp {
+       _parse(pp) {
+         const {
+           status: op,
+           ctx: gp
+         } = this._processInputParams(pp);
+         if (gp.common.async) {
+           return (async () => {
+             const pp = await this._def.in._parseAsync({
+               data: gp.data,
+               path: gp.path,
+               parent: gp
+             });
+             return "aborted" === pp.status ? Sp : "pM" === pp.status ? (op.pM(), Rp(pp.value)) : this._def.out._parseAsync({
+               data: pp.value,
+ ... (17 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L34-L36` → after: `L2979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/191.js#L2979) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/191.js#L34-L36)

```diff
-         }, this.adBreakCompleteCallback = () => {
-           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), TT()
-         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
+         }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L38-L42` → after: `L2981-L5560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2981-L5560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/191.js#L2981-L5560) · [Before (L38-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/191.js#L38-L42)

```diff
-       onGameplayStart() {
-         try {
-           window.parent.cmgGameEvent("start")
-         } catch {
-           console.log("Couldn't access cmgGameEvent on parent")
+       static create(pp, op) {
+         return new Eo({
+           in: pp,
+           out: op,
+           typeName: fo.ZodPipeline
+         })
+       }
+     }
+     class ho extends Gp {
+       _parse(pp) {
+         const op = this._def.innerType._parse(pp),
+           gp = pp => (sp(pp) && (pp.value = Object.freeze(pp.value)), pp);
+         return Jp(op) ? op.then((pp => gp(pp))) : gp(op)
+       }
+       unwrap() {
+         return this._def.innerType
+ ... (2564 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L45-L46` → after: `L5580-L5606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR5580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L5580-L5606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/191.js#L5580-L5606) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/191.js#L45-L46)

```diff
-       onGameplayStop() {}
-       onGameEntered() {
+       overrideConsoleLogging() {
+         if (this.configuration.disableConsoleLogOverride) return;
+         const pp = (pp, op) => {
+           this.commands.captureLog({
+             level: pp,
+             message: op
+           })
+         };
+         Jz.forEach((op => {
+           ! function(pp, op, gp) {
+             const Zp = pp[op],
+               Tp = pp;
+             Zp && (pp[op] = function() {
+               const pp = [].slice.call(arguments),
+                 zp = "" + pp.join(" ");
+               gp(op, zp), Zp.apply(Tp, pp)
+ ... (11 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L48-L50` → after: `L5608-L5951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR5608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L5608-L5951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/191.js#L5608-L5951) · [Before (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/191.js#L48-L50)

```diff
-           window.parent.cmgGameEvent("start")
-         } catch {
-           console.log("Couldn't access cmgGameEvent on parent")
+           Zp = tT(pp)
+         } catch (Tp) {
+           return console.error("Failed to parse", pp), void console.error(Tp)
+         }
+         if ("DISPATCH" === Zp.cmd) this.eventBus.emit(Zp.evt, Zp.data);
+         else {
+           if (Zp.evt === iT) {
+             if (null != Zp.nonce) return null === (op = this.pendingCommands.get(Zp.nonce)) || void 0 === op || op.reject(Zp.data), void this.pendingCommands.delete(Zp.nonce);
+             this.eventBus.emit("error", new sz(Zp.data.code, Zp.data.message))
+           }
+           if (null == Zp.nonce) return void console.error("Missing nonce", pp);
+           null === (gp = this.pendingCommands.get(Zp.nonce)) || void 0 === gp || gp.resolve(Zp), this.pendingCommands.delete(Zp.nonce)
+         }
+       }
+       _getSearch() {
+         return "undefined" === typeof window ? "" : window.location.search
+ ... (328 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L53` → after: `L6007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR6007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L6007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/191.js#L6007) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/191.js#L53)

```diff
-       onGameExited() {}
+       return this
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/192.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/192.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07)

#### 1. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/192.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/192.js#L4)

```diff
-   9195: (TT, wT, NT) => {
+   9428: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/192.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/192.js#L6)

```diff
-       AdMobSdkAdaptor: () => LT
+       BloxdMsnAccountSdk: () => lp,
+       MsnSdkAdaptor: () => Cp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L8-L17` → after: `L9-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/192.js#L9-L15) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/192.js#L8-L17)

```diff
-     var dT = NT(1698),
-       yT = NT(26),
-       rT = NT(6698),
-       xT = NT(2164),
-       YT = NT(2203),
-       GT = NT(869),
-       oT = NT(9197),
-       VT = NT(1863),
-       hT = NT(1870),
-       mT = NT(1865);
+     var Zp = gp(1808),
+       Tp = gp(1506),
+       zp = gp(6254),
+       Op = gp(776),
+       Dp = gp(2327);
+     const ap = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
+     let Bp = null;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L19-L36` → after: `L17-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L17-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/192.js#L17-L184) · [Before (L19-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/192.js#L19-L36)

```diff
-     function WT(TT, wT, NT) {
-       try {
-         (0, hT.reportClientAnalyticsEvent)({
-           type: "milestone",
-           milestone: TT,
-           durationMs: (0, mT.d)(wT, GT.bb),
-           ...void 0 !== NT && {
-             elementValue: NT
-           },
-           ...(0, VT.e)()
-         })
-       } catch (dT) {
-         console.error("App ad milestones failed:", dT)
-       }
-     }
-     const BT = new Set(["busy", "unsupported", "notInApp"]);
- ... (2 more removed lines; see GitHub link above)
+     function Ip() {
+       return Bp ??= async function() {
+         await (0, Tp.c)(ap, {}, !1);
+         for (let pp = 0; pp < 50 && !window.$msstart; pp++) await (0, Op.J)(100)
+       }(), Bp
+     }
+     class lp {
+       constructor() {}
+       static async setup() {
+         if (null !== (0, Dp.e)()) return new lp;
+         try {
+           await Promise.race([Ip(), (0, Op.J)(1e4).then((() => {
+             throw new Error("Not loaded after 10000ms")
+           }))])
+         } catch (pp) {
+           return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", pp), null
+ ... (152 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L39-L70` → after: `L187-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L187-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/192.js#L187-L203) · [Before (L39-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/192.js#L39-L70)

```diff
-       const wT = FT.find((wT => wT.requestName === TT));
-       void 0 === wT || wT.opened || (wT.opened = !0, WT("app_ad_opened", performance.now() - wT.requestedAtMs))
-     }
- 
-     function AT(TT, wT, NT, dT, yT) {
-       const rT = performance.now();
-       queueMicrotask((() => {
-         ! function(TT, wT, NT, dT, yT, rT) {
-           WT("app_ad_requested", NT, TT), RT || (RT = !0, (0, xT.observeAppRequestProgress)(ST));
-           const GT = {
-             requestName: wT,
-             requestedAtMs: NT,
-             opened: !1
-           };
-           FT.push(GT);
-           let oT = !1;
- ... (16 more removed lines; see GitHub link above)
+       let op, gp;
+       switch (pp.placement) {
+         case "top":
+           op = (window.innerWidth - pp.width) / 2, gp = bp;
+           break;
+         case "right":
+           op = window.innerWidth - pp.width - bp, gp = window.innerHeight / 2 - pp.height / 2 - 10;
+           break;
+         case "left":
+           op = bp, gp = window.innerHeight / 2 - pp.height / 2 - 10
+       }
+       return {
+         x1: op,
+         y1: gp,
+         x2: op + pp.width,
+         y2: gp + pp.height
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L74-L315` → after: `L207-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L207-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/192.js#L207-L209) · [Before (L74-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/192.js#L74-L315)

```diff
-       document.removeEventListener("visibilitychange", wT), FT.splice(FT.indexOf(TT), 1)
-     }(0, oT.h)((function(TT) {
-       return FT.some((wT => wT.opened || TT - wT.requestedAtMs < 15e3))
-     }));
-     var MT = NT(792),
-       uT = NT(6024),
-       fT = NT(433),
-       kT = NT(2217);
-     const XT = Math.random() < .25,
-       UT = new Set(["banner not loaded when kept", "kept banner expired", "kept banner reloaded"]),
-       lT = /^\[googleMobileAds\/(?:error-code-)?([a-z-]+)\]/,
-       bT = new Set(GT.b);
-     class gT {
-       constructor(TT) {
-         this.slotByPlacement = new Map, this.lastEventAtMs = new Map;
-         for (const [wT, NT] of Object.entries(TT)) void 0 !== NT && this.slotByPlacement.set(NT, wT)
- ... (226 more removed lines; see GitHub link above)
+       const gp = ip(pp),
+         Zp = ip(op);
+       return !(gp.x2 <= Zp.x1 || Zp.x2 <= gp.x1 || gp.y2 <= Zp.y1 || Zp.y2 <= gp.y1)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/193.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/193.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081)

#### 1. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/193.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/193.js#L4)

```diff
-   9207: (TT, wT, NT) => {
+   9430: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/193.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/193.js#L6)

```diff
-       AdsenseForGamesSdkAdaptor: () => rT
+       GameDistributionSdkAdaptor: () => zp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/193.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/193.js#L8-L9)

```diff
-     var dT = NT(1698),
-       yT = NT(1398);
+     var Zp = gp(1808),
+       Tp = gp(1506);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L11-L12` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/193.js#L11-L12) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/193.js#L11-L12)

```diff
-       constructor() {
-         super(), this.name = "adsense"
+       constructor(pp) {
+         super(), this.setOnEndCb = pp, this.name = "gamedistribution"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L15-L21` → after: `L15-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L15-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/193.js#L15-L47) · [Before (L15-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/193.js#L15-L21)

```diff
-         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(TT) {
-           window.adsbygoogle.push(TT)
-         }, window.adConfig({
-           preloadAdBreaks: "on",
-           sound: "on",
-           onReady: () => {
-             console.log("adsense for games ready")
+         let pp;
+         let op;
+         return window.GD_OPTIONS = {
+           gameId: "b35b336d21654aa5a378480d13ed7225",
+           onEvent: gp => {
+             const Zp = () => {
+               op && (window.adCompleteSoResume(), op = !1), pp && (pp(), pp = null)
+             };
+             switch (gp.name) {
+               case "SDK_GAME_START":
+                 console.log("Gamedis SDK_GAME_START"), op = !1, pp ? (pp(), pp = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
+                 break;
+               case "SDK_GAME_PAUSE":
+                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
+                   preventMovement: !0
+                 }), op = !0;
+ ... (17 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L23-L27` → after: `L49-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L49-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/193.js#L49-L53) · [Before (L23-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/193.js#L23-L27)

```diff
-         }), await (0, yT.d)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
-           "data-ad-client": "ca-pub-5991928098122027",
-           "data-ad-frequency-hint": "120s",
-           type: "text/javascript"
-         }), console.log("Loaded adsense for games"), new rT
+         }, await (0, Tp.c)("https://html5.api.gamedistribution.com/main.min.js", {
+           id: "gamedistribution-jssdk"
+         }), new zp((op => {
+           pp = op
+         }))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L30-L49` → after: `L56-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L56-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/193.js#L56-L64) · [Before (L30-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/193.js#L30-L49)

```diff
-         console.log("playPreroll requested");
-         let NT = !1;
-         const dT = setTimeout((() => {
-           console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), NT = !0, TT()
-         }), 3e3);
-         window.adBreak({
-           type: "video_start" === wT ? "start" : "next",
-           name: wT,
-           beforeAd: () => {
-             console.log("beforeAd called"), clearTimeout(dT), window.adStartSoPause(null, {
-               preventMovement: !0
-             })
-           },
-           afterAd: () => {
-             console.log("afterAd called"), window.adCompleteSoResume()
-           },
- ... (4 more removed lines; see GitHub link above)
+         this.setOnEndCb(pp), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
+       }
+       willRequestBanner() {
+         return void 0 !== window.gdsdk.AdType.Display
+       }
+       renderBanner(pp) {
+         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(pp.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, pp.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
+           containerId: pp.divId
+         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((pp => console.info(pp)))) : console.error("window.gdsdk.AdType.Display is undefined")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/194.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/194.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67)

#### 1. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/194.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/194.js#L4)

```diff
-   9212: (TT, wT, NT) => {
+   9437: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/194.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/194.js#L6)

```diff
-       AditudeSdkAdaptor: () => xT
+       CoolMathGamesSdkAdaptor: () => zp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L8-L13` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/194.js#L8-L9) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/194.js#L8-L13)

```diff
-     var dT = NT(1698),
-       yT = NT(1398);
-     const rT = {
-       video: "pb-slot-interstitial-video",
-       rewarded: "pb-slot-rewarded-video"
-     };
+     var Zp = gp(1808),
+       Tp = gp(1506);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L16` → after: `L12-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L12-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/194.js#L12-L24) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/194.js#L16)

```diff
-         super(), this.name = "aditude"
+         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
+           console.error("adBreakStartCallback not set")
+         }, this.adBreakCompleteCallback = () => {
+           console.error("adBreakCompleteCallback not set")
+         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
+       }
+       doAdBreakStart() {
+         this.adBreakStartCallback();
+         const pp = document.getElementsByClassName("ads-popup");
+         for (const op of pp) op instanceof HTMLElement && (op.style.position = "fixed")
+       }
+       doAdBreakComplete() {
+         this.adBreakCompleteCallback()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L19-L21` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/194.js#L27) · [Before (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/194.js#L19-L21)

```diff
-         return window.tude = window.tude || {
-           cmd: []
-         }, await (0, yT.d)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new xT
+         return await (0, Tp.c)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, Tp.c)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new zp
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L24` → after: `L30-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L30-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/194.js#L30-L36) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/194.js#L24)

```diff
-         this.playVideoOrRewarded("video", TT, TT)
+         this.adBreakStartCallback = () => {
+           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
+             preventMovement: !0
+           })
+         }, this.adBreakCompleteCallback = () => {
+           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), pp()
+         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L26-L27` → after: `L38-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L38-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/194.js#L38-L43) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/194.js#L26-L27)

```diff
-       playRewarded(TT, wT) {
-         this.playVideoOrRewarded("rewarded", TT, wT)
+       onGameplayStart() {
+         try {
+           window.parent.cmgGameEvent("start")
+         } catch {
+           console.log("Couldn't access cmgGameEvent on parent")
+         }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L29-L36` → after: `L45-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L45-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/194.js#L45-L51) · [Before (L29-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/194.js#L29-L36)

```diff
-       renderBanner(TT) {
-         const wT = this.getBaseDivId(TT.adId, TT.width, TT.height);
-         window.tude.cmd.push((function() {
-           window.tude.refreshAdsViaDivMappings([{
-             divId: TT.divId,
-             baseDivId: wT
-           }])
-         }))
+       onGameplayStop() {}
+       onGameEntered() {
+         try {
+           window.parent.cmgGameEvent("start")
+         } catch {
+           console.log("Couldn't access cmgGameEvent on parent")
+         }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L38-L79` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/194.js#L53) · [Before (L38-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/194.js#L38-L79)

```diff
-       getBaseDivId(TT, wT, NT) {
-         return `pb-slot-bloxdio-${wT}-${NT}${TT>1?`-${TT}`:""}`
-       }
-       playVideoOrRewarded(TT, wT, NT) {
-         var dT;
-         let yT = !1;
-         const xT = () => {
-             document.getElementById("GenericVideoWrapper").style.display = "none", yT = !0
-           },
-           YT = (TT, wT) => {
-             console.error(`AD: Error while playing Aditude video ad: ${TT}:`, wT), xT(), NT()
-           };
-         if (console.log(`AD: Requesting Aditude ${TT} ad`), void 0 === (null === (dT = window.tude) || void 0 === dT ? void 0 : dT.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${TT} ad playing`), void YT("Aditude ad lib not loaded", null);
-         document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
-           console.log("AD: Inside Aditude window.tude.cmd.push");
-           try {
- ... (26 more removed lines; see GitHub link above)
+       onGameExited() {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/195.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/195.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359)

#### 1. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L5-L2997` → after: `L4-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L4-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/195.js#L4-L303) · [Before (L5-L2997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/195.js#L5-L2997)

```diff
-   9241: (TT, wT, NT) => {
-     var dT = NT(9250);
-     wT.e = {
-       prefix: dT.prefix,
-       iconName: dT.iconName,
-       icon: [dT.width, dT.height, dT.aliases, dT.unicode, dT.svgPathData]
-     }, wT.h = wT.e, dT.prefix, dT.iconName, dT.width, dT.height, dT.aliases, dT.unicode, dT.svgPathData, dT.aliases
-   },
-   9252: (TT, wT) => {
-     var NT = "alarm-clock",
-       dT = [9200],
-       yT = "f34e",
-       rT = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
-     wT.c = {
-       prefix: "fas",
-       iconName: NT,
- ... (2977 more removed lines; see GitHub link above)
+   9441: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       AdMobSdkAdaptor: () => kp
+     });
+     var Zp = gp(1808),
+       Tp = gp(18),
+       zp = gp(6863),
+       Op = gp(2287),
+       Dp = gp(2310),
+       ap = gp(923),
+       Bp = gp(9446),
+       Ip = gp(1990),
+       lp = gp(2007),
+       bp = gp(1998);
+ 
+     function jp(pp, op, gp) {
+ ... (284 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L2999-L3000` → after: `L305-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/195.js#L305-L306) · [Before (L2999-L3000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/195.js#L2999-L3000)

```diff
-       e: () => yT,
-       f: () => rT
+       c: () => zp,
+       g: () => Tp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L3002-L3007` → after: `L308-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L308-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/195.js#L308-L310) · [Before (L3002-L3007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/195.js#L3002-L3007)

```diff
-     var dT = {
-         prefix: "fas",
-         iconName: "shirt",
-         icon: [640, 512, [128085, "t-shirt", "tshirt"], "f553", "M320.2 112c44.2 0 80-35.8 80-80l53.5 0c17 0 33.3 6.7 45.3 18.7L617.6 169.4c12.5 12.5 12.5 32.8 0 45.3l-50.7 50.7c-12.5 12.5-32.8 12.5-45.3 0l-41.4-41.4 0 224c0 35.3-28.7 64-64 64l-192 0c-35.3 0-64-28.7-64-64l0-224-4 … [truncated]
-       },
-       yT = dT,
+     let Zp = null;
+ 
+     function Tp(pp) {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/196.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/196.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L4-L28` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/196.js#L4-L6) · [Before (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/196.js#L4-L28)

```diff
-   10818: (TT, wT) => {
-     var NT = "youtube",
-       dT = [61802],
-       yT = "f167",
-       rT = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
-     wT.e = {
-       prefix: "fab",
-       iconName: NT,
-       icon: [576, 512, dT, yT, rT]
-     }, wT.f = wT.e
-   },
-   39643: (TT, wT) => {
-     var NT = "anchor",
-       dT = [9875],
-       yT = "f13d",
-       rT = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
- ... (9 more removed lines; see GitHub link above)
+   9454: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       AdsenseForGamesSdkAdaptor: () => zp
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L30-L281` → after: `L8-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L8-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/196.js#L8-L51) · [Before (L30-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/196.js#L30-L281)

```diff
-     var NT = "bolt",
-       dT = [9889, "zap"],
-       yT = "f0e7",
-       rT = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     wT.definition = {
-       prefix: "fas",
-       iconName: NT,
-       icon: [448, 512, dT, yT, rT]
-     }, wT.faBolt = wT.definition, wT.prefix = "fas", wT.iconName = NT, wT.width = 448, wT.height = 512, wT.ligatures = dT, wT.unicode = yT, wT.svgPathData = rT, wT.aliases = dT
-   },
-   9492: (TT, wT) => {
-     var NT = "circle",
-       dT = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       yT = "f111",
-       rT = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     wT.c = {
- ... (236 more removed lines; see GitHub link above)
+     var Zp = gp(1808),
+       Tp = gp(1506);
+     class zp extends Zp.e {
+       constructor() {
+         super(), this.name = "adsense"
+       }
+       static async setup() {
+         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(pp) {
+           window.adsbygoogle.push(pp)
+         }, window.adConfig({
+           preloadAdBreaks: "on",
+           sound: "on",
+           onReady: () => {
+             console.log("adsense for games ready")
+           }
+         }), await (0, Tp.c)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
+ ... (28 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/197.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/197.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L4-L11` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/197.js#L4-L6) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/197.js#L4-L11)

```diff
-   11484: (TT, wT, NT) => {
-     NT.d(wT, {
-       d: () => ST,
-       e: () => FT,
-       h: () => RT,
-       i: () => BT,
-       l: () => WT,
-       m: () => mT
+   9463: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       AditudeSdkAdaptor: () => Op
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L13-L29` → after: `L8-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L8-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/197.js#L8-L41) · [Before (L13-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/197.js#L13-L29)

```diff
-     NT(78);
-     var dT = NT(1318),
-       yT = NT.n(dT),
-       rT = NT(757),
-       xT = NT(3131),
-       YT = NT(1414),
-       GT = NT(4709),
-       oT = NT(11486),
-       VT = NT(1513);
- 
-     function hT(TT) {
-       return (0, oT.x)(TT, rT.n, oT.h, oT.k, oT.o)
-     }
- 
-     function mT(TT) {
-       const wT = [];
- ... (1 more removed lines; see GitHub link above)
+     var Zp = gp(1808),
+       Tp = gp(1506);
+     const zp = {
+       video: "pb-slot-interstitial-video",
+       rewarded: "pb-slot-rewarded-video"
+     };
+     class Op extends Zp.e {
+       constructor() {
+         super(), this.name = "aditude"
+       }
+       static async setup() {
+         return window.tude = window.tude || {
+           cmd: []
+         }, await (0, Tp.c)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new Op
+       }
+       playVideoAd(pp, op) {
+ ... (18 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L31-L209` → after: `L43-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L43-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/197.js#L43-L76) · [Before (L31-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/197.js#L31-L209)

```diff
-         wT.push(null !== (NT = TT[dT]) && void 0 !== NT ? NT : null)
-       }
-       return wT
-     }
- 
-     function WT(TT) {
-       return TT.findIndex((TT => null !== TT))
-     }
- 
-     function BT(TT) {
-       let {
-         closed: wT,
-         closedDrawing: NT,
-         closedHighlight: dT,
-         pad: rT = !1
-       } = TT;
- ... (163 more removed lines; see GitHub link above)
+         let Tp = !1;
+         const Op = () => {
+             document.getElementById("GenericVideoWrapper").style.display = "none", Tp = !0
+           },
+           Dp = (pp, op) => {
+             console.error(`AD: Error while playing Aditude video ad: ${pp}:`, op), Op(), gp()
+           };
+         if (console.log(`AD: Requesting Aditude ${pp} ad`), void 0 === (null === (Zp = window.tude) || void 0 === Zp ? void 0 : Zp.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${pp} ad playing`), void Dp("Aditude ad lib not loaded", null);
+         document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
+           console.log("AD: Inside Aditude window.tude.cmd.push");
+           try {
+             window.tude.requestInstreamPlayer({
+               code: zp[pp],
+               divId: "GenericVideoInner",
+               mode: "adOnly"
+             }).then((gp => {
+ ... (18 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L398-L1283` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/197.js#L81) · [Before (L398-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/197.js#L398-L1283)

```diff
- 
-     function RT(TT) {
-       let wT = () => {};
-       const NT = () => {
-         wT = (0, oT.e)((wT => {
-           wT.timeRemaining() < WT ? NT() : TT()
-         }))
-       };
-       return NT(), () => {
-         wT()
-       }
-     }
- 
-     function ST(TT, wT) {
-       let NT = () => {},
-         dT = null;
- ... (870 more removed lines; see GitHub link above)
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/198.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/198.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4-L9` → after: `L5-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L5-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/198.js#L5-L56) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/198.js#L4-L9)

```diff
-   11658: (TT, wT, NT) => {
-     NT.d(wT, {
-       b: () => oT,
-       d: () => GT,
-       g: () => WT,
-       j: () => VT
+   9498: (pp, op, gp) => {
+     var Zp = gp(9503);
+     op.c = {
+       prefix: Zp.prefix,
+       iconName: Zp.iconName,
+       icon: [Zp.width, Zp.height, Zp.aliases, Zp.unicode, Zp.svgPathData]
+     }, op.e = op.c, Zp.prefix, Zp.iconName, Zp.width, Zp.height, Zp.aliases, Zp.unicode, Zp.svgPathData, Zp.aliases
+   },
+   9508: (pp, op) => {
+     var gp = "alarm-clock",
+       Zp = [9200],
+       Tp = "f34e",
+       zp = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
+     op.b = {
+       prefix: "fas",
+       iconName: gp,
+ ... (36 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L11-L155` → after: `L58-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L58-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/198.js#L58-L136) · [Before (L11-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/198.js#L11-L155)

```diff
-     var dT = NT(11618),
-       yT = NT(4203);
-     const rT = [{
-         id: "shop",
-         key: ".TouchInventoryKey.ShopKey",
-         x: "--touch-shop-onscreen-x",
-         y: "--touch-shop-onscreen-y",
-         on: "--touch-shop-onscreen-on"
-       }, {
-         id: "bag",
-         key: ".TouchInventoryKey.BagKey",
-         x: "--touch-bag-onscreen-x",
-         y: "--touch-bag-onscreen-y",
-         on: null
-       }],
-       xT = ".HotBarContainer.Touch .TouchInventoryKeys";
- ... (129 more removed lines; see GitHub link above)
+     var gp = "angles-up",
+       Zp = ["angle-double-up"],
+       Tp = "f102",
+       zp = "M214.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 109.3 329.4 246.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160zm160 352l-160-160c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0 … [truncated]
+     op.definition = {
+       prefix: "fas",
+       iconName: gp,
+       icon: [384, 512, Zp, Tp, zp]
+     }, op.faAnglesUp = op.definition, op.prefix = "fas", op.iconName = gp, op.width = 384, op.height = 512, op.ligatures = Zp, op.unicode = Tp, op.svgPathData = zp, op.aliases = Zp
+   },
+   9543: (pp, op) => {
+     var gp = "archway",
+       Zp = [],
+       Tp = "f557",
+       zp = "M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l448 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 32zm0 384c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0 0-128c0-53 43-96 96-96s96 43 96 96l0 128 128 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-272-448 0 0 272z";
+     op.b = {
+ ... (63 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L157-L313` → after: `L138-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L138-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/198.js#L138-L166) · [Before (L157-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/198.js#L157-L313)

```diff
-     var dT = NT(11649);
-     const yT = 6,
-       rT = 4,
-       xT = ["HudMove-inventory", "HudLocked-inventory"],
-       YT = ["HudMove-inventory", "HudMove-shop", "HudMove-bag"],
-       GT = [...xT, "HudMove-shop", "HudMove-bag"];
- 
-     function oT(TT) {
-       return TT.contains("TouchHotbar") && !TT.contains("TouchHotbarKeysAbove") && !xT.some((wT => TT.contains(wT)))
-     }
- 
-     function VT(TT) {
-       let {
-         left: wT,
-         right: NT,
-         height: dT,
- ... (141 more removed lines; see GitHub link above)
+     var gp = "arrow-up-right-from-square",
+       Zp = ["external-link"],
+       Tp = "f08e",
+       zp = "M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35. … [truncated]
+     op.definition = {
+       prefix: "fas",
+       iconName: gp,
+       icon: [512, 512, Zp, Tp, zp]
+     }, op.faArrowUpRightFromSquare = op.definition, op.prefix = "fas", op.iconName = gp, op.width = 512, op.height = 512, op.ligatures = Zp, op.unicode = Tp, op.svgPathData = zp, op.aliases = Zp
+   },
+   9591: (pp, op, gp) => {
+     var Zp = gp(9595);
+     op.b = {
+       prefix: Zp.prefix,
+       iconName: Zp.iconName,
+       icon: [Zp.width, Zp.height, Zp.aliases, Zp.unicode, Zp.svgPathData]
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L315-L396` → after: `L168-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L168-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/198.js#L168-L180) · [Before (L315-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/198.js#L315-L396)

```diff
-     var dT = NT(11640),
-       yT = NT(4203),
-       rT = NT(11658);
-     const xT = new WeakMap,
-       YT = new WeakMap,
-       GT = new WeakMap,
-       oT = 1.9,
-       VT = "(orientation: portrait) and (max-width: 600px)";
- 
-     function hT(TT) {
-       mT(TT) && mT(TT)
-     }
- 
-     function mT(TT) {
-       var wT, NT, hT;
-       const mT = TT.documentElement,
- ... (66 more removed lines; see GitHub link above)
+     var gp = "arrows-left-right",
+       Zp = ["arrows-h"],
+       Tp = "f07e",
+       zp = "M470.6 374.6l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l41.4 41.4-357.5 0 41.4-41.4c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-96 96c-6 6-9.4 14.1-9.4 22.6s3.4 16.6 9.4 22.6l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45. … [truncated]
+     op.definition = {
+       prefix: "fas",
+       iconName: gp,
+       icon: [576, 512, Zp, Tp, zp]
+     }, op.faArrowsLeftRight = op.definition, op.prefix = "fas", op.iconName = gp, op.width = 576, op.height = 512, op.ligatures = Zp, op.unicode = Tp, op.svgPathData = zp, op.aliases = Zp
+   },
+   9611: (pp, op) => {
+     Object.defineProperty(op, "__esModule", {
+       value: !0
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L398-L677` → after: `L182-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L182-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/198.js#L182-L194) · [Before (L398-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/198.js#L398-L677)

```diff
-     var dT = NT(78),
-       yT = NT(32),
-       rT = NT(11618),
-       xT = NT(4203),
-       YT = NT(11649),
-       GT = NT(5936),
-       oT = NT(1332),
-       VT = NT(11640),
-       hT = NT(11658),
-       mT = NT(11631);
-     const WT = 8,
-       BT = 10,
-       FT = 6.5;
- 
-     function RT(TT) {
-       var wT, NT, dT, yT;
- ... (264 more removed lines; see GitHub link above)
+     var gp = "arrows-rotate",
+       Zp = [128472, "refresh", "sync"],
+       Tp = "f021",
+       zp = "M65.9 228.5c13.3-93 93.4-164.5 190.1-164.5 53 0 101 21.5 135.8 56.2 .2 .2 .4 .4 .6 .6l7.6 7.2-47.9 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32l0-128c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 53.4-11.3-10.7C390.5 28.6 326.5 0 256 0 127 0 20.3 95.4 2.6  … [truncated]
+     op.definition = {
+       prefix: "fas",
+       iconName: gp,
+       icon: [512, 512, Zp, Tp, zp]
+     }, op.faArrowsRotate = op.definition, op.prefix = "fas", op.iconName = gp, op.width = 512, op.height = 512, op.ligatures = Zp, op.unicode = Tp, op.svgPathData = zp, op.aliases = Zp
+   },
+   9595: (pp, op) => {
+     Object.defineProperty(op, "__esModule", {
+       value: !0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L679-L896` → after: `L196-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L196-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/198.js#L196-L240) · [Before (L679-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/198.js#L679-L896)

```diff
-     var dT = NT(11618),
-       yT = NT(11640),
-       rT = NT(11658),
-       xT = NT(11631),
-       YT = NT(6414);
-     const GT = 36;
- 
-     function oT(TT, wT, NT, rT) {
-       var xT, YT;
-       let GT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : yT.d;
-       if (!wT) return {
-         x: 0,
-         y: 0
-       };
-       const oT = {
-         left: wT.left - GT,
- ... (202 more removed lines; see GitHub link above)
+     var gp = "arrows-up-down-left-right",
+       Zp = ["arrows"],
+       Tp = "f047",
+       zp = "M278.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-64 64c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l9.4-9.4 0 114.7-114.7 0 9.4-9.4c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-64 64c-12.5 12.5-12.5 32.8 0 45.3l64 64c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 114.7  … [truncated]
+     op.definition = {
+       prefix: "fas",
+       iconName: gp,
+       icon: [512, 512, Zp, Tp, zp]
+     }, op.faArrowsUpDownLeftRight = op.definition, op.prefix = "fas", op.iconName = gp, op.width = 512, op.height = 512, op.ligatures = Zp, op.unicode = Tp, op.svgPathData = zp, op.aliases = Zp
+   },
+   9617: (pp, op) => {
+     var gp = "award",
+       Zp = [],
+       Tp = "f559",
+       zp = "M245.9-25.9c-13.4-8.2-30.3-8.2-43.7 0-24.4 14.9-39.5 18.9-68.1 18.3-15.7-.4-30.3 8.1-37.9 21.9-13.7 25.1-24.8 36.2-49.9 49.9-13.8 7.5-22.2 22.2-21.9 37.9 .7 28.6-3.4 43.7-18.3 68.1-8.2 13.4-8.2 30.3 0 43.7 14.9 24.4 18.9 39.5 18.3 68.1-.4 15.7 8.1 30.3 21.9 37.9 22.1  … [truncated]
+     op.e = {
+ ... (29 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L898-L1034` → after: `L242-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L242-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/198.js#L242-L318) · [Before (L898-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/198.js#L898-L1034)

```diff
-     var dT = NT(78),
-       yT = NT(32),
-       rT = NT(11618),
-       xT = NT(4203),
-       YT = NT(11628),
-       GT = NT(11622),
-       oT = NT(5936);
- 
-     function VT(TT) {
-       const wT = TT.getBoundingClientRect();
-       return wT.width > 0 && wT.height > 0 ? (0, rT.j)(wT) : null
-     }
- 
-     function hT(TT) {
-       if (TT.classList.contains("TouchInventoryKey") && TT.classList.contains("Hidden")) return null;
-       const wT = TT.ownerDocument.documentElement.classList,
- ... (121 more removed lines; see GitHub link above)
+     var gp = "bars",
+       Zp = ["navicon"],
+       Tp = "f0c9",
+       zp = "M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-3 … [truncated]
+     op.definition = {
+       prefix: "fas",
+       iconName: gp,
+       icon: [448, 512, Zp, Tp, zp]
+     }, op.faBars = op.definition, op.prefix = "fas", op.iconName = gp, op.width = 448, op.height = 512, op.ligatures = Zp, op.unicode = Tp, op.svgPathData = zp, op.aliases = Zp
+   },
+   9638: (pp, op) => {
+     var gp = [128716],
+       Zp = "f236",
+       Tp = "M32 32c17.7 0 32 14.3 32 32l0 224 224 0 0-128c0-17.7 14.3-32 32-32l160 0c53 0 96 43 96 96l0 224c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-64-448 0 0 64c0 17.7-14.3 32-32 32S0 465.7 0 448L0 64C0 46.3 14.3 32 32 32zm80 160a64 64 0 1 1 128 0 64 64 0 1 1 -128 0z";
+     op.e = {
+       prefix: "fas",
+ ... (61 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L1036-L1040` → after: `L320-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L320-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/198.js#L320-L364) · [Before (L1036-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/198.js#L1036-L1040)

```diff
-     const dT = TT => ({
-       left: TT.left,
-       top: TT.top,
-       right: TT.right,
-       bottom: TT.bottom
+     var gp = "bolt",
+       Zp = [9889, "zap"],
+       Tp = "f0e7",
+       zp = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     op.definition = {
+       prefix: "fas",
+       iconName: gp,
+       icon: [448, 512, Zp, Tp, zp]
+     }, op.faBolt = op.definition, op.prefix = "fas", op.iconName = gp, op.width = 448, op.height = 512, op.ligatures = Zp, op.unicode = Tp, op.svgPathData = zp, op.aliases = Zp
+   },
+   9673: (pp, op) => {
+     var gp = "boot",
+       Zp = [129406],
+       Tp = "f782",
+       zp = "M0 32C0 14.3 14.3 0 32 0L288 0c17.7 0 32 14.3 32 32l0 48c0 17.7-14.3 32-32 32l-72 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l72 0 0 48-72 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l104 0c70.7 0 128 57.3 128 128L0 384 0 32zM0 432l448 0 0 28.7c0 12.4-4.5 24.4-12.7 33.8-9.7 11.1-2 … [truncated]
+     op.e = {
+ ... (29 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L1042-L1179` → after: `L366-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L366-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/198.js#L366-L441) · [Before (L1042-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/198.js#L1042-L1179)

```diff
- 
-     function yT(TT) {
-       return {
-         x: (TT.left + TT.right) / 2,
-         y: (TT.top + TT.bottom) / 2
-       }
-     }
- 
-     function rT(TT) {
-       return 0 === TT.length ? null : TT.reduce(((TT, wT) => ({
-         left: Math.min(TT.left, wT.left),
-         top: Math.min(TT.top, wT.top),
-         right: Math.max(TT.right, wT.right),
-         bottom: Math.max(TT.bottom, wT.bottom)
-       })))
-     }
- ... (122 more removed lines; see GitHub link above)
+     var gp = "camera",
+       Zp = [62258, "camera-alt"],
+       Tp = "f030",
+       zp = "M149.1 64.8L138.7 96 64 96C28.7 96 0 124.7 0 160L0 416c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-256c0-35.3-28.7-64-64-64l-74.7 0-10.4-31.2C356.4 45.2 338.1 32 317.4 32L194.6 32c-20.7 0-39 13.2-45.5 32.8zM256 192a96 96 0 1 1 0 192 96 96 0 1 1 0-192z";
+     op.definition = {
+       prefix: "fas",
+       iconName: gp,
+       icon: [512, 512, Zp, Tp, zp]
+     }, op.faCamera = op.definition, op.prefix = "fas", op.iconName = gp, op.width = 512, op.height = 512, op.ligatures = Zp, op.unicode = Tp, op.svgPathData = zp, op.aliases = Zp
+   },
+   9690: (pp, op, gp) => {
+     var Zp = gp(9694);
+     op.c = {
+       prefix: Zp.prefix,
+       iconName: Zp.iconName,
+       icon: [Zp.width, Zp.height, Zp.aliases, Zp.unicode, Zp.svgPathData]
+ ... (60 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L1181-L1274` → after: `L443-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L443-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/198.js#L443-L521) · [Before (L1181-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/198.js#L1181-L1274)

```diff
-     var dT = NT(11618),
-       yT = NT(4134);
-     const rT = {
-         sprint: "joystick",
-         quickChat: "chat",
-         jump: "cluster",
-         crouch: "cluster",
-         attack: "cluster",
-         use: "cluster",
-         extra: "cluster",
-         game: "cluster",
-         zoom: "cluster",
-         drop: "cluster",
-         inventory: "hotbar",
-         shop: "inventory",
-         bag: "inventory",
- ... (78 more removed lines; see GitHub link above)
+     var gp = "cart-shopping",
+       Zp = [128722, "shopping-cart"],
+       Tp = "f07a",
+       zp = "M24-16C10.7-16 0-5.3 0 8S10.7 32 24 32l45.3 0c3.9 0 7.2 2.8 7.9 6.6l52.1 286.3c6.2 34.2 36 59.1 70.8 59.1L456 384c13.3 0 24-10.7 24-24s-10.7-24-24-24l-255.9 0c-11.6 0-21.5-8.3-23.6-19.7l-5.1-28.3 303.6 0c30.8 0 57.2-21.9 62.9-52.2L568.9 69.9C572.6 50.2 557.5 32 537.4  … [truncated]
+     op.definition = {
+       prefix: "fas",
+       iconName: gp,
+       icon: [640, 512, Zp, Tp, zp]
+     }, op.faCartShopping = op.definition, op.prefix = "fas", op.iconName = gp, op.width = 640, op.height = 512, op.ligatures = Zp, op.unicode = Tp, op.svgPathData = zp, op.aliases = Zp
+   },
+   9744: (pp, op) => {
+     var gp = "check",
+       Zp = [10003, 10004],
+       Tp = "f00c",
+       zp = "M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z";
+     op.c = {
+ ... (63 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L1276-L1304` → after: `L523-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L523-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/198.js#L523-L535) · [Before (L1276-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/198.js#L1276-L1304)

```diff
-     var dT = NT(4134);
-     const yT = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
-       rT = {
-         J: "jump",
-         C: "crouch",
-         A: "attack",
-         P: "attack",
-         U: "use",
-         X: "extra",
-         G: "game",
-         Z: "zoom",
-         D: "drop"
-       };
- 
-     function xT(TT) {
-       return TT ? ["X"] : ["P", "X"]
- ... (13 more removed lines; see GitHub link above)
+     var gp = "circle-info",
+       Zp = ["info-circle"],
+       Tp = "f05a",
+       zp = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM224 160a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zm-8 64l48 0c13.3 0 24 10.7 24 24l0 88 8 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-80 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-64-24 0c-13.3 0-24-10.7-24-24s10.7-24 24-24z";
+     op.definition = {
+       prefix: "fas",
+       iconName: gp,
+       icon: [512, 512, Zp, Tp, zp]
+     }, op.faCircleInfo = op.definition, op.prefix = "fas", op.iconName = gp, op.width = 512, op.height = 512, op.ligatures = Zp, op.unicode = Tp, op.svgPathData = zp, op.aliases = Zp
+   },
+   9776: (pp, op) => {
+     Object.defineProperty(op, "__esModule", {
+       value: !0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L1306-L1370` → after: `L537-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L537-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/198.js#L537-L560) · [Before (L1306-L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/198.js#L1306-L1370)

```diff
- 
-     function GT(TT, wT, NT) {
-       const dT = TT.querySelector(".InGameUi .TouchComponentsButtons");
-       if (!dT) return YT;
-       const rT = {},
-         xT = {};
-       for (const YT of yT) {
-         const TT = dT.querySelector(`.TouchSlot${YT} > .TouchKey`);
-         if (TT) {
-           var GT, oT;
-           rT[YT] = TT.cloneNode(!0);
-           const wT = (null !== (GT = null === (oT = TT.querySelector(".TouchKeyLabel")) || void 0 === oT ? void 0 : oT.textContent) && void 0 !== GT ? GT : "").split(/\s+/).filter((TT => !/[\d\xd7]/.test(TT))).join(" ");
-           wT && (xT[YT] = wT)
-         }
-       }
-       const VT = wT => {
- ... (49 more removed lines; see GitHub link above)
+     var gp = "circle-plus",
+       Zp = ["plus-circle"],
+       Tp = "f055",
+       zp = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM232 344l0-64-64 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l64 0 0-64c0-13.3 10.7-24 24-24s24 10.7 24 24l0 64 64 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-64 0 0 64c0 13.3-10.7 24-24 24s-24-10.7-24-24z";
+     op.definition = {
+       prefix: "fas",
+       iconName: gp,
+       icon: [512, 512, Zp, Tp, zp]
+     }, op.faCirclePlus = op.definition, op.prefix = "fas", op.iconName = gp, op.width = 512, op.height = 512, op.ligatures = Zp, op.unicode = Tp, op.svgPathData = zp, op.aliases = Zp
+   },
+   9782: (pp, op) => {
+     var gp = "circle-xmark",
+       Zp = [61532, "times-circle", "xmark-circle"],
+       Tp = "f057",
+       zp = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c9.4-9.4 24.6-9.4 33.9 0l55 55 55-55c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9l-55 55 55 55c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0l-55-55-55 55c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l55-55-55-55c-9.4-9.4-9.4- … [truncated]
+     op.e = {
+ ... (8 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L1372-L1416` → after: `L562-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L562-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/198.js#L562-L659) · [Before (L1372-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/198.js#L1372-L1416)

```diff
-     var dT = NT(11618),
-       yT = NT(11614),
-       rT = NT(4134),
-       xT = NT(4198);
-     const YT = 2,
-       GT = new Set(["effects"]),
-       oT = (TT, wT, NT) => {
-         const dT = (0, yT.r)(wT).includes(TT) ? TT : (0, yT.r)(TT).includes(wT) ? wT : null;
-         if (null === dT || "joystick" === dT || "chat" === dT) return !1;
-         const YT = dT === TT ? wT : TT;
-         if ("menu" === dT) return (0, xT.B)(YT, NT.hudElements[YT]);
-         if ("hotbar" !== dT || !(0, yT.x)(YT)) return !0;
-         if ((0, rT.Q)(NT.hudElements[YT]) || (0, rT.Q)(NT.hudElements.inventory)) return !1;
-         return !(NT.hudLocked.includes(YT) || NT.hudLocked.includes("inventory")) || (0, rT.N)(NT.hudElements.hotbar)
-       };
- 
- ... (29 more removed lines; see GitHub link above)
+     var gp = "clock-rotate-left",
+       Zp = ["history"],
+       Tp = "f1da",
+       zp = "M288 64c106 0 192 86 192 192S394 448 288 448c-65.2 0-122.9-32.5-157.6-82.3-10.1-14.5-30.1-18-44.6-7.9s-18 30.1-7.9 44.6C124.1 468.6 201 512 288 512 429.4 512 544 397.4 544 256S429.4 0 288 0C202.3 0 126.5 42.1 80 106.7L80 80c0-17.7-14.3-32-32-32S16 62.3 16 80l0 112c0 1 … [truncated]
+     op.definition = {
+       prefix: "fas",
+       iconName: gp,
+       icon: [576, 512, Zp, Tp, zp]
+     }, op.faClockRotateLeft = op.definition, op.prefix = "fas", op.iconName = gp, op.width = 576, op.height = 512, op.ligatures = Zp, op.unicode = Tp, op.svgPathData = zp, op.aliases = Zp
+   },
+   9796: (pp, op) => {
+     var gp = "cloud-bolt",
+       Zp = [127785, "thunderstorm"],
+       Tp = "f76c",
+       zp = "M0 224c0 53 43 96 96 96l38.6 0 124.1-111c12.2-10.9 28-17 44.4-17 44.6 0 76.5 43 63.7 85.7L354.1 320 416 320c53 0 96-43 96-96s-43-96-96-96c-.5 0-1.1 0-1.6 0 1.1-5.2 1.6-10.5 1.6-16 0-44.2-35.8-80-80-80-24.3 0-46.1 10.9-60.8 28-18.7-35.7-56.1-60-99.2-60-61.9 0-112 50.1- … [truncated]
+     op.d = {
+ ... (82 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L1418-L1419` → after: `L661-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L661-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/198.js#L661-L669) · [Before (L1418-L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/198.js#L1418-L1419)

```diff
-     const dT = "controllerOpenKeyboard",
-       yT = "controllerKeyboardVisible"
+     var gp = "comment-dots",
+       Zp = [128172, 62075, "commenting"],
+       Tp = "f4ad",
+       zp = "M256 480c141.4 0 256-107.5 256-240S397.4 0 256 0 0 107.5 0 240c0 54.3 19.2 104.3 51.6 144.5L2.8 476.8c-4.8 9-3.3 20 3.6 27.5s17.8 9.8 27.1 5.8l118.4-50.7C183.7 472.6 218.9 480 256 480zM128 208a32 32 0 1 1 0 64 32 32 0 1 1 0-64zm128 0a32 32 0 1 1 0 64 32 32 0 1 1 0-64z … [truncated]
+     op.definition = {
+       prefix: "fas",
+       iconName: gp,
+       icon: [512, 512, Zp, Tp, zp]
+     }, op.faCommentDots = op.definition, op.prefix = "fas", op.iconName = gp, op.width = 512, op.height = 512, op.ligatures = Zp, op.unicode = Tp, op.svgPathData = zp, op.aliases = Zp
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L1421-L1428` → after: `L671-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L671-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/198.js#L671-L703) · [Before (L1421-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/198.js#L1421-L1428)

```diff
-   11475: (TT, wT, NT) => {
-     NT.d(wT, {
-       b: () => ST,
-       d: () => uT,
-       f: () => MT,
-       j: () => DT,
-       k: () => fT,
-       l: () => kT
+   9848: (pp, op) => {
+     var gp = "comment-smile",
+       Zp = [],
+       Tp = "f4b4",
+       zp = "M256 480c141.4 0 256-107.5 256-240S397.4 0 256 0 0 107.5 0 240c0 54.3 19.2 104.3 51.6 144.5L2.8 476.8c-4.8 9-3.3 20 3.6 27.5s17.8 9.8 27.1 5.8l118.4-50.7C183.7 472.6 218.9 480 256 480zM192 160a32 32 0 1 1 0 64 32 32 0 1 1 0-64zm128 0a32 32 0 1 1 0 64 32 32 0 1 1 0-64z … [truncated]
+     op.c = {
+       prefix: "fas",
+       iconName: gp,
+       icon: [512, 512, Zp, Tp, zp]
+     }, op.d = op.c
+   },
+   9854: (pp, op, gp) => {
+     var Zp = gp(9841);
+     op.e = {
+       prefix: Zp.prefix,
+       iconName: Zp.iconName,
+ ... (17 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L1430-L1516` → after: `L705-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L705-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/198.js#L705-L862) · [Before (L1430-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/198.js#L1430-L1516)

```diff
-     var dT = NT(433),
-       yT = NT(78),
-       rT = NT(1826),
-       xT = NT(1414),
-       YT = NT(32),
-       GT = NT(46),
-       oT = NT(11470);
-     const VT = "quickChatPhrases",
-       hT = "quickChatCustomPhrasesChanged",
-       mT = {
-         "quickChat:gg": "gg",
-         "quickChat:hi": "hi",
-         "quickChat:thanks": "thanks",
-         "quickChat:gl": "gl",
-         "quickChat:brb": "brb",
-         "quickChat:yes": "yes",
- ... (71 more removed lines; see GitHub link above)
+     var gp = "computer-mouse",
+       Zp = [128433, "mouse"],
+       Tp = "f8cc",
+       zp = "M0 192l168 0 0-192-8 0C71.6 0 0 71.6 0 160l0 32zm0 48L0 352c0 88.4 71.6 160 160 160l64 0c88.4 0 160-71.6 160-160l0-112-384 0zm384-48l0-32C384 71.6 312.4 0 224 0l-8 0 0 192 168 0z";
+     op.definition = {
+       prefix: "fas",
+       iconName: gp,
+       icon: [384, 512, Zp, Tp, zp]
+     }, op.faComputerMouse = op.definition, op.prefix = "fas", op.iconName = gp, op.width = 384, op.height = 512, op.ligatures = Zp, op.unicode = Tp, op.svgPathData = zp, op.aliases = Zp
+   },
+   9866: (pp, op) => {
+     var gp = "cookie",
+       Zp = [127850],
+       Tp = "f563",
+       zp = "M247.2 17c-22.1-3.1-44.6 .9-64.4 11.4l-74 39.5C89.1 78.4 73.2 94.9 63.4 115L26.7 190.6c-9.8 20.1-13 42.9-9.1 64.9l14.5 82.8c3.9 22.1 14.6 42.3 30.7 57.9l60.3 58.4c16.1 15.6 36.6 25.6 58.7 28.7l83 11.7c22.1 3.1 44.6-.9 64.4-11.4l74-39.5c19.7-10.5 35.6-27 45.4-47.2l36.7 … [truncated]
+     op.e = {
+ ... (142 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L1518-L1543` → after: `L864-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L864-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/198.js#L864-L964) · [Before (L1518-L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/198.js#L1518-L1543)

```diff
-     const dT = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
-     const yT = new class {
-         constructor() {
-           this.lastSendMs = -1 / 0
-         }
-         claim(TT) {
-           return !(TT - this.lastSendMs < 2e3) && (this.lastSendMs = TT, !0)
-         }
-         nextClaimMs() {
-           return this.lastSendMs + 2e3
-         }
-       },
-       rT = (TT, wT, NT) => {
-         if (!TT.startsWith("/")) return [];
-         const dT = [];
-         for (let yT = wT.length - 1; yT >= 0 && dT.length < NT; yT--) {
- ... (10 more removed lines; see GitHub link above)
+     var gp = "ellipsis",
+       Zp = ["ellipsis-h"],
+       Tp = "f141",
+       zp = "M0 256a56 56 0 1 1 112 0 56 56 0 1 1 -112 0zm168 0a56 56 0 1 1 112 0 56 56 0 1 1 -112 0zm224-56a56 56 0 1 1 0 112 56 56 0 1 1 0-112z";
+     op.definition = {
+       prefix: "fas",
+       iconName: gp,
+       icon: [448, 512, Zp, Tp, zp]
+     }, op.faEllipsis = op.definition, op.prefix = "fas", op.iconName = gp, op.width = 448, op.height = 512, op.ligatures = Zp, op.unicode = Tp, op.svgPathData = zp, op.aliases = Zp
+   },
+   9958: (pp, op, gp) => {
+     var Zp = gp(9955);
+     op.c = {
+       prefix: Zp.prefix,
+       iconName: Zp.iconName,
+       icon: [Zp.width, Zp.height, Zp.aliases, Zp.unicode, Zp.svgPathData]
+ ... (85 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L1545-L1618` → after: `L966-L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L966-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/198.js#L966-L974) · [Before (L1545-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/198.js#L1545-L1618)

```diff
-     var dT = NT(26),
-       yT = NT(1706),
-       rT = NT(120);
-     const xT = {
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
- ... (58 more removed lines; see GitHub link above)
+     var gp = "face-dizzy",
+       Zp = ["dizzy"],
+       Tp = "f567",
+       zp = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM134.1 153.9l25.9 25.9 25.9-25.9c7.8-7.8 20.5-7.8 28.3 0s7.8 20.5 0 28.3l-25.9 25.9 25.9 25.9c7.8 7.8 7.8 20.5 0 28.3s-20.5 7.8-28.3 0l-25.9-25.9-25.9 25.9c-7.8 7.8-20.5 7.8-28.3 0s-7.8-20.5 0-28.3l25.9-25.9-25.9-25.9c- … [truncated]
+     op.definition = {
+       prefix: "fas",
+       iconName: gp,
+       icon: [512, 512, Zp, Tp, zp]
+     }, op.faFaceDizzy = op.definition, op.prefix = "fas", op.iconName = gp, op.width = 512, op.height = 512, op.ligatures = Zp, op.unicode = Tp, op.svgPathData = zp, op.aliases = Zp
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L1620-L1623` → after: `L976-L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L976-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/198.js#L976-L989) · [Before (L1620-L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/198.js#L1620-L1623)

```diff
-   11534: (TT, wT, NT) => {
-     NT.d(wT, {
-       e: () => rT,
-       g: () => yT
+   10014: (pp, op) => {
+     var gp = "face-raised-eyebrow",
+       Zp = [],
+       Tp = "e388",
+       zp = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm208 0a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm128 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM160 360c0 13.3 10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0c-13.3 0-24 10.7-24 24zM343.1 170.8c5.6-2.8 12.3-2.8 17.9  … [truncated]
+     op.d = {
+       prefix: "fas",
+       iconName: gp,
+       icon: [512, 512, Zp, Tp, zp]
+     }, op.h = op.d
+   },
+   10018: (pp, op) => {
+     Object.defineProperty(op, "__esModule", {
+       value: !0
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L1625-L1635` → after: `L991-L2997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L991-L2997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/198.js#L991-L2997) · [Before (L1625-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/198.js#L1625-L1635)

```diff
-     let dT = null;
- 
-     function yT() {
-       dT = performance.now()
-     }
- 
-     function rT() {
-       return dT
-     }
-   },
-   11598: (TT, wT, NT) => {
+     var gp = "face-smile",
+       Zp = [128578, "smile"],
+       Tp = "f118",
+       zp = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM165.4 321.9c20.4 28 53.4 46.1 90.6 46.1s70.2-18.1 90.6-46.1c7.8-10.7 22.8-13.1 33.5-5.3s13.1 22.8 5.3 33.5C356.3 390 309.2 416 256 416s-100.3-26-129.4-65.9c-7.8-10.7-5.4-25.7 5.3-33.5s25.7-5.4 33.5 5.3zM144 208a32 32 0 … [truncated]
+     op.definition = {
+       prefix: "fas",
+       iconName: gp,
+       icon: [512, 512, Zp, Tp, zp]
+     }, op.faFaceSmile = op.definition, op.prefix = "fas", op.iconName = gp, op.width = 512, op.height = 512, op.ligatures = Zp, op.unicode = Tp, op.svgPathData = zp, op.aliases = Zp
+   },
+   10026: (pp, op) => {
+     var gp = "face-worried",
+       Zp = [],
+       Tp = "e3a3",
+       zp = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zm-73.6-97.5c-12.4 5.2-26.5-4.1-21.1-16.4 16-36.6 52.4-62.1 94.8-62.1s78.8 25.6 94.8 62.1c5.4 12.3-8.7 21.6-21.1 16.4-22.4-9.5-47.4-14.8-73.7-14.8s-51.3 5.3-73.7 14.8zM144 272a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zm192-32a3 … [truncated]
+     op.b = {
+ ... (1991 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L1639-L1640` → after: `L3000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR3000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L3000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/198.js#L3000) · [Before (L1639-L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/198.js#L1639-L1640)

```diff
-       i: () => YT,
-       j: () => GT
+       i: () => zp
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L1642-L1687` → after: `L3002-L3008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR3002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L3002-L3008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/198.js#L3002-L3008) · [Before (L1642-L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/198.js#L1642-L1687)

```diff
-     var dT = NT(32);
-     const yT = "touchSprintChanged";
-     let rT = !0;
- 
-     function xT() {
-       return rT
-     }
- 
-     function YT(TT) {
-       TT !== rT && (rT = TT, dT.h.Xh(yT, TT))
-     }
- 
-     function GT(TT, wT) {
-       return null !== TT && null !== wT && TT > wT
-     }
-   },
- ... (30 more removed lines; see GitHub link above)
+     var Zp = {
+         prefix: "fas",
+         iconName: "shirt",
+         icon: [640, 512, [128085, "t-shirt", "tshirt"], "f553", "M320.2 112c44.2 0 80-35.8 80-80l53.5 0c17 0 33.3 6.7 45.3 18.7L617.6 169.4c12.5 12.5 12.5 32.8 0 45.3l-50.7 50.7c-12.5 12.5-32.8 12.5-45.3 0l-41.4-41.4 0 224c0 35.3-28.7 64-64 64l-192 0c-35.3 0-64-28.7-64-64l0-224-4 … [truncated]
+       },
+       Tp = Zp,
+       zp = Zp
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/199.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/199.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df)

#### 1. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L4-L12` → after: `L4-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/199.js#L4-L28) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/199.js#L4-L12)

```diff
-   40474: (TT, wT, NT) => {
-     NT.d(wT, {
-       d: () => RT,
-       g: () => AT,
-       k: () => WT,
-       m: () => MT,
-       o: () => mT,
-       r: () => DT,
-       t: () => ST
+   11054: (pp, op) => {
+     var gp = "youtube",
+       Zp = [61802],
+       Tp = "f167",
+       zp = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
+     op.d = {
+       prefix: "fab",
+       iconName: gp,
+       icon: [576, 512, Zp, Tp, zp]
+     }, op.g = op.d
+   },
+   40681: (pp, op) => {
+     var gp = "anchor",
+       Zp = [9875],
+       Tp = "f13d",
+       zp = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+ ... (9 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L14-L97` → after: `L30-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L30-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/199.js#L30-L141) · [Before (L14-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/199.js#L14-L97)

```diff
-     var dT = NT(37346),
-       yT = NT(4103),
-       rT = NT(4105),
-       xT = NT(11384),
-       YT = NT(1826),
-       GT = NT(40089),
-       oT = NT(78),
-       VT = NT(93),
-       hT = NT(1513);
- 
-     function mT() {
-       var TT;
-       return (0, YT.j)(yT.h, (0, yT.D)()), (0, hT.jsx)(hT.Fragment, {
-         children: null === (TT = (0, yT.D)()) || void 0 === TT ? void 0 : TT.content
-       })
-     }
- ... (68 more removed lines; see GitHub link above)
+     var gp = "bolt",
+       Zp = [9889, "zap"],
+       Tp = "f0e7",
+       zp = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     op.definition = {
+       prefix: "fas",
+       iconName: gp,
+       icon: [448, 512, Zp, Tp, zp]
+     }, op.faBolt = op.definition, op.prefix = "fas", op.iconName = gp, op.width = 448, op.height = 512, op.ligatures = Zp, op.unicode = Tp, op.svgPathData = zp, op.aliases = Zp
+   },
+   9765: (pp, op) => {
+     var gp = "circle",
+       Zp = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
+       Tp = "f111",
+       zp = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
+     op.c = {
+ ... (96 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L99-L128` → after: `L143-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L143-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/199.js#L143-L252) · [Before (L99-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/199.js#L99-L128)

```diff
-     var dT = NT(6498),
-       yT = NT(6485);
- 
-     function rT(TT) {
-       let {
-         children: wT,
-         showing: NT,
-         globallyUniqueKey: rT,
-         alwaysMountChildren: xT = !1,
-         doGameplayStartStopOnShow: YT = !0,
-         keepsMovement: GT = !1
-       } = TT;
-       return (0, yT.b)(!0, NT, rT, GT), (0, dT.e)(YT, NT), NT || xT ? wT : null
-     }
-   },
-   37589: (TT, wT, NT) => {
- ... (14 more removed lines; see GitHub link above)
+     var gp = "plus",
+       Zp = [10133, 61543, "add"],
+       Tp = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
+     op.definition = {
+       prefix: "fas",
+       iconName: gp,
+       icon: [448, 512, Zp, "2b", Tp]
+     }, op.faPlus = op.definition, op.prefix = "fas", op.iconName = gp, op.width = 448, op.height = 512, op.ligatures = Zp, op.unicode = "2b", op.svgPathData = Tp, op.aliases = Zp
+   },
+   10651: (pp, op) => {
+     var gp = "snowflake",
+       Zp = [10052, 10054],
+       Tp = "f2dc",
+       zp = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
+     op.b = {
+       prefix: "fas",
+ ... (94 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L130-L591` → after: `L254-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L254-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/199.js#L254-L281) · [Before (L130-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/199.js#L130-L591)

```diff
-     var dT = NT(78),
-       yT = NT(4720),
-       rT = NT(4203),
-       xT = NT(32),
-       YT = NT(6174);
-     const GT = 8,
-       oT = "InGameHeaderContainer",
-       VT = "TopRightElements",
-       hT = "TopRightAlerts";
- 
-     function mT(TT) {
-       const [wT] = (0, yT.e)(), [NT, rT] = (0, dT.useState)(!1);
-       return (0, dT.useLayoutEffect)((() => {
-         if (!TT) return;
-         const wT = document.querySelector(`.${oT}`),
-           NT = document.querySelector(`.${VT}`),
- ... (446 more removed lines; see GitHub link above)
+     var gp = "wifi",
+       Zp = ["wifi-3", "wifi-strong"],
+       Tp = "f1eb",
+       zp = "M288 96c-90.9 0-173.2 36-233.7 94.6-12.7 12.3-33 12-45.2-.7s-12-33 .7-45.2C81.7 74.9 179.9 32 288 32S494.3 74.9 566.3 144.7c12.7 12.3 13 32.6 .7 45.2s-32.6 13-45.2 .7C461.2 132 378.9 96 288 96zM240 432a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM168 326.2c-11.7 13.3-31.9 14.5 … [truncated]
+     op.definition = {
+       prefix: "fas",
+       iconName: gp,
+       icon: [576, 512, Zp, Tp, zp]
+     }, op.faWifi = op.definition, op.prefix = "fas", op.iconName = gp, op.width = 576, op.height = 512, op.ligatures = Zp, op.unicode = Tp, op.svgPathData = zp, op.aliases = Zp
+   },
+   10907: (pp, op) => {
+     var gp = "wrench",
+       Zp = [128295],
+       Tp = "f0ad",
+       zp = "M509.4 98.6c7.6-7.6 20.3-5.7 24.1 4.3 6.8 17.7 10.5 37 10.5 57.1 0 88.4-71.6 160-160 160-17.5 0-34.4-2.8-50.2-8L146.9 498.9c-28.1 28.1-73.7 28.1-101.8 0s-28.1-73.7 0-101.8L232 210.2c-5.2-15.8-8-32.6-8-50.2 0-88.4 71.6-160 160-160 20.1 0 39.4 3.7 57.1 10.5 10 3.8 11.8  … [truncated]
+     op.e = {
+ ... (12 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/200.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/200.js` (59 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L4)

```diff
-   40474: (TT, wT, NT) => {
+   11733: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L6-L8) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L6-L7)

```diff
-       d: () => RT,
-       g: () => AT,
+       c: () => Up,
+       f: () => Cp,
+       h: () => ip,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L9-L12` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L10-L11) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L9-L12)

```diff
-       m: () => MT,
-       o: () => mT,
-       r: () => DT,
-       t: () => ST
+       n: () => jp,
+       p: () => bp
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L14-L22` → after: `L13-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L13-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L13-L21) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L14-L22)

```diff
-     var dT = NT(37346),
-       yT = NT(4103),
-       rT = NT(4105),
-       xT = NT(11384),
-       YT = NT(1826),
-       GT = NT(40089),
-       oT = NT(78),
-       VT = NT(93),
-       hT = NT(1513);
+     gp(64);
+     var Zp = gp(1396),
+       Tp = gp.n(Zp),
+       zp = gp(812),
+       Op = gp(3264),
+       Dp = gp(1521),
+       ap = gp(4861),
+       Bp = gp(11741),
+       Ip = gp(1620);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L24-L28` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L23-L24) · [Before (L24-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L24-L28)

```diff
-     function mT() {
-       var TT;
-       return (0, YT.j)(yT.h, (0, yT.D)()), (0, hT.jsx)(hT.Fragment, {
-         children: null === (TT = (0, yT.D)()) || void 0 === TT ? void 0 : TT.content
-       })
+     function lp(pp) {
+       return (0, Bp.t)(pp, zp.k, Bp.h, Bp.j, Bp.k)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L32-L38` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L28-L29) · [Before (L32-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L32-L38)

```diff
-       var wT;
-       let {
-         show: NT
-       } = TT;
-       (0, YT.j)(yT.h, (0, yT.D)());
-       const GT = null === (wT = (0, yT.D)()) || void 0 === wT ? void 0 : wT.menu;
-       return (0, oT.useEffect)((() => {
+       const op = [];
+       for (let Zp = 0; Zp < zp.k; Zp++) {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L40-L45` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L31-L33) · [Before (L40-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L40-L45)

```diff
-         NT || (null === GT || void 0 === GT || null === (TT = GT.onClose) || void 0 === TT || TT.call(GT), (0, rT.o)())
-       }), [NT, GT]), (0, oT.useEffect)((() => NT ? (0, xT.f)(rT.u, rT.f) : void 0), [NT]), (0, hT.jsx)(dT.e, {
-         showing: NT,
-         globallyUniqueKey: "clientGameMenu",
-         children: null === GT || void 0 === GT ? void 0 : GT.content
-       })
+         op.push(null !== (gp = pp[Zp]) && void 0 !== gp ? gp : null)
+       }
+       return op
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L50-L51` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L37) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L50-L51)

```diff
-       let wT = BT.get(TT);
-       return wT || (wT = new GT.e, BT.set(TT, wT)), wT
+       return pp.findIndex((pp => null !== pp))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L56` → after: `L42-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L42-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L42-L45) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L56)

```diff
-         placement: wT = "bottom"
+         closed: op,
+         closedDrawing: gp,
+         closedHighlight: Zp,
+         pad: zp = !1
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L58-L64` → after: `L47-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L47-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L47-L51) · [Before (L58-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L58-L64)

```diff
-       const NT = (0, oT.useRef)(null);
-       return (0, oT.useLayoutEffect)((() => FT(wT).claim(NT.current)), [wT]), (0, hT.jsx)("div", {
-         ref: NT,
-         id: `clientGameHud-${wT}`,
-         style: {
-           display: "contents"
-         }
+       return Tp()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
+         EmoteWheelOverlayPad: zp,
+         EmoteWheelOverlayClosed: op,
+         EmoteWheelOverlayClosedDrawing: op && gp,
+         EmoteWheelOverlayClosedHighlight: op && Zp
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L69` → after: `L56-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L56-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L56-L64) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L69)

```diff
-       return (0, GT.h)(FT(TT))
+       return pp.flatMap((pp => {
+         const op = null !== pp ? (0, ap.f)("emote", pp) : null;
+         return null !== op ? [op] : []
+       }))
+     }
+ 
+     function ip(pp, op, gp) {
+       const Zp = null !== op ? pp[op] : null;
+       return null !== Zp ? (0, Op.l)(Zp).displayName : gp("emotes:pickEmote")
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L74-L75` → after: `L69-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L69-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L69-L72) · [Before (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L74-L75)

```diff
-         children: wT,
-         placement: NT = "bottom"
+         slots: op,
+         highlightedSlotIdx: gp,
+         centreLabel: Zp,
+         onSelect: bp
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L77-L78` → after: `L74-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L74-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L74-L164) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L77-L78)

```diff
-       const dT = ST(NT);
-       return dT ? (0, VT.createPortal)(wT, dT) : null
+       const {
+         t: jp
+       } = (0, Dp.D)();
+       return (0, Ip.jsxs)("div", {
+         className: "EmoteWheel",
+         style: {
+           width: 2 * Bp.p + "rem",
+           height: 2 * Bp.p + "rem"
+         },
+         children: [(0, Ip.jsxs)("svg", {
+           className: "EmoteWheelSvg",
+           viewBox: `0 0 ${Bp.l} ${Bp.l}`,
+           children: [op.map(((pp, op) => (0, Ip.jsx)("path", {
+             d: lp(op),
+             className: Tp()("EmoteWheelWedge", {
+               EmoteWheelWedgeHighlighted: op === gp,
+ ... (75 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L83` → after: `L168-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L168-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L168-L302) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L83)

```diff
-       const TT = (0, GT.h)(DT);
+       return "pad" === Ap
+     }
+ 
+     function Jp() {
+       return "inGame" === qp.b.get("gameState") && !(0, Cp.r)()
+     }
+     const Lp = (0, Zp.memo)((function() {
+       const {
+         t: pp
+       } = (0, jp.D)(), {
+         userContext: op
+       } = (0, zp.d)(), [gp, qp] = (0, Zp.useState)(null), [sp, Lp] = (0, Zp.useState)(null), kp = (0, Zp.useRef)(null), Mp = (0, Zp.useCallback)((pp => {
+         kp.current = pp, Lp(pp)
+       }), []), np = (0, Zp.useRef)(0), Xp = (0, Zp.useRef)(null), mp = (0, Zp.useRef)({
+         x: 0,
+         y: 0
+ ... (119 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L85-L87` → after: `L304-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L304-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L304-L313) · [Before (L85-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L85-L87)

```diff
-         className: "ClientGameTopCentre",
-         style: null === TT ? void 0 : {
-           "--top-hud-floor": `${TT}px`
+         ref: Wp,
+         className: (0, ip.k)({
+           closed: Np,
+           closedDrawing: Hp,
+           closedHighlight: null !== Yp,
+           pad: "pad" === gp
+         }),
+         "aria-hidden": !!Np || void 0,
+         onMouseDown: Np ? void 0 : pp => {
+           pp.target === pp.currentTarget && ep()
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L89-L91` → after: `L315-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L315-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L315-L322) · [Before (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L89-L91)

```diff
-         children: (0, hT.jsx)(RT, {
-           placement: "topCentre"
-         })
+         children: (0, Fp.jsx)(ip.c, {
+           slots: wp,
+           highlightedSlotIdx: oo,
+           centreLabel: go,
+           onSelect: Np ? void 0 : pp => {
+             ep(), fp(pp)
+           }
+         }, xp)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L93` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L324) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L93)

```diff
-     }
+     }))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L95` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L326) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L95)

```diff
-   37346: (TT, wT, NT) => {
+   11696: (pp, op, gp) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L97` → after: `L328-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L328-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L328-L338) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L97)

```diff
-       e: () => rT
+       b: () => Op,
+       d: () => zp
+     });
+     var Zp = gp(2581);
+     const Tp = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
+       zp = pp => "string" === typeof pp.icon && "" !== pp.icon && "string" === typeof pp.keycode && Tp.test(pp.keycode),
+       Op = pp => "Space" === pp ? "_" : Zp.g[pp]
+   },
+   11748: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Tp
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L99-L100` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L340) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L99-L100)

```diff
-     var dT = NT(6498),
-       yT = NT(6485);
+     var Zp = gp(18);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L102-L111` → after: `L342-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L342-L343) · [Before (L102-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L102-L111)

```diff
-     function rT(TT) {
-       let {
-         children: wT,
-         showing: NT,
-         globallyUniqueKey: rT,
-         alwaysMountChildren: xT = !1,
-         doGameplayStartStopOnShow: YT = !0,
-         keepsMovement: GT = !1
-       } = TT;
-       return (0, yT.b)(!0, NT, rT, GT), (0, dT.e)(YT, NT), NT || xT ? wT : null
+     function Tp() {
+       return !Zp.b.get("isTouchScreen") && null !== document.pointerLockElement
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L114` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L346) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L114)

```diff
-   37589: (TT, wT, NT) => {
+   11776: (pp, op, gp) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L122-L127` → after: `L349-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L349-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L349-L353) · [Before (L122-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L122-L127)

```diff
-       g: () => FT,
-       i: () => RT,
-       m: () => GT,
-       n: () => oT,
-       r: () => VT,
-       u: () => hT,
+       h: () => Cp,
+       j: () => qp,
+       l: () => dp,
+       p: () => ip,
+       t: () => rp,
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L130-L138` → after: `L356-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L356-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L356-L366) · [Before (L130-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L130-L138)

```diff
-     var dT = NT(78),
-       yT = NT(4720),
-       rT = NT(4203),
-       xT = NT(32),
-       YT = NT(6174);
-     const GT = 8,
-       oT = "InGameHeaderContainer",
-       VT = "TopRightElements",
-       hT = "TopRightAlerts";
+     var Zp = gp(64),
+       Tp = gp(4241),
+       zp = gp(20),
+       Op = gp(18),
+       Dp = gp(11783),
+       ap = gp(11767),
+       Bp = gp(961),
+       Ip = gp(4821);
+     const lp = 2e3,
+       bp = 2,
+       jp = 8;
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L140-L159` → after: `L368-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L368-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L368-L383) · [Before (L140-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L140-L159)

```diff
-     function mT(TT) {
-       const [wT] = (0, yT.e)(), [NT, rT] = (0, dT.useState)(!1);
-       return (0, dT.useLayoutEffect)((() => {
-         if (!TT) return;
-         const wT = document.querySelector(`.${oT}`),
-           NT = document.querySelector(`.${VT}`),
-           dT = () => {
-             const dT = TT.getBoundingClientRect(),
-               yT = wT ? wT.getBoundingClientRect().right : 0,
-               xT = NT ? NT.getBoundingClientRect().left : window.innerWidth,
-               YT = dT.left < yT + GT,
-               oT = dT.right > xT - GT;
-             rT(YT || oT)
-           };
-         dT();
-         const yT = new ResizeObserver(dT);
- ... (4 more removed lines; see GitHub link above)
+     function qp(pp, op) {
+       let {
+         lowPriority: gp = !1
+       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const Zp = pp.map((pp => {
+         const op = new Image;
+         return gp && (op.fetchPriority = "low"), op.src = pp, op.decode().catch((() => {}))
+       }));
+       return new Promise((pp => {
+         const gp = setTimeout((() => {
+           pp("timed out")
+         }), op);
+         Promise.all(Zp).then((() => {
+           clearTimeout(gp), pp("decoded")
+         }))
+       }))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L168-L171` → after: `L386-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L386-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L386-L394) · [Before (L168-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L168-L171)

```diff
-     function DT(TT, wT, NT) {
-       for (const dT of NT) wT.includes(dT) || TT.observe(dT);
-       for (const dT of wT) NT.includes(dT) || TT.unobserve(dT);
-       return NT
+     function Cp(pp) {
+       let op = 0,
+         gp = 0;
+       const Zp = () => {
+         op++, op > bp ? pp() : gp = requestAnimationFrame(Zp)
+       };
+       return gp = requestAnimationFrame(Zp), () => {
+         cancelAnimationFrame(gp)
+       }
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L174-L175` → after: `L397-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L397-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L397-L406) · [Before (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L174-L175)

```diff
-     function MT(TT, wT) {
-       return fT(TT).some((TT => kT(TT, wT)))
+     function ip(pp) {
+       let op = () => {};
+       const gp = () => {
+         op = (0, Bp.d)((op => {
+           op.timeRemaining() < jp ? gp() : pp()
+         }))
+       };
+       return gp(), () => {
+         op()
+       }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L179` → after: `L410-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L410-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L410-L418) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L179)

```diff
-       return fT(TT).some((TT => {
+       let gp = () => {},
+         Zp = null;
+       const Tp = () => {
+         gp = pp((() => {
+           const pp = (0, Ip.f)();
+           null !== pp ? (Zp = pp, op(pp)) : gp = (0, Ip.w)(Tp)
+         }))
+       };
+       return Tp(), () => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L181-L182` → after: `L420-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L420-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L420-L421) · [Before (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L181-L182)

```diff
-         return TT.getBoundingClientRect().bottom > wT.top && 0 !== (null === (NT = TT.closest(`.${YT.h}-exit`)) || void 0 === NT ? void 0 : NT.getBoundingClientRect().height) && kT(TT, wT)
-       }))
+         gp(), null === (pp = Zp) || void 0 === pp || pp()
+       }
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L185-L186` → after: `L424-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L424-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L424-L438) · [Before (L185-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L185-L186)

```diff
-     function fT(TT) {
-       return Array.from(TT.querySelectorAll(`:scope > .${YT.h} .NotificationToast`))
+     function rp(pp, op) {
+       return Up((op => function(pp, op) {
+         let gp, Zp = !1,
+           Tp = () => {};
+         const zp = () => {
+           if (Zp) return;
+           const Op = pp.pollMsUntilIdle();
+           Op > 0 ? gp = setTimeout(zp, Op) : Tp = (0, Bp.d)((gp => {
+             Zp || (gp.timeRemaining() < jp || pp.pollMsUntilIdle() > 0 ? zp() : op())
+           }))
+         };
+         return zp(), () => {
+           Zp = !0, clearTimeout(gp), Tp()
+         }
+       }(pp, op)), op)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L190-L192` → after: `L442-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L442-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L442-L511) · [Before (L190-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L190-L192)

```diff
-       const NT = TT.getBoundingClientRect(),
-         dT = new DOMMatrixReadOnly(getComputedStyle(TT).transform).m41;
-       return NT.width > 0 && wT.left < NT.right - dT + GT && wT.right > NT.left - dT - GT
+       let {
+         drawsOnShow: gp = !1,
+         keepsWatching: Bp = !1
+       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const Ip = gp || Bp,
+         lp = (0, Tp.k)(),
+         [bp, jp] = (0, Zp.useState)((() => lp.shown || !Ip && Op.b.get("isAppSkipped"))),
+         [qp, ip] = (0, Zp.useState)(!1);
+       return (0, Zp.useEffect)((() => {
+         if (bp) return;
+         let gp, Zp = !1,
+           Tp = () => {},
+           qp = performance.now(),
+           Up = () => {},
+           dp = !Ip,
+           Vp = null,
+ ... (54 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L194-L198` → after: `L513-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L513-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L513-L567) · [Before (L194-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L194-L198)

```diff
-     const XT = {
-       top: null,
-       bottom: null,
-       belowToasts: null
-     };
+   },
+   11741: (pp, op, gp) => {
+     gp.d(op, {
+       A: () => bp,
+       B: () => jp,
+       e: () => zp,
+       h: () => Dp,
+       j: () => Bp,
+       k: () => ap,
+       l: () => Op,
+       o: () => Tp,
+       p: () => Zp,
+       t: () => qp,
+       x: () => lp,
+       y: () => Ip
+     });
+ ... (39 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L200-L212` → after: `L569-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L569-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L569-L572) · [Before (L200-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L200-L212)

```diff
-     function UT(TT) {
-       let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TT,
-         NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         yT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const [YT, oT] = (0, dT.useState)(XT), VT = (0, dT.useRef)(null);
-       return (0, dT.useLayoutEffect)((() => {
-         if (!TT) return;
-         const dT = new ResizeObserver((() => {
-           fT()
-         }));
-         dT.observe(TT), wT && wT !== TT && dT.observe(wT);
-         let YT = [],
-           mT = null;
+     function jp() {
+       const pp = (0, Ip.n)("wheelClosedDraw");
+       return "zero" === pp || "off" === pp ? pp : "nearZero"
+     }
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L214-L218` → after: `L574-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L574-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L574-L637) · [Before (L214-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L214-L218)

```diff
-         function ST(TT, wT, NT) {
-           oT((dT => dT.top === TT && dT.bottom === wT && dT.belowToasts === NT ? dT : {
-             top: TT,
-             bottom: wT,
-             belowToasts: NT
+     function qp(pp, op) {
+       const [gp, Ip] = (0, Zp.useState)(!1), [qp, Cp] = (0, Zp.useState)(!1), [ip, Up] = (0, Zp.useState)(null), [rp, dp] = (0, Zp.useState)(0), Vp = (0, Zp.useRef)(null), vp = (0, Zp.useRef)(pp);
+       vp.current = pp;
+       const Sp = (0, Zp.useRef)(op);
+       Sp.current = op;
+       const Rp = (0, Zp.useRef)(!1),
+         Fp = (0, Zp.useCallback)((() => {
+           Rp.current && (Rp.current = !1, (0, Bp.k)(vp.current))
+         }), []);
+       (0, Zp.useEffect)((() => Fp), [Fp]);
+       const Ap = (0, Zp.useCallback)((pp => {
+         const op = Vp.current;
+         Rp.current = !0, (0, Bp.u)(pp, vp.current, null !== op), null !== op && (op(), dp((pp => pp + 1))), Ip(!0)
+       }), []);
+       return (0, Zp.useEffect)((() => {
+         const pp = jp();
+ ... (48 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L222` → after: `L660-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L660-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L660-L684) · [Before (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L222)

```diff
-         function uT(TT) {
+     function Op() {
+       const pp = (0, zp.h)("shopInfo"),
+         [, op] = (0, Zp.useState)((() => (0, Tp.d)(pp)));
+       return (0, zp.g)("shopInfo", (pp => {
+         op((0, Tp.d)(pp))
+       })), !(0, Tp.d)(pp)
+     }
+   },
+   11691: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => zp,
+       d: () => Op,
+       g: () => Dp,
+       i: () => Tp
+     });
+     var Zp = gp(11696);
+ ... (9 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L224-L225` → after: `L686-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L686-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L686-L691) · [Before (L224-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L224-L225)

```diff
-           const yT = null !== (NT = null === wT || void 0 === wT || null === (dT = wT.offsetParent) || void 0 === dT ? void 0 : dT.getBoundingClientRect().top) && void 0 !== NT ? NT : 0;
-           return Math.ceil(TT + GT / 2) - Math.round(yT)
+           op.push({
+             kind: "customButton",
+             id: zp.id,
+             icon: zp.icon,
+             description: zp.description
+           })
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L227-L251` → after: `L693-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L693-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L693-L708) · [Before (L227-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L227-L251)

```diff
- 
-         function fT() {
-           var wT;
-           const rT = TT.getBoundingClientRect(),
-             xT = Math.ceil(rT.bottom),
-             oT = function() {
-               var TT, wT;
-               const NT = BT.map((TT => document.querySelector(TT))).filter((TT => null !== TT));
-               mT = yT ? document.querySelector(RT) : null;
-               const rT = null === (TT = mT) || void 0 === TT ? void 0 : TT.closest(FT),
-                 xT = null === (wT = mT) || void 0 === wT ? void 0 : wT.closest(`.${hT}`);
-               return YT = DT(dT, YT, mT && rT && xT ? [...NT, mT, rT, xT] : NT), NT
-             }(),
-             VT = function(TT) {
-               if (!mT) return null;
-               const wT = mT.getBoundingClientRect();
- ... (9 more removed lines; see GitHub link above)
+         return op
+       },
+       zp = pp => pp.length >= 2,
+       Op = pp => "specialAction" !== pp.kind,
+       Dp = (pp, op) => {
+         if (null === pp || null === op) return pp === op;
+         if (pp.kind !== op.kind) return !1;
+         switch (pp.kind) {
+           case "reload":
+             return !0;
+           case "specialAction":
+             return pp.action === op.action;
+           case "customButton":
+             return pp.id === op.id && pp.icon === op.icon;
+           case "touchButton":
+             return pp.label === op.label
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L253-L258` → after: `L710-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L710-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L710-L808) · [Before (L253-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L253-L258)

```diff
-         VT.current = fT;
-         const kT = setInterval(fT, AT);
-         fT(), window.addEventListener("resize", fT);
-         const XT = (0, xT.i)(rT.f, fT);
-         return () => {
-           VT.current = null, dT.disconnect(), clearInterval(kT), window.removeEventListener("resize", fT), XT()
+       }
+   },
+   11683: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Ip,
+       f: () => jp,
+       h: () => lp,
+       k: () => qp
+     });
+     var Zp = gp(64),
+       Tp = gp(20),
+       zp = gp(1946),
+       Op = gp(11691),
+       Dp = gp(11701);
+     let ap = null;
+     const Bp = () => ap,
+ ... (83 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L260-L264` → after: `L810-L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L810-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L810-L870) · [Before (L260-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L260-L264)

```diff
-       }), [TT, wT, NT, yT]), (0, dT.useLayoutEffect)((() => {
-         var TT;
-         null === (TT = VT.current) || void 0 === TT || TT.call(VT)
-       }), [YT.top, YT.belowToasts]), YT
-     }
+       }),
+       Op = pp => (Tp.add(pp), () => {
+         Tp.delete(pp)
+       }),
+       Dp = () => Zp,
+       ap = () => null !== Zp;
+     let Bp = null;
+     const Ip = pp => {
+         Bp = pp
+       },
+       lp = () => {
+         const pp = Bp;
+         return Bp = null, pp
+       },
+       bp = (pp, op) => {
+         var gp, Zp;
+ ... (45 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L266` → after: `L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L872) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L266)

```diff
-   11384: (TT, wT, NT) => {
+   11087: (pp, op, gp) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L269` → after: `L876-L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L876-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L876-L976) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L269)

```diff
-       f: () => yT
+       g: () => zp
+     });
+     const Zp = (pp, op) => {
+         var gp, Zp;
+         return null !== (gp = pp && (null === (Zp = Object.getOwnPropertyDescriptor(pp, op)) || void 0 === Zp ? void 0 : Zp.get)) && void 0 !== gp ? gp : null
+       },
+       Tp = pp => {
+         const op = pp.vendorName;
+         return "string" === typeof op ? op : void 0
+       },
+       zp = pp => {
+         const op = pp;
+         return {
+           index: op.index,
+           id: op.id,
+           connected: op.connected,
+ ... (85 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L286` → after: `L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L993) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L286)

```diff
-   64100: (TT, wT, NT) => {
+   11755: (pp, op, gp) => {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L289` → after: `L996-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L996-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L996-L1051) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L289)

```diff
-       g: () => xT,
+       d: () => Op,
+       h: () => zp,
+       k: () => Zp,
+       o: () => Dp,
+       q: () => Bp,
+       s: () => Ip
+     });
+     const Zp = "controllerActionWheelOpen",
+       Tp = "controllerActionWheelAim",
+       zp = "controllerActionWheelCommit",
+       Op = "controllerActionWheelClose",
+       Dp = "controllerActionWheelPick";
+     let ap = !1;
+     const Bp = () => ap,
+       Ip = pp => {
+         ap = pp
+ ... (40 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L292-L294` → after: `L1054-L1058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1054-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L1054-L1058) · [Before (L292-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L292-L294)

```diff
-       n: () => hT,
-       r: () => mT,
-       t: () => VT
+       k: () => mp,
+       o: () => Up,
+       q: () => Mp,
+       u: () => Xp,
+       y: () => Fp
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L296-L298` → after: `L1060-L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1060-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L1060-L1068) · [Before (L296-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L296-L298)

```diff
-     const dT = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
-       yT = [0, 1, 2, 0, 2, 3],
-       rT = [4, 5];
+     var Zp = gp(20),
+       Tp = gp(11791),
+       zp = gp(11797),
+       Op = gp(1735);
+     const Dp = 40;
+     let ap = !1,
+       Bp = null,
+       Ip = null,
+       lp = 0;
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L300-L301` → after: `L1070-L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1070-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L1070-L1074) · [Before (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L300-L301)

```diff
-     function xT(TT, wT, NT, dT, yT) {
-       for (let xT = 0; xT < 6; xT++) rT.includes(xT) === yT && WT(TT, wT, NT, dT, xT)
+     function bp() {
+       let pp = 0;
+       return op => {
+         pp >= Dp || (pp++, (0, Op.l)("frame", `${op} at ${(0,zp.d)(performance.now())} ms${pp===Dp?" (last of these lines)":""}`))
+       }
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L304-L305` → after: `L1077-L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1077-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L1077-L1095) · [Before (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L304-L305)

```diff
-     function YT(TT, wT, NT, dT) {
-       for (let yT = 0; yT < 6; yT++) WT(TT, wT, NT, dT, yT)
+     function jp() {
+       if (lp = 0, ap) return;
+       ap = !0, document.hidden && (Bp = performance.now()), document.addEventListener("visibilitychange", (() => {
+         document.hidden ? (Bp = performance.now(), Ip = null) : Ip = performance.now()
+       }));
+       const pp = bp();
+       Zp.e.subscribe("cameraZoomSet", (op => {
+         0 === lp && op > 0 ? pp(`zoom left first person (to ${op.toFixed(1)})`) : lp > 0 && 0 === op && pp("zoom back to first person"), lp = op
+       }));
+       const op = bp(),
+         gp = {
+           requestEmoteWheelHoldOpen: "held key",
+           requestToggleEmoteWheel: "toggle",
+           requestEmoteWheelPadOpen: "pad",
+           requestEmoteRepeatLast: "pad tap, or the last emote"
+         };
+ ... (3 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L308-L318` → after: `L1098-L1099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1098-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L1098-L1099) · [Before (L308-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L308-L318)

```diff
-     function GT(TT, wT, NT, dT, yT) {
-       for (let rT = 0; rT < 3; rT++) {
-         const [xT, GT] = [(rT + 1) % 3, (rT + 2) % 3];
-         for (const oT of [-1, 1])
-           for (const VT of [-1, 1]) {
-             const hT = [NT[0], NT[1], NT[2]];
-             hT[xT] += oT * dT[xT] / 2, hT[GT] += VT * dT[GT] / 2;
-             const mT = [yT, yT, yT];
-             mT[rT] = dT[rT] + yT, YT(TT, wT, hT, mT)
-           }
-       }
+     function qp(pp, op, gp) {
+       (0, Op.o)("frame") && (0, Op.l)("frame", `${pp} prewarm ${op} after ${Math.round(gp)} ms, at ${(0,zp.d)(performance.now())} ms`)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L321-L337` → after: `L1102-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1102-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L1102-L1103) · [Before (L321-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L321-L337)

```diff
-     function oT(TT, wT, NT, rT, xT) {
-       for (let YT = 0; YT < 6; YT++)
-         for (const GT of [0, 1]) {
-           const [oT, VT, hT] = [GT + 2, GT + 1, (GT + 3) % 4], mT = TT.length / 3;
-           for (const [wT, yT] of [
-               [GT, VT],
-               [oT, VT],
-               [oT, hT],
-               [GT, hT]
-             ])
-             for (let GT = 0; GT < 3; GT++) {
-               const oT = dT[3 * (4 * YT + wT) + GT],
-                 VT = dT[3 * (4 * YT + yT) + GT];
-               TT.push((oT + (VT - oT) * xT) * rT / 2 + NT[GT])
-             }
-           for (const TT of yT) wT.push(mT + TT)
- ... (1 more removed lines; see GitHub link above)
+     function Cp(pp, op) {
+       (0, Op.o)("frame") && (0, Op.l)("frame", `chat effect prewarm scope ${pp}, worn in the room: [${op.join(", ")}], at ${(0,zp.d)(performance.now())} ms`)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L341-L352` → after: `L1107-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1107-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L1107-L1109) · [Before (L341-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L341-L352)

```diff
-       const dT = [wT[0] - TT[0], wT[1] - TT[1], wT[2] - TT[2]],
-         yT = [(TT[0] + wT[0]) / 2, (TT[1] + wT[1]) / 2, (TT[2] + wT[2]) / 2],
-         rT = [];
-       for (let xT = 0; xT < 3; xT++) {
-         const YT = (xT + 1) % 3,
-           GT = (xT + 2) % 3;
-         for (const oT of [TT[YT], wT[YT]])
-           for (const VT of [TT[GT], wT[GT]]) {
-             const TT = [0, 0, 0],
-               wT = [NT, NT, NT];
-             TT[xT] = yT[xT], wT[xT] = dT[xT] + NT, TT[YT] = oT, TT[GT] = VT, rT.push([TT, wT])
-           }
+       if ((0, Op.o)("frame")) {
+         const Zp = "menu" === gp ? "for the menu's tiles" : "for a player present";
+         (0, Op.l)("frame", `chat effect prewarm drew ${pp} ${Zp} after ${Math.round(op)} ms, at ${(0,zp.d)(performance.now())} ms`)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L358-L382` → after: `L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L1114) · [Before (L358-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L358-L382)

```diff
-       const dT = wT[0][0],
-         yT = [],
-         rT = [];
-       for (const [xT, GT] of wT) YT(yT, rT, [xT[0] - dT[0], xT[1] - dT[1], xT[2] - dT[2]], GT);
-       return TT.createGameMesh({
-         positions: yT,
-         indices: rT
-       }, NT, dT)
-     }
- 
-     function mT(TT, wT, NT, dT) {
-       const yT = [],
-         rT = [];
-       for (const [xT, GT, oT, VT, hT, mT] of wT) YT(yT, rT, [VT + .5, hT + .5, mT + .5], [xT, GT, oT]);
-       return TT.createGameMesh({
-         positions: yT,
- ... (9 more removed lines; see GitHub link above)
+       (0, Op.o)("frame") && (0, Op.l)("frame", `emote wheel drawn closed (opacity ${gp}) ${pp} after ${Math.round(op)} ms, at ${(0,zp.d)(performance.now())} ms`)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L384-L391` → after: `L1116-L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1116-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L1116-L1129) · [Before (L384-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L384-L391)

```diff
-   },
-   64260: (TT, wT, NT) => {
-     NT.d(wT, {
-       c: () => YT
-     });
-     var dT = NT(64257);
-     const yT = 5,
-       rT = [0, 0, 0],
+ 
+     function rp(pp, op, gp) {
+       (0, Op.o)("frame") && (0, Op.l)("frame", `join wait prewarm ${pp} ${op} after ${Math.round(gp)} ms, at ${(0,zp.d)(performance.now())} ms`)
+     }
+ 
+     function dp(pp) {
+       (0, Op.o)("frame") && (0, Op.l)("frame", `join wait prewarm off (${pp}), at ${(0,zp.d)(performance.now())} ms`)
+     }
+ 
+     function Vp() {
+       (0, Op.o)("frame") && (0, Op.l)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,zp.d)(performance.now())} ms`)
+     }
+     const vp = 1e3,
+       Sp = 5e3,
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L393-L395` → after: `L1131-L1133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1131-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L1131-L1133) · [Before (L393-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L393-L395)

```diff
-         x: 0,
-         y: 0,
-         distSq: 0
+         watching: !1,
+         longestMs: 0,
+         frames: 0
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L398-L435` → after: `L1136-L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1136-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L1136-L1138) · [Before (L398-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L398-L435)

```diff
-     function YT(TT, wT, NT, YT, GT, oT) {
-       let [VT, hT, mT] = YT;
-       const WT = (VT + .5 - NT[0]) ** 2 + (hT - NT[1]) ** 2 + (mT + .5 - NT[2]) ** 2;
-       let BT = null;
-       WT <= oT ** 2 && (rT[0] = VT + .5, rT[1] = hT + GT, rT[2] = mT + .5, BT = wT.projectWorldPosToViewport(rT));
-       const FT = null !== BT && BT.x > -yT && BT.x < 100 + yT && BT.y > -yT && BT.y < 100 + yT;
-       return (0, dT.e)(TT, !FT), FT ? (xT.x = BT.x, xT.y = BT.y, xT.distSq = WT, xT) : null
-     }
-   },
-   40089: (TT, wT, NT) => {
-     NT.d(wT, {
-       e: () => yT,
-       h: () => rT
-     });
-     var dT = NT(78);
-     class yT {
- ... (22 more removed lines; see GitHub link above)
+     function Fp(pp) {
+       var op;
+       Rp.watching && (Rp.frames++, Rp.longestMs = Math.max(Rp.longestMs, pp), null !== (op = sp) && void 0 !== op && op.tailOver && np())
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L439-L442` → after: `L1146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L1146) · [Before (L439-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L439-L442)

```diff
-       const [wT, NT] = (0, dT.useState)((() => TT.get()));
-       return (0, dT.useEffect)((() => (NT(TT.get()), TT.subscribe((() => {
-         NT(TT.get())
-       })))), [TT]), wT
+       Ap = pp
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L453-L458` → after: `L1150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L1150) · [Before (L453-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L453-L458)

```diff
-       let wT = dT.get(TT);
-       return wT || (wT = {
-         hidden: TT.hidden,
-         x: NaN,
-         y: NaN
-       }, dT.set(TT, wT)), wT
+       return pp.join(",")
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L462-L463` → after: `L1154-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1154-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L1154-L1175) · [Before (L462-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L462-L463)

```diff
-       const NT = yT(TT);
-       NT.hidden !== wT && (NT.hidden = wT, TT.hidden = wT)
+       yp = {
+         atMs: performance.now(),
+         by: pp,
+         slots: kp(op)
+       }
+     }
+ 
+     function np() {
+       var pp;
+       const op = sp;
+       if (null === op) return;
+       sp = null, null !== op.timer && clearTimeout(op.timer);
+       const {
+         longestMs: gp,
+         frames: Zp
+       } = Rp;
+ ... (6 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L467-L468` → after: `L1179-L1192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1179-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L1179-L1192) · [Before (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L467-L468)

```diff
-       const dT = yT(TT);
-       dT.x === wT && dT.y === NT || (dT.x = wT, dT.y = NT, TT.style.translate = `${wT}vw ${NT}vh`)
+       if (null !== sp && null === sp.closedMs) return;
+       if (np(), !(0, Op.o)("frame") || Jp >= Dp) return;
+       const Zp = performance.now(),
+         ap = (0, Tp.b)(),
+         lp = [`emote wheel opened (${pp}) at ${(0,zp.d)(Zp)} ms`];
+       null === yp ? lp.push("never drawn before", null === ap ? "no render loss" : "a render loss before") : lp.push(`last drawn ${Math.round(Zp-yp.atMs)} ms before (${yp.by})`, yp.slots === kp(op) ? "slots same" : "slots changed", null !== ap && ap >= yp.atMs ? "a render loss si … [truncated]
+         return null === Bp ? "page not hidden since the frame topic started" : null === Ip ? `page hidden ${Math.round(pp-Bp)} ms before, not shown since` : `page last hidden ${Math.round(pp-Bp)} ms before (for ${Math.round(Ip-Bp)} ms)`
+       }(Zp), `backend ${Ap}`), sp = {
+         openedMs: Zp,
+         closedMs: null,
+         tailOver: !1,
+         text: lp.join(", "),
+         timer: null
+       }, Rp.longestMs = 0, Rp.frames = 0, Rp.watching = !0
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L470` → after: `L1194-L1281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1194-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/200.js#L1194-L1281) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/200.js#L470)

```diff
-   }
+ 
+     function mp(pp) {
+       Mp("open", pp);
+       const op = sp;
+       null !== op && null === op.closedMs && (op.closedMs = performance.now(), op.timer = setTimeout((() => {
+         op.tailOver = !0, op.timer = setTimeout(np, Sp)
+       }), vp))
+     }
+   },
+   11767: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => bp
+     });
+     var Zp = gp(1662),
+       Tp = gp(2353),
+       zp = gp(11087),
+ ... (72 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/201.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/201.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/201.js#L4-L6) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/201.js#L4-L12)

```diff
-   40474: (TT, wT, NT) => {
-     NT.d(wT, {
-       d: () => RT,
-       g: () => AT,
-       k: () => WT,
-       m: () => MT,
-       o: () => mT,
-       r: () => DT,
-       t: () => ST
+   37795: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       EverythingMenu: () => RO
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L14-L22` → after: `L8-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L8-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/201.js#L8-L33) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/201.js#L14-L22)

```diff
-     var dT = NT(37346),
-       yT = NT(4103),
-       rT = NT(4105),
-       xT = NT(11384),
-       YT = NT(1826),
-       GT = NT(40089),
-       oT = NT(78),
-       VT = NT(93),
-       hT = NT(1513);
+     var Zp = gp(64),
+       Tp = gp(79),
+       zp = gp(1437),
+       Op = gp(1233),
+       Dp = gp(4239),
+       ap = gp(106),
+       Bp = gp(1521),
+       Ip = gp(2611),
+       lp = gp(6611),
+       bp = gp(1903),
+       jp = gp(18),
+       qp = gp(1401),
+       Cp = gp(1415),
+       ip = gp(1946),
+       Up = gp(432),
+       rp = gp(776),
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L24-L28` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/201.js#L35-L36) · [Before (L24-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/201.js#L24-L28)

```diff
-     function mT() {
-       var TT;
-       return (0, YT.j)(yT.h, (0, yT.D)()), (0, hT.jsx)(hT.Fragment, {
-         children: null === (TT = (0, yT.D)()) || void 0 === TT ? void 0 : TT.content
-       })
+     function Lp(pp) {
+       return Object.keys(pp).some((pp => pp.startsWith("__reactFiber$")))
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L34` → after: `L99-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L99-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/201.js#L99-L475) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/201.js#L34)

```diff
-         show: NT
+         setApplySettingsCallback: op
+       } = pp;
+       const {
+         clientEscMenuOptions: gp
+       } = (0, jp.m)(["clientEscMenuOptions"]), [Tp, zp] = (0, Zp.useState)(!1), [Op, Dp] = (0, Zp.useState)(!1), [ap, Bp] = (0, Zp.useState)(6400), [Ip, lp] = (0, Zp.useState)(3600), [bp, qp] = (0, Zp.useState)(!1), [Cp, ip] = (0, Zp.useState)(!1);
+ 
+       function Up(pp) {
+         const op = "screenshot" === pp ? Dp : zp;
+         op(!0);
+         const gp = bp ? "normals" : Cp ? "depth" : null;
+         tp.devTools.downloadScene(pp, {
+           width: ap,
+           height: Ip,
+           colouring: gp
+         }).catch((pp => {
+           console.error("Couldn't download the scene", pp)
+ ... (361 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L36-L37` → after: `L477-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L477-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/201.js#L477-L548) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/201.js#L36-L37)

```diff
-       (0, YT.j)(yT.h, (0, yT.D)());
-       const GT = null === (wT = (0, yT.D)()) || void 0 === wT ? void 0 : wT.menu;
+       const {
+         t: Op,
+         selectedLanguage: Dp
+       } = (0, Bp.D)(), {
+         hideSocialLocationFrom: Ip
+       } = (0, jp.m)(["hideSocialLocationFrom"]), lp = (0, yo.usePurchasesAllowed)(), bp = (0, wo.i)();
+       (0, So.f)();
+       const Cp = (0, Np.d)(),
+         {
+           userContext: ip,
+           isUserContextUpdating: Up
+         } = (0, zp.d)(),
+         [rp, Vp] = (0, Zp.useState)(null !== (op = ip.getPlayerName()) && void 0 !== op ? op : ""),
+         [vp, Sp] = (0, Zp.useState)(null),
+         Rp = (0, jo.mc)((0, Bp.o)(Dp.code, "general:timeLeft"), ip.superRankInfo),
+         Fp = null === (gp = (0, so.b)(!0)) || void 0 === gp ? void 0 : gp.text,
+ ... (56 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L40-L44` → after: `L556-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L556-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/201.js#L556-L787) · [Before (L40-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/201.js#L40-L44)

```diff
-         NT || (null === GT || void 0 === GT || null === (TT = GT.onClose) || void 0 === TT || TT.call(GT), (0, rT.o)())
-       }), [NT, GT]), (0, oT.useEffect)((() => NT ? (0, xT.f)(rT.u, rT.f) : void 0), [NT]), (0, hT.jsx)(dT.e, {
-         showing: NT,
-         globallyUniqueKey: "clientGameMenu",
-         children: null === GT || void 0 === GT ? void 0 : GT.content
+         Vp(null !== (pp = ip.getPlayerName()) && void 0 !== pp ? pp : "")
+       }), [ip]), (0, Zp.useEffect)((() => {
+         if (!to || Up) return;
+         let pp = !1;
+         return ho(!0), Qo([]), bo.d.getPlayerProfile(ip, {
+           lowerCaseName: ip.getPlayerName().toLowerCase()
+         }).then((op => {
+           pp || Qo(op.socialLinks)
+         })).catch((pp => {
+           console.error("Failed to load social links", pp)
+         })).finally((() => {
+           pp || ho(!1)
+         })), () => {
+           pp = !0
+         }
+       }), [to, Up, ip]), (0, fp.jsxs)("div", {
+ ... (216 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L47` → after: `L794-L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L794-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/201.js#L794-L945) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/201.js#L47)

```diff
-     const BT = new Map;
+     gp(37973);
+     var zg = gp(37975),
+       Og = gp(5319),
+       Dg = gp(1574),
+       ag = gp(1941),
+       Bg = gp(37991),
+       Ig = gp(38010);
+     const lg = [.8, .9, 1, 1.1, 1.25],
+       bg = (0, Zp.memo)((function(pp) {
+         let {
+           inGame: op
+         } = pp;
+         const {
+           t: gp,
+           selectedLanguage: Zp
+         } = (0, Bp.D)(), {
+ ... (136 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L50-L51` → after: `L948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/201.js#L948) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/201.js#L50-L51)

```diff
-       let wT = BT.get(TT);
-       return wT || (wT = new GT.e, BT.set(TT, wT)), wT
+       return `${Math.round(100*pp)}%`
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L56` → after: `L1031-L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L1031-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/201.js#L1031-L1032) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/201.js#L56)

```diff
-         placement: wT = "bottom"
+         setting: op,
+         value: gp
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L58-L63` → after: `L1034-L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L1034-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/201.js#L1034-L1061) · [Before (L58-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/201.js#L58-L63)

```diff
-       const NT = (0, oT.useRef)(null);
-       return (0, oT.useLayoutEffect)((() => FT(wT).claim(NT.current)), [wT]), (0, hT.jsx)("div", {
-         ref: NT,
-         id: `clientGameHud-${wT}`,
-         style: {
-           display: "contents"
+       const {
+         t: Tp
+       } = (0, Bp.D)(), zp = (0, Qo.d)(), [Op, Dp] = (0, Zp.useState)(null), [ap, Ip] = (0, Zp.useState)(!1), [lp, bp] = (0, Zp.useState)(null);
+       return (0, Zp.useEffect)((() => {
+         "remindersOn" === op && (0, dg.f)().then((pp => {
+           zp.current && bp((() => pp))
+         }), (pp => {
+           console.error("Couldn't tell whether this device can take push notifications:", pp)
+         }))
+       }), [op, zp]), (0, fp.jsx)(hp.d, {
+         className: ko()({
+           DailyDropSettingFailed: ap
+         }),
+         label: Tp(vg[op].label),
+         checked: null !== Op && void 0 !== Op ? Op : gp,
+         note: ap ? Tp("dailyDrop:settingFailed") : void 0,
+ ... (12 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L69` → after: `L1130-L1435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L1130-L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/201.js#L1130-L1435) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/201.js#L69)

```diff
-       return (0, GT.h)(FT(TT))
+       var op, Tp, zp;
+       let {
+         minChunkAddDist: Op,
+         getValue: Ip,
+         onChange: lp,
+         setApplySettingsCallback: bp
+       } = pp;
+       const {
+         t: qp
+       } = (0, Bp.D)(), {
+         clientEscMenuOptions: Cp
+       } = (0, jp.m)(["clientEscMenuOptions", "showDistantNametags"]), [, dp] = (0, Zp.useReducer)((pp => pp + 1), 0);
+       (0, ip.f)("updatedChunkLoadDist", dp);
+       const vp = (0, Zp.useRef)(Cp.antiAliasing),
+         Sp = (0, Zp.useRef)(Cp.useWebGpu),
+         [Rp, Ap] = (0, Zp.useState)(null),
+ ... (290 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L74-L75` → after: `L1440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R1440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/201.js#L1440) · [Before (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/201.js#L74-L75)

```diff
-         children: wT,
-         placement: NT = "bottom"
+         onSent: op
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L77-L78` → after: `L1442-L1641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L1442-L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/201.js#L1442-L1641) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/201.js#L77-L78)

```diff
-       const dT = ST(NT);
-       return dT ? (0, VT.createPortal)(wT, dT) : null
+       const {
+         t: gp
+       } = (0, Bp.D)(), {
+         gameState: Tp
+       } = (0, jp.m)(["gameState"]), zp = (0, gZ.l)(), [Op] = (0, Zp.useState)(zZ.l), {
+         opened: Dp
+       } = Op, [ap, Ip] = (0, Zp.useState)(Dp.kind), [lp, bp] = (0, Zp.useState)(Dp.categories), [qp, Cp] = (0, Zp.useState)(Dp.severities), [ip, Up] = (0, Zp.useState)(Dp.text), [rp, dp] = (0, Zp.useState)(Dp.game), [Vp, vp] = (0, Zp.useState)([]), [Sp, Rp] = (0, Zp.useState)(!1) … [truncated]
+       kp.current = {
+         kind: ap,
+         categories: lp,
+         severities: qp,
+         text: ip,
+         game: rp
+       }, (0, Zp.useEffect)((() => () => {
+         Jp.current = !1, Lp.current || (0, zZ.p)(kp.current, Op)
+       }), [Op]);
+ ... (184 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L83-L88` → after: `L1645-L1649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R1645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L1645-L1649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/201.js#L1645-L1649) · [Before (L83-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/201.js#L83-L88)

```diff
-       const TT = (0, GT.h)(DT);
-       return (0, hT.jsx)("div", {
-         className: "ClientGameTopCentre",
-         style: null === TT ? void 0 : {
-           "--top-hud-floor": `${TT}px`
-         },
+       const [pp, op] = (0, Zp.useState)(0);
+       return (0, Zp.useEffect)((() => {
+         (0, oZ.b)()
+       }), []), (0, fp.jsx)("div", {
+         className: "SettingsMenuRightInner",
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L90` → after: `L1651-L1709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R1651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L1651-L1709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/201.js#L1651-L1709) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/201.js#L90)

```diff
-           placement: "topCentre"
+           onSent: () => {
+             op((pp => pp + 1))
+           }
+         }, pp)
+       })
+     }
+ 
+     function bZ() {
+       return Promise.all([gp.e(104), gp.e(176), gp.e(175), gp.e(171), gp.e(341)]).then((() => gp(43456))).then((pp => ({
+         default: pp.ShaderPackCategory
+       })), (pp => (console.error("Failed to load the shader pack settings", pp), {
+         default: jZ
+       })))
+     }
+ 
+     function jZ() {
+ ... (43 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L104-L109` → after: `L1716-L1718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R1716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L1716-L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/201.js#L1716-L1718) · [Before (L104-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/201.js#L104-L109)

```diff
-         children: wT,
-         showing: NT,
-         globallyUniqueKey: rT,
-         alwaysMountChildren: xT = !1,
-         doGameplayStartStopOnShow: YT = !0,
-         keepsMovement: GT = !1
+         section: op,
+         landing: gp,
+         children: Tp
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L111` → after: `L1720-L1737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R1720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L1720-L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/201.js#L1720-L1737) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/201.js#L111)

```diff
-       return (0, yT.b)(!0, NT, rT, GT), (0, dT.e)(YT, NT), NT || xT ? wT : null
+       const {
+         t: zp
+       } = (0, Bp.D)(), [Op, Dp] = (0, Zp.useState)((() => (0, Sp.b)(gp)));
+       !Op && (0, Sp.b)(gp) && Dp(!0);
+       const [ap, Ip, lp] = (0, qZ.g)(Op, {
+         rootSelector: ".SettingsMenu"
+       });
+       return (0, qZ.c)(lp, ap, !0), (0, fp.jsxs)("section", {
+         ref: Ip,
+         className: "SettingsSection",
+         [UZ]: op,
+         "data-pad-initial-area": gp === op || void 0,
+         children: [(0, fp.jsx)(xp.f, {
+           label: zp(Sp.h[op].displayName)
+         }), ap && Tp, !ap && (0, fp.jsx)("div", {
+           className: "SettingsSectionPending"
+ ... (2 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L113-L131` → after: `L1739-L1814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R1739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L1739-L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/201.js#L1739-L1814) · [Before (L113-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/201.js#L113-L131)

```diff
-   },
-   11384: (TT, wT, NT) => {
-     NT.d(wT, {
-       e: () => rT,
-       f: () => yT
-     });
-     let dT = null;
-     const yT = function(TT) {
-         const wT = {
-           cycle: TT,
-           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
-         };
-         return dT = wT, () => {
-           dT === wT && (dT = null)
-         }
-       },
- ... (3 more removed lines; see GitHub link above)
+     const vZ = (0, Zp.memo)((function(pp) {
+       let {
+         tab: op,
+         landing: gp,
+         inGame: Tp,
+         minChunkAddDist: zp,
+         getApplySetter: Op
+       } = pp;
+       switch (op) {
+         case "account":
+           return (0, fp.jsx)(Zg, {
+             inGame: Tp
+           });
+         case "general":
+           return (0, fp.jsx)(bg, {
+             inGame: Tp
+ ... (60 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L133-L150` → after: `L1816-L2006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R1816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L1816-L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/201.js#L1816-L2006) · [Before (L133-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/201.js#L133-L150)

```diff
-   },
-   66666: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       Smp2OnboardingUi: () => RT
-     });
-     var dT = NT(78),
-       yT = NT(1318),
-       rT = NT.n(yT),
-       xT = NT(64297),
-       YT = NT(32),
-       GT = NT(40474),
-       oT = NT(3837),
-       VT = NT(2628),
-       hT = NT(1501),
-       mT = NT(5002),
-       WT = NT(26),
- ... (2 more removed lines; see GitHub link above)
+     }));
+ 
+     function SZ(pp) {
+       return pp ? "general" : "account"
+     }
+     const RZ = new Map,
+       FZ = [2, 2],
+       AZ = new Map,
+       yZ = (0, Zp.memo)((function(pp) {
+         let {
+           show: op
+         } = pp;
+         const {
+           gameState: gp,
+           openSettingsCategory: Tp
+         } = (0, jp.m)(["gameState", "openSettingsCategory"]), {
+ ... (175 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L154` → after: `L2010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R2010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/201.js#L2010) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/201.js#L154)

```diff
-         store: wT
+         show: op
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L156-L163` → after: `L2012-L2100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R2012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L2012-L2100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/201.js#L2012-L2100) · [Before (L156-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/201.js#L156-L163)

```diff
-       const NT = function(TT) {
-           const [wT, NT] = (0, dT.useState)((() => TT.get()));
-           return (0, dT.useEffect)((() => {
-             const wT = YT.h.subscribe(BT.b, (TT => {
-               NT(TT)
-             }));
-             return NT(TT.get()), () => {
-               YT.h.unsubscribe(wT)
+       return op ? (0, fp.jsx)(PZ, {}) : null
+     }
+ 
+     function PZ() {
+       const pp = (0, WZ.e)();
+       return (0, fp.jsxs)(Zp.Suspense, {
+         fallback: (0, fp.jsx)("div", {
+           className: "CharacterCustomisationLoading",
+           children: (0, fp.jsx)(Ep.d, {})
+         }),
+         children: [pp && (0, fp.jsx)(GZ, {
+           leaderboard: (0, fp.jsx)(cZ, {})
+         }), !pp && (0, fp.jsx)(Pp.d, {
+           children: (0, fp.jsxs)("div", {
+             className: "LobbyLeaderboardPage",
+             children: [(0, fp.jsx)(mZ.d, {}), (0, fp.jsx)(cZ, {})]
+ ... (73 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L165-L172` → after: `L2102-L2598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R2102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L2102-L2598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/201.js#L2102-L2598) · [Before (L165-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/201.js#L165-L172)

```diff
-           }), [TT]), wT
-         }(wT),
-         yT = (0, mT.c)(),
-         {
-           openInGameMenuName: rT,
-           openEverythingMenuName: xT
-         } = (0, WT.i)(["openInGameMenuName", "openEverythingMenuName"]),
-         RT = !yT && null === rT && null === xT;
+           }), rp && Up]
+         })
+       })
+     }
+     var oT = gp(2670),
+       gT = gp(4286),
+       ZT = gp(38328);
+ 
+     function TT(pp) {
+       let {
+         canInvite: op
+       } = pp;
+       const {
+         t: gp
+       } = (0, Bp.D)(), {
+         shownLobbyName: Zp
+ ... (481 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L174` → after: `L2600-L2607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R2600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L2600-L2607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/201.js#L2600-L2607) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/201.js#L174)

```diff
-         wT.setShowing(RT)
+         if (!Do || !gp) return;
+         const pp = (0, uT.f)(Op),
+           op = (0, Fo.v)((op => !0 !== op.newPlayerDeal && !pp.includes(op.item))),
+           Zp = op && (0, LT.k)(op, VT.v);
+         op && Zp && ((0, yp.reportAnalyticsClick)({
+           id: "store.login_resume",
+           value: op.item
+         }), (0, Fo.l)(Zp))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L176-L191` → after: `L2609-L2748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R2609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L2609-L2748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/201.js#L2609-L2748) · [Before (L176-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/201.js#L176-L191)

```diff
-       const AT = Boolean(NT.path);
-       return (0, dT.useEffect)((() => {
-         if (AT) return (0, oT.f)()
-       }), [AT]), RT ? (0, FT.jsxs)(FT.Fragment, {
-         children: [NT.path && (0, FT.jsx)(GT.g, {
-           placement: "topRight",
-           children: (0, FT.jsx)(ST, {
-             path: NT.path
-           })
-         }), NT.reward && (0, FT.jsxs)(hT.d, {
-           level: 3,
-           surface: "hud",
-           className: "Smp2RewardCard",
-           role: "status",
-           style: {
-             "--smp2-reward-show-ms": `${BT.e}ms`
+       const ao = gp && "gift" === To,
+         Bo = (0, Zp.useRef)(ao);
+       Bo.current = ao;
+       const Io = "none" !== Ip.recipient.status,
+         bo = (0, Zp.useRef)(!1);
+       (0, Zp.useEffect)((() => {
+         ao ? Io && !bo.current && (bo.current = !0, (0, xT.d)((() => Bo.current))) : bo.current = !1
+       }), [ao, Io]);
+       const jo = (0, LT.s)({
+         superRankDaysLeft: Oo.superRankDaysLeft,
+         openedThisSession: hT || gp,
+         seenNewItems: (0, Fo.j)()
+       });
+       (0, Zp.useEffect)((() => {
+         (0, Fo.r)(jo)
+       }), [jo]);
+ ... (124 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L193-L195` → after: `L2750-L2899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R2750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L2750-L2899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/201.js#L2750-L2899) · [Before (L193-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/201.js#L193-L195)

```diff
-           children: [(0, FT.jsx)("span", {
-             className: "Smp2RewardBurst",
-             "aria-hidden": "true"
+           onAct: () => {
+             Lo("superRank")
+           }
+         })
+       }));
+       const Wo = null === Xo;
+       if (Wo && !Hp && Yp(!0), !Wo && !Hp) return Xo;
+       const co = (0, fp.jsx)(mT.b, {
+         selfName: ap ? Op.getPlayerName() : "",
+         giftRecipient: Ip,
+         suggestionsVersion: null !== (op = null === kp || void 0 === kp ? void 0 : kp.seq) && void 0 !== op ? op : 0,
+         pulseSignal: Wo ? Sp : 0,
+         focusedSignalRef: Fp,
+         disabled: Ro || !ap
+       });
+       return (0, fp.jsxs)(fp.Fragment, {
+ ... (134 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L197-L200` → after: `L2901-L3154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R2901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L2901-L3154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/201.js#L2901-L3154) · [Before (L197-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/201.js#L197-L200)

```diff
-             className: "Smp2RewardIcon",
-             children: (0, FT.jsx)(VT.b, {
-               itemName: NT.reward.icon,
-               amount: 1
+             className: "SocialMenuHiddenLocationWarningText",
+             children: Op("socialBar:locationIsHidden")
+           })]
+         }), gp && (0, fp.jsx)("div", {
+           className: "SocialMenuLoading",
+           children: (0, fp.jsx)(Ep.d, {})
+         }), !gp && 0 === op.length && (0, fp.jsx)(zz.d, {
+           icon: "user-plus",
+           children: Op("socialBar:noFriends")
+         }), !gp && op.length > 0 && (0, fp.jsx)("div", {
+           className: "PlayerRows",
+           children: (0, fp.jsx)(az.d, {
+             lazyLoadedClassName: "SocialMenuFriendsLazy",
+             observerUpdateDeps: [op],
+             children: op.map(((pp, gp) => (0, fp.jsx)(Zz.i, {
+               playerSocialPreview: pp,
+ ... (238 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L203-L207` → after: `L3264-L3278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R3264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L3264-L3278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/201.js#L3264-L3278) · [Before (L203-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/201.js#L203-L207)

```diff
-             className: "Smp2RewardText",
-             children: [(0, FT.jsx)("strong", {
-               children: NT.reward.title
-             }), (0, FT.jsx)("span", {
-               children: NT.reward.text
+             className: "SeasonPassHeaderFootnotes",
+             children: [qp && !Cp && rp && (0, fp.jsxs)("span", {
+               className: "SeasonPassHeaderBoost",
+               children: [(0, fp.jsx)(Yp.e, {
+                 name: "angles-up"
+               }), " ", Zp("seasonPass:xpBoostActive", {
+                 multiplier: rp.multiplier,
+                 time: (0, Jz.c)(Math.ceil((rp.endsAtMs - jp) / 6e4))
+               })]
+             }), qp && !Cp && !rp && (0, fp.jsx)("span", {
+               className: "SeasonPassHeaderHint",
+               children: Zp("seasonPass:playToEarn")
+             }), Tp.type === sz.d.ANONYMOUS && (0, fp.jsx)("span", {
+               className: "SeasonPassHeaderGuest",
+               children: Zp("seasonPass:logInToKeep")
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L210-L211` → after: `L3281-L3285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R3281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L3281-L3285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/201.js#L3281-L3285) · [Before (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/201.js#L210-L211)

```diff
-         }, NT.reward.id)]
-       }) : null
+         }), (0, fp.jsx)(Lz.d, {
+           count: op.claimable.length,
+           claiming: gp
+         })]
+       })
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L216` → after: `L3296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R3296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L3296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/201.js#L3296) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/201.js#L216)

```diff
-         path: wT
+         view: op
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L218-L233` → after: `L3298-L3342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R3298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L3298-L3342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/201.js#L3298-L3342) · [Before (L218-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/201.js#L218-L233)

```diff
-       const NT = wT.steps[wT.step],
-         dT = (0, xT.e)(NT);
-       return (0, FT.jsxs)(hT.d, {
-         level: 2,
-         surface: "hud",
-         className: "Smp2PathCard",
-         children: [(0, FT.jsx)("span", {
-           className: "Smp2PathTitle",
-           children: wT.title
-         }), (0, FT.jsx)("div", {
-           className: "Smp2PathSegments",
-           "aria-hidden": "true",
-           children: wT.steps.map(((TT, NT) => (0, FT.jsx)("span", {
-             className: rT()("Smp2PathSegment", {
-               Filled: NT < wT.step,
-               Current: NT === wT.step
+       const {
+         t: gp,
+         selectedLanguage: Tp
+       } = (0, Bp.D)(), {
+         config: zp,
+         state: Op
+       } = op, Dp = zp.tierCount, ap = (0, Fz.o)(op) ? (0, Sz.f)(zp, Op.xp, Dp) : null, [Ip, lp] = (0, Zp.useState)(null), bp = (0, Zp.useRef)(!0);
+       if ((0, Zp.useEffect)((() => (bp.current = !0, () => {
+           bp.current = !1
+         })), []), null === ap && null === Ip) return null;
+       return (0, fp.jsx)("div", {
+         className: "SeasonPassTrackUnlockAll",
+         children: (0, fp.jsx)(pz.d, {
+           tooltipInner: (0, fp.jsx)("div", {
+             className: "CircleInfoTooltip",
+             children: gp(Op.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
+ ... (29 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L235-L241` → after: `L3344-L3431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R3344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L3344-L3431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/201.js#L3344-L3431) · [Before (L235-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/201.js#L235-L241)

```diff
-           }, TT.key)))
-         }), (0, FT.jsxs)("div", {
-           className: "Smp2PathStep",
-           children: [(0, FT.jsx)(hT.d, {
-             level: 2,
-             surface: "tint",
-             className: "Smp2PathStepIcon",
+           })
+         })
+       })
+     }
+     var wz = gp(38481),
+       Pz = gp(1966),
+       Hz = gp(37868),
+       uz = gp(6818),
+       Yz = gp(38487),
+       xz = gp(38492);
+ 
+     function Qz(pp) {
+       var op, gp;
+       let {
+         view: Tp,
+         claimingKeys: Op,
+ ... (72 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L243-L244` → after: `L3433-L3434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R3433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L3433-L3434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/201.js#L3433-L3434) · [Before (L243-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/201.js#L243-L244)

```diff
-               itemName: NT.icon,
-               amount: 1
+               track: "free",
+               name: lp("seasonPass:freeTrack")
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L253` → after: `L3437-L3882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R3437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L3437-L3882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/201.js#L3437-L3882) · [Before (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/201.js#L253)

```diff
-         }, `${wT.step}`)]
+         }), (0, fp.jsx)("div", {
+           className: "SeasonPassTrackScroller",
+           ref: bp,
+           onPointerDown: () => {
+             Sp.current = !0
+           },
+           onScroll: pp => {
+             const op = Jp.current,
+               {
+                 scrollLeft: gp,
+                 scrollTop: Zp
+               } = pp.currentTarget;
+             Ap || (null === op || void 0 === op ? void 0 : op.left) === gp && op.top === Zp || sp()
+           },
+           children: (0, fp.jsxs)("div", {
+             className: "SeasonPassTrackRow",
+ ... (430 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L257` → after: `L4124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R4124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L4124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/201.js#L4124) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/201.js#L257)

```diff
-   40089: (TT, wT, NT) => {
+   38316: (pp, op, gp) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L260` → after: `L4127-L4133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R4127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L4127-L4133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/201.js#L4127-L4133) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/201.js#L260)

```diff
-       h: () => rT
+       i: () => Ip,
+       j: () => lp,
+       n: () => Bp,
+       p: () => Cp,
+       t: () => jp,
+       v: () => bp,
+       w: () => ip
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L262-L279` → after: `L4135-L4158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R4135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L4135-L4158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/201.js#L4135-L4158) · [Before (L262-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/201.js#L262-L279)

```diff
-     var dT = NT(78);
-     class yT {
-       constructor() {
-         this.value = null, this.listeners = new Set
-       }
-       set(TT) {
-         if (TT !== this.value) {
-           this.value = TT;
-           for (const TT of this.listeners) TT()
-         }
-       }
-       claim(TT) {
-         return this.set(TT), () => {
-           this.value === TT && this.set(null)
-         }
-       }
- ... (2 more removed lines; see GitHub link above)
+     var Zp = gp(767),
+       Tp = gp(812),
+       zp = gp(3257),
+       Op = gp(38319),
+       Dp = gp(6216);
+     const ap = 420,
+       Bp = 200,
+       Ip = .146,
+       lp = 16;
+ 
+     function bp(pp, op) {
+       const gp = (pp - 2 * lp) / Dp.c,
+         Zp = Math.floor(Math.min(op, ap, gp));
+       return Zp >= Bp ? Zp : 0
+     }
+ 
+ ... (8 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L281-L283` → after: `L4160-L4224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R4160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L4160-L4224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/201.js#L4160-L4224) · [Before (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/201.js#L281-L283)

```diff
-       subscribe(TT) {
-         return this.listeners.add(TT), () => {
-           this.listeners.delete(TT)
+       return Tp
+     }
+     const qp = 15;
+ 
+     function Cp(pp) {
+       return pp.some((pp => pp >>> 16 > 0))
+     }
+ 
+     function ip(pp) {
+       return Tp.n.some((op => {
+         var gp, Zp;
+         const Tp = pp[op],
+           Dp = void 0 === Tp || null === (gp = (0, zp.j)(op, Tp)) || void 0 === gp ? void 0 : gp.attachments;
+         return null !== (Zp = null === Dp || void 0 === Dp ? void 0 : Dp.some((pp => {
+           var op;
+           return void 0 !== pp.animation || void 0 !== (0, Op.c)(null !== (op = pp.texture) && void 0 !== op ? op : pp.modelGlb)
+ ... (49 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L285` → after: `L4226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R4226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L4226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/201.js#L4226) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/201.js#L285)

```diff
-       }
+       }), [pp, op])
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L289-L292` → after: `L4237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R4237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L4237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/201.js#L4237) · [Before (L289-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/201.js#L289-L292)

```diff
-       const [wT, NT] = (0, dT.useState)((() => TT.get()));
-       return (0, dT.useEffect)((() => (NT(TT.get()), TT.subscribe((() => {
-         NT(TT.get())
-       })))), [TT]), wT
+       return (0, Zp.b)(Tp, pp)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/202.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/202.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783)

#### 1. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L4-L34` → after: `L4-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L4-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/202.js#L4-L173) · [Before (L4-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/202.js#L4-L34)

```diff
-   11458: (TT, wT, NT) => {
-     NT.d(wT, {
-       c: () => xT
-     });
-     var dT = NT(11462),
-       yT = NT(727),
-       rT = NT(792);
- 
-     function xT(TT) {
-       var wT, NT;
-       if ((0, yT.s)(TT)) return !0;
-       const xT = null !== (wT = null === (NT = rT.siteUsedData[rT.siteUsed]) || void 0 === NT ? void 0 : NT.adConfig.showRewardedAds) && void 0 !== wT && wT;
-       for (const yT in TT) {
-         const wT = TT[yT];
-         if (null !== wT && void 0 !== wT && wT.items)
-           for (const TT in wT.items)
- ... (15 more removed lines; see GitHub link above)
+   41491: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => ip,
+       f: () => rp,
+       h: () => jp,
+       k: () => Vp,
+       m: () => bp,
+       n: () => dp,
+       q: () => Up
+     });
+     var Zp = gp(38201),
+       Tp = gp(4273),
+       zp = gp(4281),
+       Op = gp(11654),
+       Dp = gp(1946),
+       ap = gp(41109),
+ ... (154 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L36-L40` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/202.js#L175) · [Before (L36-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/202.js#L36-L40)

```diff
-       return !TT.hidden && (wT || !TT.isRewardedAd)
-     }
- 
-     function yT(TT) {
-       return "object" === typeof TT ? TT.option : TT
+       return Sp(pp).some((pp => Rp(pp, op)))
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L44-L57` → after: `L179-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L179-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/202.js#L179-L266) · [Before (L44-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/202.js#L44-L57)

```diff
-       var NT;
-       if ("dropdown" === (null === (NT = TT.userInput) || void 0 === NT ? void 0 : NT.type) && "object" === typeof TT.userInput.dropdownOptions[0]) {
-         for (const NT of TT.userInput.dropdownOptions)
-           if (yT(NT) === wT) return "object" === typeof NT ? NT.cost : TT.cost;
-         console.error("Didn't find matching option for dropdown item. Item:", TT, "input:", wT)
-       }
-       return TT.cost
-     }
- 
-     function xT(TT, wT, NT) {
-       var dT;
-       const yT = null !== (dT = NT.excludedPlayers) && void 0 !== dT ? dT : [wT];
-       return TT.filter((TT => !yT.includes(TT)))
-     }
+       return Sp(pp).some((pp => {
+         var gp;
+         return pp.getBoundingClientRect().bottom > op.top && 0 !== (null === (gp = pp.closest(`.${Dp.g}-exit`)) || void 0 === gp ? void 0 : gp.getBoundingClientRect().height) && Rp(pp, op)
+       }))
+     }
+ 
+     function Sp(pp) {
+       return Array.from(pp.querySelectorAll(`:scope > .${Dp.g} .NotificationToast`))
+     }
+ 
+     function Rp(pp, op) {
+       const gp = pp.getBoundingClientRect(),
+         Zp = new DOMMatrixReadOnly(getComputedStyle(pp).transform).m41;
+       return gp.width > 0 && op.left < gp.right - Zp + ap && op.right > gp.left - Zp - ap
+     }
+     const Fp = {
+ ... (72 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L60-L63` → after: `L269-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L269-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/202.js#L269-L591) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/202.js#L60-L63)

```diff
-       h: () => yT,
-       i: () => xT,
-       m: () => dT
-     })
+       e: () => Tp,
+       i: () => zp
+     });
+     var Zp = gp(64);
+ 
+     function Tp(pp) {
+       return Dp(pp, ap)
+     }
+ 
+     function zp(pp) {
+       return Dp(pp, Bp)
+     }
+ 
+     function Op(pp) {
+       return `${Math.floor(pp/60)}:${String(pp%60).padStart(2,"0")}`
+     }
+ ... (307 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/203.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/203.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L4-L18` → after: `L4-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L4-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L4-L29) · [Before (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L4-L18)

```diff
-   43352: (TT, wT, NT) => {
-     var dT = {
-       "./cape_cow_cream.png": 30456,
-       "./cape_cow_normal.png": 30459,
-       "./cape_creator_level1.png": 30467,
-       "./cape_creator_level2.png": 30476,
-       "./cape_creator_level3.png": 30479,
-       "./cape_gift.png": 30485,
-       "./cape_none.png": 30489,
-       "./cape_pig.png": 30497,
-       "./cape_sheep.png": 30506,
-       "./cape_super.png": 30515,
-       "./cape_super_inverted.png": 30519,
-       "./cape_youtuber.png": 30521
-     };
+   41491: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => ip,
+       f: () => rp,
+       h: () => jp,
+       k: () => Vp,
+       m: () => bp,
+       n: () => dp,
+       q: () => Up
+     });
+     var Zp = gp(38201),
+       Tp = gp(4273),
+       zp = gp(4281),
+       Op = gp(11654),
+       Dp = gp(1946),
+       ap = gp(41109),
+ ... (10 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L21-L22` → after: `L32-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L32-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L32-L45) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L21-L22)

```diff
-       var wT = rT(TT);
-       return NT(wT)
+       var op;
+       let {
+         show: gp
+       } = pp;
+       (0, Dp.h)(Tp.c, (0, Tp.C)());
+       const ap = null === (op = (0, Tp.C)()) || void 0 === op ? void 0 : op.menu;
+       return (0, Bp.useEffect)((() => {
+         var pp;
+         gp || (null === ap || void 0 === ap || null === (pp = ap.onClose) || void 0 === pp || pp.call(ap), (0, zp.p)())
+       }), [gp, ap]), (0, Bp.useEffect)((() => gp ? (0, Op.d)(zp.y, zp.g) : void 0), [gp]), (0, lp.jsx)(Zp.e, {
+         showing: gp,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === ap || void 0 === ap ? void 0 : ap.content
+       })
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L26-L30` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L50-L51) · [Before (L26-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L26-L30)

```diff
-       if (!NT.o(dT, TT)) {
-         var wT = new Error("Cannot find module '" + TT + "'");
-         throw wT.code = "MODULE_NOT_FOUND", wT
-       }
-       return dT[TT]
+       let op = qp.get(pp);
+       return op || (op = new ap.d, qp.set(pp, op)), op
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L32-L36` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L53) · [Before (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L32-L36)

```diff
-     yT.keys = function() {
-       return Object.keys(dT)
-     }, yT.resolve = rT, TT.exports = yT, yT.id = 43352
-   },
-   43344: (TT, wT, NT) => {
+ 
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L38` → after: `L55-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L55-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L55-L65) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L38)

```diff
-       return void 0 === TT ? void 0 : [TT[0], TT[1], TT[2]]
+       let {
+         placement: op = "bottom"
+       } = pp;
+       const gp = (0, Bp.useRef)(null);
+       return (0, Bp.useLayoutEffect)((() => Cp(op).claim(gp.current)), [op]), (0, lp.jsx)("div", {
+         ref: gp,
+         id: `clientGameHud-${op}`,
+         style: {
+           display: "contents"
+         }
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L42-L58` → after: `L69-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L69-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L69-L87) · [Before (L42-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L42-L58)

```diff
-       const wT = TT.particles;
-       return {
-         opts: {
-           texture: wT.texture,
-           capacity: wT.capacity,
-           minLifeTime: wT.minLifeTime,
-           maxLifeTime: wT.maxLifeTime,
-           minSize: wT.minSize,
-           maxSize: wT.maxSize,
-           minEmitPower: wT.minEmitPower,
-           maxEmitPower: wT.maxEmitPower,
-           emitRate: wT.emitRate,
-           gravity: dT(wT.gravity),
-           dir1: dT(wT.dir1),
-           dir2: dT(wT.dir2),
-           colorGradients: wT.colorGradients,
- ... (1 more removed lines; see GitHub link above)
+       return (0, ap.e)(Cp(pp))
+     }
+ 
+     function rp(pp) {
+       let {
+         children: op,
+         placement: gp = "bottom"
+       } = pp;
+       const Zp = Up(gp);
+       return Zp ? (0, Ip.createPortal)(op, Zp) : null
+     }
+     const dp = new ap.d;
+ 
+     function Vp() {
+       const pp = (0, ap.e)(dp);
+       return (0, lp.jsx)("div", {
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L60-L61` → after: `L89-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L89-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L89-L92) · [Before (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L60-L61)

```diff
-         half: [wT.width / 2, wT.height / 2, wT.depth / 2]
-       }
+         children: (0, lp.jsx)(ip, {
+           placement: "topCentre"
+         })
+       })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L67` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L95) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L67)

```diff
-   43338: (TT, wT, NT) => {
+   38201: (pp, op, gp) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L69-L70` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L97) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L69-L70)

```diff
-       d: () => yT,
-       f: () => dT
+       e: () => zp
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L72-L226` → after: `L99-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L99-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L99-L112) · [Before (L72-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L72-L226)

```diff
-     const dT = 130,
-       yT = {
-         hat: {
-           hat_0_0: 141,
-           hat_0_1: 141,
-           hat_0_2: 141,
-           hat_0_3: 141,
-           hat_0_4: 141,
-           hat_0_5: 141,
-           hat_0_6: 141,
-           hat_13_0: 148,
-           hat_13_1: 148,
-           hat_13_2: 148,
-           hat_13_3: 148,
-           hat_13_4: 148,
-           hat_13_5: 148,
- ... (139 more removed lines; see GitHub link above)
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
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L228` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L114) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L228)

```diff
-   43335: (TT, wT, NT) => {
+   38592: (pp, op, gp) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L230-L231` → after: `L116-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L116-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L116-L121) · [Before (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L230-L231)

```diff
-       c: () => GT,
-       g: () => VT,
+       D: () => vp,
+       G: () => bp,
+       I: () => Ap,
+       d: () => rp,
+       e: () => Up,
+       i: () => Cp,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L233` → after: `L123-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L123-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L123-L128) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L233)

```diff
-       l: () => mT
+       n: () => ap,
+       o: () => Bp,
+       q: () => Ip,
+       u: () => lp,
+       y: () => dp,
+       z: () => Vp
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L235-L404` → after: `L130-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L130-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L130-L157) · [Before (L235-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L235-L404)

```diff
-     var dT = NT(147),
-       yT = NT(3126),
-       rT = NT(43338);
-     const xT = {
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
- ... (154 more removed lines; see GitHub link above)
+     var Zp = gp(64),
+       Tp = gp(4870),
+       zp = gp(4344),
+       Op = gp(20),
+       Dp = gp(6386);
+     const ap = 8,
+       Bp = "InGameHeaderContainer",
+       Ip = "TopRightElements",
+       lp = "TopRightAlerts";
+ 
+     function bp(pp) {
+       const [op] = (0, Tp.c)(), [gp, zp] = (0, Zp.useState)(!1);
+       return (0, Zp.useLayoutEffect)((() => {
+         if (!pp) return;
+         const op = document.querySelector(`.${Bp}`),
+           gp = document.querySelector(`.${Ip}`),
+ ... (12 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L406-L433` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L159) · [Before (L406-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L406-L433)

```diff
-         const ST = dT + yT.yawOffset;
-         var AT;
-         return this.started ? xT.yaw += ((AT = ST - xT.yaw) - 2 * Math.PI * Math.round(AT / (2 * Math.PI))) * Math.min(8 * rT, 1) : xT.yaw = ST, this.started = !0, xT.seated = "perched" === hT && this.perchLocked, xT.clip = null === (wT = yT.clips) || void 0 === wT ? void 0 : wT[ … [truncated]
-       }
-       reset() {
-         this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
-       }
-       tricking(TT) {
-         return void 0 !== TT.trick && this.trickS < TT.trick.lengthS
-       }
-       stepTrick(TT, wT, NT) {
-         var dT;
-         this.trickS += NT;
-         const {
-           trick: yT
-         } = TT;
- ... (12 more removed lines; see GitHub link above)
+       }), [pp, op]), gp
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L436-L437` → after: `L168-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L168-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L168-L171) · [Before (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L436-L437)

```diff
-     function oT(TT, wT) {
-       return TT.bobAmplitude * Math.sin(2 * Math.PI * TT.bobHz * wT)
+     function dp(pp, op, gp) {
+       for (const Zp of gp) op.includes(Zp) || pp.observe(Zp);
+       for (const Zp of op) gp.includes(Zp) || pp.unobserve(Zp);
+       return gp
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L441-L448` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L175) · [Before (L441-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L441-L448)

```diff
-       let NT = rT.f;
-       for (const rT of YT) {
-         const YT = TT[rT];
-         if (void 0 === YT) continue;
-         const GT = (0, dT.b)(xT[rT], YT);
-         void 0 !== GT && GT > NT && !hT((0, dT.b)(yT.e[rT], YT), wT) && (NT = GT)
-       }
-       return (NT - rT.f) / 64
+       return Sp(pp).some((pp => Rp(pp, op)))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L452-L456` → after: `L179-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L179-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L179-L181) · [Before (L452-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L452-L456)

```diff
-       var NT;
-       const dT = null !== (NT = null === TT || void 0 === TT ? void 0 : TT.attachments) && void 0 !== NT ? NT : [];
-       return dT.length > 0 && dT.every((TT => {
-         var NT, dT;
-         return null !== (NT = null === (dT = TT.hideOnArmourPartsEquip) || void 0 === dT ? void 0 : dT.some(wT)) && void 0 !== NT && NT
+       return Sp(pp).some((pp => {
+         var gp;
+         return pp.getBoundingClientRect().bottom > op.top && 0 !== (null === (gp = pp.closest(`.${Dp.g}-exit`)) || void 0 === gp ? void 0 : gp.getBoundingClientRect().height) && Rp(pp, op)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L460-L462` → after: `L185-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L185-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L185-L186) · [Before (L460-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L460-L462)

```diff
-     function mT(TT, wT, NT, dT, yT) {
-       const [rT, xT, YT] = NT;
-       TT[0] = wT[0] + rT * yT + YT * dT, TT[1] = wT[1] + xT, TT[2] = wT[2] - rT * dT + YT * yT
+     function Sp(pp) {
+       return Array.from(pp.querySelectorAll(`:scope > .${Dp.g} .NotificationToast`))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L464-L472` → after: `L188-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L188-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L188-L198) · [Before (L464-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L464-L472)

```diff
-   },
-   42215: (TT, wT, NT) => {
-     NT.d(wT, {
-       c: () => yT,
-       e: () => xT
-     });
-     var dT = NT(7281);
-     const yT = "particle-",
-       rT = new Set(dT.c);
+ 
+     function Rp(pp, op) {
+       const gp = pp.getBoundingClientRect(),
+         Zp = new DOMMatrixReadOnly(getComputedStyle(pp).transform).m41;
+       return gp.width > 0 && op.left < gp.right - Zp + ap && op.right > gp.left - Zp - ap
+     }
+     const Fp = {
+       top: null,
+       bottom: null,
+       belowToasts: null
+     };
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L475` → after: `L201-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L201-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L201-L263) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L475)

```diff
-       return rT.has(TT)
+       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pp,
+         gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         Tp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const [Dp, Bp] = (0, Zp.useState)(Fp), Ip = (0, Zp.useRef)(null);
+       return (0, Zp.useLayoutEffect)((() => {
+         if (!pp) return;
+         const Zp = new ResizeObserver((() => {
+           Sp()
+         }));
+         Zp.observe(pp), op && op !== pp && Zp.observe(op);
+         let Dp = [],
+           bp = null;
+ 
+         function Up(pp, op, gp) {
+           Bp((Zp => Zp.top === pp && Zp.bottom === op && Zp.belowToasts === gp ? Zp : {
+             top: pp,
+ ... (47 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L478` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L266) · [Before (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L478)

```diff
-   11546: (TT, wT, NT) => {
+   11654: (pp, op, gp) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L480-L482` → after: `L268-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L268-L269) · [Before (L480-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L480-L482)

```diff
-       b: () => xT,
-       d: () => GT,
-       e: () => YT
+       c: () => zp,
+       d: () => Tp
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L484-L490` → after: `L271-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L271-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L271-L279) · [Before (L484-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L484-L490)

```diff
-     NT(32);
-     var dT = NT(2490),
-       yT = NT(1793),
-       rT = NT(1777);
-     const xT = TT => {
-         var wT, NT;
-         return (0, rT.j)() && null !== (wT = null === (NT = (0, yT.e)()) || void 0 === NT ? void 0 : NT.getGlyphForNoaAction(TT)) && void 0 !== wT ? wT : null
+     let Zp = null;
+     const Tp = function(pp) {
+         const op = {
+           cycle: pp,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return Zp = op, () => {
+           Zp === op && (Zp = null)
+         }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L492-L494` → after: `L281-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L281-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L281-L284) · [Before (L492-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L492-L494)

```diff
-       YT = "controllerGlyph:",
-       GT = TT => TT.startsWith(YT);
-     rT.c, dT.g, dT.c
+       zp = () => {
+         var pp;
+         return null !== (pp = Zp) && void 0 !== pp && pp.canCycle() ? Zp.cycle : null
+       }
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L496-L498` → after: `L286-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L286-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L286-L294) · [Before (L496-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L496-L498)

```diff
-   43332: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       openCharacterPreview: () => Lw
+   65295: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => ap,
+       f: () => Op,
+       j: () => Dp,
+       m: () => Bp,
+       n: () => lp,
+       o: () => bp,
+       r: () => Ip
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L500-L521` → after: `L296-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L296-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L296-L298) · [Before (L500-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L500-L521)

```diff
-     var dT = NT(42464),
-       yT = NT(3200),
-       rT = NT(706),
-       xT = NT(40161),
-       YT = NT(3131),
-       GT = NT(40173),
-       oT = NT(41129),
-       VT = NT(41395),
-       hT = NT(42400),
-       mT = NT(41699),
-       WT = NT(41576),
-       BT = NT(41695),
-       FT = NT(41588),
-       RT = NT(43287),
-       ST = NT(42423),
-       AT = NT(43265),
- ... (6 more removed lines; see GitHub link above)
+     const Zp = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
+       Tp = [0, 1, 2, 0, 2, 3],
+       zp = [4, 5];
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L523-L555` → after: `L300-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L300-L301) · [Before (L523-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L523-L555)

```diff
-     function uT() {
-       return Promise.all([NT.e(314), NT.e(376), NT.e(0)]).then((() => NT(63996)))
-     }
-     var fT = NT(42568),
-       kT = NT(43335),
-       XT = NT(43344),
-       UT = NT(42850);
-     var lT = NT(5698),
-       bT = NT(42745);
-     const gT = [0, 1, 0];
-     class eT {
-       constructor(TT) {
-         this.node = TT, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
-         for (const wT of TT.getChildTransformNodes()) this.nodesByName.set(wT.name, wT), this.rests.set(wT.name, (0, bT.f)(wT))
-       }
-       play(TT, wT) {
- ... (17 more removed lines; see GitHub link above)
+     function Op(pp, op, gp, Zp, Tp) {
+       for (let Op = 0; Op < 6; Op++) zp.includes(Op) === Tp && jp(pp, op, gp, Zp, Op)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L558-L560` → after: `L304-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L304-L305) · [Before (L558-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L558-L560)

```diff
-     function LT(TT) {
-       let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-       return new mT.m(TT[0] * wT, TT[1] * wT, TT[2] * wT)
+     function Dp(pp, op, gp, Zp) {
+       for (let Tp = 0; Tp < 6; Tp++) jp(pp, op, gp, Zp, Tp)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L679-L691` → after: `L308-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L308-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L308-L318) · [Before (L679-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L679-L691)

```diff
-     function jT(TT) {
-       const wT = [],
-         NT = [],
-         dT = [],
-         yT = [],
-         rT = void 0 !== TT.width ? TT.width : void 0 !== TT.size ? TT.size : 1,
-         xT = void 0 !== TT.height ? TT.height : void 0 !== TT.size ? TT.size : 1,
-         YT = 0 === TT.sideOrientation ? 0 : TT.sideOrientation || cT.c.DEFAULTSIDE,
-         GT = rT / 2,
-         oT = xT / 2;
-       NT.push(-GT, -oT, 0), dT.push(0, 0, -1), yT.push(0, KT.c ? 1 : 0), NT.push(GT, -oT, 0), dT.push(0, 0, -1), yT.push(1, KT.c ? 1 : 0), NT.push(GT, oT, 0), dT.push(0, 0, -1), yT.push(1, KT.c ? 0 : 1), NT.push(-GT, oT, 0), dT.push(0, 0, -1), yT.push(0, KT.c ? 0 : 1), wT.push(0) … [truncated]
-       const VT = new cT.c;
-       return VT.indices = wT, VT.positions = NT, VT.normals = dT, VT.uvs = yT, VT
+     function ap(pp, op, gp, Zp, Tp) {
+       for (let zp = 0; zp < 3; zp++) {
+         const [Op, ap] = [(zp + 1) % 3, (zp + 2) % 3];
+         for (const Bp of [-1, 1])
+           for (const Ip of [-1, 1]) {
+             const lp = [gp[0], gp[1], gp[2]];
+             lp[Op] += Bp * Zp[Op] / 2, lp[ap] += Ip * Zp[ap] / 2;
+             const bp = [Tp, Tp, Tp];
+             bp[zp] = Zp[zp] + Tp, Dp(pp, op, lp, bp)
+           }
+       }
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L694-L738` → after: `L321-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L321-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L321-L336) · [Before (L694-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L694-L738)

```diff
-     function PT(TT) {
-       let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const dT = new iT.e(TT, NT);
-       wT.sideOrientation = iT.e._GetDefaultSideOrientation(wT.sideOrientation), dT._originalBuilderSideOrientation = wT.sideOrientation;
-       return jT(wT).applyToMesh(dT, wT.updatable), wT.sourcePlane && (dT.translate(wT.sourcePlane.normal, -wT.sourcePlane.d), dT.setDirection(wT.sourcePlane.normal.scale(-1))), dT
-     }
-     let qT = !1;
-     qT || (qT = !0, cT.c.CreatePlane = jT, iT.e.CreatePlane = (TT, wT, NT, dT, yT) => PT(TT, {
-       size: wT,
-       width: wT,
-       height: wT,
-       sideOrientation: yT,
-       updatable: dT
-     }, NT));
-     var zT = NT(43320),
- ... (29 more removed lines; see GitHub link above)
+     function Bp(pp, op, gp, zp, Op) {
+       for (let Dp = 0; Dp < 6; Dp++)
+         for (const ap of [0, 1]) {
+           const [Bp, Ip, lp] = [ap + 2, ap + 1, (ap + 3) % 4], bp = pp.length / 3;
+           for (const [op, Tp] of [
+               [ap, Ip],
+               [Bp, Ip],
+               [Bp, lp],
+               [ap, lp]
+             ])
+             for (let ap = 0; ap < 3; ap++) {
+               const Bp = Zp[3 * (4 * Dp + op) + ap],
+                 Ip = Zp[3 * (4 * Dp + Tp) + ap];
+               pp.push((Bp + (Ip - Bp) * Op) * zp / 2 + gp[ap])
+             }
+           for (const pp of Tp) op.push(bp + pp)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L770-L801` → after: `L339-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L339-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L339-L352) · [Before (L770-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L770-L801)

```diff
-     var OT = NT(147),
-       CT = NT(43338);
-     const ZT = 2.2 - .05;
-     class IT {
-       constructor(TT, wT, NT) {
-         this.camera = TT, this.scale = wT, this.pitch = NT, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
-       }
-       get rise() {
-         return this.nametagRise
-       }
-       wear(TT, wT) {
-         this.worn.set(TT, wT), this.raise()
-       }
-       setFits(TT) {
-         this.fits = TT, this.raise()
-       }
- ... (16 more removed lines; see GitHub link above)
+ 
+     function Ip(pp, op, gp) {
+       const Zp = [op[0] - pp[0], op[1] - pp[1], op[2] - pp[2]],
+         Tp = [(pp[0] + op[0]) / 2, (pp[1] + op[1]) / 2, (pp[2] + op[2]) / 2],
+         zp = [];
+       for (let Op = 0; Op < 3; Op++) {
+         const Dp = (Op + 1) % 3,
+           ap = (Op + 2) % 3;
+         for (const Bp of [pp[Dp], op[Dp]])
+           for (const Ip of [pp[ap], op[ap]]) {
+             const pp = [0, 0, 0],
+               op = [gp, gp, gp];
+             pp[Op] = Tp[Op], op[Op] = Zp[Op] + gp, pp[Dp] = Bp, pp[ap] = Ip, zp.push([pp, op])
+           }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L804-L823` → after: `L356-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L356-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L356-L365) · [Before (L804-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L804-L823)

```diff
-     var tT = NT(43244);
-     const QT = (HT = 4, Tw = tT.k, HT / (8 * Tw));
-     var HT, Tw;
-     class ww {
-       constructor(TT, wT) {
-         this.animator = TT, this.attachments = wT, this.walk = null, this.cycle = 0, this.shown = !1
-       }
-       set(TT) {
-         TT !== this.walk && (this.release(), this.walk = TT, this.cycle = 0)
-       }
-       write(TT) {
-         const {
-           walk: wT,
-           animator: NT
-         } = this;
-         null !== wT && (NT.isAnimationPlaying(GT.i.Emote) ? this.release() : (this.cycle = (this.cycle + TT * QT) % 1, wT.bodyPose(NT).apply(NT, wT.clipTime(this.cycle), 1, !0), this.attachments.writeWalk(wT, this.cycle, 1), this.shown = !0))
- ... (4 more removed lines; see GitHub link above)
+ 
+     function lp(pp, op, gp) {
+       const Zp = op[0][0],
+         Tp = [],
+         zp = [];
+       for (const [Op, ap] of op) Dp(Tp, zp, [Op[0] - Zp[0], Op[1] - Zp[1], Op[2] - Zp[2]], ap);
+       return pp.createGameMesh({
+         positions: Tp,
+         indices: zp
+       }, gp, Zp)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L825-L838` → after: `L367-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L367-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L367-L375) · [Before (L825-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L825-L838)

```diff
-     var Nw = NT(42876),
-       dw = NT(43257),
-       yw = (NT(43267), NT(41753), NT(43270), NT(37431)),
-       rw = NT(39589),
-       xw = NT(43348);
-     let Yw, Gw, ow, Vw, hw, mw, Ww, Bw, Fw, Rw, Sw, Aw, Dw, Mw;
-     const uw = 8.33,
-       fw = document.createElement("canvas");
-     async function kw() {
-       await new Promise((TT => {
-         setTimeout((() => {
-           TT()
-         }), 100)
-       }))
+ 
+     function bp(pp, op, gp, Zp) {
+       const Tp = [],
+         zp = [];
+       for (const [Op, ap, Bp, Ip, lp, bp] of op) Dp(Tp, zp, [Ip + .5, lp + .5, bp + .5], [Op, ap, Bp]);
+       return pp.createGameMesh({
+         positions: Tp,
+         indices: zp
+       }, gp, Zp)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L843-L855` → after: `L378-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L378-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L378-L382) · [Before (L843-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L843-L855)

```diff
-     function Uw(TT, wT) {
-       if (!Vw) return;
-       const xT = (0, yT.e)();
-       if (xT.gJ(!1), dT.d.Player.meshApi.updatePlayerCosmetic(xT.wZ, Ww, TT, wT, !0), Aw.wear(TT, wT), "cape" === TT)
-         if (wT === rT.f) hw.PU(!1);
-         else {
-           hw.PU(!0);
-           hw.material.diffuseTexture = new RT.b(NT(43352)(`./cape_${wT}.png`), hw.dTT(), {
-             invertY: !1,
-             samplingMode: RT.b.NEAREST_NEAREST_MIPLINEAR
-           })
-         }
-       "walk" !== TT ? "pet" === TT ? Xw.pet = Rw.setPet(wT) : "aura" === TT ? Xw.aura = Rw.setAura(wT) : Xw[TT] = Fw.update(TT, wT) : Mw.set((0, Nw.e)(wT))
+     function jp(pp, op, gp, zp, Op) {
+       let [Dp, ap, Bp] = gp, [Ip, lp, bp] = zp;
+       const jp = pp.length / 3;
+       for (let Tp = 4 * Op; Tp < 4 * Op + 4; Tp++) pp.push(Zp[3 * Tp] * Ip / 2 + Dp, Zp[3 * Tp + 1] * lp / 2 + ap, Zp[3 * Tp + 2] * bp / 2 + Bp);
+       for (const Zp of Tp) op.push(jp + Zp)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L858-L860` → after: `L398-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L398-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L398-L404) · [Before (L858-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L858-L860)

```diff
-     function lw(TT, wT) {
-       const [NT, dT] = (0, rw.f)(TT, wT, window.devicePixelRatio);
-       Yw.setSize(Math.max(NT, Math.floor(TT)), Math.max(dT, Math.floor(wT)))
+     function Dp(pp, op, gp, Dp, ap, Bp) {
+       let [Ip, lp, bp] = Dp;
+       const jp = (Ip + .5 - gp[0]) ** 2 + (lp - gp[1]) ** 2 + (bp + .5 - gp[2]) ** 2;
+       let qp = null;
+       jp <= Bp ** 2 && (zp[0] = Ip + .5, zp[1] = lp + ap, zp[2] = bp + .5, qp = op.projectWorldPosToViewport(zp));
+       const Cp = null !== qp && qp.x > -Tp && qp.x < 100 + Tp && qp.y > -Tp && qp.y < 100 + Tp;
+       return (0, Zp.d)(pp, !Cp), Cp ? (Op.x = qp.x, Op.y = qp.y, Op.distSq = jp, Op) : null
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L862` → after: `L406-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L406-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L406-L412) · [Before (L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L862)

```diff
-     let bw = 0;
+   },
+   41109: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Tp,
+       e: () => zp
+     });
+     var Zp = gp(64);
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L864-L921` → after: `L414-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L414-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L414-L415) · [Before (L864-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L864-L921)

```diff
-       constructor(TT, wT) {
-         var NT;
-         this.framing = wT, this.ready = Dw, this.dev = {
-           canvas: () => fw,
-           captureFrame: TT => (0, xw.c)((() => this.closed ? null : fw), (TT => {
-             const wT = ow.onAfterRenderObservable.addOnce(TT);
-             return () => {
-               ow.onAfterRenderObservable.remove(wT)
-             }
-           }), TT),
-           isolateHead(TT) {
-             const wT = mw.getNodeNames(Ww);
-             for (let NT = 0; NT < wT.length; NT++) "HeadMesh" !== wT[NT] && "__root__" !== wT[NT] && "TorsoNode" !== wT[NT] && mw.setNodeEnabled(Ww, NT, !1);
-             if (TT) {
-               const TT = mw.getNamedNode(Ww, "HeadMesh");
-               mw.setNodeDisableColorWrite(Ww, TT, !0, (TT => {
- ... (42 more removed lines; see GitHub link above)
+       constructor() {
+         this.value = null, this.listeners = new Set
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L923-L931` → after: `L417-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L417-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L417-L420) · [Before (L923-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L923-L931)

```diff
-       async untilDrawn(TT) {
-         if (await kw(), "cape" === TT && hw) {
-           const TT = hw.material,
-             wT = null === TT || void 0 === TT ? void 0 : TT.diffuseTexture;
-           wT && !wT.isReady() && (await new Promise((TT => {
-             wT.onLoadObservable.addOnce((() => {
-               TT()
-             }))
-           })), await kw())
+       set(pp) {
+         if (pp !== this.value) {
+           this.value = pp;
+           for (const pp of this.listeners) pp()
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L939-L943` → after: `L423-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L423-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L423-L426) · [Before (L939-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L939-L943)

```diff
-       setOrbit(TT) {
-         ew(TT)
-       }
-       resetCamera() {
-         Gw.inertialAlphaOffset = 0, Gw.inertialBetaOffset = 0, Gw.inertialRadiusOffset = 0, Aw.setFits("player" === this.framing), ew(yw.c[this.framing])
+       claim(pp) {
+         return this.set(pp), () => {
+           this.value === pp && this.set(null)
+         }
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L945-L946` → after: `L428-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L428-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L428-L429) · [Before (L945-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L945-L946)

```diff
-       resize(TT, wT) {
-         lw(TT, wT)
+       get() {
+         return this.value
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L948-L950` → after: `L431-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L431-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L431-L434) · [Before (L948-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L948-L950)

```diff
-       close() {
-         var TT;
-         this.closed || (this.closed = !0, bw--, 0 === bw && (Yw.stopRenderLoop(), null === (TT = Sw) || void 0 === TT || TT.set(null)))
+       subscribe(pp) {
+         return this.listeners.add(pp), () => {
+           this.listeners.delete(pp)
+         }
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L955-L991` → after: `L439-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L439-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L439-L442) · [Before (L955-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L955-L991)

```diff
-       let {
-         yaw: wT,
-         pitch: NT,
-         radius: dT,
-         target: yT
-       } = TT;
-       Aw.orbit((() => {
-         Gw.alpha = wT, Gw.beta = NT, dT && (Gw.radius = dT), yT && Gw.target.set(yT[0], yT[1], yT[2])
-       }))
-     }
- 
-     function Lw(TT, wT) {
-       return TT.appendChild(fw), Yw || function() {
-         Yw = new oT.d(fw, !0, {
-           preserveDrawingBuffer: !0
-         });
- ... (21 more removed lines; see GitHub link above)
+       const [op, gp] = (0, Zp.useState)((() => pp.get()));
+       return (0, Zp.useEffect)((() => (gp(pp.get()), pp.subscribe((() => {
+         gp(pp.get())
+       })))), [pp]), op
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L994-L998` → after: `L445-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L445-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L445-L458) · [Before (L994-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L994-L998)

```diff
-   39625: (TT, wT, NT) => {
-     function dT(TT, wT, NT) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(TT, wT).getContext("2d", NT);
-       const dT = document.createElement("canvas");
-       return dT.width = TT, dT.height = wT, dT.getContext("2d", NT)
+   65455: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => Op,
+       d: () => zp
+     });
+     const Zp = new WeakMap;
+ 
+     function Tp(pp) {
+       let op = Zp.get(pp);
+       return op || (op = {
+         hidden: pp.hidden,
+         x: NaN,
+         y: NaN
+       }, Zp.set(pp, op)), op
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L1002-L1026` → after: `L462-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L462-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L462-L463) · [Before (L1002-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L1002-L1026)

```diff
-       return TT.getContext("2d", wT)
-     }
-     NT.d(wT, {
-       b: () => yT,
-       c: () => dT
-     })
-   },
-   43348: (TT, wT, NT) => {
-     function dT(TT, wT, NT) {
-       return new Promise((dT => {
-         const yT = setTimeout((() => {
-             rT(), dT(null)
-           }), NT),
-           rT = wT((() => {
-             clearTimeout(yT);
-             const wT = TT();
- ... (9 more removed lines; see GitHub link above)
+       const gp = Tp(pp);
+       gp.hidden !== op && (gp.hidden = op, pp.hidden = op)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L1041-L1043` → after: `L467-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/203.js#L467-L468) · [Before (L1041-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/203.js#L1041-L1043)

```diff
-       let [rT, xT] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [TT, wT], YT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : dT, GT = Math.min(Number.isFinite(NT) && NT > 0 ? NT : 1, yT);
-       const oT = Math.max(0, rT, TT) * Math.max(0, xT, wT) * GT * GT;
-       return oT > YT && (GT *= Math.sqrt(YT / oT)), [Math.max(1, Math.floor(Math.max(0, TT) * GT)), Math.max(1, Math.floor(Math.max(0, wT) * GT))]
+       const Zp = Tp(pp);
+       Zp.x === op && Zp.y === gp || (Zp.x = op, Zp.y = gp, pp.style.translate = `${op}vw ${gp}vh`)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/204.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/204.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L4-L48` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L4) · [Before (L4-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L4-L48)

```diff
-   40532: (TT, wT, NT) => {
-     NT.d(wT, {
-       d: () => xT
-     });
-     var dT = NT(11405),
-       yT = NT(2541),
-       rT = NT(1826);
- 
-     function xT(TT) {
-       (0, yT.e)("shotDamageToShow", TT);
-       const wT = (0, dT.j)(TT);
-       (0, rT.i)("yourAttackHit", wT), (0, rT.i)("localGunHitmarker", TT), (0, rT.i)("damagedByOtherPlayer", wT)
-     }
-   },
-   40481: (TT, wT, NT) => {
-     NT.d(wT, {
- ... (29 more removed lines; see GitHub link above)
+   41491: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L51-L78` → after: `L7-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L7-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L7-L12) · [Before (L51-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L51-L78)

```diff
-       e: () => yT
-     })
-   },
-   11561: (TT, wT, NT) => {
-     NT.d(wT, {
-       e: () => GT
-     });
-     var dT = NT(26),
-       yT = NT(2834),
-       rT = NT(1720),
-       xT = NT(1777),
-       YT = NT(6197);
-     const GT = async () => {
-       if ((0, xT.j)()) {
-         if (!0 !== await rT.NotificationProvider.showPromptPopup({
-             title: "controller:menusLeaveGameTitle",
- ... (12 more removed lines; see GitHub link above)
+       f: () => rp,
+       h: () => jp,
+       k: () => Vp,
+       m: () => bp,
+       n: () => dp,
+       q: () => Up
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L80-L157` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L14-L22) · [Before (L80-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L80-L157)

```diff
-     var dT = NT(78);
-     const yT = "bedwarsLobby";
-     var rT = NT(4103),
-       xT = NT(64140),
-       YT = NT(1318),
-       GT = NT.n(YT),
-       oT = NT(425),
-       VT = NT(414),
-       hT = NT(706),
-       mT = NT(26),
-       WT = NT(11561),
-       BT = NT(2541),
-       FT = NT(1763),
-       RT = NT(2445),
-       ST = NT(1828),
-       AT = NT(1414),
- ... (62 more removed lines; see GitHub link above)
+     var Zp = gp(38201),
+       Tp = gp(4273),
+       zp = gp(4281),
+       Op = gp(11654),
+       Dp = gp(1946),
+       ap = gp(41109),
+       Bp = gp(64),
+       Ip = gp(79),
+       lp = gp(1620);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L159-L175` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L24) · [Before (L159-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L159-L175)

```diff
-     function iT(TT) {
-       let {
-         team: wT,
-         gone: NT = !1
-       } = TT;
-       return (0, UT.jsx)("span", {
-         className: GT()("BedwarsBedIcon", {
-           Gone: NT
-         }),
-         children: (0, UT.jsx)(uT.b, {
-           itemName: (0, XT.k)(wT),
-           amount: 0
-         })
-       })
-     }
- 
- ... (1 more removed lines; see GitHub link above)
+     function bp() {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L177-L233` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L26-L27) · [Before (L177-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L177-L233)

```diff
-       let {
-         store: NT,
-         titleKey: dT
-       } = TT;
-       const {
-         t: yT
-       } = (0, AT.G)(), xT = (0, kT.d)(NT, "leaderboard"), YT = (0, kT.d)(NT, "spectators"), VT = (0, MT.l)(), [, hT = "", BT = "", RT = "", , uT = []] = null !== (wT = (0, kT.d)(NT, "hud").wire) && void 0 !== wT ? wT : [], fT = uT.filter((TT => TT[3] > 0)), bT = (0, XT.I)(fT, RT) … [truncated]
-       return (0, UT.jsx)(DT.g, {
-         titleId: "bedwarsBoardTitle",
-         title: yT(`${lT}${dT}`),
-         className: GT()("BedwarsBoard", {
-           BedwarsBoardCols3: jT(uT.length)
-         }),
-         leading: (0, UT.jsxs)(ST.Q, {
-           className: "BedwarsBoardLeave",
-           onClick: () => {
- ... (41 more removed lines; see GitHub link above)
+       return (0, Dp.h)(Tp.c, (0, Tp.C)()), (0, lp.jsx)(lp.Fragment, {
+         children: null === (pp = (0, Tp.C)()) || void 0 === pp ? void 0 : pp.content
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L480-L481` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L34) · [Before (L480-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L480-L481)

```diff
-         wire: wT,
-         startsAt: NT
+         show: gp
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L483-L563` → after: `L36-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L36-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L36-L44) · [Before (L483-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L483-L563)

```diff
-       const [, dT, , yT, rT, xT, YT] = wT, {
-         t: GT
-       } = (0, AT.G)();
-       return (0, UT.jsxs)(vT.g, {
-         waiting: "waiting" === dT,
-         startsAt: NT,
-         children: [xT.length > 0 && (0, UT.jsxs)("span", {
-           className: "BedwarsLobbyTeams",
-           children: [(0, UT.jsx)("span", {
-             className: "BedwarsLobbyPads",
-             children: xT.map((TT => {
-               let [wT, NT, dT] = TT;
-               return (0, UT.jsx)(vT.d, {
-                 className: "BedwarsLobbyPad",
-                 label: YT === wT ? (0, XT.m)(GT, wT) : void 0,
-                 title: (0, XT.m)(GT, wT),
- ... (65 more removed lines; see GitHub link above)
+       (0, Dp.h)(Tp.c, (0, Tp.C)());
+       const ap = null === (op = (0, Tp.C)()) || void 0 === op ? void 0 : op.menu;
+       return (0, Bp.useEffect)((() => {
+         var pp;
+         gp || (null === ap || void 0 === ap || null === (pp = ap.onClose) || void 0 === pp || pp.call(ap), (0, zp.p)())
+       }), [gp, ap]), (0, Bp.useEffect)((() => gp ? (0, Op.d)(zp.y, zp.g) : void 0), [gp]), (0, lp.jsx)(Zp.e, {
+         showing: gp,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === ap || void 0 === ap ? void 0 : ap.content
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L568-L589` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L50-L51) · [Before (L568-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L568-L589)

```diff
-       let {
-         myTeam: wT
-       } = TT;
-       const {
-         t: NT
-       } = (0, AT.G)();
-       return (0, UT.jsxs)("div", {
-         className: "BedwarsBedLostBanner",
-         children: [(0, UT.jsxs)("div", {
-           className: "BedwarsBedLostTitle FullyFancyText",
-           children: [(0, UT.jsx)("span", {
-             className: "BedwarsBedLostItem",
-             children: (0, UT.jsx)(uT.b, {
-               itemName: (0, XT.k)(wT),
-               amount: 0
-             })
- ... (6 more removed lines; see GitHub link above)
+       let op = qp.get(pp);
+       return op || (op = new ap.d, qp.set(pp, op)), op
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L594-L598` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L56) · [Before (L594-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L594-L598)

```diff
-         hud: wT,
-         wire: NT,
-         moments: yT,
-         matchEvents: rT,
-         onToastsUnder: xT
+         placement: op = "bottom"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L600-L614` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L58-L59) · [Before (L600-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L600-L614)

```diff
-       const [YT, oT] = (0, dT.useState)(null), [VT, hT] = (0, dT.useState)(null), {
-         top: WT
-       } = (0, HT.F)(VT, YT), {
-         isTouchScreen: BT
-       } = (0, mT.i)(["isTouchScreen"]), FT = (0, ww.p)(Tw.k) && BT;
-       (0, Nw.e)(VT, WT),
-       function(TT, wT, NT) {
-         (0, dw.c)(TT, wT, yw, NT && (TT => {
-           NT(null !== TT && (0, HT.B)(TT.part, TT.rect))
-         }))
-       }(VT, WT, xT);
-       const [, , , RT, , ST, AT, DT, MT] = NT, uT = null !== yT.toast && (0, UT.jsx)(Bw, {
-         toast: yT.toast
-       }, `toast-${yT.toast.id}`), fT = "scheduled" === DT[0] && (0 === AT.length || wT.shrinkAt < wT.scheduleAt[0]);
-       return (0, UT.jsxs)("div", {
+       const gp = (0, Bp.useRef)(null);
+       return (0, Bp.useLayoutEffect)((() => Cp(op).claim(gp.current)), [op]), (0, lp.jsx)("div", {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L616-L750` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L61) · [Before (L616-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L616-L750)

```diff
-         className: "BedwarsTopHud",
-         style: null === WT ? void 0 : {
-           top: WT
-         },
-         children: [(0, UT.jsxs)("div", {
-           ref: hT,
-           className: "BedwarsTopStatus",
-           children: [(0, UT.jsx)("div", {
-             className: "BedwarsTeamStrip",
-             children: (0, XT.I)(ST, RT).map((TT => (0, UT.jsx)(ow, {
-               team: TT,
-               mine: TT[0] === RT,
-               flashing: yT.flashes.has(TT[0])
-             }, TT[0])))
-           }), (0, UT.jsxs)("div", {
-             className: GT()("BedwarsPhaseRow", {
- ... (119 more removed lines; see GitHub link above)
+         id: `clientGameHud-${op}`,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L752-L780` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L63-L64) · [Before (L752-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L752-L780)

```diff
-           "--event": oT
-         },
-         children: [(0, UT.jsx)("span", {
-           className: "BedwarsEventIcon",
-           children: (0, UT.jsx)(tT.d, {
-             icon: YT,
-             style: {
-               color: oT,
-               fontSize: "1em"
-             }
-           })
-         }), !hT && (0, UT.jsx)("span", {
-           children: dT(`${XT.h}matchEventIn`, {
-             name: VT
-           })
-         }), hT && (0, UT.jsxs)(UT.Fragment, {
- ... (13 more removed lines; see GitHub link above)
+           display: "contents"
+         }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L785-L805` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L69) · [Before (L785-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L785-L805)

```diff
-       let {
-         endsAt: wT
-       } = TT;
-       const {
-         t: NT
-       } = (0, AT.G)(), dT = (0, fT.i)(wT);
-       return (0, UT.jsxs)(QT.d, {
-         level: 3,
-         surface: "hud",
-         className: GT()("BedwarsPhaseChip Red SmallTextBold", {
-           Pulse: 0 !== wT && dT <= 10
-         }),
-         children: [(0, UT.jsx)(FT.d, {
-           name: "triangle-exclamation",
-           className: "BedwarsPhaseIcon"
-         }), (0, UT.jsx)("span", {
- ... (5 more removed lines; see GitHub link above)
+       return (0, ap.e)(Cp(pp))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L820-L821` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L74-L75) · [Before (L820-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L820-L821)

```diff
-         toast: wT,
-         sizer: NT = !1
+         children: op,
+         placement: gp = "bottom"
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L823-L852` → after: `L77-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L77-L78) · [Before (L823-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L823-L852)

```diff
-       const {
-         accent: dT,
-         iconItem: yT,
-         icon: rT = "arrow-up",
-         title: xT,
-         sub: YT
-       } = wT, oT = "team" in dT ? dT.team : null;
-       return (0, UT.jsxs)("div", {
-         className: GT()("BedwarsToast SmallTextBold", "tone" in dT ? dT.tone : "Team", {
-           BedwarsToastSizer: NT
-         }),
-         style: null === oT ? void 0 : (0, XT.p)(oT),
-         "aria-hidden": NT || void 0,
-         children: [null !== yT && (0, UT.jsx)("span", {
-           className: "BedwarsToastItem",
-           children: (0, UT.jsx)(uT.b, {
- ... (14 more removed lines; see GitHub link above)
+       const Zp = Up(gp);
+       return Zp ? (0, Ip.createPortal)(op, Zp) : null
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L854-L858` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L80) · [Before (L854-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L854-L858)

```diff
-     var Fw = NT(4081),
-       Rw = NT(40474),
-       Sw = NT(64207);
-     const Aw = "BedwarsWalletAboveBars";
-     let Dw = 1;
+     const dp = new ap.d;
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L861-L863` → after: `L83-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L83-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L83-L88) · [Before (L861-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L861-L863)

```diff
-       const TT = (0, Fw.l)("currencyAmounts");
-       return TT ? (0, UT.jsx)(Rw.g, {
-         placement: "statBars",
+       const pp = (0, ap.e)(dp);
+       return (0, lp.jsx)("div", {
+         className: "ClientGameTopCentre",
+         style: null === pp ? void 0 : {
+           "--top-hud-floor": `${pp}px`
+         },
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L865` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L90) · [Before (L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L865)

```diff
-           currencies: TT
+           placement: "topCentre"
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L867` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L92) · [Before (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L867)

```diff
-       }) : null
+       })
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L872` → after: `L104-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L104-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L104-L109) · [Before (L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L872)

```diff
-         currencies: wT
+         children: op,
+         showing: gp,
+         globallyUniqueKey: zp,
+         alwaysMountChildren: Op = !1,
+         doGameplayStartStopOnShow: Dp = !0,
+         keepsMovement: ap = !1
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L874-L993` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L111) · [Before (L874-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L874-L993)

```diff
-       const [NT, yT] = (0, dT.useState)(null), [rT, xT] = (0, dT.useState)(null), YT = function(TT, wT) {
-         const [NT, yT] = (0, dT.useState)(!1);
-         return (0, dT.useLayoutEffect)((() => {
-           const NT = null === TT || void 0 === TT ? void 0 : TT.closest(".BottomScreenStatBarList");
-           if (!TT || !wT || !NT) return;
-           const dT = () => {
-             const dT = NT.getBoundingClientRect(),
-               rT = NT.querySelector(".BottomScreenStatBarWrapper"),
-               xT = dT.left + wT.getBoundingClientRect().width,
-               YT = rT ? rT.getBoundingClientRect().left - 8 : dT.right;
-             yT(YT - xT < TT.scrollWidth)
-           };
-           dT();
-           const rT = new ResizeObserver(dT);
-           rT.observe(NT), rT.observe(TT), rT.observe(wT);
-           const xT = new MutationObserver(dT);
- ... (104 more removed lines; see GitHub link above)
+       return (0, Tp.d)(!0, gp, zp, ap), (0, Zp.e)(Dp, gp), gp || Op ? op : null
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L995-L1004` → after: `L113-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L113-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L113-L126) · [Before (L995-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L995-L1004)

```diff
-     let lw = 1;
- 
-     function bw(TT, wT) {
-       var NT, yT;
-       const {
-         t: rT
-       } = (0, AT.G)(), xT = (0, MT.l)(), YT = (0, MT.g)(), [GT, oT] = (0, dT.useState)(Xw), VT = (0, dT.useRef)(0), hT = (0, dT.useRef)(0);
-       (0, dT.useEffect)((() => {
-         if (wT) return () => {
-           hT.current = performance.now()
+   },
+   11654: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => zp,
+       d: () => Tp
+     });
+     let Zp = null;
+     const Tp = function(pp) {
+         const op = {
+           cycle: pp,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return Zp = op, () => {
+           Zp === op && (Zp = null)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L1006-L1126` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L128-L129) · [Before (L1006-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L1006-L1126)

```diff
-       }), [wT]);
-       const [, mT] = (0, dT.useReducer)((TT => TT + 1), 0), [WT, FT] = (0, dT.useState)(new Map), [RT, ST] = (0, dT.useState)(null), [DT, uT] = (0, dT.useState)(null), fT = (0, dT.useRef)(null);
-       fT.current ??= gw(TT.get("hud"));
-       const kT = TT => {
-         const wT = performance.now();
-         oT((NT => function(TT, wT) {
-           return {
-             ...TT,
-             waiting: Uw([...TT.waiting, wT])
-           }
-         }(NT, {
-           ...TT,
-           id: lw++,
-           at: wT
-         })))
-       };
- ... (105 more removed lines; see GitHub link above)
+       },
+       zp = () => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L1128-L1189` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L131) · [Before (L1128-L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L1128-L1189)

```diff
-         const NT = gw(TT),
-           dT = performance.now();
-         if ("match" === (null === (wT = TT.wire) || void 0 === wT ? void 0 : wT[0]))
-           for (const [xT, YT] of null !== (yT = fT.current) && void 0 !== yT ? yT : []) {
-             var yT;
-             !NT.has(xT) && YT <= dT + 2e3 && kT({
-               accent: {
-                 tone: "bedsGone" === xT ? "Red" : "Cyan"
-               },
-               iconItem: (0, XT.B)(xT),
-               title: (0, XT.l)(rT, xT),
-               sub: rT(`${XT.h}phaseReached_${xT}`)
-             })
-           }
-         fT.current = NT
-       }));
- ... (46 more removed lines; see GitHub link above)
+         return null !== (pp = Zp) && void 0 !== pp && pp.canCycle() ? Zp.cycle : null
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L1191-L1199` → after: `L133-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L133-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L133-L150) · [Before (L1191-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L1191-L1199)

```diff
-     }
- 
-     function gw(TT) {
-       var wT, NT;
-       return new Map((null !== (wT = null === (NT = TT.wire) || void 0 === NT ? void 0 : NT[6]) && void 0 !== wT ? wT : []).map(((wT, NT) => {
-         let [dT] = wT;
-         return [dT, TT.scheduleAt[NT]]
-       })))
-     }
+   },
+   67828: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       Smp2OnboardingUi: () => ip
+     });
+     var Zp = gp(64),
+       Tp = gp(1396),
+       zp = gp.n(Tp),
+       Op = gp(65495),
+       Dp = gp(20),
+       ap = gp(41491),
+       Bp = gp(4015),
+       Ip = gp(2759),
+       lp = gp(1607),
+       bp = gp(5196),
+       jp = gp(1401),
+ ... (2 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L1203-L1204` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L154) · [Before (L1203-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L1203-L1204)

```diff
-         store: wT,
-         mode: NT
+         store: op
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L1206-L1226` → after: `L156-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L156-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L156-L160) · [Before (L1206-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L1206-L1226)

```diff
-       const yT = (0, kT.d)(wT, "hud"),
-         rT = (0, MT.j)(),
-         [xT, YT] = (0, dT.useState)(!1),
-         GT = bw(wT, xT),
-         {
-           t: oT
-         } = (0, AT.G)();
-       ! function(TT, wT) {
-         (0, dT.useEffect)((() => (0, IT.s)({
-           mark: (NT, dT) => function(TT, wT, NT, dT) {
-             const yT = null === wT.victim.id ? (0, XT.E)(wT.withItem) : null;
-             if (null !== yT) return {
-               tag: null,
-               className: "BedwarsBedRow",
-               victimName: dT(`${XT.h}bedRow`, {
-                 team: (0, XT.m)(dT, yT)
- ... (5 more removed lines; see GitHub link above)
+       const gp = function(pp) {
+           const [op, gp] = (0, Zp.useState)((() => pp.get()));
+           return (0, Zp.useEffect)((() => {
+             const op = Dp.e.subscribe(qp.d, (pp => {
+               gp(pp)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L1228-L1279` → after: `L162-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L162-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L162-L189) · [Before (L1228-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L1228-L1279)

```diff
-             return TT.get("finalKills").some((TT => {
-               let {
-                 at: dT,
-                 wire: yT
-               } = TT;
-               return yT[4] === wT.victim.id && (!rT || yT[1] === wT.killer.id) && Math.abs(dT - NT) < 1e3
-             })) ? {
-               tag: dT(`${XT.h}finalTag`),
-               className: null,
-               victimName: null
-             } : null
-           }(TT, NT, dT, wT)
-         })), [TT, wT]), (0, ZT.i)(aT("finalKills"), IT.o)
-       }(wT, oT);
-       const VT = yT.wire;
-       if (!VT || "match" !== VT[0] || rT) return null;
- ... (36 more removed lines; see GitHub link above)
+             return gp(pp.get()), () => {
+               Dp.e.unsubscribe(op)
+             }
+           }), [pp]), op
+         }(op),
+         Tp = (0, bp.c)(),
+         zp = (0, jp.h)().length > 0,
+         Op = !Tp && !zp;
+       (0, Zp.useEffect)((() => {
+         op.setShowing(Op)
+       }), [op, Op]);
+       const ip = Boolean(gp.path);
+       return (0, Zp.useEffect)((() => {
+         if (ip) return (0, Bp.f)()
+       }), [ip]), Op ? (0, Cp.jsxs)(Cp.Fragment, {
+         children: [gp.path && (0, Cp.jsx)(ap.f, {
+ ... (12 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L1281` → after: `L191-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L191-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L191-L194) · [Before (L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L1281)

```diff
-             className: "BedwarsDeathItem",
+             className: "Smp2RewardBurst",
+             "aria-hidden": "true"
+           }), (0, Cp.jsx)("div", {
+             className: "Smp2RewardIcon",
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L1283-L1284` → after: `L196-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L196-L197) · [Before (L1283-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L1283-L1284)

```diff
-               itemName: FT,
-               amount: 0
+               itemName: gp.reward.icon,
+               amount: 1
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L1519-L1568` → after: `L200-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L200-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L200-L204) · [Before (L1519-L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L1519-L1568)

```diff
-             className: "BedwarsResultsMid",
-             children: [RT && (0, UT.jsx)(Cw, {
-               mvp: RT
-             }), "spectated" !== mT && (0, UT.jsxs)("div", {
-               className: "BedwarsResultsYou",
-               children: [(0, UT.jsx)(MT.e, {
-                 surface: "hud",
-                 value: String(uT),
-                 label: xT(`${lT}finalKills`)
-               }), (0, UT.jsx)(MT.e, {
-                 surface: "hud",
-                 value: String(fT),
-                 label: xT(`${lT}bedsBroken`)
-               }), (0, UT.jsx)(MT.e, {
-                 surface: "hud",
-                 value: String(DT),
- ... (34 more removed lines; see GitHub link above)
+             className: "Smp2RewardText",
+             children: [(0, Cp.jsx)("strong", {
+               children: gp.reward.title
+             }), (0, Cp.jsx)("span", {
+               children: gp.reward.text
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L1573-L1574` → after: `L207-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L207-L208) · [Before (L1573-L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L1573-L1574)

```diff
-         })
-       })
+         }, gp.reward.id)]
+       }) : null
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L1579` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L213) · [Before (L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L1579)

```diff
-         mvp: [wT, NT, dT, , , yT, rT]
+         path: op
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L1581-L1588` → after: `L215-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L215-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L215-L220) · [Before (L1581-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L1581-L1588)

```diff
-       const {
-         t: xT
-       } = (0, AT.G)(), YT = (0, MT.l)();
-       return (0, UT.jsxs)(QT.d, {
-         level: 3,
-         surface: "panel",
-         className: "BedwarsResultsMvp",
-         style: (0, XT.p)(dT),
+       const gp = op.steps[op.step],
+         Zp = (0, Op.m)(gp);
+       return (0, Cp.jsxs)(lp.b, {
+         level: 2,
+         surface: "hud",
+         className: "Smp2PathCard",
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L1590-L1601` → after: `L222-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L222-L223) · [Before (L1590-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L1590-L1601)

```diff
-           className: "BedwarsResultsCrown",
-           children: (0, UT.jsx)(FT.d, {
-             name: "crown"
-           })
-         }), (0, UT.jsx)("div", {
-           className: "BedwarsResultsMvpHead",
-           children: (0, UT.jsx)(MT.b, {
-             playerId: wT
-           })
-         }), (0, UT.jsx)("div", {
-           className: "BedwarsResultsMvpLabel SmallTextBold",
-           children: xT(`${lT}mvp`)
+           className: "Smp2PathTitle",
+           children: op.title
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L1603-L1676` → after: `L225-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L225-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L225-L250) · [Before (L1603-L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L1603-L1676)

```diff
-           className: "BedwarsResultsMvpName SmallTextBold",
-           children: YT(NT)
-         }), (0, UT.jsx)("div", {
-           className: "BedwarsResultsMvpStats SmallTextBold",
-           children: xT(`${lT}mvpStats`, {
-             finalKills: String(yT),
-             beds: String(rT)
-           })
-         })]
-       })
-     }
- 
-     function Zw(TT) {
-       let {
-         entry: [wT, NT],
-         mine: dT
- ... (58 more removed lines; see GitHub link above)
+           className: "Smp2PathSegments",
+           "aria-hidden": "true",
+           children: op.steps.map(((pp, gp) => (0, Cp.jsx)("span", {
+             className: zp()("Smp2PathSegment", {
+               Filled: gp < op.step,
+               Current: gp === op.step
+             })
+           }, pp.key)))
+         }), (0, Cp.jsxs)("div", {
+           className: "Smp2PathStep",
+           children: [(0, Cp.jsx)(lp.b, {
+             level: 2,
+             surface: "tint",
+             className: "Smp2PathStepIcon",
+             children: (0, Cp.jsx)(Ip.b, {
+               itemName: gp.icon,
+ ... (10 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L1712` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L254) · [Before (L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L1712)

```diff
-   37395: (TT, wT, NT) => {
+   41109: (pp, op, gp) => {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L1720-L1727` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L257) · [Before (L1720-L1727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L1720-L1727)

```diff
-       h: () => yT,
-       k: () => YT,
-       l: () => hT,
-       m: () => oT,
-       p: () => xT,
-       r: () => FT,
-       u: () => RT,
-       x: () => DT
+       e: () => zp
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L1729-L1736` → after: `L259-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L259-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L259-L262) · [Before (L1729-L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L1729-L1736)

```diff
-     var dT = NT(433);
-     const yT = "bedwarsHud:",
-       rT = ["Coal", "Iron Bar", "Diamond", "Moonstone"];
- 
-     function xT(TT) {
-       if ("" !== TT) return {
-         "--team": (0, dT.W)(TT),
-         "--teamText": (0, dT.Z)(TT)
+     var Zp = gp(64);
+     class Tp {
+       constructor() {
+         this.value = null, this.listeners = new Set
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L1738-L1783` → after: `L264-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L264-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L264-L268) · [Before (L1738-L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L1738-L1783)

```diff
-     }
- 
-     function YT(TT) {
-       return `${(0,dT.S)(TT)} Bed`
-     }
- 
-     function GT(TT) {
-       const wT = /^_?(\w+) Bed$/.exec(TT);
-       return wT ? (0, dT.J)(wT[1]) : null
-     }
- 
-     function oT(TT, wT) {
-       return TT(`${yT}team_${wT}`)
-     }
- 
-     function VT(TT, wT) {
- ... (30 more removed lines; see GitHub link above)
+       set(pp) {
+         if (pp !== this.value) {
+           this.value = pp;
+           for (const pp of this.listeners) pp()
+         }
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L1785-L1803` → after: `L270-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L270-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L270-L272) · [Before (L1785-L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L1785-L1803)

```diff
-     }
- 
-     function WT(TT) {
-       return "slowerRespawns" === TT ? "hourglass" : "shield-halved"
-     }
-     const BT = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);
- 
-     function FT(TT, wT, NT) {
-       return BT.has(wT) ? TT(`${yT}upgrade_${wT}`, {
-         level: (0, dT.L)(NT)
-       }) : TT("alarm" === wT && NT >= 2 ? `${yT}upgrade_recallAlarm` : `${yT}upgrade_${wT}`)
-     }
- 
-     function RT(TT) {
-       return TT.chest ? null : rT.map((wT => {
-         let NT = 0;
- ... (3 more removed lines; see GitHub link above)
+       claim(pp) {
+         return this.set(pp), () => {
+           this.value === pp && this.set(null)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L1805-L1850` → after: `L274-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L274-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L274-L280) · [Before (L1805-L1850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L1805-L1850)

```diff
-         return NT
-       })).join(",")
-     }
- 
-     function ST(TT) {
-       return TT.split(",").map(Number)
-     }
- 
-     function AT(TT, wT) {
-       const NT = null === wT ? void 0 : ST(wT);
-       return Object.fromEntries(rT.map(((wT, dT) => {
-         var yT;
-         const rT = TT[wT],
-           xT = null !== (yT = null === rT || void 0 === rT ? void 0 : rT.amount) && void 0 !== yT ? yT : 0,
-           YT = null === rT || void 0 === rT ? void 0 : rT.inventoryAmount;
-         return [wT, NT && void 0 !== YT ? Math.max(0, xT + NT[dT] - YT) : xT]
- ... (30 more removed lines; see GitHub link above)
+       }
+       get() {
+         return this.value
+       }
+       subscribe(pp) {
+         return this.listeners.add(pp), () => {
+           this.listeners.delete(pp)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L1869` → after: `L286-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L286-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/204.js#L286-L289) · [Before (L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/204.js#L1869)

```diff
-       return dT(TT) || yT(TT) || rT(TT)
+       const [op, gp] = (0, Zp.useState)((() => pp.get()));
+       return (0, Zp.useEffect)((() => (gp(pp.get()), pp.subscribe((() => {
+         gp(pp.get())
+       })))), [pp]), op
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/205.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/205.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530)

#### 1. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/205.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/205.js#L4)

```diff
-   11598: (TT, wT, NT) => {
+   11716: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/205.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/205.js#L6-L9)

```diff
-       b: () => yT,
-       e: () => xT,
-       i: () => YT,
-       j: () => GT
+       d: () => Op
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L11-L3945` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/205.js#L8-L10) · [Before (L11-L3945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/205.js#L11-L3945)

```diff
-     var dT = NT(32);
-     const yT = "touchSprintChanged";
-     let rT = !0;
- 
-     function xT() {
-       return rT
-     }
- 
-     function YT(TT) {
-       TT !== rT && (rT = TT, dT.h.Xh(yT, TT))
-     }
- 
-     function GT(TT, wT) {
-       return null !== TT && null !== wT && TT > wT
-     }
-   },
- ... (3919 more removed lines; see GitHub link above)
+     var Zp = gp(11718),
+       Tp = gp(776),
+       zp = gp(848);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L3949-L4026` → after: `L14-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/205.js#L14-L16) · [Before (L3949-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/205.js#L3949-L4026)

```diff
-       return "string" === typeof(null === TT || void 0 === TT || null === (wT = TT.persisted) || void 0 === wT || null === (NT = wT.shared) || void 0 === NT ? void 0 : NT.text)
-     }
- 
-     function ST(TT, wT) {
-       let [NT, , dT] = wT;
-       const [rT, , xT] = yT.A[TT][WT];
-       return NT * rT + dT * xT
-     }
- 
-     function AT(TT, wT, NT) {
-       return NT[1] - wT[1] || ST(TT, wT) - ST(TT, NT)
-     }
- 
-     function DT(TT, wT, NT, rT, YT) {
-       var GT;
-       let VT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : TT(wT[0], wT[1], wT[2]);
- ... (62 more removed lines; see GitHub link above)
+       if ((0, Tp.G)(pp)) return !0;
+       const Op = null !== (op = null === (gp = zp.siteUsedData[zp.siteUsed]) || void 0 === gp ? void 0 : gp.adConfig.showRewardedAds) && void 0 !== op && op;
+       for (const Tp in pp) {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L4028-L4062` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/205.js#L18-L20) · [Before (L4028-L4062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/205.js#L4028-L4062)

```diff
-         if (AT(oT, NT, WT) < 0 && (WT = NT), RT(wT(NT[0], NT[1], NT[2]))) {
-           const wT = MT(TT, NT[0], NT[1], NT[2]);
-           (!BT || AT(oT, wT.anchor, BT.anchor) < 0) && (BT = wT)
-         }
-         for (let wT = 0; wT < 4 && VT.length < hT; wT++) {
-           const dT = DT(TT, NT, wT, YT, oT);
-           dT && !mT.has(dT.join()) && (mT.add(dT.join()), VT.push(dT))
-         }
-       }
-       return BT ??= MT(TT, WT[0], WT[1], WT[2]), {
-         cells: VT,
-         topLeft: WT,
-         rect: BT,
-         textCell: uT(BT, wT)
-       }
-     }
- ... (19 more removed lines; see GitHub link above)
+         if (null !== op && void 0 !== op && op.items)
+           for (const pp in op.items)
+             if ((0, Zp.k)(op.items[pp], Op)) return !1
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L4066-L4068` → after: `L25-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L25-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/205.js#L25-L29) · [Before (L4066-L4068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/205.js#L4066-L4068)

```diff
-   43056: (TT, wT, NT) => {
-     NT.d(wT, {
-       e: () => dT
+   65144: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       getClientGameLeaderboardKey: () => Zp.w,
+       getClientGameMapKey: () => Zp.z,
+       shopIsEmpty: () => Tp.d
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L4070-L4108` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/205.js#L31-L32) · [Before (L4070-L4108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/205.js#L4070-L4108)

```diff
-     const dT = {
-       aV: 1,
-       fluidDrag: -1,
-       fluidDragHorizontal: -1,
-       fluidDragVertical: -1,
-       gravityMultiplier: 2,
-       width: .5,
-       height: 1.8,
-       canRun: !0,
-       jumpMultiplier: 1,
-       upwardImpulseOnUse: 0,
-       canAutoStep: !0,
-       canAutoStepByBlock: {},
-       riderOffset: [0, 0, 0],
-       pose: "standing",
-       effect: null,
- ... (23 more removed lines; see GitHub link above)
+     var Zp = gp(4273),
+       Tp = gp(11716)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L4110-L4234` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/205.js#L34) · [Before (L4110-L4234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/205.js#L4110-L4234)

```diff
-   43049: (TT, wT, NT) => {
-     NT.d(wT, {
-       e: () => aT,
-       g: () => qT,
-       k: () => cT,
-       m: () => CT,
-       p: () => PT
-     });
-     var dT = NT(8822),
-       yT = NT(12068),
-       rT = NT(43056),
-       xT = NT(433);
-     const YT = {
-         aV: .25,
-         fluidDrag: 2,
-         fluidDragHorizontal: 0,
- ... (109 more removed lines; see GitHub link above)
+   11718: (pp, op, gp) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L4236-L4249` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/205.js#L36) · [Before (L4236-L4249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/205.js#L4236-L4249)

```diff
-       return {
-         ...mT,
-         speedMultiplier: wT,
-         fluidSpeedMultiplier: .02,
-         effect: {
-           name: "Driving",
-           icon: TT
-         },
-         horizontalBounciness: 0,
-         steering: {
-           ...hT,
-           turnRate: 1.65
-         }
-       }
+       return !pp.hidden && (op || !pp.isRewardedAd)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L4315-L4324` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/205.js#L40) · [Before (L4315-L4324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/205.js#L4315-L4324)

```diff
-       return {
-         model: "cameraDirection",
-         maxSpeed: TT,
-         minSpeed: .5,
-         pitchAcceleration: .0125,
-         friction: 0,
-         impulseDecayTicks: 100,
-         biasMagnitude: 1.5,
-         excessVelocityBleedPerTick: .5
-       }
+       return "object" === typeof pp ? pp.option : pp
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L4393-L4494` → after: `L43-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L43-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/205.js#L43-L48) · [Before (L4393-L4494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/205.js#L4393-L4494)

```diff
-     function MT(TT) {
-       return {
-         effect: {
-           name: "Floating",
-           icon: `${TT} Balloon`,
-           duration: 16e3
-         }
-       }
-     }
-     const uT = {
-       [dT.r.ROTATION_1]: {
-         fixedHeading: 0
-       },
-       [dT.r.ROTATION_2]: {
-         fixedHeading: Math.PI / 2
-       },
- ... (86 more removed lines; see GitHub link above)
+     function zp(pp, op) {
+       var gp;
+       if ("dropdown" === (null === (gp = pp.userInput) || void 0 === gp ? void 0 : gp.type) && "object" === typeof pp.userInput.dropdownOptions[0]) {
+         for (const gp of pp.userInput.dropdownOptions)
+           if (Tp(gp) === op) return "object" === typeof gp ? gp.cost : pp.cost;
+         console.error("Didn't find matching option for dropdown item. Item:", pp, "input:", op)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L4955-L5004` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/205.js#L55-L56) · [Before (L4955-L5004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/205.js#L4955-L5004)

```diff
-       return null === TT || void 0 === TT ? null : null !== (wT = sT[TT]) && void 0 !== wT ? wT : null
-     }
-     const pT = {
-         meshAttachment: {
-           size: 3,
-           offset: [0, .72, .3],
-           rotation: [-Math.PI / 2, Math.PI, Math.PI]
-         }
-       },
-       nT = {
-         "Wood Hang Glider": {
-           ...pT,
-           physicsState: {
-             type: dT.q.GLIDER,
-             tier: dT.j.WOOD
-           }
- ... (34 more removed lines; see GitHub link above)
+       const Tp = null !== (Zp = gp.excludedPlayers) && void 0 !== Zp ? Zp : [op];
+       return pp.filter((pp => !Tp.includes(pp)))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L5009` → after: `L59-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/205.js#L59-L60) · [Before (L5009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/205.js#L5009)

```diff
-       e: () => rT,
+       c: () => zp,
+       d: () => Tp,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L5011-L5028` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/205.js#L62-L63) · [Before (L5011-L5028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/205.js#L5011-L5028)

```diff
-       i: () => yT,
-       j: () => YT
-     });
-     var dT = NT(438);
-     const yT = ["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...NT(718).p.map((TT => `${TT} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", " … [truncated]
-       rT = ["Obby RPG"];
- 
-     function xT(TT) {
-       const wT = TT.indexOf("|");
-       return -1 === wT ? {
-         item: TT,
-         clientPredictedThrower: null
-       } : {
-         item: TT.slice(0, wT),
-         clientPredictedThrower: TT.slice(wT + 1)
-       }
- ... (2 more removed lines; see GitHub link above)
+       k: () => Zp
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/206.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/206.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/206.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/206.js#L2)

```diff
- export const ids = [206, 272];
+ export const ids = [206];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L4-L18` → after: `L4-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/206.js#L4-L18) · [Before (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/206.js#L4-L18)

```diff
-   40039: (TT, wT, NT) => {
-     NT.d(wT, {
-       b: () => RT,
-       e: () => WT,
-       h: () => FT
-     });
-     var dT = NT(1318),
-       yT = NT.n(dT),
-       rT = NT(4253),
-       xT = NT(40043),
-       YT = NT(40062),
-       GT = NT(1414),
-       oT = NT(40041),
-       VT = NT(40056),
-       hT = NT(1513);
+   44578: (pp, op, gp) => {
+     var Zp = {
+       "./cape_cow_cream.png": 31051,
+       "./cape_cow_normal.png": 31057,
+       "./cape_creator_level1.png": 31064,
+       "./cape_creator_level2.png": 31073,
+       "./cape_creator_level3.png": 31082,
+       "./cape_gift.png": 31085,
+       "./cape_none.png": 31088,
+       "./cape_pig.png": 31093,
+       "./cape_sheep.png": 31102,
+       "./cape_super.png": 31111,
+       "./cape_super_inverted.png": 31117,
+       "./cape_youtuber.png": 31125
+     };
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L21-L39` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/206.js#L21-L22) · [Before (L21-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/206.js#L21-L39)

```diff
-       let {
-         achievementKey: wT,
-         unlockedAt: NT
-       } = TT;
-       const {
-         t: dT,
-         selectedLanguage: yT
-       } = (0, GT.G)(), YT = (0, rT.l)(wT), mT = xT.f.getDefinition(wT);
-       if (!YT || !mT) return null;
-       const WT = null === NT ? mT.title : `${mT.title}\n${dT("achievements:unlockedOn",{date:(0,VT.c)(yT.code,NT)})}`;
-       return (0, hT.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: WT,
-         children: (0, hT.jsx)(oT.d, {
-           scope: YT.scope,
-           id: YT.name,
- ... (3 more removed lines; see GitHub link above)
+       var op = zp(pp);
+       return gp(op)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L43-L80` → after: `L26-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L26-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/206.js#L26-L30) · [Before (L43-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/206.js#L43-L80)

```diff
-       var wT;
-       let {
-         unlock: NT,
-         onPick: dT
-       } = TT;
-       const {
-         t: yT
-       } = (0, GT.G)(), rT = null === NT.achKey ? null : xT.f.getDefinition(NT.achKey);
-       if (null !== NT.achKey && !rT) return null;
-       const YT = null !== NT.achKey ? (0, hT.jsx)(mT, {
-         achievementKey: NT.achKey,
-         unlockedAt: NT.achUnlockedAt
-       }) : (0, hT.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: yT("achievements:secretTitle"),
-         children: (0, hT.jsx)(BT, {
- ... (22 more removed lines; see GitHub link above)
+       if (!gp.o(Zp, pp)) {
+         var op = new Error("Cannot find module '" + pp + "'");
+         throw op.code = "MODULE_NOT_FOUND", op
+       }
+       return Zp[pp]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L82` → after: `L32-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/206.js#L32-L36) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/206.js#L82)

```diff
- 
+     Tp.keys = function() {
+       return Object.keys(Zp)
+     }, Tp.resolve = zp, pp.exports = Tp, Tp.id = 44578
+   },
+   44564: (pp, op, gp) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L84` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/206.js#L38) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/206.js#L84)

```diff
-       return xT.f.getKnownKeys(TT)
+       return void 0 === pp ? void 0 : [pp[0], pp[1], pp[2]]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L88-L128` → after: `L42-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L42-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/206.js#L42-L61) · [Before (L88-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/206.js#L88-L128)

```diff
-       let {
-         showcase: wT,
-         compact: NT = !1,
-         showsEmptySlots: dT = !1,
-         onPick: rT
-       } = TT;
-       const GT = FT(wT);
-       return (0, hT.jsx)("div", {
-         className: yT()("AchievementShowcaseBanner", {
-           Compact: NT
-         }),
-         children: Array.from({
-           length: dT ? YT.f : GT.length
-         }, ((TT, wT) => {
-           const dT = wT < GT.length ? GT[wT] : null,
-             YT = null === dT ? null : xT.f.getDefinition(dT),
- ... (25 more removed lines; see GitHub link above)
+       const op = pp.particles;
+       return {
+         opts: {
+           texture: op.texture,
+           capacity: op.capacity,
+           minLifeTime: op.minLifeTime,
+           maxLifeTime: op.maxLifeTime,
+           minSize: op.minSize,
+           maxSize: op.maxSize,
+           minEmitPower: op.minEmitPower,
+           maxEmitPower: op.maxEmitPower,
+           emitRate: op.emitRate,
+           gravity: Zp(op.gravity),
+           dir1: Zp(op.dir1),
+           dir2: Zp(op.dir2),
+           colorGradients: op.colorGradients,
+ ... (4 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L131-L134` → after: `L67-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L67-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/206.js#L67-L70) · [Before (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/206.js#L131-L134)

```diff
-   53304: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       PlayerProfileAchievements: () => UT,
-       default: () => XT
+   44558: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => Tp,
+       d: () => Zp
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L136-L165` → after: `L72-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L72-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/206.js#L72-L433) · [Before (L136-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/206.js#L136-L165)

```diff
-     NT(40036);
-     var dT = NT(78),
-       yT = NT(40076),
-       rT = NT(1414),
-       xT = NT(42358),
-       YT = NT(42368),
-       GT = NT(42364),
-       oT = NT(1720),
-       VT = NT(42285),
-       hT = NT(42288),
-       mT = NT(1535),
-       WT = NT(40071),
-       BT = NT(1513);
- 
-     function FT(TT) {
-       let {
- ... (14 more removed lines; see GitHub link above)
+     const Zp = 130,
+       Tp = {
+         hat: {
+           hat_0_0: 141,
+           hat_0_1: 141,
+           hat_0_2: 141,
+           hat_0_3: 141,
+           hat_0_4: 141,
+           hat_0_5: 141,
+           hat_0_6: 141,
+           hat_13_0: 148,
+           hat_13_1: 148,
+           hat_13_2: 148,
+           hat_13_3: 148,
+           hat_13_4: 148,
+           hat_13_5: 148,
+ ... (346 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L168-L206` → after: `L436-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/206.js#L436-L437) · [Before (L168-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/206.js#L168-L206)

```diff
-     function RT(TT) {
-       let {
-         name: wT,
-         state: NT,
-         own: dT = null,
-         openOnKey: yT = null
-       } = TT;
-       const {
-         t: YT
-       } = (0, rT.G)(), oT = (0, VT.b)(), WT = "loaded" === NT.status ? NT.response : null, FT = (0, GT.h)(WT, dT), {
-         snapshot: RT
-       } = FT, ST = {
-         claims: FT.claims,
-         saveShowcase: FT.saveShowcase,
-         rarities: oT,
-         friends: null
- ... (23 more removed lines; see GitHub link above)
+     function Bp(pp, op) {
+       return pp.bobAmplitude * Math.sin(2 * Math.PI * pp.bobHz * op)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L215-L232` → after: `L440-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L440-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/206.js#L440-L446) · [Before (L215-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/206.js#L215-L232)

```diff
-     function kT(TT) {
-       let {
-         claim: wT,
-         onClaim: NT
-       } = TT;
-       const {
-         t: dT,
-         selectedLanguage: yT
-       } = (0, rT.G)(), xT = yT.code, YT = (0, fT.j)(wT.keys.join()), GT = wT.keys.length, oT = GT > 0, VT = (0, DT.N)(dT, xT, wT.xp);
-       let hT = null;
-       if (wT.inGames > 0) {
-         const TT = {
-           count: wT.inGames.toLocaleString(xT)
-         };
-         hT = null === wT.inGameScope ? dT(oT ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", TT) : dT(oT ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
-           ...TT,
- ... (2 more removed lines; see GitHub link above)
+     function Ip(pp, op) {
+       let gp = zp.d;
+       for (const zp of Dp) {
+         const Dp = pp[zp];
+         if (void 0 === Dp) continue;
+         const ap = (0, Zp.b)(Op[zp], Dp);
+         void 0 !== ap && ap > gp && !lp((0, Zp.b)(Tp.d[zp], Dp), op) && (gp = ap)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L234-L252` → after: `L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/206.js#L448) · [Before (L234-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/206.js#L234-L252)

```diff
-       return (0, BT.jsxs)("div", {
-         className: "PlayerProfileAchievementsClaim",
-         children: [GT > 0 && (0, BT.jsx)(uT.m, {
-           className: "PlayerProfileAchievementsClaimButton",
-           disabled: YT.claiming,
-           onClick: () => {
-             YT.send((() => NT(wT.keys)))
-           },
-           children: [1 === GT ? dT("achievements:profileClaimOne") : dT("achievements:profileClaimMany", {
-             count: GT.toLocaleString(xT)
-           }), ...null === VT ? [] : [VT]].join(" \xb7 ")
-         }), YT.failed && (0, BT.jsx)("span", {
-           className: "PlayerProfileAchievementsNote",
-           children: dT("achievements:claimFailed")
-         }), null !== hT && (0, BT.jsx)("span", {
-           className: "PlayerProfileAchievementsNote",
- ... (3 more removed lines; see GitHub link above)
+       return (gp - zp.d) / 64
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L255-L281` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/206.js#L451) · [Before (L255-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/206.js#L255-L281)

```diff
-     function XT(TT) {
-       let {
-         player: wT,
-         isOwnProfile: NT
-       } = TT;
-       const dT = (0, WT.f)((0, WT.d)(wT));
-       return (0, BT.jsx)(UT, {
-         state: dT,
-         isOwnProfile: NT,
-         onClaim: YT.b,
-         onSeeAll: TT => {
-           ! function(TT, wT) {
-             let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-             oT.NotificationProvider.showCustomPopup({
-               body: (0, BT.jsx)(FT, {
-                 player: TT,
- ... (11 more removed lines; see GitHub link above)
+     function lp(pp, op) {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L283-L314` → after: `L453-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L453-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/206.js#L453-L457) · [Before (L283-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/206.js#L283-L314)

```diff
-       let {
-         state: NT,
-         isOwnProfile: dT,
-         onClaim: yT,
-         onSeeAll: xT
-       } = TT;
-       const {
-         t: YT
-       } = (0, rT.G)(), GT = "loaded" === NT.status ? NT.response.achView : void 0;
-       if (null === GT || GT && !(0, MT.r)(GT, dT)) return null;
-       const oT = "loaded" === NT.status && dT ? NT.response.achOwnClaimable : null;
-       return (0, BT.jsxs)("section", {
-         className: "PlayerProfileAchievements",
-         children: [(0, BT.jsx)("h2", {
-           className: "PlayerProfileAchievementsTitle SmallTextBold",
-           children: YT("achievements:tab")
- ... (16 more removed lines; see GitHub link above)
+       const Zp = null !== (gp = null === pp || void 0 === pp ? void 0 : pp.attachments) && void 0 !== gp ? gp : [];
+       return Zp.length > 0 && Zp.every((pp => {
+         var gp, Zp;
+         return null !== (gp = null === (Zp = pp.hideOnArmourPartsEquip) || void 0 === Zp ? void 0 : Zp.some(op)) && void 0 !== gp && gp
+       }))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L317-L393` → after: `L460-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L460-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/206.js#L460-L462) · [Before (L317-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/206.js#L317-L393)

```diff
-     function lT(TT) {
-       var wT;
-       let {
-         view: NT,
-         isOwnProfile: YT,
-         claim: GT,
-         onClaim: oT,
-         onSeeAll: VT
-       } = TT;
-       const {
-         t: hT,
-         selectedLanguage: mT
-       } = (0, rT.G)(), [WT, FT] = (0, dT.useState)(!1), RT = (0, AT.h)(NT.achShowcase), uT = (0, MT.m)(NT), fT = (0, MT.j)(uT.length), XT = (0, MT.d)(NT);
-       return (0, BT.jsxs)("div", {
-         className: "PlayerProfileAchievementsBody",
-         children: [yT.b && (0, BT.jsx)(xT.e, {
- ... (61 more removed lines; see GitHub link above)
+     function bp(pp, op, gp, Zp, Tp) {
+       const [zp, Op, Dp] = gp;
+       pp[0] = op[0] + zp * Tp + Dp * Zp, pp[1] = op[1] + Op, pp[2] = op[2] - zp * Zp + Dp * Tp
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L396` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/206.js#L465) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/206.js#L396)

```diff
-   40074: (TT, wT, NT) => {
+   43266: (pp, op, gp) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L399-L403` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/206.js#L468) · [Before (L399-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/206.js#L399-L403)

```diff
-       h: () => GT,
-       j: () => hT,
-       m: () => oT,
-       q: () => xT,
-       r: () => YT
+       e: () => Op
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L405-L407` → after: `L470-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L470-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/206.js#L470-L472) · [Before (L405-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/206.js#L405-L407)

```diff
-     var dT = NT(40043),
-       yT = NT(4260),
-       rT = NT(4253);
+     var Zp = gp(7465);
+     const Tp = "particle-",
+       zp = new Set(Zp.e);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L410` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/206.js#L475) · [Before (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/206.js#L410)

```diff
-       return TT.achRecent.length > 0 || TT.achSets.some((TT => TT.achUnlocked > 0))
+       return zp.has(pp)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L413-L415` → after: `L523-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L523-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/206.js#L523-L524) · [Before (L413-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/206.js#L413-L415)

```diff
-     function YT(TT, wT) {
-       var NT;
-       return wT || (null !== (NT = TT.achXp) && void 0 !== NT ? NT : 0) > 0 || xT(TT)
+     function vp() {
+       return Promise.all([gp.e(321), gp.e(390), gp.e(0)]).then((() => gp(65193)))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L417-L425` → after: `L526-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L526-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/206.js#L526-L536) · [Before (L417-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/206.js#L417-L425)

```diff
- 
-     function GT(TT) {
-       let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dT.f;
-       const NT = [],
-         xT = [];
-       let YT = 0;
-       for (const dT of TT) {
-         const TT = wT.getDefinition(dT);
-         TT && (wT.isClaimableIn(dT, []) ? (NT.push(dT), YT += (0, yT.Y)(TT)) : xT.push((0, rT.l)(dT).scope))
+     var Sp = gp(43706),
+       Rp = gp(44550),
+       Fp = gp(44564),
+       Ap = gp(44019);
+     var yp = gp(5932),
+       sp = gp(43906);
+     const Jp = [0, 1, 0];
+     class Lp {
+       constructor(pp) {
+         this.node = pp, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
+         for (const op of pp.getChildTransformNodes()) this.nodesByName.set(op.name, op), this.rests.set(op.name, (0, sp.h)(op))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L427-L433` → after: `L538-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L538-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/206.js#L538-L554) · [Before (L427-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/206.js#L427-L433)

```diff
-       if (0 === NT.length && 0 === xT.length) return null;
-       const GT = new Set(xT);
-       return {
-         keys: NT,
-         xp: YT,
-         inGames: xT.length,
-         inGameScope: 1 === GT.size ? [...GT][0] : null
+       play(pp, op) {
+         const gp = this.clip(pp);
+         gp && (gp.pose.pose(op), (0, sp.t)(gp.pose, gp.nodes))
+       }
+       clip(pp) {
+         let op = this.clips.get(pp);
+         if (void 0 === op) {
+           const gp = (0, sp.l)(pp, (pp => {
+             var op;
+             return null !== (op = this.rests.get(pp)) && void 0 !== op ? op : null
+           }));
+           op = gp && {
+             pose: gp,
+             nodes: gp.boneNames.map((pp => this.nodesByName.get(pp)))
+           }, this.clips.set(pp, op)
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L438` → after: `L559-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L559-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/206.js#L559-L560) · [Before (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/206.js#L438)

```diff
-       return TT.achSets.filter((TT => TT.achScope !== yT.cb && TT.achUnlocked > 0)).sort(((TT, wT) => wT.achUnlocked - TT.achUnlocked || wT.achUnlocked / wT.achTotal - TT.achUnlocked / TT.achTotal))
+       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       return new bp.j(pp[0] * op, pp[1] * op, pp[2] * op)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L440` → after: `L562-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L562-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/206.js#L562-L677) · [Before (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/206.js#L440)

```diff
-     const VT = 4;
+     class Mp {
+       constructor(pp, op) {
+         this.ip = pp, this.scale = op, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promi … [truncated]
+       }
+       async setPet(pp) {
+         var op;
+         this.petName = pp, null === (op = this.shownPet) || void 0 === op || op.node.dF(!1), this.shownPet = null;
+         const gp = (0, Sp.g)(pp);
+         if (!gp) return;
+         let Zp;
+         try {
+           Zp = await this.petNode(gp.model)
+         } catch {
+           return
+         }
+         this.petName === pp && (Zp.node.dF(!0), this.shownPet = Zp)
+ ... (100 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L443` → after: `L680-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L680-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/206.js#L680-L691) · [Before (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/206.js#L443)

```diff
-       return TT > VT + 1 ? VT : TT
+       const op = [],
+         gp = [],
+         Zp = [],
+         Tp = [],
+         zp = void 0 !== pp.width ? pp.width : void 0 !== pp.size ? pp.size : 1,
+         Op = void 0 !== pp.height ? pp.height : void 0 !== pp.size ? pp.size : 1,
+         Dp = 0 === pp.sideOrientation ? 0 : pp.sideOrientation || Xp.e.DEFAULTSIDE,
+         ap = zp / 2,
+         Bp = Op / 2;
+       gp.push(-ap, -Bp, 0), Zp.push(0, 0, -1), Tp.push(0, mp.b ? 1 : 0), gp.push(ap, -Bp, 0), Zp.push(0, 0, -1), Tp.push(1, mp.b ? 1 : 0), gp.push(ap, Bp, 0), Zp.push(0, 0, -1), Tp.push(1, mp.b ? 0 : 1), gp.push(-ap, Bp, 0), Zp.push(0, 0, -1), Tp.push(0, mp.b ? 0 : 1), op.push(0) … [truncated]
+       const Ip = new Xp.e;
+       return Ip.indices = op, Ip.positions = gp, Ip.normals = Zp, Ip.uvs = Tp, Ip
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L447` → after: `L695-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L695-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/206.js#L695-L699) · [Before (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/206.js#L447)

```diff
-       return TT.achRecent.filter((wT => null === wT.achKey || !TT.achShowcase.includes(wT.achKey)))
+       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const Zp = new np.c(pp, gp);
+       op.sideOrientation = np.c._GetDefaultSideOrientation(op.sideOrientation), Zp._originalBuilderSideOrientation = op.sideOrientation;
+       return Wp(op).applyToMesh(Zp, op.updatable), op.sourcePlane && (Zp.translate(op.sourcePlane.normal, -op.sourcePlane.d), Zp.setDirection(op.sourcePlane.normal.scale(-1))), Zp
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L449-L502` → after: `L701-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L701-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/206.js#L701-L728) · [Before (L449-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/206.js#L449-L502)

```diff
-   },
-   11603: (TT, wT, NT) => {
-     NT.d(wT, {
-       d: () => YT,
-       g: () => GT
-     });
-     var dT = NT(26),
-       yT = NT(1706),
-       rT = NT(120);
-     const xT = {
-       blockMined: {
-         pattern: [18],
-         priority: 1,
-         minGapMs: 120
-       },
-       hitLanded: {
- ... (38 more removed lines; see GitHub link above)
+     let Gp = !1;
+     Gp || (Gp = !0, Xp.e.CreatePlane = Wp, np.c.CreatePlane = (pp, op, gp, Zp, Tp) => cp(pp, {
+       size: op,
+       width: op,
+       height: op,
+       sideOrientation: Tp,
+       updatable: Zp
+     }, gp));
+     var wp = gp(44536),
+       Pp = gp(44525),
+       Hp = gp(40646),
+       Yp = gp(40668),
+       xp = gp(40728);
+     gp(1521), gp(1574), gp(2787), gp(1890), gp(455);
+     new WeakMap;
+     gp(44153), gp(44539);
+ ... (12 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L504` → after: `L730-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L730-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/206.js#L730-L841) · [Before (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/206.js#L504)

```diff
-     };
+       set(pp) {
+         var op;
+         if (pp !== this.shown) {
+           if (this.shown = pp, null === (op = this.stopRedrawing) || void 0 === op || op.call(this), this.stopRedrawing = null, null === pp || void 0 === pp || !pp.name) return this.heightPx = 0, void this.plane.dF(!1);
+           xp.j.untilLoadedFor(pp.name).then((() => {
+             this.shown === pp && (this.draw(pp), this.stopRedrawing = (0, xp.h)((() => {
+               this.draw(pp)
+             })))
+           }))
+         }
+       }
+       update(pp, op) {
+         if (0 === this.heightPx) return;
+         const gp = -this.scale,
+           Zp = 2.2 + op,
+           Tp = Zp * this.scale + gp,
+ ... (96 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L506-L507` → after: `L843-L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L843-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/206.js#L843-L855) · [Before (L506-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/206.js#L506-L507)

```diff
-     function YT() {
-       return (0, rT.isMobile)() && "function" === typeof navigator.vibrate
+     function Jo(pp, op) {
+       if (!bo) return;
+       const Op = (0, Tp.g)();
+       if (Op.fn(!1), Zp.c.Player.meshApi.updatePlayerCosmetic(Op.dW, Co, pp, op, !0), vo.wear(pp, op), "cape" === pp)
+         if (op === zp.f) jo.dF(!1);
+         else {
+           jo.dF(!0);
+           jo.material.diffuseTexture = new ip.d(gp(44578)(`./cape_${op}.png`), jo.rK(), {
+             invertY: !1,
+             samplingMode: ip.d.NEAREST_NEAREST_MIPLINEAR
+           })
+         }
+       "walk" !== pp ? "pet" === pp ? so.pet = ro.setPet(op) : "aura" === pp ? so.aura = ro.setAura(op) : so[pp] = Uo.update(pp, op) : Ro.set((0, Zo.e)(op))
```
