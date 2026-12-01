# Changed — Bundle Modifications Report (Part 009 / 073)

- **Updated at**: `2026-12-02T00:57 JST`
- **Part**: `9 / 73` (**277** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 008](part-008.md) · [Part 010 →](part-010.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/166.js` (2goem.1258214c → 1zrnn8.1a81ae0c · continued)

- **File**: `bundles/bloxd.io/chunks/js/166.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122)

#### 5. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L49-L64` → after: `L150-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L150-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/166.js#L150-L180) · [Before (L49-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/166.js#L49-L64)

```diff
-         }, await (0, Kx.e)("https://html5.api.gamedistribution.com/main.min.js", {
-           id: "gamedistribution-jssdk"
-         }), new hx((Hx => {
-           xx = Hx
-         }))
-       }
-       playVideoAd(xx, Hx) {
-         this.setOnEndCb(xx), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
-       }
-       willRequestBanner() {
-         return void 0 !== window.gdsdk.AdType.Display
-       }
-       renderBanner(xx) {
-         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(xx.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, xx.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
-           containerId: xx.divId
-         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((xx => console.info(xx)))) : console.error("window.gdsdk.AdType.Display is undefined")
+           async getCurrentUser(ee) {
+             const Me = ue.currentUser;
+             if (Me) {
+               const {
+                 signInProvider: Pe
+               } = await Me.getIdTokenResult(!1);
+               if (Pe === Be.j[ee]) return Me
+             }
+             const Pe = (0, ge.d)(ee);
+             if (null === Pe) return null;
+             try {
+               return await be(Pe, "getCurrentUser")
+             } catch (fe) {
+               return console.error(`Failed to get the current ${ee} user from the app:`, fe), null
+             }
+           }
+ ... (15 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/167.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/167.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9)

#### 1. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/167.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/167.js#L4)

```diff
-   8054: (xx, Hx, Ox) => {
+   7902: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/167.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/167.js#L6)

```diff
-       CoolMathGamesSdkAdaptor: () => hx
+       BloxdDiscordActivitySdk: () => Ze
```

#### 3. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L8-L24` → after: `L8-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L8-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/167.js#L8-L68) · [Before (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/167.js#L8-L24)

```diff
-     var rx = Ox(1597),
-       Kx = Ox(1342);
-     class hx extends rx.b {
-       constructor() {
-         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
-           console.error("adBreakStartCallback not set")
-         }, this.adBreakCompleteCallback = () => {
-           console.error("adBreakCompleteCallback not set")
-         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
-       }
-       doAdBreakStart() {
-         this.adBreakStartCallback();
-         const xx = document.getElementsByClassName("ads-popup");
-         for (const Hx of xx) Hx instanceof HTMLElement && (Hx.style.position = "fixed")
-       }
-       doAdBreakComplete() {
- ... (1 more removed lines; see GitHub link above)
+     var Be = Pe(7910),
+       fe = Pe(1400),
+       Ee = Pe(1355),
+       Ne = Pe(666),
+       Qe = Pe(1415),
+       Fe = Pe(2034),
+       ge = Pe(1551),
+       Ue = Pe(928),
+       Ke = Pe(24),
+       ke = Pe(1372),
+       ie = Pe(3443),
+       de = function(ee) {
+         return ee.APPLICATION_COMMANDS = "applications.commands", ee.IDENTIFY = "identify", ee.EMAIL = "email", ee.GUILDS = "guilds", ee.READ_DM_CHANNELS = "dm_channels.read", ee.WRITE_ACTIVITIES = "rpc.activities.write", ee
+       }(de || {}),
+       me = function(ee) {
+         return ee[ee.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", ee[ee.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", ee[ee.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", ee[ee.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", ee[ee.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", ee[ee.RATELIMITE … [truncated]
+ ... (45 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L27-L38` → after: `L71-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L71-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/167.js#L71-L76) · [Before (L27-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/167.js#L27-L38)

```diff
-         return await (0, Kx.e)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, Kx.e)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new hx
-       }
-       playVideoAd(xx, Hx) {
-         this.adBreakStartCallback = () => {
-           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
-             preventMovement: !0
-           })
-         }, this.adBreakCompleteCallback = () => {
-           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), xx()
-         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
-       }
-       onGameplayStart() {
+         console.log("Setting up Discord SDK with client id", ke.b.discordClientID);
+         const ee = new Be.c(ke.b.discordClientID);
+         let Me = !1;
+         setTimeout((() => {
+           Me || (console.warn("Discord SDK took too long to initialize"), (0, Fe.reloadBloxd)())
+         }), 15e3), await ee.ready(), Me = !0;
```

#### 5. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L40-L46` → after: `L78-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L78-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/167.js#L78-L214) · [Before (L40-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/167.js#L40-L46)

```diff
-           window.parent.cmgGameEvent("start")
-         } catch {
-           console.log("Couldn't access cmgGameEvent on parent")
-         }
-       }
-       onGameplayStop() {}
-       onGameEntered() {
+           const {
+             enabled: Me
+           } = await ee.commands.encourageHardwareAcceleration();
+           Me || console.warn("Hardware acceleration not enabled in the Discord client")
+         } catch (fe) {
+           console.error("Failed to encourage hardware acceleration in the Discord client", fe)
+         }
+         const Pe = new Ze(ee);
+         return Pe.isMobilePlatform() && (Pe.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
+           Pe.applyDiscordSafeAreaNotch()
+         }))), Pe
+       }
+       async updateActivityDescription(ee) {
+         const Me = ++this.activityUpdateId;
+         let Pe, Be;
+         switch (ee) {
+ ... (121 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L48-L53` → after: `L216-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L216-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/167.js#L216-L272) · [Before (L48-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/167.js#L48-L53)

```diff
-           window.parent.cmgGameEvent("start")
-         } catch {
-           console.log("Couldn't access cmgGameEvent on parent")
-         }
-       }
-       onGameExited() {}
+           const {
+             locale: ee
+           } = await this.discordSdk.commands.userSettingsGetLocale();
+           return ee
+         } catch (ee) {
+           return console.error("Failed to get user locale from Discord:", ee.stack), null
+         }
+       }
+       async getChannelName(ee) {
+         return this.discordSdk.commands.getChannel({
+           channel_id: ee
+         }).then((ee => ee.name)).catch((ee => "Your Current Discord Chat"))
+       }
+       async getDiscordContextFromChannelId(ee) {
+         const Me = await this.getChannelName(ee);
+         return fe.k.from({
+ ... (41 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/168.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/168.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf)

#### 1. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L4` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/168.js#L4-L9) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/168.js#L4)

```diff
-   8060: (xx, Hx, Ox) => {
+   7910: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => NE,
+       f: () => GP
+     });
+     var Be = {};
```

#### 2. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L6` → after: `L11-L4793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L11-L4793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/168.js#L11-L4793) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/168.js#L6)

```diff
-       AdMobSdkAdaptor: () => Wx
+       b: () => BB,
+       h: () => NB,
+       f: () => EB,
+       i: () => cP,
+       j: () => pP,
+       n: () => aB,
+       p: () => hP,
+       q: () => JB,
+       s: () => IB,
+       t: () => wB,
+       w: () => jP,
+       x: () => bB,
+       y: () => AB,
+       C: () => oB,
+       E: () => sP,
+       D: () => MB,
+ ... (4767 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L8-L15` → after: `L4795-L4804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR4795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L4795-L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/168.js#L4795-L4804) · [Before (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/168.js#L8-L15)

```diff
-     var rx = Ox(1597),
-       Kx = Ox(17),
-       hx = Ox(2033),
-       cx = Ox(2056),
-       Jx = Ox(195),
-       tx = Ox(1809),
-       Sx = Ox(1816),
-       Dx = Ox(1811);
+     const Ff = cM({
+         code: GM(),
+         message: lM().optional()
+       }),
+       gf = cM({
+         evt: lM().nullable(),
+         nonce: lM().nullable(),
+         data: HM().nullable(),
+         cmd: lM()
+       }).passthrough();
```

#### 4. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L17-L26` → after: `L4806-L4814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR4806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L4806-L4814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/168.js#L4806-L4814) · [Before (L17-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/168.js#L17-L26)

```diff
-     function ox(xx, Hx, Ox) {
-       try {
-         (0, Sx.i)({
-           type: "milestone",
-           milestone: xx,
-           durationMs: (0, Dx.d)(Hx, Jx.S),
-           ...void 0 !== Ox && {
-             elementValue: Ox
-           },
-           ...(0, tx.d)()
+     function Uf(ee) {
+       const Me = gf.parse(ee);
+       return null != Me.evt ? Me.evt === XB ? VB.parse(Me) : function(ee) {
+         const Me = ee.evt;
+         if (!(Me in lB)) throw new Error(`Unrecognized event type ${ee.evt}`);
+         return CB[Me].payload.parse(ee)
+       }(LB.parse(Me)) : function(ee) {
+         return Object.assign(Object.assign({}, ee), {
+           data: Qf(ee)
```

#### 5. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L28-L29` → after: `L4816-L4831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR4816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L4816-L4831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/168.js#L4816-L4831) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/168.js#L28-L29)

```diff
-       } catch (rx) {
-         console.error("App ad milestones failed:", rx)
+       }(Nf.passthrough().parse(Me))
+     }
+ 
+     function Kf(ee, Me, Pe) {
+       let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
+       const fe = jP.extend({
+         cmd: NP(Me),
+         data: Pe
+       });
+       return async Pe => {
+         const Ee = await ee({
+           cmd: Me,
+           args: Pe,
+           transfer: Be(Pe)
+         });
+         return fe.parse(Ee).data
```

#### 6. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L37-L38` → after: `L4836-L4849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR4836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L4836-L4849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/168.js#L4836-L4849) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/168.js#L37-L38)

```diff
-       const Hx = Xx.find((Hx => Hx.requestName === xx));
-       void 0 === Hx || Hx.opened || (Hx.opened = !0, ox("app_ad_opened", performance.now() - Hx.requestedAtMs))
+       let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
+       const Pe = zP[ee].response,
+         Be = jP.extend({
+           cmd: NP(ee),
+           data: Pe
+         });
+       return Pe => async fe => {
+         const Ee = await Pe({
+           cmd: ee,
+           args: fe,
+           transfer: Me(fe)
+         });
+         return Be.parse(Ee).data
+       }
```

#### 7. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L41-L68` → after: `L4929-L4968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR4929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L4929-L4968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/168.js#L4929-L4968) · [Before (L41-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/168.js#L41-L68)

```diff
-     function Nx(xx, Hx, Ox, rx, Kx) {
-       const Jx = performance.now();
-       queueMicrotask((() => {
-         ! function(xx, Hx, Ox, rx, Kx, Jx) {
-           ox("app_ad_requested", Ox, xx), Ix || (Ix = !0, (0, hx.f)(jx));
-           const tx = {
-             requestName: Hx,
-             requestedAtMs: Ox,
-             opened: !1
-           };
-           Xx.push(tx);
-           let Sx = !1;
-           const Dx = () => {
-             !Sx && document.hidden && (Sx = !0, ox("app_ad_hidden_proxy", performance.now() - Ox))
-           };
-           document.addEventListener("visibilitychange", Dx);
- ... (12 more removed lines; see GitHub link above)
+     function Vf(ee) {
+       return "string" === typeof ee && Gf.test(ee)
+     }
+     for (var yf = [], Lf = 0; Lf < 256; ++Lf) yf.push((Lf + 256).toString(16).substr(1));
+ 
+     function Cf(ee) {
+       var Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         Pe = (yf[ee[Me + 0]] + yf[ee[Me + 1]] + yf[ee[Me + 2]] + yf[ee[Me + 3]] + "-" + yf[ee[Me + 4]] + yf[ee[Me + 5]] + "-" + yf[ee[Me + 6]] + yf[ee[Me + 7]] + "-" + yf[ee[Me + 8]] + yf[ee[Me + 9]] + "-" + yf[ee[Me + 10]] + yf[ee[Me + 11]] + yf[ee[Me + 12]] + yf[ee[Me + 13]] +  … [truncated]
+       if (!Vf(Pe)) throw TypeError("Stringified UUID is invalid");
+       return Pe
+     }
+     var Wf;
+ 
+     function Yf(ee, Me, Pe) {
+       function Be(ee, Be, fe, Ee) {
+         if ("string" === typeof ee && (ee = function(ee) {
+ ... (24 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L72` → after: `L4972-L4973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR4972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L4972-L4973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/168.js#L4972-L4973) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/168.js#L72)

```diff
-       document.removeEventListener("visibilitychange", Hx), Xx.splice(Xx.indexOf(xx), 1)
+       var Pe = (65535 & ee) + (65535 & Me);
+       return (ee >> 16) + (Me >> 16) + (Pe >> 16) << 16 | 65535 & Pe
```

#### 9. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L74-L101` → after: `L4975-L5000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR4975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L4975-L5000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/168.js#L4975-L5000) · [Before (L74-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/168.js#L74-L101)

```diff
-     var fx = Ox(142),
-       Tx = Ox(5056),
-       ax = Ox(409),
-       Px = Ox(2070);
-     const zx = {
-       mobileAndroid: {
-         banners: {
-           leaderboard_1: "ca-app-pub-5991928098122027/7081016880",
-           leaderboard_4: "ca-app-pub-5991928098122027/6301601920",
-           leaderboard_5: "ca-app-pub-5991928098122027/7592152779",
-           skyscraper_1: "ca-app-pub-5991928098122027/1026744422",
-           skyscraper_2: "ca-app-pub-5991928098122027/3483866894",
-           square_1: "ca-app-pub-5991928098122027/6381115670"
-         },
-         rewarded: "ca-app-pub-5991928098122027/5726886857",
-         interstitial: "ca-app-pub-5991928098122027/1979213537"
- ... (12 more removed lines; see GitHub link above)
+ 
+     function Hf(ee, Me, Pe, Be, fe, Ee) {
+       return xf((Ne = xf(xf(Me, ee), xf(Be, Ee))) << (Qe = fe) | Ne >>> 32 - Qe, Pe);
+       var Ne, Qe
+     }
+ 
+     function qf(ee, Me, Pe, Be, fe, Ee, Ne) {
+       return Hf(Me & Pe | ~Me & Be, ee, Me, fe, Ee, Ne)
+     }
+ 
+     function zf(ee, Me, Pe, Be, fe, Ee, Ne) {
+       return Hf(Me & Be | Pe & ~Be, ee, Me, fe, Ee, Ne)
+     }
+ 
+     function pf(ee, Me, Pe, Be, fe, Ee, Ne) {
+       return Hf(Me ^ Pe ^ Be, ee, Me, fe, Ee, Ne)
+ ... (10 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L103-L104` → after: `L5002-L5083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR5002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L5002-L5083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/168.js#L5002-L5083) · [Before (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/168.js#L103-L104)

```diff
-     };
-     class Wx extends rx.b {
+       return function(ee) {
+         for (var Me = [], Pe = 32 * ee.length, Be = "0123456789abcdef", fe = 0; fe < Pe; fe += 8) {
+           var Ee = ee[fe >> 5] >>> fe % 32 & 255,
+             Ne = parseInt(Be.charAt(Ee >>> 4 & 15) + Be.charAt(15 & Ee), 16);
+           Me.push(Ne)
+         }
+         return Me
+       }(function(ee, Me) {
+         ee[Me >> 5] |= 128 << Me % 32, ee[Tf(Me) - 1] = Me;
+         for (var Pe = 1732584193, Be = -271733879, fe = -1732584194, Ee = 271733878, Ne = 0; Ne < ee.length; Ne += 16) {
+           var Qe = Pe,
+             Fe = Be,
+             ge = fe,
+             Ue = Ee;
+           Pe = qf(Pe, Be, fe, Ee, ee[Ne], 7, -680876936), Ee = qf(Ee, Pe, Be, fe, ee[Ne + 1], 12, -389564586), fe = qf(fe, Ee, Pe, Be, ee[Ne + 2], 17, 606105819), Be = qf(Be, fe, Ee, Pe, ee[Ne + 3], 22, -1044525330), Pe = qf(Pe, Be, fe, Ee, ee[Ne + 4], 7, -176418897), Ee = qf(Ee, … [truncated]
+         }
+ ... (66 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L106-L114` → after: `L5085-L5086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR5085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L5085-L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/168.js#L5085-L5086) · [Before (L106-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/168.js#L106-L114)

```diff
-         super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = zx[xx], hx.c.on("ads.bannerStatus", (xx => {
-           let {
-             placementId: Hx,
-             shown: Ox,
-             error: rx
-           } = xx;
-           const Kx = !this.bannerFirstResponseSeen.has(Hx);
-           this.bannerFirstResponseSeen.add(Hx), Kx ? ((0, Px.k)(Ox), Ox ? console.log(`AD ${Hx}: AdMob banner loaded`) : console.warn(`AD ${Hx}: AdMob banner failed to load: ${rx}`)) : Ox || console.warn(`AD ${Hx}: AdMob banner refresh failed: ${rx}`)
-         }))
+         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+         super(Me), this.code = ee, this.message = Me, this.name = "Discord SDK Error"
```

#### 12. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L116-L118` → after: `L5088-L5104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR5088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L5088-L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/168.js#L5088-L5104) · [Before (L116-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/168.js#L116-L118)

```diff
-       static async setup() {
-         const xx = "mobileIos" === fx.siteUsed ? "mobileIos" : "mobileAndroid";
-         return console.log(`AD: AdMobSDK initialised for ${xx}`), new Wx(xx)
+     }
+     const BE = ["log", "warn", "debug", "info", "error"];
+     var fE;
+     ! function(ee) {
+       ee[ee.HANDSHAKE = 0] = "HANDSHAKE", ee[ee.FRAME = 1] = "FRAME", ee[ee.CLOSE = 2] = "CLOSE", ee[ee.HELLO = 3] = "HELLO"
+     }(fE || (fE = {}));
+     const EE = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.c … [truncated]
+     class NE {
+       getTransfer(ee) {
+         var Me;
+         switch (ee.cmd) {
+           case cP.SUBSCRIBE:
+           case cP.UNSUBSCRIBE:
+             return;
+           default:
+             return null !== (Me = ee.transfer) && void 0 !== Me ? Me : void 0
+ ... (1 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L120-L127` → after: `L5106-L5174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR5106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L5106-L5174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/168.js#L5106-L5174) · [Before (L120-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/168.js#L120-L127)

```diff
-       muteGameDuring(xx) {
-         return this.fullScreenAdsInFlight++, Kx.b.set({
-           soundOnFromAd: !1
-         }), xx.finally((() => {
-           this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && Kx.b.set({
-             soundOnFromAd: !0
-           })
-         }))
+       constructor(ee, Me) {
+         var Pe;
+         if (this.eventBus = new ge, this.source = null, this.sourceOrigin = "", this.pendingCommands = new Map, this.sendCommand = ee => {
+             var Me;
+             if (null == this.source) throw new Error("Attempting to send message before initialization");
+             const Pe = tf();
+             null === (Me = this.source) || void 0 === Me || Me.postMessage([fE.FRAME, Object.assign(Object.assign({}, ee), {
+               nonce: Pe
+             })], this.sourceOrigin, this.getTransfer(ee));
+             return new Promise(((ee, Me) => {
+               this.pendingCommands.set(Pe, {
+                 resolve: ee,
+                 reject: Me
+               })
+             }))
+           }, this.commands = (Pe = this.sendCommand, {
+ ... (53 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L129-L145` → after: `L5176-L5206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR5176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L5176-L5206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/168.js#L5176-L5206) · [Before (L129-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/168.js#L129-L145)

```diff
-       playRewarded(xx, Hx) {
-         const Ox = this.adUnitIds.rewarded,
-           rx = hx.c.request("ads.showRewarded", {
-             placementId: Ox
-           });
-         Nx("rewarded", "ads.showRewarded", rx, this.muteGameDuring(rx).then((Ox => {
-           let {
-             rewarded: rx
-           } = Ox;
-           rx ? xx() : Hx()
-         }), (xx => {
-           console.warn(`AD ${Ox}: AdMob rewarded failed:`, xx), Hx()
-         })), (xx => {
-           let {
-             rewarded: Hx
-           } = xx;
- ... (1 more removed lines; see GitHub link above)
+       close(ee, Me) {
+         var Pe;
+         window.removeEventListener("message", this.handleMessage);
+         const Be = tf();
+         null === (Pe = this.source) || void 0 === Pe || Pe.postMessage([fE.CLOSE, {
+           code: ee,
+           message: Me,
+           nonce: Be
+         }], this.sourceOrigin)
+       }
+       async subscribe(ee, Me) {
+         for (var Pe = arguments.length, Be = new Array(Pe > 2 ? Pe - 2 : 0), fe = 2; fe < Pe; fe++) Be[fe - 2] = arguments[fe];
+         const [Ee] = Be, Ne = this.eventBus.listenerCount(ee), Qe = this.eventBus.on(ee, Me);
+         return Object.values(lB).includes(ee) && ee !== lB.READY && 0 === Ne && await this.sendCommand({
+           cmd: cP.SUBSCRIBE,
+           args: Ee,
+ ... (15 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L148-L161` → after: `L5209-L5220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR5209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L5209-L5220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/168.js#L5209-L5220) · [Before (L148-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/168.js#L148-L161)

```diff
-       playVideoAd(xx, Hx) {
-         const Ox = this.adUnitIds.interstitial,
-           rx = hx.c.request("ads.showInterstitial", {
-             placementId: Ox
-           });
-         Nx(Hx, "ads.showInterstitial", rx, this.muteGameDuring(rx).then((() => {
-           xx()
-         }), (Hx => {
-           console.warn(`AD ${Ox}: AdMob interstitial failed:`, Hx), xx()
-         })), (xx => {
-           let {
-             shown: Hx
-           } = xx;
-           return Hx ? "shown" : "not_shown"
+       handshake() {
+         var ee;
+         null === (ee = this.source) || void 0 === ee || ee.postMessage([fE.HANDSHAKE, {
+           v: 1,
+           encoding: "json",
+           client_id: this.clientId,
+           frame_id: this.frameId
+         }], this.sourceOrigin)
+       }
+       addOnReadyListener() {
+         this.eventBus.once(lB.READY, (() => {
+           this.overrideConsoleLogging(), this.isReady = !0
```

#### 16. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L164-L178` → after: `L5223-L5229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR5223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L5223-L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/168.js#L5223-L5229) · [Before (L164-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/168.js#L164-L178)

```diff
-       renderBanner(xx) {
-         const Hx = (0, Tx.b)(xx),
-           Ox = this.adUnitIds.banners[Hx];
-         if (void 0 === Ox) return;
-         const rx = document.getElementById(xx.divId);
-         if (!rx) return void console.warn(`AD ${Hx}: AdMob renderBanner called but div ${xx.divId} is not in DOM`);
-         const Kx = rx.getBoundingClientRect(),
-           cx = window.innerWidth,
-           Jx = window.innerHeight;
-         if (0 === cx || 0 === Jx) return void console.warn(`AD ${Hx}: AdMob renderBanner skipped \u2014 viewport has zero dimension`);
-         const tx = {
-           x1: ax.b.clamp(Kx.left / cx * 100, 0, 100),
-           y1: ax.b.clamp(Kx.top / Jx * 100, 0, 100),
-           x2: ax.b.clamp(Kx.right / cx * 100, 0, 100),
-           y2: ax.b.clamp(Kx.bottom / Jx * 100, 0, 100)
+       overrideConsoleLogging() {
+         if (this.configuration.disableConsoleLogOverride) return;
+         const ee = (ee, Me) => {
+           this.commands.captureLog({
+             level: ee,
+             message: Me
+           })
```

#### 17. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L180-L189` → after: `L5231-L5240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR5231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L5231-L5240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/168.js#L5231-L5240) · [Before (L180-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/168.js#L180-L189)

```diff
-         this.bannerPlacementByBloxdId.set(Hx, Ox), console.log(`AD ${Hx}: AdMob renderBanner placementId=${Ox} box=`, tx), (0, Px.g)("site_sdk"), hx.c.emit("ads.showBanner", {
-           placementId: Ox,
-           ...tx
-         })
-       }
-       clearBanner(xx) {
-         const Hx = (0, Tx.b)(xx),
-           Ox = this.bannerPlacementByBloxdId.get(Hx);
-         void 0 !== Ox && (this.bannerPlacementByBloxdId.delete(Hx), this.bannerFirstResponseSeen.delete(Ox), console.log(`AD ${Hx}: AdMob clearBanner placementId=${Ox}`), hx.c.emit("ads.hideBanner", {
-           placementId: Ox
+         BE.forEach((Me => {
+           ! function(ee, Me, Pe) {
+             const Be = ee[Me],
+               fe = ee;
+             Be && (ee[Me] = function() {
+               const ee = [].slice.call(arguments),
+                 Ee = "" + ee.join(" ");
+               Pe(Me, Ee), Be.apply(fe, ee)
+             })
+           }(console, Me, ee)
```

#### 18. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L192-L193` → after: `L5243-L5648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR5243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L5243-L5648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/168.js#L5243-L5648) · [Before (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/168.js#L192-L193)

```diff
-       canShowBloxdAd(xx) {
-         return !1
+       handleClose(ee) {
+         Ff.parse(ee)
+       }
+       handleHandshake() {}
+       handleFrame(ee) {
+         var Me, Pe;
+         let Be;
+         try {
+           Be = Uf(ee)
+         } catch (fe) {
+           return console.error("Failed to parse", ee), void console.error(fe)
+         }
+         if ("DISPATCH" === Be.cmd) this.eventBus.emit(Be.evt, Be.data);
+         else {
+           if (Be.evt === XB) {
+             if (null != Be.nonce) return null === (Me = this.pendingCommands.get(Be.nonce)) || void 0 === Me || Me.reject(Be.data), void this.pendingCommands.delete(Be.nonce);
+ ... (390 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/169.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/169.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2)

#### 1. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/169.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/169.js#L4)

```diff
-   8062: (xx, Hx, Ox) => {
+   7912: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/169.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/169.js#L6)

```diff
-       AdinPlaySdkAdaptor: () => Dx
+       BloxdMsnAccountSdk: () => Ke,
+       MsnSdkAdaptor: () => me
```

#### 3. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L8-L12` → after: `L9-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L9-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/169.js#L9-L184) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/169.js#L8-L12)

```diff
-     var rx = Ox(1597),
-       Kx = Ox(1342),
-       hx = Ox(255),
-       cx = Ox(4259),
-       Jx = Ox(4265);
+     var Be = Pe(1548),
+       fe = Pe(1333),
+       Ee = Pe(4943),
+       Ne = Pe(666),
+       Qe = Pe(2009);
+     const Fe = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
+     let ge = null;
+ 
+     function Ue() {
+       return ge ??= async function() {
+         await (0, fe.e)(Fe, {}, !1);
+         for (let ee = 0; ee < 50 && !window.$msstart; ee++) await (0, Ne.T)(100)
+       }(), ge
+     }
+     class Ke {
+       constructor() {}
+ ... (160 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L15-L104` → after: `L187-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L187-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/169.js#L187-L209) · [Before (L15-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/169.js#L15-L104)

```diff
-       let Hx = 0;
-       xx("addEventListener", 2, ((xx, Ox) => {
-         if (!Ox) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
-         !1 === xx.gdprApplies && (0, cx.noteNoGdprChoiceComing)();
-         const rx = function(xx) {
-           const Hx = "useractioncomplete" === xx.eventStatus || "tcloaded" === xx.eventStatus && !!xx.tcString;
-           return xx.gdprApplies && Hx ? Jx.b.every((Hx => !0 === xx.purpose.consents[Hx])) : null
-         }(xx);
-         if (null === rx) return;
-         const Kx = ++Hx;
-         if (!rx) return void(0, cx.updateAnalyticsConsent)(!1);
-         const hx = window.__tcfapi;
-         hx ? hx("getNonIABVendorConsents", 2, ((xx, Ox) => {
-           var rx;
-           Kx === Hx && (0, cx.updateAnalyticsConsent)(Ox && !0 === (null === (rx = xx.nonIabVendorConsents) || void 0 === rx ? void 0 : rx[5]))
-         })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
- ... (74 more removed lines; see GitHub link above)
+       let Me, Pe;
+       switch (ee.placement) {
+         case "top":
+           Me = (window.innerWidth - ee.width) / 2, Pe = ke;
+           break;
+         case "right":
+           Me = window.innerWidth - ee.width - ke, Pe = window.innerHeight / 2 - ee.height / 2 - 10;
+           break;
+         case "left":
+           Me = ke, Pe = window.innerHeight / 2 - ee.height / 2 - 10
+       }
+       return {
+         x1: Me,
+         y1: Pe,
+         x2: Me + ee.width,
+         y2: Pe + ee.height
+ ... (7 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/170.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/170.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251)

#### 1. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/170.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/170.js#L4)

```diff
-   8064: (xx, Hx, Ox) => {
+   7914: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/170.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/170.js#L6)

```diff
-       AdsenseForGamesSdkAdaptor: () => hx
+       GameDistributionSdkAdaptor: () => Ee
```

#### 3. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L8-L12` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/170.js#L8-L12) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/170.js#L8-L12)

```diff
-     var rx = Ox(1597),
-       Kx = Ox(1342);
-     class hx extends rx.b {
-       constructor() {
-         super(), this.name = "adsense"
+     var Be = Pe(1548),
+       fe = Pe(1333);
+     class Ee extends Be.e {
+       constructor(ee) {
+         super(), this.setOnEndCb = ee, this.name = "gamedistribution"
```

#### 4. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L15-L21` → after: `L15-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L15-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/170.js#L15-L47) · [Before (L15-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/170.js#L15-L21)

```diff
-         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(xx) {
-           window.adsbygoogle.push(xx)
-         }, window.adConfig({
-           preloadAdBreaks: "on",
-           sound: "on",
-           onReady: () => {
-             console.log("adsense for games ready")
+         let ee;
+         let Me;
+         return window.GD_OPTIONS = {
+           gameId: "b35b336d21654aa5a378480d13ed7225",
+           onEvent: Pe => {
+             const Be = () => {
+               Me && (window.adCompleteSoResume(), Me = !1), ee && (ee(), ee = null)
+             };
+             switch (Pe.name) {
+               case "SDK_GAME_START":
+                 console.log("Gamedis SDK_GAME_START"), Me = !1, ee ? (ee(), ee = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
+                 break;
+               case "SDK_GAME_PAUSE":
+                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
+                   preventMovement: !0
+                 }), Me = !0;
+ ... (17 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L23-L27` → after: `L49-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L49-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/170.js#L49-L53) · [Before (L23-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/170.js#L23-L27)

```diff
-         }), await (0, Kx.e)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
-           "data-ad-client": "ca-pub-5991928098122027",
-           "data-ad-frequency-hint": "120s",
-           type: "text/javascript"
-         }), console.log("Loaded adsense for games"), new hx
+         }, await (0, fe.e)("https://html5.api.gamedistribution.com/main.min.js", {
+           id: "gamedistribution-jssdk"
+         }), new Ee((Me => {
+           ee = Me
+         }))
```

#### 6. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L30-L49` → after: `L56-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L56-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/170.js#L56-L64) · [Before (L30-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/170.js#L30-L49)

```diff
-         console.log("playPreroll requested");
-         let Ox = !1;
-         const rx = setTimeout((() => {
-           console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), Ox = !0, xx()
-         }), 3e3);
-         window.adBreak({
-           type: "video_start" === Hx ? "start" : "next",
-           name: Hx,
-           beforeAd: () => {
-             console.log("beforeAd called"), clearTimeout(rx), window.adStartSoPause(null, {
-               preventMovement: !0
-             })
-           },
-           afterAd: () => {
-             console.log("afterAd called"), window.adCompleteSoResume()
-           },
- ... (4 more removed lines; see GitHub link above)
+         this.setOnEndCb(ee), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
+       }
+       willRequestBanner() {
+         return void 0 !== window.gdsdk.AdType.Display
+       }
+       renderBanner(ee) {
+         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(ee.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, ee.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
+           containerId: ee.divId
+         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((ee => console.info(ee)))) : console.error("window.gdsdk.AdType.Display is undefined")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/171.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/171.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d)

#### 1. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/171.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/171.js#L4)

```diff
-   8068: (xx, Hx, Ox) => {
+   7921: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/171.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/171.js#L6)

```diff
-       AditudeSdkAdaptor: () => cx
+       CoolMathGamesSdkAdaptor: () => Ee
```

#### 3. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L8-L14` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/171.js#L8-L10) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/171.js#L8-L14)

```diff
-     var rx = Ox(1597),
-       Kx = Ox(1342);
-     const hx = {
-       video: "pb-slot-interstitial-video",
-       rewarded: "pb-slot-rewarded-video"
-     };
-     class cx extends rx.b {
+     var Be = Pe(1548),
+       fe = Pe(1333);
+     class Ee extends Be.e {
```

#### 4. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L16` → after: `L12-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L12-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/171.js#L12-L24) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/171.js#L16)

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
+         const ee = document.getElementsByClassName("ads-popup");
+         for (const Me of ee) Me instanceof HTMLElement && (Me.style.position = "fixed")
+       }
+       doAdBreakComplete() {
+         this.adBreakCompleteCallback()
```

#### 5. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L19-L21` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/171.js#L27) · [Before (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/171.js#L19-L21)

```diff
-         return window.tude = window.tude || {
-           cmd: []
-         }, await (0, Kx.e)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new cx
+         return await (0, fe.e)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, fe.e)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new Ee
```

#### 6. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L24` → after: `L30-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L30-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/171.js#L30-L36) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/171.js#L24)

```diff
-         this.playVideoOrRewarded("video", xx, xx)
+         this.adBreakStartCallback = () => {
+           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
+             preventMovement: !0
+           })
+         }, this.adBreakCompleteCallback = () => {
+           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), ee()
+         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
```

#### 7. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L26-L27` → after: `L38-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L38-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/171.js#L38-L43) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/171.js#L26-L27)

```diff
-       playRewarded(xx, Hx) {
-         this.playVideoOrRewarded("rewarded", xx, Hx)
+       onGameplayStart() {
+         try {
+           window.parent.cmgGameEvent("start")
+         } catch {
+           console.log("Couldn't access cmgGameEvent on parent")
+         }
```

#### 8. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L29-L36` → after: `L45-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L45-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/171.js#L45-L51) · [Before (L29-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/171.js#L29-L36)

```diff
-       renderBanner(xx) {
-         const Hx = this.getBaseDivId(xx.adId, xx.width, xx.height);
-         window.tude.cmd.push((function() {
-           window.tude.refreshAdsViaDivMappings([{
-             divId: xx.divId,
-             baseDivId: Hx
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

#### 9. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L38-L79` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/171.js#L53) · [Before (L38-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/171.js#L38-L79)

```diff
-       getBaseDivId(xx, Hx, Ox) {
-         return `pb-slot-bloxdio-${Hx}-${Ox}${xx>1?`-${xx}`:""}`
-       }
-       playVideoOrRewarded(xx, Hx, Ox) {
-         var rx;
-         let Kx = !1;
-         const cx = () => {
-             document.getElementById("GenericVideoWrapper").style.display = "none", Kx = !0
-           },
-           Jx = (xx, Hx) => {
-             console.error(`AD: Error while playing Aditude video ad: ${xx}:`, Hx), cx(), Ox()
-           };
-         if (console.log(`AD: Requesting Aditude ${xx} ad`), void 0 === (null === (rx = window.tude) || void 0 === rx ? void 0 : rx.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${xx} ad playing`), void Jx("Aditude ad lib not loaded", null);
-         document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
-           console.log("AD: Inside Aditude window.tude.cmd.push");
-           try {
- ... (26 more removed lines; see GitHub link above)
+       onGameExited() {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/172.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/172.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413)

#### 1. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L5-L2863` → after: `L4-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L4-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/172.js#L4-L89) · [Before (L5-L2863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/172.js#L5-L2863)

```diff
-   8097: (xx, Hx, Ox) => {
-     var rx = Ox(8099);
-     Hx.b = {
-       prefix: rx.prefix,
-       iconName: rx.iconName,
-       icon: [rx.width, rx.height, rx.aliases, rx.unicode, rx.svgPathData]
-     }, Hx.e = Hx.b, rx.prefix, rx.iconName, rx.width, rx.height, rx.aliases, rx.unicode, rx.svgPathData, rx.aliases
-   },
-   8107: (xx, Hx) => {
-     var Ox = "alarm-clock",
-       rx = [9200],
-       Kx = "f34e",
-       hx = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
-     Hx.d = {
-       prefix: "fas",
-       iconName: Ox,
- ... (2843 more removed lines; see GitHub link above)
+   7924: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       AdMobSdkAdaptor: () => De
+     });
+     var Be = Pe(1548),
+       fe = Pe(24),
+       Ee = Pe(1962),
+       Ne = Pe(1995),
+       Qe = Pe(207),
+       Fe = Pe(1735),
+       ge = Pe(1745),
+       Ue = Pe(1743);
+ 
+     function Ke(ee, Me, Pe) {
+       try {
+         (0, ge.reportClientAnalyticsEvent)({
+ ... (70 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L2865-L2866` → after: `L91-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L91-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/172.js#L91-L195) · [Before (L2865-L2866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/172.js#L2865-L2866)

```diff
-       Kx = rx,
-       hx = rx
+       mobileIos: {
+         banners: {
+           leaderboard_1: "ca-app-pub-5991928098122027/4652945503",
+           leaderboard_4: "ca-app-pub-5991928098122027/2921518285",
+           leaderboard_5: "ca-app-pub-5991928098122027/7518781992",
+           skyscraper_1: "ca-app-pub-5991928098122027/8344778507",
+           skyscraper_2: "ca-app-pub-5991928098122027/3781201590",
+           square_1: "ca-app-pub-5991928098122027/2468119924"
+         },
+         rewarded: "ca-app-pub-5991928098122027/5014392212",
+         interstitial: "ca-app-pub-5991928098122027/4405533493"
+       }
+     };
+     class De extends Be.e {
+       constructor(ee) {
+         super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = Ie[ee], Ee.e.on("ads.bannerStatus", (ee => {
+ ... (89 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/173.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/173.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e)

#### 1. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L4-L28` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/173.js#L4-L6) · [Before (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/173.js#L4-L28)

```diff
-   9606: (xx, Hx) => {
-     var Ox = "youtube",
-       rx = [61802],
-       Kx = "f167",
-       hx = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
-     Hx.e = {
-       prefix: "fab",
-       iconName: Ox,
-       icon: [576, 512, rx, Kx, hx]
-     }, Hx.h = Hx.e
-   },
-   38332: (xx, Hx) => {
-     var Ox = "anchor",
-       rx = [9875],
-       Kx = "f13d",
-       hx = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
- ... (9 more removed lines; see GitHub link above)
+   7932: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       AdinPlaySdkAdaptor: () => Ue
```

#### 2. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L30-L256` → after: `L8-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L8-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/173.js#L8-L105) · [Before (L30-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/173.js#L30-L256)

```diff
-     var Ox = "bolt",
-       rx = [9889, "zap"],
-       Kx = "f0e7",
-       hx = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     Hx.definition = {
-       prefix: "fas",
-       iconName: Ox,
-       icon: [448, 512, rx, Kx, hx]
-     }, Hx.faBolt = Hx.definition, Hx.prefix = "fas", Hx.iconName = Ox, Hx.width = 448, Hx.height = 512, Hx.ligatures = rx, Hx.unicode = Kx, Hx.svgPathData = hx, Hx.aliases = rx
-   },
-   8336: (xx, Hx) => {
-     var Ox = "circle",
-       rx = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       Kx = "f111",
-       hx = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     Hx.c = {
- ... (211 more removed lines; see GitHub link above)
+     var Be = Pe(1548),
+       fe = Pe(1333),
+       Ee = Pe(243),
+       Ne = Pe(4178),
+       Qe = Pe(4186);
+ 
+     function Fe(ee) {
+       let Me = 0;
+       ee("addEventListener", 2, ((ee, Pe) => {
+         if (!Pe) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
+         !1 === ee.gdprApplies && (0, Ne.noteNoGdprChoiceComing)();
+         const Be = function(ee) {
+           const Me = "useractioncomplete" === ee.eventStatus || "tcloaded" === ee.eventStatus && !!ee.tcString;
+           return ee.gdprApplies && Me ? Qe.d.every((Me => !0 === ee.purpose.consents[Me])) : null
+         }(ee);
+         if (null === Be) return;
+ ... (82 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/174.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/174.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045)

#### 1. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L5-L18` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/174.js#L4-L6) · [Before (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/174.js#L5-L18)

```diff
-   38332: (xx, Hx) => {
-     var Ox = "anchor",
-       rx = [9875],
-       Kx = "f13d",
-       hx = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
-     Hx.c = {
-       prefix: "fas",
-       iconName: Ox,
-       icon: [576, 512, rx, Kx, hx]
-     }, Hx.e = Hx.c
-   },
-   8244: (xx, Hx) => {
-     Object.defineProperty(Hx, "__esModule", {
-       value: !0
+   7936: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       AdsenseForGamesSdkAdaptor: () => Ee
```

#### 2. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L20-L200` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/174.js#L8-L12) · [Before (L20-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/174.js#L20-L200)

```diff
-     var Ox = "bolt",
-       rx = [9889, "zap"],
-       Kx = "f0e7",
-       hx = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     Hx.definition = {
-       prefix: "fas",
-       iconName: Ox,
-       icon: [448, 512, rx, Kx, hx]
-     }, Hx.faBolt = Hx.definition, Hx.prefix = "fas", Hx.iconName = Ox, Hx.width = 448, Hx.height = 512, Hx.ligatures = rx, Hx.unicode = Kx, Hx.svgPathData = hx, Hx.aliases = rx
-   },
-   8336: (xx, Hx) => {
-     var Ox = "circle",
-       rx = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       Kx = "f111",
-       hx = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     Hx.c = {
- ... (165 more removed lines; see GitHub link above)
+     var Be = Pe(1548),
+       fe = Pe(1333);
+     class Ee extends Be.e {
+       constructor() {
+         super(), this.name = "adsense"
```

#### 3. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L202-L204` → after: `L14-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L14-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/174.js#L14-L50) · [Before (L202-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/174.js#L202-L204)

```diff
-       if ("number" === typeof xx) return cx[xx];
-       var Ox, hx = String(xx);
-       return (Ox = rx[hx.toLowerCase()]) ? Ox : (Ox = Kx[hx.toLowerCase()]) || (1 === hx.length ? hx.charCodeAt(0) : void 0)
+       static async setup() {
+         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(ee) {
+           window.adsbygoogle.push(ee)
+         }, window.adConfig({
+           preloadAdBreaks: "on",
+           sound: "on",
+           onReady: () => {
+             console.log("adsense for games ready")
+           }
+         }), await (0, fe.e)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
+           "data-ad-client": "ca-pub-5991928098122027",
+           "data-ad-frequency-hint": "120s",
+           type: "text/javascript"
+         }), console.log("Loaded adsense for games"), new Ee
+       }
+       playVideoAd(ee, Me) {
+ ... (21 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/175.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/175.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9)

#### 1. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/175.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/175.js#L4-L6)

```diff
-   10352: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => Jx
+   7940: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       AditudeSdkAdaptor: () => Ne
```

#### 2. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L8-L58` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/175.js#L8-L9) · [Before (L8-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/175.js#L8-L58)

```diff
-     var rx = Ox(17),
-       Kx = Ox(1360),
-       hx = Ox(6192),
-       cx = Ox(1484);
- 
-     function Jx(xx) {
-       let {
-         note: Hx
-       } = xx;
-       const {
-         t: Ox
-       } = (0, Kx.D)(), {
-         clientEscMenuOptions: Jx
-       } = (0, rx.k)(["clientEscMenuOptions"]);
-       return (0, cx.jsx)(hx.b, {
-         label: Ox("touchSettings:actionButtons"),
- ... (35 more removed lines; see GitHub link above)
+     var Be = Pe(1548),
+       fe = Pe(1333);
```

#### 3. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L60-L62` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/175.js#L11-L12) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/175.js#L60-L62)

```diff
-       floating: "settingsMenu:joystickFloating",
-       fixed_shown: "settingsMenu:joystickFixed",
-       fixed_hidden: "settingsMenu:joystickHidden"
+       video: "pb-slot-interstitial-video",
+       rewarded: "pb-slot-rewarded-video"
```

#### 4. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L64-L1171` → after: `L14-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/175.js#L14-L16) · [Before (L64-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/175.js#L64-L1171)

```diff
-     var Wx = Ox(1803),
-       Yx = Ox(10354),
-       Fx = Ox(3677),
-       ux = Ox(3732);
-     var dx = Ox(10360);
-     var Gx = Ox(1662),
-       bx = Ox(10368),
-       Mx = Ox(1723),
-       Qx = Ox(1641),
-       mx = Ox(10374);
- 
-     function sx(xx) {
-       let {
-         className: Hx,
-         keepPlace: Ox
-       } = xx;
- ... (1092 more removed lines; see GitHub link above)
+     class Ne extends Be.e {
+       constructor() {
+         super(), this.name = "aditude"
```

#### 5. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1173-L1251` → after: `L18-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/175.js#L18-L21) · [Before (L1173-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/175.js#L1173-L1251)

```diff
-     }
- 
-     function pH(xx, Hx) {
-       const [Ox, rx] = eH(xx, "hotbar", (Hx => {
-         const Ox = Ox => {
-           var rx, Kx;
-           return Hx(Ox), null !== (rx = null === (Kx = xx.querySelector(".HotBarGameItemsContainer")) || void 0 === Kx ? void 0 : Kx.getBoundingClientRect().width) && void 0 !== rx ? rx : 0
-         };
-         return [Ox(1), Ox(Fx.h)]
-       }));
-       return Ox <= 0 ? Fx.h : Math.min(Fx.h, Math.max(1, Math.floor(rx / Ox / Hx + 1e-6) * Hx))
-     }
-     const EH = 3,
-       RH = .5,
-       UH = xx => xx.right - xx.left;
-     const qH = (xx, Hx) => Math.abs((0, gx.c)(xx).x - (0, gx.c)(Hx).x) + Math.abs((0, gx.c)(xx).y - (0, gx.c)(Hx).y) + Math.abs(UH(xx) - UH(Hx));
- ... (63 more removed lines; see GitHub link above)
+       static async setup() {
+         return window.tude = window.tude || {
+           cmd: []
+         }, await (0, fe.e)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new Ne
```

#### 6. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1253-L1478` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/175.js#L23-L24) · [Before (L1253-L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/175.js#L1253-L1478)

```diff
-       return ox !== ax && Kx(ax), ax
-     }
- 
-     function VH(xx, Hx, Ox, rx, Kx) {
-       let [hx, cx, Jx] = Hx;
-       const tx = Fx.y[xx],
-         Sx = {};
-       tx.scale && UH(rx) > 0 && Math.abs(UH(Ox) - UH(rx)) > RH && (Sx.scale = Math.max(Fx.l, Math.min(Fx.h, Jx * UH(Ox) / UH(rx))));
-       const Dx = (0, gx.c)(Ox).x - (0, gx.c)(rx).x,
-         ox = (0, gx.c)(Ox).y - (0, gx.c)(rx).y;
-       return tx.move && (Math.abs(Dx) > RH || Math.abs(ox) > RH) && (Sx.dx = hx + Dx / Kx.width, Sx.dy = cx + ox / Kx.height), void 0 === Sx.scale && void 0 === Sx.dx ? null : Sx
-     }
-     let wH = 0;
- 
-     function BH() {
-       return wH > 0
- ... (210 more removed lines; see GitHub link above)
+       playVideoAd(ee, Me) {
+         this.playVideoOrRewarded("video", ee, ee)
```

#### 7. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1480-L1506` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/175.js#L26-L27) · [Before (L1480-L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/175.js#L1480-L1506)

```diff
-     }
-     var yH = Ox(10397);
- 
-     function vH(xx, Hx) {
-       return Object.keys(xx).filter((xx => xx !== Hx)).map((Hx => xx[Hx]))
-     }
- 
-     function xO(xx) {
-       return xx.map((xx => {
-         let {
-           id: Hx,
-           box: Ox
-         } = xx;
-         return `${Hx}:${Ox.left},${Ox.top},${Ox.right},${Ox.bottom}`
-       })).join(";")
-     }
- ... (11 more removed lines; see GitHub link above)
+       playRewarded(ee, Me) {
+         this.playVideoOrRewarded("rewarded", ee, Me)
```

#### 8. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1508-L1523` → after: `L29-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L29-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/175.js#L29-L36) · [Before (L1508-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/175.js#L1508-L1523)

```diff
-       const rx = xx => (0, gx.F)(Hx.filter((Hx => {
-           let {
-             id: Ox
-           } = Hx;
-           return xx(Ox)
-         })).map((xx => {
-           let {
-             box: Hx
-           } = xx;
-           return Hx
-         }))),
-         Kx = {};
-       for (const Jx of new Set(Hx.map((xx => xx.id)))) Kx[Jx] = rx((xx => xx === Jx));
-       for (const [Jx, tx] of mx.o) {
-         const xx = rx((xx => tx.has(xx)));
-         xx && (Kx[Jx] = xx)
+       renderBanner(ee) {
+         const Me = this.getBaseDivId(ee.adId, ee.width, ee.height);
+         window.tude.cmd.push((function() {
+           window.tude.refreshAdsViaDivMappings([{
+             divId: ee.divId,
+             baseDivId: Me
+           }])
+         }))
```

#### 9. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1525-L1530` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/175.js#L38-L39) · [Before (L1525-L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/175.js#L1525-L1530)

```diff
-       const hx = xx.querySelector(".TouchInventoryKeys"),
-         cx = hx ? (0, gx.j)(hx.getBoundingClientRect()) : null;
-       return {
-         boxes: Kx,
-         pieces: Hx,
-         pairHome: cx
+       getBaseDivId(ee, Me, Pe) {
+         return `pb-slot-bloxdio-${Me}-${Pe}${ee>1?`-${ee}`:""}`
```

#### 10. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1532-L1870` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/175.js#L41) · [Before (L1532-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/175.js#L1532-L1870)

```diff
-     }
- 
-     function OO(xx, Hx, Ox) {
-       const rx = Hx.right - Hx.left,
-         Kx = Hx.bottom - Hx.top;
-       return eH(xx, "cluster", (Hx => {
-         const hx = Ox => {
-             Hx(Ox);
-             const rx = [...xx.querySelectorAll(`[${mx.f}]:not(.HudPreviewGhost)`)].filter((xx => mx.c.has(xx.getAttribute(mx.f)))).map((xx => (0, gx.j)(xx.getBoundingClientRect()))),
-               Kx = (0, gx.F)(rx);
-             return Kx ? {
-               w: Kx.right - Kx.left,
-               h: Kx.bottom - Kx.top
-             } : null
-           },
-           cx = xx => !xx || xx.w <= rx && xx.h <= Kx,
- ... (323 more removed lines; see GitHub link above)
+       playVideoOrRewarded(ee, Me, Pe) {
```

#### 11. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1872-L1890` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/175.js#L43) · [Before (L1872-L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/175.js#L1872-L1890)

```diff
-         null === (xx = PH.current) || void 0 === xx || xx.call(PH, Bx)
-       }), [Bx]);
-       const WH = (0, Kx.useRef)(xx.onMeasured);
-       (0, Kx.useLayoutEffect)((() => {
-         WH.current = xx.onMeasured
-       }));
-       const YH = (0, Kx.useRef)({
-           layout: null,
-           input: "",
-           caps: {}
-         }),
-         FH = [xO(Ux), ax.width, ax.height, qx.top, qx.right, qx.bottom, qx.left, wx, px].join("|");
-       (0, Kx.useEffect)((() => {
-         const xx = TH ? TH.split(",") : [],
-           Hx = () => {
-             var Hx;
- ... (3 more removed lines; see GitHub link above)
+         let fe = !1;
```

#### 12. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1892-L1929` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/175.js#L45) · [Before (L1892-L1929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/175.js#L1892-L1929)

```diff
-           const xx = rH.current;
-           if (!Ex || xx === YH.current.layout && FH === YH.current.input) return !1;
-           const Kx = hH.current + 250 - performance.now();
-           return xx === YH.current.layout && (Kx > 0 || ex()) ? (Ox = setTimeout((() => {
-             rx() && Hx()
-           }), Math.max(Kx, 62.5)), !1) : (YH.current = {
-             layout: xx,
-             input: FH,
-             caps: {
-               hotbar: pH(Ex, aH),
-               cluster: OO(Ex, (0, gx.z)(ax.width, ax.height, qx), aH)
-             }
-           }, !0)
-         };
-         return rx(), Hx(), () => {
-           clearTimeout(Ox)
- ... (22 more removed lines; see GitHub link above)
+             document.getElementById("GenericVideoWrapper").style.display = "none", fe = !0
```

#### 13. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1931-L2040` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/175.js#L47-L48) · [Before (L1931-L2040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/175.js#L1931-L2040)

```diff
-           children: [(0, Px.jsx)("iframe", {
-             ref: dx,
-             className: "HudPreviewFrame",
-             title: Tx("hudLayout:preview"),
-             "aria-hidden": !0,
-             tabIndex: -1,
-             style: {
-               width: ax.width,
-               height: ax.height,
-               transform: `scale(${nx})`
-             }
-           }), Ex && (0, Vx.createPortal)((0, Px.jsx)(fH, {
-             presence: Xx,
-             portraitPhone: IH,
-             hidden: oH,
-             actionButtons: ox,
- ... (94 more removed lines; see GitHub link above)
+           Qe = (ee, Me) => {
+             console.error(`AD: Error while playing Aditude video ad: ${ee}:`, Me), Ne(), Pe()
```

#### 14. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L2042-L3083` → after: `L50-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L50-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/175.js#L50-L76) · [Before (L2042-L3083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/175.js#L2042-L3083)

```diff
-           return window.addEventListener("popstate", Ox), () => {
-             var Hx;
-             window.removeEventListener("popstate", Ox), !xx && null !== (Hx = window.history.state) && void 0 !== Hx && Hx[oO] && window.history.back()
-           }
-         }), [])
-       }(Dx), (0, Kx.useEffect)((() => {
-         function xx(xx) {
-           "Escape" === xx.key && (xx.stopPropagation(), Dx())
-         }
-         return window.addEventListener("keydown", xx, !0), () => {
-           window.removeEventListener("keydown", xx, !0)
-         }
-       }), [Dx]);
-       const {
-         selected: Ix
-       } = ox, jx = (0, Kx.useRef)(null), Nx = (0, Kx.useRef)(null), [Ax, fx] = (0, Kx.useState)(!1);
- ... (1026 more removed lines; see GitHub link above)
+         if (console.log(`AD: Requesting Aditude ${ee} ad`), void 0 === (null === (Be = window.tude) || void 0 === Be ? void 0 : Be.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${ee} ad playing`), void Qe("Aditude ad lib not loaded", null);
+         document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
+           console.log("AD: Inside Aditude window.tude.cmd.push");
+           try {
+             window.tude.requestInstreamPlayer({
+               code: Ee[ee],
+               divId: "GenericVideoInner",
+               mode: "adOnly"
+             }).then((Pe => {
+               console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), Pe.on("playerClose", ((Pe, Be) => {
+                 console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${ee} ad`), Ne(), Me()
+               })).on("adPrefetchError", ((ee, Me) => {
+                 console.log("AD: Inside Aditude player.on adPrefetchError"), Qe("Prefetch error", Me)
+               })).on("adError", ((ee, Me) => {
+                 console.log("AD: Inside Aditude player.on adError"), Qe("Generic error", Me)
+               }));
+ ... (11 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/176.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/176.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c)

#### 1. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L4-L7` → after: `L5-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L5-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/176.js#L5-L56) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/176.js#L4-L7)

```diff
-   10397: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => sx,
-       h: () => ex
+   7963: (ee, Me, Pe) => {
+     var Be = Pe(7970);
+     Me.b = {
+       prefix: Be.prefix,
+       iconName: Be.iconName,
+       icon: [Be.width, Be.height, Be.aliases, Be.unicode, Be.svgPathData]
+     }, Me.d = Me.b, Be.prefix, Be.iconName, Be.width, Be.height, Be.aliases, Be.unicode, Be.svgPathData, Be.aliases
+   },
+   7979: (ee, Me) => {
+     var Pe = "alarm-clock",
+       Be = [9200],
+       fe = "f34e",
+       Ee = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
+     Me.e = {
+       prefix: "fas",
+       iconName: Pe,
+ ... (36 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L9-L318` → after: `L58-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L58-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/176.js#L58-L136) · [Before (L9-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/176.js#L9-L318)

```diff
-     var rx = Ox(64),
-       Kx = Ox(21),
-       hx = Ox(3735),
-       cx = Ox(4945),
-       Jx = Ox(10402);
-     const tx = 6,
-       Sx = 4,
-       Dx = ["HudMove-inventory", "HudLocked-inventory"];
- 
-     function ox(xx) {
-       let {
-         left: Hx,
-         right: Ox,
-         height: rx,
-         rowTop: Kx,
-         besideBottom: hx,
- ... (294 more removed lines; see GitHub link above)
+     var Pe = "angles-up",
+       Be = ["angle-double-up"],
+       fe = "f102",
+       Ee = "M214.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 109.3 329.4 246.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160zm160 352l-160-160c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0 … [truncated]
+     Me.definition = {
+       prefix: "fas",
+       iconName: Pe,
+       icon: [384, 512, Be, fe, Ee]
+     }, Me.faAnglesUp = Me.definition, Me.prefix = "fas", Me.iconName = Pe, Me.width = 384, Me.height = 512, Me.ligatures = Be, Me.unicode = fe, Me.svgPathData = Ee, Me.aliases = Be
+   },
+   8004: (ee, Me) => {
+     var Pe = "archway",
+       Be = [],
+       fe = "f557",
+       Ee = "M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l448 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 32zm0 384c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0 0-128c0-53 43-96 96-96s96 43 96 96l0 128 128 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-272-448 0 0 272z";
+     Me.c = {
+ ... (63 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L320-L434` → after: `L138-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L138-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/176.js#L138-L166) · [Before (L320-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/176.js#L320-L434)

```diff
-     var rx = Ox(64),
-       Kx = Ox(21),
-       hx = Ox(10376),
-       cx = Ox(3735),
-       Jx = Ox(10390),
-       tx = Ox(10384),
-       Sx = Ox(4945);
- 
-     function Dx(xx) {
-       const Hx = xx.getBoundingClientRect();
-       return Hx.width > 0 && Hx.height > 0 ? (0, hx.j)(Hx) : null
-     }
- 
-     function ox(xx) {
-       const Hx = xx.ownerDocument.documentElement.classList,
-         Ox = xx.classList.contains("ShopKey") ? "HudHide-shop" : xx.classList.contains("BagKey") ? "HudHide-bag" : null;
- ... (99 more removed lines; see GitHub link above)
+     var Pe = "arrow-up-right-from-square",
+       Be = ["external-link"],
+       fe = "f08e",
+       Ee = "M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35. … [truncated]
+     Me.definition = {
+       prefix: "fas",
+       iconName: Pe,
+       icon: [512, 512, Be, fe, Ee]
+     }, Me.faArrowUpRightFromSquare = Me.definition, Me.prefix = "fas", Me.iconName = Pe, Me.width = 512, Me.height = 512, Me.ligatures = Be, Me.unicode = fe, Me.svgPathData = Ee, Me.aliases = Be
+   },
+   8035: (ee, Me, Pe) => {
+     var Be = Pe(8043);
+     Me.c = {
+       prefix: Be.prefix,
+       iconName: Be.iconName,
+       icon: [Be.width, Be.height, Be.aliases, Be.unicode, Be.svgPathData]
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L436-L440` → after: `L168-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L168-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/176.js#L168-L180) · [Before (L436-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/176.js#L436-L440)

```diff
-     const rx = xx => ({
-       left: xx.left,
-       top: xx.top,
-       right: xx.right,
-       bottom: xx.bottom
+     var Pe = "arrows-left-right",
+       Be = ["arrows-h"],
+       fe = "f07e",
+       Ee = "M470.6 374.6l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l41.4 41.4-357.5 0 41.4-41.4c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-96 96c-6 6-9.4 14.1-9.4 22.6s3.4 16.6 9.4 22.6l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45. … [truncated]
+     Me.definition = {
+       prefix: "fas",
+       iconName: Pe,
+       icon: [576, 512, Be, fe, Ee]
+     }, Me.faArrowsLeftRight = Me.definition, Me.prefix = "fas", Me.iconName = Pe, Me.width = 576, Me.height = 512, Me.ligatures = Be, Me.unicode = fe, Me.svgPathData = Ee, Me.aliases = Be
+   },
+   8058: (ee, Me) => {
+     Object.defineProperty(Me, "__esModule", {
+       value: !0
```

#### 5. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L442-L579` → after: `L182-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L182-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/176.js#L182-L194) · [Before (L442-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/176.js#L442-L579)

```diff
- 
-     function Kx(xx) {
-       return {
-         x: (xx.left + xx.right) / 2,
-         y: (xx.top + xx.bottom) / 2
-       }
-     }
- 
-     function hx(xx) {
-       return 0 === xx.length ? null : xx.reduce(((xx, Hx) => ({
-         left: Math.min(xx.left, Hx.left),
-         top: Math.min(xx.top, Hx.top),
-         right: Math.max(xx.right, Hx.right),
-         bottom: Math.max(xx.bottom, Hx.bottom)
-       })))
-     }
- ... (122 more removed lines; see GitHub link above)
+     var Pe = "arrows-rotate",
+       Be = [128472, "refresh", "sync"],
+       fe = "f021",
+       Ee = "M65.9 228.5c13.3-93 93.4-164.5 190.1-164.5 53 0 101 21.5 135.8 56.2 .2 .2 .4 .4 .6 .6l7.6 7.2-47.9 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32l0-128c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 53.4-11.3-10.7C390.5 28.6 326.5 0 256 0 127 0 20.3 95.4 2.6  … [truncated]
+     Me.definition = {
+       prefix: "fas",
+       iconName: Pe,
+       icon: [512, 512, Be, fe, Ee]
+     }, Me.faArrowsRotate = Me.definition, Me.prefix = "fas", Me.iconName = Pe, Me.width = 512, Me.height = 512, Me.ligatures = Be, Me.unicode = fe, Me.svgPathData = Ee, Me.aliases = Be
+   },
+   8043: (ee, Me) => {
+     Object.defineProperty(Me, "__esModule", {
+       value: !0
```

#### 6. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L581-L675` → after: `L196-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L196-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/176.js#L196-L240) · [Before (L581-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/176.js#L581-L675)

```diff
-     var rx = Ox(10376),
-       Kx = Ox(3677);
-     const hx = {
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
-         arrows: "hotbar",
-         inventory: "hotbar",
-         shop: "inventory",
- ... (79 more removed lines; see GitHub link above)
+     var Pe = "arrows-up-down-left-right",
+       Be = ["arrows"],
+       fe = "f047",
+       Ee = "M278.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-64 64c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l9.4-9.4 0 114.7-114.7 0 9.4-9.4c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-64 64c-12.5 12.5-12.5 32.8 0 45.3l64 64c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 114.7  … [truncated]
+     Me.definition = {
+       prefix: "fas",
+       iconName: Pe,
+       icon: [512, 512, Be, fe, Ee]
+     }, Me.faArrowsUpDownLeftRight = Me.definition, Me.prefix = "fas", Me.iconName = Pe, Me.width = 512, Me.height = 512, Me.ligatures = Be, Me.unicode = fe, Me.svgPathData = Ee, Me.aliases = Be
+   },
+   8065: (ee, Me) => {
+     var Pe = "award",
+       Be = [],
+       fe = "f559",
+       Ee = "M245.9-25.9c-13.4-8.2-30.3-8.2-43.7 0-24.4 14.9-39.5 18.9-68.1 18.3-15.7-.4-30.3 8.1-37.9 21.9-13.7 25.1-24.8 36.2-49.9 49.9-13.8 7.5-22.2 22.2-21.9 37.9 .7 28.6-3.4 43.7-18.3 68.1-8.2 13.4-8.2 30.3 0 43.7 14.9 24.4 18.9 39.5 18.3 68.1-.4 15.7 8.1 30.3 21.9 37.9 22.1  … [truncated]
+     Me.e = {
+ ... (29 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L677-L705` → after: `L242-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L242-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/176.js#L242-L318) · [Before (L677-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/176.js#L677-L705)

```diff
-     var rx = Ox(3677);
-     const Kx = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
-       hx = {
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
-     function cx(xx) {
-       return xx ? ["X"] : ["P", "X"]
- ... (13 more removed lines; see GitHub link above)
+     var Pe = "bars",
+       Be = ["navicon"],
+       fe = "f0c9",
+       Ee = "M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-3 … [truncated]
+     Me.definition = {
+       prefix: "fas",
+       iconName: Pe,
+       icon: [448, 512, Be, fe, Ee]
+     }, Me.faBars = Me.definition, Me.prefix = "fas", Me.iconName = Pe, Me.width = 448, Me.height = 512, Me.ligatures = Be, Me.unicode = fe, Me.svgPathData = Ee, Me.aliases = Be
+   },
+   8088: (ee, Me) => {
+     var Pe = [128716],
+       Be = "f236",
+       fe = "M32 32c17.7 0 32 14.3 32 32l0 224 224 0 0-128c0-17.7 14.3-32 32-32l160 0c53 0 96 43 96 96l0 224c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-64-448 0 0 64c0 17.7-14.3 32-32 32S0 465.7 0 448L0 64C0 46.3 14.3 32 32 32zm80 160a64 64 0 1 1 128 0 64 64 0 1 1 -128 0z";
+     Me.e = {
+       prefix: "fas",
+ ... (61 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L707-L771` → after: `L320-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L320-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/176.js#L320-L364) · [Before (L707-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/176.js#L707-L771)

```diff
- 
-     function tx(xx, Hx, Ox) {
-       const rx = xx.querySelector(".InGameUi .TouchComponentsButtons");
-       if (!rx) return Jx;
-       const hx = {},
-         cx = {};
-       for (const Jx of Kx) {
-         const xx = rx.querySelector(`.TouchSlot${Jx} > .TouchKey`);
-         if (xx) {
-           var tx, Sx;
-           hx[Jx] = xx.cloneNode(!0);
-           const Hx = (null !== (tx = null === (Sx = xx.querySelector(".TouchKeyLabel")) || void 0 === Sx ? void 0 : Sx.textContent) && void 0 !== tx ? tx : "").split(/\s+/).filter((xx => !/[\d\xd7]/.test(xx))).join(" ");
-           Hx && (cx[Jx] = Hx)
-         }
-       }
-       const Dx = Hx => {
- ... (49 more removed lines; see GitHub link above)
+     var Pe = "bolt",
+       Be = [9889, "zap"],
+       fe = "f0e7",
+       Ee = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     Me.definition = {
+       prefix: "fas",
+       iconName: Pe,
+       icon: [448, 512, Be, fe, Ee]
+     }, Me.faBolt = Me.definition, Me.prefix = "fas", Me.iconName = Pe, Me.width = 448, Me.height = 512, Me.ligatures = Be, Me.unicode = fe, Me.svgPathData = Ee, Me.aliases = Be
+   },
+   8123: (ee, Me) => {
+     var Pe = "boot",
+       Be = [129406],
+       fe = "f782",
+       Ee = "M0 32C0 14.3 14.3 0 32 0L288 0c17.7 0 32 14.3 32 32l0 48c0 17.7-14.3 32-32 32l-72 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l72 0 0 48-72 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l104 0c70.7 0 128 57.3 128 128L0 384 0 32zM0 432l448 0 0 28.7c0 12.4-4.5 24.4-12.7 33.8-9.7 11.1-2 … [truncated]
+     Me.c = {
+ ... (29 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L773-L817` → after: `L366-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L366-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/176.js#L366-L441) · [Before (L773-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/176.js#L773-L817)

```diff
-     var rx = Ox(10376),
-       Kx = Ox(10374),
-       hx = Ox(3677),
-       cx = Ox(3724);
-     const Jx = 2,
-       tx = new Set(["effects"]),
-       Sx = (xx, Hx, Ox) => {
-         const rx = (0, Kx.s)(Hx).includes(xx) ? xx : (0, Kx.s)(xx).includes(Hx) ? Hx : null;
-         if (null === rx || "joystick" === rx || "chat" === rx) return !1;
-         const Jx = rx === xx ? Hx : xx;
-         if ("menu" === rx) return (0, cx.v)(Jx, Ox.hudElements[Jx]);
-         if ("hotbar" !== rx || !(0, Kx.A)(Jx)) return !0;
-         if ((0, hx.P)(Ox.hudElements[Jx]) || (0, hx.P)(Ox.hudElements.inventory)) return !1;
-         return !(Ox.hudLocked.includes(Jx) || Ox.hudLocked.includes("inventory")) || (0, hx.O)(Ox.hudElements.hotbar)
-       };
- 
- ... (29 more removed lines; see GitHub link above)
+     var Pe = "camera",
+       Be = [62258, "camera-alt"],
+       fe = "f030",
+       Ee = "M149.1 64.8L138.7 96 64 96C28.7 96 0 124.7 0 160L0 416c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-256c0-35.3-28.7-64-64-64l-74.7 0-10.4-31.2C356.4 45.2 338.1 32 317.4 32L194.6 32c-20.7 0-39 13.2-45.5 32.8zM256 192a96 96 0 1 1 0 192 96 96 0 1 1 0-192z";
+     Me.definition = {
+       prefix: "fas",
+       iconName: Pe,
+       icon: [512, 512, Be, fe, Ee]
+     }, Me.faCamera = Me.definition, Me.prefix = "fas", Me.iconName = Pe, Me.width = 512, Me.height = 512, Me.ligatures = Be, Me.unicode = fe, Me.svgPathData = Ee, Me.aliases = Be
+   },
+   8145: (ee, Me, Pe) => {
+     var Be = Pe(8154);
+     Me.e = {
+       prefix: Be.prefix,
+       iconName: Be.iconName,
+       icon: [Be.width, Be.height, Be.aliases, Be.unicode, Be.svgPathData]
+ ... (60 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L819-L820` → after: `L443-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L443-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/176.js#L443-L451) · [Before (L819-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/176.js#L819-L820)

```diff
-     const rx = "controllerOpenKeyboard",
-       Kx = "controllerKeyboardVisible"
+     var Pe = "cart-shopping",
+       Be = [128722, "shopping-cart"],
+       fe = "f07a",
+       Ee = "M24-16C10.7-16 0-5.3 0 8S10.7 32 24 32l45.3 0c3.9 0 7.2 2.8 7.9 6.6l52.1 286.3c6.2 34.2 36 59.1 70.8 59.1L456 384c13.3 0 24-10.7 24-24s-10.7-24-24-24l-255.9 0c-11.6 0-21.5-8.3-23.6-19.7l-5.1-28.3 303.6 0c30.8 0 57.2-21.9 62.9-52.2L568.9 69.9C572.6 50.2 557.5 32 537.4  … [truncated]
+     Me.definition = {
+       prefix: "fas",
+       iconName: Pe,
+       icon: [640, 512, Be, fe, Ee]
+     }, Me.faCartShopping = Me.definition, Me.prefix = "fas", Me.iconName = Pe, Me.width = 640, Me.height = 512, Me.ligatures = Be, Me.unicode = fe, Me.svgPathData = Ee, Me.aliases = Be
```

#### 11. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L822-L829` → after: `L453-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L453-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/176.js#L453-L521) · [Before (L822-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/176.js#L822-L829)

```diff
-   10261: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => Ax,
-       i: () => Px,
-       l: () => ax,
-       o: () => Tx,
-       p: () => zx,
-       s: () => Wx
+   8195: (ee, Me) => {
+     var Pe = "check",
+       Be = [10003, 10004],
+       fe = "f00c",
+       Ee = "M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z";
+     Me.e = {
+       prefix: "fas",
+       iconName: Pe,
+       icon: [448, 512, Be, fe, Ee]
+     }, Me.g = Me.e
+   },
+   8197: (ee, Me) => {
+     var Pe = "chess-knight",
+       Be = [9822],
+       fe = "f441",
+       Ee = "M192-32c106 0 192 86 192 192l0 133.5c0 17-6.8 33.2-18.7 45.2L320 384 370.8 434.7c8.5 8.5 13.2 20 13.2 32 0 25-20.3 45.2-45.2 45.3L45.3 512c-25 0-45.2-20.3-45.2-45.3 0-12 4.8-23.5 13.2-32L64 384 64 349.4c0-18.7 8.2-36.4 22.3-48.6l89.7-76.8-48 0-12.1 12.1c-12.7 12.7-30  … [truncated]
+ ... (53 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L831-L917` → after: `L523-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L523-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/176.js#L523-L535) · [Before (L831-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/176.js#L831-L917)

```diff
-     var rx = Ox(409),
-       Kx = Ox(64),
-       hx = Ox(1770),
-       cx = Ox(1360),
-       Jx = Ox(21),
-       tx = Ox(29),
-       Sx = Ox(10252);
-     const Dx = "quickChatPhrases",
-       ox = "quickChatCustomPhrasesChanged",
-       ix = {
-         "quickChat:gg": "gg",
-         "quickChat:hi": "hi",
-         "quickChat:thanks": "thanks",
-         "quickChat:gl": "gl",
-         "quickChat:brb": "brb",
-         "quickChat:yes": "yes",
- ... (71 more removed lines; see GitHub link above)
+     var Pe = "circle-info",
+       Be = ["info-circle"],
+       fe = "f05a",
+       Ee = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM224 160a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zm-8 64l48 0c13.3 0 24 10.7 24 24l0 88 8 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-80 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-64-24 0c-13.3 0-24-10.7-24-24s10.7-24 24-24z";
+     Me.definition = {
+       prefix: "fas",
+       iconName: Pe,
+       icon: [512, 512, Be, fe, Ee]
+     }, Me.faCircleInfo = Me.definition, Me.prefix = "fas", Me.iconName = Pe, Me.width = 512, Me.height = 512, Me.ligatures = Be, Me.unicode = fe, Me.svgPathData = Ee, Me.aliases = Be
+   },
+   8233: (ee, Me) => {
+     Object.defineProperty(Me, "__esModule", {
+       value: !0
```

#### 13. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L919-L944` → after: `L537-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L537-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/176.js#L537-L560) · [Before (L919-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/176.js#L919-L944)

```diff
-     const rx = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
-     const Kx = new class {
-         constructor() {
-           this.lastSendMs = -1 / 0
-         }
-         claim(xx) {
-           return !(xx - this.lastSendMs < 2e3) && (this.lastSendMs = xx, !0)
-         }
-         nextClaimMs() {
-           return this.lastSendMs + 2e3
-         }
-       },
-       hx = (xx, Hx, Ox) => {
-         if (!xx.startsWith("/")) return [];
-         const rx = [];
-         for (let Kx = Hx.length - 1; Kx >= 0 && rx.length < Ox; Kx--) {
- ... (10 more removed lines; see GitHub link above)
+     var Pe = "circle-plus",
+       Be = ["plus-circle"],
+       fe = "f055",
+       Ee = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM232 344l0-64-64 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l64 0 0-64c0-13.3 10.7-24 24-24s24 10.7 24 24l0 64 64 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-64 0 0 64c0 13.3-10.7 24-24 24s-24-10.7-24-24z";
+     Me.definition = {
+       prefix: "fas",
+       iconName: Pe,
+       icon: [512, 512, Be, fe, Ee]
+     }, Me.faCirclePlus = Me.definition, Me.prefix = "fas", Me.iconName = Pe, Me.width = 512, Me.height = 512, Me.ligatures = Be, Me.unicode = fe, Me.svgPathData = Ee, Me.aliases = Be
+   },
+   8241: (ee, Me) => {
+     var Pe = "circle-xmark",
+       Be = [61532, "times-circle", "xmark-circle"],
+       fe = "f057",
+       Ee = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c9.4-9.4 24.6-9.4 33.9 0l55 55 55-55c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9l-55 55 55 55c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0l-55-55-55 55c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l55-55-55-55c-9.4-9.4-9.4- … [truncated]
+     Me.e = {
+ ... (8 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L946-L1014` → after: `L562-L1410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L562-L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/176.js#L562-L1410) · [Before (L946-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/176.js#L946-L1014)

```diff
-     var rx = Ox(17),
-       Kx = Ox(1602),
-       hx = Ox(99);
-     const cx = {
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
- ... (53 more removed lines; see GitHub link above)
+     var Pe = "clock-rotate-left",
+       Be = ["history"],
+       fe = "f1da",
+       Ee = "M288 64c106 0 192 86 192 192S394 448 288 448c-65.2 0-122.9-32.5-157.6-82.3-10.1-14.5-30.1-18-44.6-7.9s-18 30.1-7.9 44.6C124.1 468.6 201 512 288 512 429.4 512 544 397.4 544 256S429.4 0 288 0C202.3 0 126.5 42.1 80 106.7L80 80c0-17.7-14.3-32-32-32S16 62.3 16 80l0 112c0 1 … [truncated]
+     Me.definition = {
+       prefix: "fas",
+       iconName: Pe,
+       icon: [576, 512, Be, fe, Ee]
+     }, Me.faClockRotateLeft = Me.definition, Me.prefix = "fas", Me.iconName = Pe, Me.width = 576, Me.height = 512, Me.ligatures = Be, Me.unicode = fe, Me.svgPathData = Ee, Me.aliases = Be
+   },
+   8256: (ee, Me) => {
+     var Pe = "cloud-snow",
+       Be = [127784],
+       fe = "f742",
+       Ee = "M96 320c-53 0-96-43-96-96 0-42.5 27.6-78.6 65.9-91.2-1.3-6.7-1.9-13.7-1.9-20.8 0-61.9 50.1-112 112-112 43.1 0 80.5 24.3 99.2 60 14.7-17.1 36.5-28 60.8-28 44.2 0 80 35.8 80 80 0 5.5-.6 10.8-1.6 16 .5 0 1.1 0 1.6 0 53 0 96 43 96 96s-43 96-96 96L96 320zm0 72l0 16 16 0c13 … [truncated]
+     Me.e = {
+ ... (833 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1016` → after: `L1412-L2942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1412-L2942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/176.js#L1412-L2942) · [Before (L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/176.js#L1016)

```diff
-   10354: (xx, Hx, Ox) => {
+   8701: (ee, Me) => {
+     var Pe = "horse-saddle",
+       Be = [],
+       fe = "f8c3",
+       Ee = "M448 238.1l0-78.1 16 0 9.8 19.6c12.5 25.1 42.2 36.4 68.3 26 20.5-8.2 33.9-28 33.9-50.1L576 80c0-19.1-8.4-36.3-21.7-48l5.7 0c8.8 0 16-7.2 16-16S568.8 0 560 0L448 0C377.3 0 320 57.3 320 128l0 32c0 41.8-26.7 77.4-64 90.5l0 78.6 51.7 14.8c4.1 1.2 8.2 2.1 12.3 2.8L320 480c … [truncated]
+     Me.c = {
+       prefix: "fas",
+       iconName: Pe,
+       icon: [576, 512, Be, fe, Ee]
+     }, Me.g = Me.c
+   },
+   8709: (ee, Me) => {
+     Object.defineProperty(Me, "__esModule", {
+       value: !0
+     });
+     var Pe = "hourglass",
+ ... (1515 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1019-L1021` → after: `L2945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR2945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L2945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/176.js#L2945) · [Before (L1019-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/176.js#L1019-L1021)

```diff
-       f: () => cx,
-       i: () => Jx,
-       m: () => tx
+       g: () => Ee
```

#### 17. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1023-L1068` → after: `L2947-L2953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR2947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L2947-L2953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/176.js#L2947-L2953) · [Before (L1023-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/176.js#L1023-L1068)

```diff
-     var rx = Ox(21);
-     const Kx = "touchSprintChanged";
-     let hx = !0;
- 
-     function cx() {
-       return hx
-     }
- 
-     function Jx(xx) {
-       xx !== hx && (hx = xx, rx.j.ao(Kx, xx))
-     }
- 
-     function tx(xx, Hx) {
-       return null !== xx && null !== Hx && xx > Hx
-     }
-   },
- ... (30 more removed lines; see GitHub link above)
+     var Be = {
+         prefix: "fas",
+         iconName: "shirt",
+         icon: [640, 512, [128085, "t-shirt", "tshirt"], "f553", "M320.2 112c44.2 0 80-35.8 80-80l53.5 0c17 0 33.3 6.7 45.3 18.7L617.6 169.4c12.5 12.5 12.5 32.8 0 45.3l-50.7 50.7c-12.5 12.5-32.8 12.5-45.3 0l-41.4-41.4 0 224c0 35.3-28.7 64-64 64l-192 0c-35.3 0-64-28.7-64-64l0-224-4 … [truncated]
+       },
+       fe = Be,
+       Ee = Be
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/177.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/177.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046)

#### 1. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L4-L88` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/177.js#L4-L13) · [Before (L4-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/177.js#L4-L88)

```diff
-   39046: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => Nx,
-       d: () => Ax,
-       f: () => ix,
-       h: () => ox
-     });
-     var rx = Ox(35970),
-       Kx = Ox(3663),
-       hx = Ox(3667),
-       cx = Ox(10186),
-       Jx = Ox(1770),
-       tx = Ox(64),
-       Sx = Ox(83),
-       Dx = Ox(1484);
- 
- ... (69 more removed lines; see GitHub link above)
+   9599: (ee, Me) => {
+     var Pe = "youtube",
+       Be = [61802],
+       fe = "f167",
+       Ee = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
+     Me.e = {
+       prefix: "fab",
+       iconName: Pe,
+       icon: [576, 512, Be, fe, Ee]
+     }, Me.h = Me.e
```

#### 2. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L90-L108` → after: `L15-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L15-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/177.js#L15-L24) · [Before (L90-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/177.js#L90-L108)

```diff
-   10186: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => hx,
-       f: () => Kx
-     });
-     let rx = null;
-     const Kx = function(xx) {
-         const Hx = {
-           cycle: xx,
-           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
-         };
-         return rx = Hx, () => {
-           rx === Hx && (rx = null)
-         }
-       },
-       hx = () => {
- ... (3 more removed lines; see GitHub link above)
+   38468: (ee, Me) => {
+     var Pe = "anchor",
+       Be = [9875],
+       fe = "f13d",
+       Ee = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+     Me.c = {
+       prefix: "fas",
+       iconName: Pe,
+       icon: [576, 512, Be, fe, Ee]
+     }, Me.f = Me.c
```

#### 3. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L110-L112` → after: `L26-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/177.js#L26-L28) · [Before (L110-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/177.js#L110-L112)

```diff
-   41019: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => cx
+   8119: (ee, Me) => {
+     Object.defineProperty(Me, "__esModule", {
+       value: !0
```

#### 4. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L114-L144` → after: `L30-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L30-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/177.js#L30-L38) · [Before (L114-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/177.js#L114-L144)

```diff
-     var rx = Ox(41012),
-       Kx = Ox(1484);
-     const hx = 1.5;
- 
-     function cx(xx) {
-       let {
-         zoom: Hx,
-         zoomInLabel: Ox,
-         zoomOutLabel: cx
-       } = xx;
-       return (0, Kx.jsxs)("div", {
-         className: "ClientGameMapZoomControls",
-         children: [(0, Kx.jsx)("button", {
-           type: "button",
-           "aria-label": Ox,
-           disabled: Hx.view.zoom >= rx.c,
- ... (15 more removed lines; see GitHub link above)
+     var Pe = "bolt",
+       Be = [9889, "zap"],
+       fe = "f0e7",
+       Ee = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     Me.definition = {
+       prefix: "fas",
+       iconName: Pe,
+       icon: [448, 512, Be, fe, Ee]
+     }, Me.faBolt = Me.definition, Me.prefix = "fas", Me.iconName = Pe, Me.width = 448, Me.height = 512, Me.ligatures = Be, Me.unicode = fe, Me.svgPathData = Ee, Me.aliases = Be
```

#### 5. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L146-L168` → after: `L40-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L40-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/177.js#L40-L49) · [Before (L146-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/177.js#L146-L168)

```diff
-   40902: (xx, Hx, Ox) => {
-     function rx(xx, Hx, Ox) {
-       var rx;
-       const {
-         width: Kx,
-         height: hx
-       } = Ox, cx = null !== (rx = xx.text) && void 0 !== rx ? rx : xx, Jx = (cx.x / 100 - .5) * Kx, tx = (cx.y / 100 - .5) * hx, Sx = Kx / 2 - Hx.x;
-       if (null !== xx.text && Math.abs(Jx) <= Sx && tx >= Hx.top - hx / 2 && tx <= hx / 2 - Hx.bottom) return {
-         x: cx.x,
-         y: cx.y
-       };
-       const Dx = Math.min(0 === Jx ? 1 / 0 : Sx / Math.abs(Jx), tx > 0 ? (hx / 2 - Hx.bottom) / tx : tx < 0 ? (Hx.top - hx / 2) / tx : 1 / 0);
-       return !Number.isFinite(Dx) || Dx < 0 ? {
-         x: 50,
-         y: 50
-       } : {
- ... (7 more removed lines; see GitHub link above)
+   8219: (ee, Me) => {
+     var Pe = "circle",
+       Be = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
+       fe = "f111",
+       Ee = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
+     Me.d = {
+       prefix: "fas",
+       iconName: Pe,
+       icon: [512, 512, Be, fe, Ee]
+     }, Me.e = Me.d
```

#### 6. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L170-L239` → after: `L51-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L51-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/177.js#L51-L60) · [Before (L170-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/177.js#L170-L239)

```diff
-   40924: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => cx
-     });
-     const rx = 4,
-       Kx = 12e3,
-       hx = 1e3;
-     class cx {
-       constructor() {
-         let {
-           limit: xx = rx,
-           windowMs: Hx = Kx,
-           spacingMs: Ox = hx,
-           now: cx = Date.now
-         } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         this.sent = [], this.lastSentAt = -1 / 0, this.timer = null, this.listeners = new Set, this.priority = new Set, this.limit = void 0, this.windowMs = void 0, this.spacingMs = void 0, this.now = void 0, this.limit = xx, this.windowMs = Hx, this.spacingMs = Ox, this.now = cx
- ... (54 more removed lines; see GitHub link above)
+   38476: (ee, Me) => {
+     var Pe = "cloud",
+       Be = [9729],
+       fe = "f0c2",
+       Ee = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
+     Me.c = {
+       prefix: "fas",
+       iconName: Pe,
+       icon: [576, 512, Be, fe, Ee]
+     }, Me.f = Me.c
```

#### 7. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L241-L313` → after: `L62-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L62-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/177.js#L62-L71) · [Before (L241-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/177.js#L241-L313)

```diff
-   41012: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => Kx,
-       g: () => rx,
-       i: () => tx,
-       j: () => Dx,
-       l: () => ix,
-       n: () => ox
-     });
-     const rx = {
-         zoom: 1,
-         x: 0,
-         y: 0
-       },
-       Kx = 12,
-       hx = {
- ... (57 more removed lines; see GitHub link above)
+   38481: (ee, Me) => {
+     var Pe = "club",
+       Be = [9827],
+       fe = "f327",
+       Ee = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
+     Me.d = {
+       prefix: "fas",
+       iconName: Pe,
+       icon: [512, 512, Be, fe, Ee]
+     }, Me.h = Me.d
```

#### 8. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L315-L334` → after: `L73-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L73-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/177.js#L73-L82) · [Before (L315-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/177.js#L315-L334)

```diff
-   40928: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => cx
-     });
-     var rx = Ox(64),
-       Kx = Ox(40904),
-       hx = Ox(1484);
- 
-     function cx(xx) {
-       let {
-         icon: Hx
-       } = xx;
-       const Ox = (0, rx.useCallback)((xx => {
-         null === xx || void 0 === xx || xx.replaceChildren((0, Kx.d)(Hx))
-       }), [Hx]);
-       return (0, hx.jsx)("span", {
- ... (4 more removed lines; see GitHub link above)
+   38488: (ee, Me) => {
+     var Pe = "diamond",
+       Be = [9830],
+       fe = "f219",
+       Ee = "M17 215L215 17C225.9 6.1 240.6 0 256 0s30.1 6.1 41 17L495 215c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41L297 495c-10.9 10.9-25.6 17-41 17s-30.1-6.1-41-17L17 297C6.1 286.1 0 271.4 0 256s6.1-30.1 17-41z";
+     Me.b = {
+       prefix: "fas",
+       iconName: Pe,
+       icon: [512, 512, Be, fe, Ee]
+     }, Me.d = Me.b
```

#### 9. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L336-L464` → after: `L84-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L84-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/177.js#L84-L93) · [Before (L336-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/177.js#L336-L464)

```diff
-   40904: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => Wx,
-       g: () => zx
-     });
-     const rx = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoAD8h2L8Cqz6T4IxLsVwyZwTb+CYAZ9imCI5Gx+cisEK73/7jYLRFcKtxqcIwzPE+BymgXwAABikVOyJwpyoAAAAAElFTkSuQmCC",
-       Kx = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAUUlEQVR4nGNgIAP8x4FRwH8w+OqOim+LYyiGSLzQR8G/DipgKgy2Vvqfc+INmEZm4zQRphCniTA3wRXeFseuECQIwlfbmMEYxsfqc2KChyAAANDbei83hMJpAAAAAElFTkSuQmCC",
-       hx = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAVElEQVR4nGNgIAP8x4FRwH8QePfuFQq+dO44hmKwxOMHN1Hw4b3bMRW6unv/zznxBkwjs3GaCFOI00SYm2AKQWysCkGCILxm6TwwhvGx+pyY4CEIAG45h2BiJfmeAAAAAElFTkSuQmCC";
-     var cx = Ox(40907);
-     const Jx = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIAP8J0bs//M750GCKPg5Qgyh8OT2Vf870vxR8MntqzAVysnL/wcBmCIQAIlhVQjCMIUwPobCjAC7/+XZSSgYJIZVoZGWKlwRiI1NISwosGHSAAAPvV+9cOwRMQAAAABJRU5ErkJggg==";
-     var tx = Ox(40913);
-     var Sx = Ox(40917);
-     var Dx = Ox(40921);
-     const ox = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADwAAAA8CAYAAAA6/NlyAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAf0lEQVR4nO3VsQkEIRCG0ek/MbwWbMXk4u1kOBi4bWANhA0U3oM/9zOZCAAAAAAm8lf/Nza+1+NiNym4BKfgEjxOCR6Th7ZPX9rsI2I3Q/AluAnugvOU4Fw8M6vnKnaTgkvwEFyC8/TgtniWZovdpOAS3AR3we2UYAAAAI … [truncated]
-     Ox(64);
-     const ix = Ox.p + "static/media/quest_search.b4f00072d5f134fdf189ecb8a48edc99.svg";
- ... (113 more removed lines; see GitHub link above)
+   8546: (ee, Me) => {
+     var Pe = "flag",
+       Be = [127988, 61725],
+       fe = "f024",
+       Ee = "M64 32C64 14.3 49.7 0 32 0S0 14.3 0 32L0 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-121.6 62.7-18.8c41.9-12.6 87.1-8.7 126.2 10.9 42.7 21.4 92.5 24 137.2 7.2l37.1-13.9c12.5-4.7 20.8-16.6 20.8-30l0-247.7c0-23-24.2-38-44.8-27.7l-11.8 5.9c-44.9 22.5-97.8 22.5-142.8 0-36.4- … [truncated]
+     Me.b = {
+       prefix: "fas",
+       iconName: Pe,
+       icon: [448, 512, Be, fe, Ee]
+     }, Me.f = Me.b
```

#### 10. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L466-L664` → after: `L95-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L95-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/177.js#L95-L104) · [Before (L466-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/177.js#L466-L664)

```diff
-   41023: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => Nx
-     });
-     var rx = Ox(1271),
-       Kx = Ox.n(rx),
-       hx = Ox(36014),
-       cx = Ox(5633),
-       Jx = Ox(1778),
-       tx = Ox(2302),
-       Sx = Ox(4091),
-       Dx = Ox(1360),
-       ox = Ox(1484);
- 
-     function ix(xx) {
-       let {
- ... (183 more removed lines; see GitHub link above)
+   8685: (ee, Me) => {
+     var Pe = "heart",
+       Be = [128153, 128154, 128155, 128156, 128420, 129293, 129294, 129505, 9829, 10084, 61578],
+       fe = "f004",
+       Ee = "M241 87.1l15 20.7 15-20.7C296 52.5 336.2 32 378.9 32 452.4 32 512 91.6 512 165.1l0 2.6c0 112.2-139.9 242.5-212.9 298.2-12.4 9.4-27.6 14.1-43.1 14.1s-30.8-4.6-43.1-14.1C139.9 410.2 0 279.9 0 167.7l0-2.6C0 91.6 59.6 32 133.1 32 175.8 32 216 52.5 241 87.1z";
+     Me.c = {
+       prefix: "fas",
+       iconName: Pe,
+       icon: [512, 512, Be, fe, Ee]
+     }, Me.g = Me.c
```

#### 11. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L666-L674` → after: `L106-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L106-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/177.js#L106-L115) · [Before (L666-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/177.js#L666-L674)

```diff
-   41030: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => Kx
-     });
-     var rx = Ox(38772);
- 
-     function Kx(xx, Hx) {
-       xx.playSound(Hx, (0, rx.f)("rpgHandleSmallLeather"), 1, 1), xx.playSound(Hx, "chestOpen", .6, 1)
-     }
+   38495: (ee, Me) => {
+     var Pe = "hexagon",
+       Be = [11043],
+       fe = "f312",
+       Ee = "M33.5 220.3c-12.7 22.2-12.7 49.4 0 71.5l96.2 168.1c12.8 22.4 36.7 36.2 62.5 36.2l191.6 0c25.8 0 49.7-13.8 62.5-36.2l96.2-168.1c12.7-22.2 12.7-49.4 0-71.5L446.3 52.2C433.5 29.8 409.6 16 383.8 16L192.2 16c-25.8 0-49.7 13.8-62.5 36.2L33.5 220.3z";
+     Me.b = {
+       prefix: "fas",
+       iconName: Pe,
+       icon: [576, 512, Be, fe, Ee]
+     }, Me.c = Me.b
```

#### 12. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L676-L754` → after: `L117-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L117-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/177.js#L117-L137) · [Before (L676-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/177.js#L676-L754)

```diff
-   41005: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => Jx
-     });
-     var rx = Ox(64),
-       Kx = Ox(41012);
-     const hx = 4,
-       cx = .0015;
- 
-     function Jx(xx, Hx, Ox, Jx) {
-       const [tx, Sx] = (0, rx.useState)(Kx.g);
-       (0, rx.useEffect)((() => {
-         Sx(Kx.g)
-       }), [Ox]), (0, rx.useEffect)((() => {
-         const Ox = xx.current;
-         if (!Hx || !Ox) return;
- ... (63 more removed lines; see GitHub link above)
+   8900: (ee, Me) => {
+     var Pe = "moon",
+       Be = [127769, 9214],
+       fe = "f186",
+       Ee = "M256 0C114.6 0 0 114.6 0 256S114.6 512 256 512c68.8 0 131.3-27.2 177.3-71.4 7.3-7 9.4-17.9 5.3-27.1s-13.7-14.9-23.8-14.1c-4.9 .4-9.8 .6-14.8 .6-101.6 0-184-82.4-184-184 0-72.1 41.5-134.6 102.1-164.8 9.1-4.5 14.3-14.3 13.1-24.4S322.6 8.5 312.7 6.3C294.4 2.2 275.4 0 256 … [truncated]
+     Me.e = {
+       prefix: "fas",
+       iconName: Pe,
+       icon: [512, 512, Be, fe, Ee]
+     }, Me.f = Me.e
+   },
+   8999: (ee, Me) => {
+     var Pe = "person-military-pointing",
+       Be = [],
+       fe = "e54a",
+       Ee = "M214.9 14.1C202 15.2 192 26 192 39 192 52.8 203.2 64 217 64l151 0c8.8 0 16-7.2 16-16l0-30.6C384 8 376 .7 366.7 1.4L214.9 14.1zM208 112c0 44.2 35.8 80 80 80s80-35.8 80-80c0-5.5-.6-10.8-1.6-16L209.6 96c-1 5.2-1.6 10.5-1.6 16zM40 224c-22.1 0-40 17.9-40 40s17.9 40 40 40l1 … [truncated]
+ ... (5 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L756-L759` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/177.js#L139-L141) · [Before (L756-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/177.js#L756-L759)

```diff
-   36014: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => Kx,
-       g: () => cx
+   7970: (ee, Me) => {
+     Object.defineProperty(Me, "__esModule", {
+       value: !0
```

#### 14. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L761-L1002` → after: `L143-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L143-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/177.js#L143-L150) · [Before (L761-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/177.js#L761-L1002)

```diff
-     const rx = [{
-       threshold: 10n ** 180n,
-       suffix: "NoQig"
-     }, {
-       threshold: 10n ** 177n,
-       suffix: "OcQig"
-     }, {
-       threshold: 10n ** 174n,
-       suffix: "SpQig"
-     }, {
-       threshold: 10n ** 171n,
-       suffix: "SQig"
-     }, {
-       threshold: 10n ** 168n,
-       suffix: "QiQig"
-     }, {
- ... (226 more removed lines; see GitHub link above)
+     var Pe = "plus",
+       Be = [10133, 61543, "add"],
+       fe = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
+     Me.definition = {
+       prefix: "fas",
+       iconName: Pe,
+       icon: [448, 512, Be, "2b", fe]
+     }, Me.faPlus = Me.definition, Me.prefix = "fas", Me.iconName = Pe, Me.width = 448, Me.height = 512, Me.ligatures = Be, Me.unicode = "2b", Me.svgPathData = fe, Me.aliases = Be
```

#### 15. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L1004-L1005` → after: `L152-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L152-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/177.js#L152-L161) · [Before (L1004-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/177.js#L1004-L1005)

```diff
-   20253: xx => {
-     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAFT2lUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgog … [truncated]
+   9159: (ee, Me) => {
+     var Pe = "snowflake",
+       Be = [10052, 10054],
+       fe = "f2dc",
+       Ee = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
+     Me.c = {
+       prefix: "fas",
+       iconName: Pe,
+       icon: [512, 512, Be, fe, Ee]
+     }, Me.g = Me.c
```

#### 16. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L1007-L1008` → after: `L163-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L163-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/177.js#L163-L172) · [Before (L1007-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/177.js#L1007-L1008)

```diff
-   22319: xx => {
-     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAABgWlDQ1BzUkdCIElFQzYxOTY2LTIuMQAAKJF1kc8rRFEUxz9miMYIsbCweGlYDflREymLmRgKizHKYPPmmTejZsbrvZFkq2wVJTZ+LfgL2CprpYiUbFkTG/ScZ6Zmkjm3c8/nfu89p3vPBVc0rWWsym7IZHNmJBxUZmKzSvUzNbTSyCAeVbOMiamRKGXt444K … [truncated]
+   38504: (ee, Me) => {
+     var Pe = "spade",
+       Be = [9824],
+       fe = "f2f4",
+       Ee = "M220.6 14.9C230.1 5.3 243 0 256.5 0s26.4 5.3 35.9 14.9L475 197.5c50 50 50 131 0 181s-131 50-181 0l-5.5-5.5 0 75 32 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-128 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l32 0 0-75-5.5 5.5c-50 50-131 50-181 0s-50-131 0-181L220.6 14.9z";
+     Me.d = {
+       prefix: "fas",
+       iconName: Pe,
+       icon: [512, 512, Be, fe, Ee]
+     }, Me.f = Me.d
```

#### 17. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L1010-L1011` → after: `L174-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L174-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/177.js#L174-L183) · [Before (L1010-L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/177.js#L1010-L1011)

```diff
-   24677: xx => {
-     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGtJREFUGJVjYKAC+A/FDAwMDAxMuBR9fr6D4esduAasCv9/fr6D4cX7yyiC6Ar/f36+g4GBgYFBQlAXp0K4InTTGBgYGBjRrYOZxPTVg4FbBUUNROHXO6iYgYHhv3eYEHafImMXfz6siggCADC+M1RlDaxOAAAAAElFTkSuQmCC"
+   9176: (ee, Me) => {
+     var Pe = "sparkle",
+       Be = [],
+       fe = "e5d6",
+       Ee = "M278.5 15.6C275 6.2 266 0 256 0s-19 6.2-22.5 15.6L174.2 174.2 15.6 233.5C6.2 237 0 246 0 256s6.2 19 15.6 22.5l158.6 59.4 59.4 158.6C237 505.8 246 512 256 512s19-6.2 22.5-15.6l59.4-158.6 158.6-59.4C505.8 275 512 266 512 256s-6.2-19-15.6-22.5L337.8 174.2 278.5 15.6z";
+     Me.d = {
+       prefix: "fas",
+       iconName: Pe,
+       icon: [512, 512, Be, fe, Ee]
+     }, Me.h = Me.d
```

#### 18. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L1013-L1014` → after: `L185-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L185-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/177.js#L185-L194) · [Before (L1013-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/177.js#L1013-L1014)

```diff
-   26257: xx => {
-     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAE9JREFUGJVjYCASMKLx/+OSR1b4/z9PMqqqL3OxGcbwHxl3MXj9/8+T/B+LLQgNNVHm/6E24FT4f2qRG9xUXAqRFTHgUoiuCNnNWD1COQAAFWcvZJ927BwAAAAASUVORK5CYII="
+   38508: (ee, Me) => {
+     var Pe = "square",
+       Be = [9632, 9723, 9724, 61590],
+       fe = "f0c8",
+       Ee = "M64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32z";
+     Me.e = {
+       prefix: "fas",
+       iconName: Pe,
+       icon: [448, 512, Be, fe, Ee]
+     }, Me.h = Me.e
```

#### 19. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L1016-L1017` → after: `L196-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L196-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/177.js#L196-L205) · [Before (L1016-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/177.js#L1016-L1017)

```diff
-   27954: xx => {
-     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAH1JREFUGJVjYKAC+A/FDAwMDAxMuBSdyDdkWLzBGKYBq8L/J+wNGR4se4IiiK7w/wl7QwYGBgYGBS0ZnArhih5cQzUNWeH/E/mGcAUKWjIMtwuZGGIDzjIwMDAwwgkGBob/UIfDQWzAWQbvMCHGraveYXoCGbv482HxJxEAAJssJtLE … [truncated]
+   9197: (ee, Me) => {
+     var Pe = "star",
+       Be = [11088, 61446],
+       fe = "f005",
+       Ee = "M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 1 … [truncated]
+     Me.b = {
+       prefix: "fas",
+       iconName: Pe,
+       icon: [576, 512, Be, fe, Ee]
+     }, Me.f = Me.b
```

#### 20. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L1019-L1020` → after: `L207-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L207-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/177.js#L207-L215) · [Before (L1019-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/177.js#L1019-L1020)

```diff
-   27975: xx => {
-     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAItJREFUGJVjYKAA/Ifh3nJb/Arv7E79X+Mp+p+BgeH/1EYX7Ir299n8v7M79f/+PhuYyQwMDAwMTOgqZXU1GR5fvs4gq6vJcGd3KswpDCzoCmGKHl++zrB3901UybBACwYGBob/NZ6icLfBMFSOgRHJbQwMDAwMjkVHGMICLRiRDVq1 … [truncated]
+   38514: (ee, Me) => {
+     var Pe = [9728],
+       Be = "f185",
+       fe = "M288-32c8.4 0 16.3 4.4 20.6 11.7L364.1 72.3 468.9 46c8.2-2 16.9 .4 22.8 6.3S500 67 498 75.1l-26.3 104.7 92.7 55.5c7.2 4.3 11.7 12.2 11.7 20.6s-4.4 16.3-11.7 20.6L471.7 332.1 498 436.8c2 8.2-.4 16.9-6.3 22.8S477 468 468.9 466l-104.7-26.3-55.5 92.7c-4.3 7.2-12.2 11.7-20 … [truncated]
+     Me.e = {
+       prefix: "fas",
+       iconName: "sun",
+       icon: [576, 512, Pe, Be, fe]
+     }, Me.f = Me.e
```

#### 21. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L1022-L1023` → after: `L217-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L217-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/177.js#L217-L226) · [Before (L1022-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/177.js#L1022-L1023)

```diff
-   40907: xx => {
-     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAASElEQVR4nGNgIAP8x4FRwP9sF+X/XVEGKDjbRRlDMVjww44uFHyyKw5TIUjC2n4BXBGIjVMh0SaSpHBBkC0Y41IIVkxM8BAEAGLKe3rsiWx2AAAAAElFTkSuQmCC"
+   38520: (ee, Me) => {
+     var Pe = "triangle",
+       Be = [9650],
+       fe = "f2ec",
+       Ee = "M291.2 21C284.2 8.1 270.7 0 256 0s-28.2 8.1-35.2 21L4.8 421c-6.7 12.4-6.4 27.4 .8 39.5S25.9 480 40 480l432 0c14.1 0 27.1-7.4 34.4-19.5s7.5-27.1 .8-39.5L291.2 21z";
+     Me.b = {
+       prefix: "fas",
+       iconName: Pe,
+       icon: [512, 512, Be, fe, Ee]
+     }, Me.e = Me.b
```

#### 22. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L1025-L1026` → after: `L228-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L228-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/177.js#L228-L262) · [Before (L1025-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/177.js#L1025-L1026)

```diff
-   40913: xx => {
-     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
+   9289: (ee, Me) => {
+     var Pe = "trophy",
+       Be = [127942],
+       fe = "f091",
+       Ee = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
+     Me.c = {
+       prefix: "fas",
+       iconName: Pe,
+       icon: [512, 512, Be, fe, Ee]
+     }, Me.f = Me.c
+   },
+   9302: (ee, Me) => {
+     var Pe = "user",
+       Be = [128100, 62144, 62470, "user-alt", "user-large"],
+       fe = "f007",
+       Ee = "M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z";
+ ... (19 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L1028-L1029` → after: `L264-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L264-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/177.js#L264-L273) · [Before (L1028-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/177.js#L1028-L1029)

```diff
-   40917: xx => {
-     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
+   9452: (ee, Me) => {
+     var Pe = "wrench",
+       Be = [128295],
+       fe = "f0ad",
+       Ee = "M509.4 98.6c7.6-7.6 20.3-5.7 24.1 4.3 6.8 17.7 10.5 37 10.5 57.1 0 88.4-71.6 160-160 160-17.5 0-34.4-2.8-50.2-8L146.9 498.9c-28.1 28.1-73.7 28.1-101.8 0s-28.1-73.7 0-101.8L232 210.2c-5.2-15.8-8-32.6-8-50.2 0-88.4 71.6-160 160-160 20.1 0 39.4 3.7 57.1 10.5 10 3.8 11.8  … [truncated]
+     Me.d = {
+       prefix: "fas",
+       iconName: Pe,
+       icon: [576, 512, Be, fe, Ee]
+     }, Me.g = Me.d
```

#### 24. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L1031-L1032` → after: `L275-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L275-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/177.js#L275-L281) · [Before (L1031-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/177.js#L1031-L1032)

```diff
-   40921: xx => {
-     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAT0lEQVR4nGNgIAP8h2JcfDD4X2lg/D9RRhQmCWbnq6piKAYrRMf52BSCTHAU54QrArGRbEA18ev3X3CFIDZOq2GmwkzDqxAdY/U5DkwaAACgalVtqFSm5wAAAABJRU5ErkJggg=="
+   9472: (ee, Me, Pe) => {
+     var Be = Pe(8119);
+     Me.b = {
+       prefix: Be.prefix,
+       iconName: Be.iconName,
+       icon: [Be.width, Be.height, Be.aliases, Be.unicode, Be.svgPathData]
+     }, Me.d = Me.b, Be.prefix, Be.iconName, Be.width, Be.height, Be.aliases, Be.unicode, Be.svgPathData, Be.aliases
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/178.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/178.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2)

#### 1. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L4` → after: `L5-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L5-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/178.js#L5-L293) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/178.js#L4)

```diff
-   39046: (xx, Hx, Ox) => {
+   38468: (ee, Me) => {
+     var Pe = "anchor",
+       Be = [9875],
+       fe = "f13d",
+       Ee = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+     Me.c = {
+       prefix: "fas",
+       iconName: Pe,
+       icon: [576, 512, Be, fe, Ee]
+     }, Me.f = Me.c
+   },
+   8119: (ee, Me) => {
+     Object.defineProperty(Me, "__esModule", {
+       value: !0
+     });
+     var Pe = "bolt",
+ ... (273 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L6-L9` → after: `L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/178.js#L295) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/178.js#L6-L9)

```diff
-       c: () => Nx,
-       d: () => Ax,
-       f: () => ix,
-       h: () => ox
+       e: () => Ne
```

#### 3. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L11-L24` → after: `L297-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L297-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/178.js#L297-L316) · [Before (L11-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/178.js#L11-L24)

```diff
-     var rx = Ox(35970),
-       Kx = Ox(3663),
-       hx = Ox(3667),
-       cx = Ox(10186),
-       Jx = Ox(1770),
-       tx = Ox(64),
-       Sx = Ox(83),
-       Dx = Ox(1484);
- 
-     function ox() {
-       var xx;
-       return (0, Jx.i)(Kx.c, (0, Kx.x)()), (0, Dx.jsx)(Dx.Fragment, {
-         children: null === (xx = (0, Kx.x)()) || void 0 === xx ? void 0 : xx.content
-       })
+     var Be = Pe(59);
+     const fe = Be.useLayoutEffect;
+     const Ee = function(ee) {
+       var Me = (0, Be.useRef)(ee);
+       return fe((function() {
+         Me.current = ee
+       })), Me
+     };
+     var Ne = function(ee) {
+       var Me = Ee(ee);
+       (0, Be.useEffect)((function() {
+         var ee = function(ee) {
+           var Pe;
+           if (null != Me.current && (Pe = Me.current(ee)), ee.defaultPrevented && (ee.returnValue = ""), "string" === typeof Pe) return ee.returnValue = Pe, Pe
+         };
+         return window.addEventListener("beforeunload", ee),
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L26-L243` → after: `L318-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L318-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/178.js#L318-L432) · [Before (L26-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/178.js#L26-L243)

```diff
- 
-     function ix(xx) {
-       var Hx;
-       let {
-         show: Ox
-       } = xx;
-       (0, Jx.i)(Kx.c, (0, Kx.x)());
-       const Sx = null === (Hx = (0, Kx.x)()) || void 0 === Hx ? void 0 : Hx.menu;
-       return (0, tx.useEffect)((() => {
-         var xx;
-         Ox || (null === Sx || void 0 === Sx || null === (xx = Sx.onClose) || void 0 === xx || xx.call(Sx), (0, hx.t)())
-       }), [Ox, Sx]), (0, tx.useEffect)((() => Ox ? (0, cx.f)(hx.y, hx.h) : void 0), [Ox]), (0, Dx.jsx)(rx.d, {
-         showing: Ox,
-         globallyUniqueKey: "clientGameMenu",
-         children: null === Sx || void 0 === Sx ? void 0 : Sx.content
-       })
- ... (202 more removed lines; see GitHub link above)
+   },
+   39121: ee => {
+     var Me, Pe = "undefined" !== typeof window ? window.navigator.userAgent : "",
+       Be = /OS X/.test(Pe),
+       fe = /Opera/.test(Pe),
+       Ee = !/like Gecko/.test(Pe) && !fe,
+       Ne = ee.exports = {
+         0: Be ? "<menu>" : "<UNK>",
+         1: "<mouse 1>",
+         2: "<mouse 2>",
+         3: "<break>",
+         4: "<mouse 3>",
+         5: "<mouse 4>",
+         6: "<mouse 5>",
+         8: "<backspace>",
+         9: "<tab>",
+ ... (99 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/179.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/179.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14)

#### 1. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L4` → after: `L4-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L4-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/179.js#L4-L84) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/179.js#L4)

```diff
-   10235: (xx, Hx, Ox) => {
+   9289: (ee, Me) => {
+     var Pe = "trophy",
+       Be = [127942],
+       fe = "f091",
+       Ee = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
+     Me.c = {
+       prefix: "fas",
+       iconName: Pe,
+       icon: [512, 512, Be, fe, Ee]
+     }, Me.f = Me.c
+   },
+   42345: (ee, Me, Pe) => {
+     ee.exports = fe;
+     var Be = Pe(359);
+ 
+     function fe(ee, Me) {
+ ... (65 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L6` → after: `L86-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L86-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/179.js#L86-L87) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/179.js#L6)

```diff
-       e: () => cx
+       b: () => Qe,
+       d: () => Ee
```

#### 3. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L8-L10` → after: `L89-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/179.js#L89-L90) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/179.js#L8-L10)

```diff
-     var rx = Ox(10243),
-       Kx = Ox(730),
-       hx = Ox(142);
+     var Be = Pe(2977);
+     let fe = null;
```

#### 4. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L13-L20` → after: `L93-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L93-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/179.js#L93-L143) · [Before (L13-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/179.js#L13-L20)

```diff
-       var Hx, Ox;
-       if ((0, Kx.O)(xx)) return !0;
-       const cx = null !== (Hx = null === (Ox = hx.siteUsedData[hx.siteUsed]) || void 0 === Ox ? void 0 : Ox.adConfig.showRewardedAds) && void 0 !== Hx && Hx;
-       for (const Kx in xx) {
-         const Hx = xx[Kx];
-         if (null !== Hx && void 0 !== Hx && Hx.items)
-           for (const xx in Hx.items)
-             if ((0, rx.i)(Hx.items[xx], cx)) return !1
+       return null !== fe && ee === fe
+     }
+ 
+     function Ne() {
+       this.U_ = !1, this.stopPropagation = !1, this.k_ = !1, this.disabled = !1
+     }
+     class Qe {
+       constructor(ee, Me) {
+         this.version = "0.7.0";
+         var Pe = Object.assign({}, new Ne, Me || {});
+         this.element = ee || document, this.U_ = !!Pe.U_, this.stopPropagation = !!Pe.stopPropagation, this.k_ = !!Pe.k_, this.disabled = !!Pe.disabled, this.filterEvents = (ee, Me) => !0, this.ignoreEvent = ee => !1, this.down = new Be.EventEmitter, this.up = new Be.EventEmitter … [truncated]
+           dx: 0,
+           dy: 0,
+           RBe: 0,
+           uBe: 0,
+           ZBe: 0
+ ... (35 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L24-L34` → after: `L146-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L146-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/179.js#L146-L163) · [Before (L24-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/179.js#L24-L34)

```diff
-   },
-   65444: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       getClientGameLeaderboardKey: () => rx.p,
-       getClientGameMapKey: () => rx.q,
-       shopIsEmpty: () => Kx.e
-     });
-     var rx = Ox(3663),
-       Kx = Ox(10235)
-   },
-   10243: (xx, Hx, Ox) => {
+ 
+     function Fe(ee) {
+       for (var Me in ee) ee[Me] = 0
+     }
+ 
+     function ge(ee) {
+       window.addEventListener("keydown", Oe.bind(null, ee, !0), !1), window.addEventListener("keyup", Oe.bind(null, ee, !1), !1);
+       var Me = {
+         passive: !0
+       };
+       ee.element.addEventListener("touchstart", ie.bind(void 0, ee), {
+         passive: !1
+       }), ee.element.addEventListener("touchend", me.bind(void 0, ee), Me), ee.element.addEventListener("mousedown", Re.bind(null, ee, !0), Me), window.document.addEventListener("mouseup", Re.bind(null, ee, !1), Me), ee.element.addEventListener("touchmove", ue.bind(null, ee), Me) … [truncated]
+     }
+     var Ue = 0,
+       Ke = 0,
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L36` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/179.js#L165) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/179.js#L36)

```diff
-       return !xx.hidden && (Hx || !xx.isRewardedAd)
+       Me.preventDefault(), de(Me)
```

#### 7. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L40` → after: `L169-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L169-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/179.js#L169-L177) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/179.js#L40)

```diff
-       return "object" === typeof xx ? xx.option : xx
+       let Me = !1;
+       for (let Pe = 0; Pe < ee.touches.length; ++Pe)
+         if (ee.touches[Pe].identifier === ke) {
+           Me = !0;
+           break
+         } if (!Me) {
+         const Me = ee.changedTouches[0];
+         Ue = Me.clientX, Ke = Me.clientY, ke = Me.identifier
+       }
```

#### 8. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L44-L48` → after: `L181-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L181-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/179.js#L181-L188) · [Before (L44-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/179.js#L44-L48)

```diff
-       var Ox;
-       if ("dropdown" === (null === (Ox = xx.userInput) || void 0 === Ox ? void 0 : Ox.type) && "object" === typeof xx.userInput.dropdownOptions[0]) {
-         for (const Ox of xx.userInput.dropdownOptions)
-           if (Kx(Ox) === Hx) return "object" === typeof Ox ? Ox.cost : xx.cost;
-         console.error("Didn't find matching option for dropdown item. Item:", xx, "input:", Hx)
+       for (var Pe = Me.changedTouches, Be = 0; Be < Pe.length; ++Be) Pe[Be].identifier === ke && (ke = null)
+     }
+ 
+     function Oe(ee, Me, Pe) {
+       if (!ee.ignoreEvent(Pe)) try {
+         be(ee, Pe), Me && Pe.isTrusted && !Pe.repeat && ee._keyStates[Pe.code] && ve(ee, Pe.code)
+       } finally {
+         ne(Pe.code, Me, ee, Pe)
```

#### 9. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L54-L56` → after: `L193-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L193-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/179.js#L193-L241) · [Before (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/179.js#L54-L56)

```diff
-       var rx;
-       const Kx = null !== (rx = Ox.excludedPlayers) && void 0 !== rx ? rx : [Hx];
-       return xx.filter((xx => !Kx.includes(xx)))
+       if (!ee.ignoreEvent(Pe)) try {
+         be(ee, Pe)
+       } finally {
+         ! function(ee, Me, Pe) {
+           if ("pointerId" in Pe)
+             if (Me) {
+               if (null !== ee._touches.currID) return;
+               ee._touches.currID = Pe.pointerId
+             } else {
+               if (ee._touches.currID !== Pe.pointerId) return;
+               ee._touches.currID = null
+             } var Be = "button" in Pe ? Pe.button + 1 : 1;
+           ne("Mouse" + Be, Me, ee, Pe)
+         }(ee, Me, Pe)
+       }
+     }
+ ... (33 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L59-L60` → after: `L322-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L322-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/179.js#L322-L484) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/179.js#L59-L60)

```diff
-       b: () => hx,
-       c: () => Kx,
+       e: () => Be
+     });
+     class Be {
+       constructor() {
+         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
+           Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
+         this.vx = !1, this.Hx = !1, this.qO = 30, this.qT = 0, this.UH = 100, this.ER = !1, this.fullscreen = !1, this.JI = function(ee) {}, this.kH = function(ee, Me, Pe) {}, this.vK = function() {}, this.nS = function() {}, this.iH = function() {}, this.onFullscreenChanged = fu … [truncated]
+           function(ee) {
+             if ("loading" === document.readyState) {
+               var Me = () => {
+                 document.removeEventListener("readystatechange", Me), ee()
+               };
+               document.addEventListener("readystatechange", Me)
+             } else setTimeout(ee, 0)
+           }((() => {
+             ! function(ee) {
+ ... (147 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L63` → after: `L487-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L487-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/179.js#L487-L964) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/179.js#L63)

```diff
-     })
+     });
+     var Be = Pe(39674);
+     class fe {
+       constructor(ee, Me, Pe) {
+         this.gradient = ee, this.color1 = Me, this.color2 = Pe
+       }
+       getColorToRef(ee) {
+         this.color2 ? Be.c.LerpToRef(this.color1, this.color2, Math.random(), ee) : ee.tV(this.color1)
+       }
+     }
+     class Ee {
+       constructor(ee, Me) {
+         this.gradient = ee, this.color = Me
+       }
+     }
+     class Ne {
+ ... (462 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/180.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/180.js` (112 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19)

#### 1. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L4)

```diff
-   10309: (xx, Hx, Ox) => {
+   10326: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L6-L11` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L6) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L6-L11)

```diff
-       c: () => Jx,
-       d: () => Sx,
-       g: () => ox,
-       i: () => Dx,
-       m: () => tx,
-       o: () => Xx
+       b: () => Qe
```

#### 3. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L13-L37` → after: `L8-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L8-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L8-L33) · [Before (L13-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L13-L37)

```diff
-     var rx = Ox(21),
-       Kx = Ox(2407),
-       hx = Ox(1723),
-       cx = Ox(1703);
-     const Jx = xx => {
-         var Hx, Ox;
-         return (0, cx.j)() && null !== (Hx = null === (Ox = (0, hx.h)()) || void 0 === Ox ? void 0 : Ox.getGlyphForNoaAction(xx)) && void 0 !== Hx ? Hx : null
-       },
-       tx = "controllerGlyph:",
-       Sx = xx => {
-         var Hx, Ox;
-         return null !== (Hx = null === (Ox = (0, hx.h)()) || void 0 === Ox ? void 0 : Ox.getPadGlyphIconName(xx)) && void 0 !== Hx ? Hx : `${tx}xbox/${xx}`
-       },
-       Dx = xx => xx.startsWith(tx),
-       ox = xx => {
-         var Hx, Ox;
- ... (9 more removed lines; see GitHub link above)
+     var Be = Pe(24),
+       fe = Pe(1355),
+       Ee = Pe(6159),
+       Ne = Pe(1456);
+ 
+     function Qe(ee) {
+       let {
+         note: Me
+       } = ee;
+       const {
+         t: Pe
+       } = (0, fe.A)(), {
+         clientEscMenuOptions: Qe
+       } = (0, Be.o)(["clientEscMenuOptions"]);
+       return (0, Ne.jsx)(Ee.d, {
+         label: Pe("touchSettings:actionButtons"),
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L39` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L35) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L39)

```diff
-   43712: (xx, Hx, Ox) => {
+   10310: (ee, Me, Pe) => {
```

#### 5. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L42-L45` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L38) · [Before (L42-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L42-L45)

```diff
-       e: () => Sx,
-       f: () => ox,
-       g: () => Dx,
-       k: () => ix
+       g: () => WP
```

#### 6. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L47-L58` → after: `L40-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L40-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L40-L73) · [Before (L47-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L47-L58)

```diff
-     var rx = Ox(1399),
-       Kx = Ox(3316),
-       hx = Ox(39515),
-       cx = Ox(39892);
-     class Jx {
-       constructor(xx, Hx) {
-         this.pose = xx, this.nodes = void 0, this.nodes = xx.boneNames.map((xx => Hx.get(xx)))
-       }
-       write(xx) {
-         this.pose.pose(xx), (0, cx.q)(this.pose, this.nodes)
-       }
-     }
+     var Be = Pe(1355),
+       fe = Pe(59),
+       Ee = Pe(2329),
+       Ne = Pe(2341),
+       Qe = Pe(1251),
+       Fe = Pe.n(Qe),
+       ge = Pe(1702),
+       Ue = Pe(24),
+       Ke = Pe(105),
+       ke = Pe(126),
+       ie = Pe(6159),
+       de = Pe(3529),
+       me = Pe(282),
+       Oe = Pe(2348),
+       Re = Pe(2354),
+       ue = Pe(10318),
+ ... (18 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L61-L62` → after: `L76-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L76-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L76-L82) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L61-L62)

```diff
-       xx.unfreezeWorldMatrix();
-       for (const Hx of xx.getChildren()) tx(Hx)
+       let {
+         className: Me,
+         keepPlace: Pe
+       } = ee;
+       return Pe ? (0, re.jsx)("div", {
+         className: Fe()(Me, "Placeholder")
+       }) : null
```

#### 8. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L64` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L84-L85) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L64)

```diff
-     async function Sx(xx, Hx, Ox, rx) {
+ 
+     function Ge(ee) {
```

#### 9. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L66-L67` → after: `L87-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L87-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L87-L93) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L66-L67)

```diff
-         keepTransforms: Kx,
-         backFaceCulling: cx
+         id: Me,
+         elements: Pe,
+         actionButtons: fe,
+         keyNames: Ee,
+         className: Ne,
+         keepPlace: Qe,
+         onHidden: Fe
```

#### 10. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L69-L76` → after: `L95-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L95-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L95-L100) · [Before (L69-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L69-L76)

```diff
-       const Jx = await (0, hx.q)(Hx, xx),
-         Sx = (0, hx.i)(null !== Ox && void 0 !== Ox ? Ox : Hx, xx, void 0, cx);
-       (0, hx.s)(Jx, Sx, {
-         keepTransforms: Kx,
-         backFaceCulling: cx,
-         onProcessedMesh: Hx => {
-           xx.Khx(Hx, !1), Hx.isVisible = !1
-         }
+       const {
+         t: Ue
+       } = (0, Be.A)();
+       if (!Xe.j[Me].hide) return (0, re.jsx)(le, {
+         className: Ne,
+         keepPlace: Qe
```

#### 11. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L78-L79` → after: `L102-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L102-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L102-L115) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L78-L79)

```diff
-       for (const hx of Jx.rootNodes) tx(hx);
-       return Jx
+       const Ke = (0, ve.t)(Pe, Me);
+       return (0, re.jsx)(ge.S, {
+         className: Ne,
+         ariaLabel: Ue(Ke ? "hudLayout:showElement" : "hudLayout:hideElement", {
+           name: (0, Xe.z)(Me, fe, Ue, Ee)
+         }),
+         pressed: !Ke,
+         onClick: () => {
+           Fe(Me, !Ke)
+         },
+         children: (0, re.jsx)(Je.c, {
+           name: Ke ? "eye-slash" : "eye"
+         })
+       })
```

#### 12. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L82-L83` → after: `L118-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L118-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L118-L152) · [Before (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L82-L83)

```diff
-     function Dx(xx, Hx) {
-       for (const Ox of [xx, ...xx.getChildMeshes()]) "isVisible" in Ox && (Ox.isVisible = Hx)
+     function Ve(ee) {
+       let {
+         id: Me,
+         elements: Pe,
+         actionButtons: fe,
+         keyNames: Ee,
+         className: Ne,
+         keepPlace: Qe,
+         onlyWhenMoved: Fe,
+         locked: Ue,
+         onReset: Ke
+       } = ee;
+       const {
+         t: ke
+       } = (0, Be.A)(), ie = Xe.j[Me], de = (0, ve.O)(Pe[Me]);
+       return !ie.move && !ie.scale || Fe && de ? (0, re.jsx)(le, {
+ ... (19 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L87-L89` → after: `L156-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L156-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L156-L189) · [Before (L87-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L87-L89)

```diff
-       const Hx = new Map;
-       for (const Ox of xx.getNodes()) Hx.set(Ox.name, Ox);
-       return Hx
+       let {
+         id: Me,
+         actionButtons: Pe,
+         keyNames: fe,
+         className: Ee,
+         keepPlace: Ne,
+         locked: Qe,
+         lockable: Fe,
+         onLocked: Ue
+       } = ee;
+       const {
+         t: Ke
+       } = (0, Be.A)();
+       return Fe || Qe ? (0, re.jsx)(ge.S, {
+         className: Ee,
+         ariaLabel: Ke(Qe ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
+ ... (18 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L92-L160` → after: `L192-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L192-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L192-L218) · [Before (L92-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L92-L160)

```diff
-     function ix(xx, Hx, Ox, rx) {
-       Dx(xx, !0), (0, hx.u)(xx, Hx.overlayColour), Ox.attachTransformNode(xx, rx, Ox.getNamedNode(rx, Hx.destNode))
-     }
-     class Xx {
-       constructor(xx, Hx, Ox) {
-         this.oN = xx, this.thinInstMgr = Hx, this.KV = Ox, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
-       }
-       loadModel(xx, Hx, Ox) {
-         const rx = (0, hx.m)(xx, Hx);
-         return rx in this.modelCache || (this.modelCache[rx] = (async () => {
-           try {
-             const rx = ox(await Sx(this.oN, xx, Hx, {
-                 keepTransforms: void 0 !== Ox,
-                 backFaceCulling: !1
-               })),
-               Kx = void 0 === Ox ? null : (0, cx.k)(Ox, (xx => {
- ... (53 more removed lines; see GitHub link above)
+     function Le(ee) {
+       let {
+         className: Me,
+         open: Pe,
+         name: fe,
+         onToggle: Ee
+       } = ee;
+       const {
+         t: Ne
+       } = (0, Be.A)();
+       return (0, re.jsx)(ge.S, {
+         className: Me,
+         ariaLabel: Ne(Pe ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
+           name: fe
+         }),
+         pressed: Pe,
+ ... (11 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L162-L215` → after: `L220-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L220-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L220-L225) · [Before (L162-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L162-L215)

```diff
-   },
-   43778: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       openCharacterPreview: () => FH
-     });
-     var rx = Ox(40454),
-       Kx = Ox(2650),
-       hx = Ox(716),
-       cx = Ox(39501),
-       Jx = Ox(3319),
-       tx = Ox(39487),
-       Sx = Ox(42528),
-       Dx = Ox(42841),
-       ox = Ox(43685),
-       ix = Ox(39424),
-       Xx = Ox(43009),
- ... (38 more removed lines; see GitHub link above)
+ 
+     function Ce(ee, Me) {
+       var Pe;
+       ee.contains(document.activeElement) && Me.focus({
+         preventScroll: !0
+       }), null === (Pe = (0, we.f)()) || void 0 === Pe || Pe.handOverPadFocus(ee, Me)
```

#### 16. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L219-L220` → after: `L229-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L229-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L229-L231) · [Before (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L219-L220)

```diff
-       let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-       return new ix.hj(xx[0] * Hx, xx[1] * Hx, xx[2] * Hx)
+       const Me = ee.closest("[data-hud-row]"),
+         Pe = null === Me || void 0 === Me ? void 0 : Me.querySelector(".HudElementRowName");
+       return !(!Me || !Pe) && (Ce(Me, Pe), !0)
```

#### 17. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L222-L324` → after: `L233-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L233-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L233-L236) · [Before (L222-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L222-L324)

```diff
-     class Qx {
-       constructor(xx, Hx) {
-         this.oN = xx, this.scale = Hx, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promi … [truncated]
-       }
-       async setPet(xx) {
-         var Hx;
-         this.petName = xx, null === (Hx = this.shownPet) || void 0 === Hx || Hx.node.aY(!1), this.shownPet = null;
-         const Ox = (0, zx.h)(xx);
-         if (!Ox) return;
-         let rx;
-         try {
-           rx = await this.petNode(Ox.model)
-         } catch {
-           return
-         }
-         this.petName === xx && (rx.node.aY(!0), this.shownPet = rx)
- ... (87 more removed lines; see GitHub link above)
+     const Ye = "button:not(:disabled), [role=button]:not([aria-disabled='true'])";
+ 
+     function Te(ee, Me) {
+       return "joystick" === ee && !Me
```

#### 18. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L330-L342` → after: `L239-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L239-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L239-L263) · [Before (L330-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L330-L342)

```diff
-     function lx(xx) {
-       const Hx = [],
-         Ox = [],
-         rx = [],
-         Kx = [],
-         hx = void 0 !== xx.width ? xx.width : void 0 !== xx.size ? xx.size : 1,
-         cx = void 0 !== xx.height ? xx.height : void 0 !== xx.size ? xx.size : 1,
-         Jx = 0 === xx.sideOrientation ? 0 : xx.sideOrientation || sx.d.DEFAULTSIDE,
-         tx = hx / 2,
-         Sx = cx / 2;
-       Ox.push(-tx, -Sx, 0), rx.push(0, 0, -1), Kx.push(0, nx.c ? 1 : 0), Ox.push(tx, -Sx, 0), rx.push(0, 0, -1), Kx.push(1, nx.c ? 1 : 0), Ox.push(tx, Sx, 0), rx.push(0, 0, -1), Kx.push(1, nx.c ? 0 : 1), Ox.push(-tx, Sx, 0), rx.push(0, 0, -1), Kx.push(0, nx.c ? 0 : 1), Hx.push(0) … [truncated]
-       const Dx = new sx.d;
-       return Dx.indices = Hx, Dx.positions = Ox, Dx.normals = rx, Dx.uvs = Kx, Dx
+     function xe() {
+       const {
+         t: ee
+       } = (0, Be.A)();
+       return (0, re.jsx)(ge.S, {
+         className: "HudFixJoystickButton",
+         analyticsClick: {
+           id: "hud_layout.fix_joystick"
+         },
+         onClick: ee => {
+           const Me = ee.currentTarget;
+           if (!We(Me)) {
+             const ee = function(ee) {
+               var Me, Pe;
+               const Be = [ee.previousElementSibling, ee.nextElementSibling].find((ee => ee instanceof HTMLElement && ee.matches(Ye)));
+               return null !== (Me = null !== Be && void 0 !== Be ? Be : null === (Pe = ee.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === Pe ? void 0 : Pe.querySelector(`:is(${Ye}):not(.HudFixJoystickButton)`)) && void 0 !== Me ? Me : null
+ ... (9 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L346-L350` → after: `L281-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L281-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L281-L314) · [Before (L346-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L346-L350)

```diff
-       let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const rx = new mx.c(xx, Ox);
-       Hx.sideOrientation = mx.c._GetDefaultSideOrientation(Hx.sideOrientation), rx._originalBuilderSideOrientation = Hx.sideOrientation;
-       return lx(Hx).applyToMesh(rx, Hx.updatable), Hx.sourcePlane && (rx.translate(Hx.sourcePlane.normal, -Hx.sourcePlane.d), rx.setDirection(Hx.sourcePlane.normal.scale(-1))), rx
+       let {
+         id: Me,
+         slot: Pe,
+         icon: Be,
+         label: Ee,
+         hidden: Ne,
+         className: Qe,
+         face: ge
+       } = ee;
+       const Ue = (0, fe.useRef)(null);
+       return (0, fe.useLayoutEffect)((() => {
+         ge && Ue.current && (0, MM.l)(Ue.current, ge)
+       }), [ge]), (0, re.jsxs)("div", {
+         className: Fe()("TouchKeyHit", `TouchSlot${Pe}`, Qe, {
+           HudPreviewGhost: Ne.has(Me)
+         }),
+ ... (18 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L352-L411` → after: `L316-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L316-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L316-L330) · [Before (L352-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L352-L411)

```diff
-     let px = !1;
-     px || (px = !0, sx.d.CreatePlane = lx, mx.c.CreatePlane = (xx, Hx, Ox, rx, Kx) => ex(xx, {
-       size: Hx,
-       width: Hx,
-       height: Hx,
-       sideOrientation: Kx,
-       updatable: rx
-     }, Ox));
-     var Ex = Ox(43772),
-       Rx = Ox(43763),
-       Ux = Ox(38304),
-       qx = Ox(38315),
-       Lx = Ox(38395),
-       Vx = Ox(41240),
-       wx = Ox(41256),
-       Bx = Ox(41248);
- ... (44 more removed lines; see GitHub link above)
+ 
+     function fM(ee) {
+       let {
+         item: Me,
+         selected: Pe
+       } = ee;
+       const Be = (0, fe.useRef)(null);
+       return (0, fe.useLayoutEffect)((() => {
+         Be.current && (0, MM.l)(Be.current, Me)
+       }), [Me]), (0, re.jsx)("div", {
+         ref: Be,
+         className: Fe()("InvenItem", {
+           Selected: Pe
+         })
+       })
```

#### 21. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L415-L560` → after: `L333-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L333-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L333-L339) · [Before (L415-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L415-L560)

```diff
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
-           hat_13_6: 148,
-           hat_14_0: 170,
- ... (130 more removed lines; see GitHub link above)
+         emotes: "face-smile",
+         perspective: "video",
+         scoreboard: "list",
+         tasks: "bars",
+         cosmetics: "shirt",
+         invite: "user-plus",
+         settings: "gear"
```

#### 22. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L562-L583` → after: `L341-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L341-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L341-L343) · [Before (L562-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L562-L583)

```diff
-       kx = wx.b - .05;
-     class yx {
-       constructor(xx, Hx, Ox) {
-         this.camera = xx, this.scale = Hx, this.pitch = Ox, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
-       }
-       get rise() {
-         return this.nametagRise
-       }
-       wear(xx, Hx) {
-         this.worn.set(xx, Hx), this.raise()
-       }
-       setFits(xx) {
-         this.fits = xx, this.raise()
-       }
-       orbit(xx) {
-         this.raiseTo(0), xx(), this.raise()
- ... (6 more removed lines; see GitHub link above)
+       NM = ee => void 0 === ee ? {} : {
+         style: {
+           "--parked": ee
```

#### 23. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L585-L609` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L345) · [Before (L585-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L585-L609)

```diff
-         this.nametagRise = this.fits ? Math.max(0, xx / 64 + .1 - kx) : 0, this.raiseTo(this.nametagRise * this.scale)
-       }
-       raiseTo(xx) {
-         const {
-           fov: Hx
-         } = this.camera, Ox = this.pitch, rx = xx => Math.cos(Ox) + Math.sin(Ox) * Math.tan(Ox - Math.PI / 2 + xx), Kx = (xx - this.applied) / (rx(Hx / 2) - rx(-Hx / 2));
-         this.camera.radius += Kx, this.camera.target.y -= Kx * rx(-Hx / 2), this.applied = xx
-       }
-     }
-     var vx = Ox(39512),
-       xH = (Ox(43719), Ox(43233), Ox(43721), Ox(36047)),
-       HH = Ox(38296),
-       OH = Ox(43782);
-     let rH, KH, hH, cH, JH, tH, SH, DH, oH, iH, XH, IH, jH;
-     const NH = 8.33,
-       AH = document.createElement("canvas");
- ... (9 more removed lines; see GitHub link above)
+       };
```

#### 24. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L611-L620` → after: `L347-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L347-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L347-L368) · [Before (L611-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L611-L620)

```diff
-     function aH(xx, Hx) {
-       if (!cH) return;
-       const cx = (0, Kx.f)();
-       if (cx.bR(!1), rx.d.Player.meshApi.updatePlayerCosmetic(cx.sL, SH, xx, Hx, !0), IH.wear(xx, Hx), "cape" === xx)
-         if (Hx === hx.d) JH.aY(!1);
-         else {
-           JH.aY(!0);
-           JH.material.diffuseTexture = new Nx.d(Ox(41182)(`./cape_${Hx}.png`), JH.qL(), {
-             invertY: !1,
-             samplingMode: Nx.d.NEAREST_NEAREST_MIPLINEAR
+     function QM(ee) {
+       let {
+         id: Me,
+         hidden: Pe,
+         parked: Be,
+         unslotted: fe = !1
+       } = ee;
+       return (0, re.jsx)("div", {
+         className: Fe()("TopRightIcon", he.o[Me], {
+           HudPreviewGhost: Pe.has(Me),
+           [se.e]: void 0 !== Be,
+           [se.f]: fe
+         }),
+         ...NM(Be),
+         children: (0, re.jsx)("div", {
+           className: "UiItemIcon SmallTextBold",
+ ... (6 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L622-L623` → after: `L370-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L370-L371) · [Before (L622-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L622-L623)

```diff
-         }
-       "pet" === xx ? TH.pet = iH.setPet(Hx) : "aura" === xx ? TH.aura = iH.setAura(Hx) : TH[xx] = oH.update(xx, Hx)
+         })
+       })
```

#### 26. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L626-L715` → after: `L374-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L374-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L374-L428) · [Before (L626-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L626-L715)

```diff
-     function PH(xx, Hx) {
-       const [Ox, rx] = (0, HH.i)(xx, Hx, window.devicePixelRatio);
-       rH.setSize(Math.max(Ox, Math.floor(xx)), Math.max(rx, Math.floor(Hx)))
-     }
-     let zH = 0;
-     class WH {
-       constructor(xx, Hx) {
-         var Ox;
-         this.framing = Hx, this.ready = jH, this.dev = {
-           canvas: () => AH,
-           captureFrame: xx => (0, OH.b)((() => this.closed ? null : AH), (xx => {
-             const Hx = hH.onAfterRenderObservable.addOnce(xx);
-             return () => {
-               hH.onAfterRenderObservable.remove(Hx)
-             }
-           }), xx),
- ... (74 more removed lines; see GitHub link above)
+     function FM(ee) {
+       let {
+         portraitPhone: Me,
+         icons: Pe,
+         pinnedIcons: Be,
+         hidden: Ee,
+         moved: Ne,
+         trayState: Qe
+       } = ee;
+       const ge = Me ? (0, se.B)(Pe) : [],
+         Ue = Pe.filter((ee => "settings" === ee)),
+         Ke = Pe.filter((ee => "settings" !== ee && !ge.includes(ee))).reverse(),
+         ke = ge.length > 0 && "gone" === Qe,
+         ie = [...Ue, ...ke ? ["tray"] : [], ...Ke].filter((ee => "tray" === ee || Ee.has(ee) && !Ne.has(ee))),
+         de = ee => {
+           const Me = ie.indexOf(ee);
+ ... (39 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L720-L723` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L433) · [Before (L720-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L720-L723)

```diff
-         yaw: Hx,
-         pitch: Ox,
-         radius: rx,
-         target: Kx
+         icon: Me
```

#### 28. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L725-L727` → after: `L435-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L435-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L435-L446) · [Before (L725-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L725-L727)

```diff
-       IH.orbit((() => {
-         KH.alpha = Hx, KH.beta = Ox, rx && (KH.radius = rx), Kx && KH.target.set(Kx[0], Kx[1], Kx[2])
-       }))
+       return (0, re.jsx)("div", {
+         className: "TopRightIcon",
+         children: (0, re.jsx)("div", {
+           className: "UiItemIcon SmallTextBold",
+           children: (0, re.jsx)("div", {
+             className: "ScaleOnHover",
+             children: (0, re.jsx)(Je.c, {
+               name: Me
+             })
+           })
+         })
+       })
```

#### 29. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L730-L755` → after: `L449-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L449-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L449-L468) · [Before (L730-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L730-L755)

```diff
-     function FH(xx, Hx) {
-       return xx.appendChild(AH), rH || function() {
-         rH = new Sx.e(AH, !0, {
-           preserveDrawingBuffer: !0
-         });
-         const xx = (0, Kx.f)();
-         rH.hhx = xx.yo.engine.hhx, hH = new Dx.c(rH), hH.clearColor = new Ix.e(0, 0, 0, 0), hH.ambientColor = new Ix.Color3(1, 1, 1), KH = new ox.d("AA", 0, 0, 1, ix.hj.Zero(), hH), KH.attachControl(AH, !0), KH.panningSensibility = 0, IH = new yx(KH, NH, xH.e.player.pitch), jH =  … [truncated]
-           cH = Hx.meshApi, JH = Hx.capeMesh, tH = xx.yo.rV, SH = (0, rx.m)("Player", NH, !0, !0), tH.setPosition(SH, 0, -NH, 0);
-           const Ox = tH.getNamedNode(SH, "BodyMesh");
-           tH.attachTransformNode(JH, SH, Ox), tH.set(SH, "aOpacity", 1), tH.Xw(SH, "aOpacity", 1), oH = new fx.c(hH, tH, SH), iH = new Qx(hH, NH), XH = new Zx(hH, NH), DH = new Ax.AnimatorState, DH.xX = xx, DH.thinInstMgr = tH, DH.KV = SH, DH.dKx = tH.qKx(SH, 0), DH.modelLifeform … [truncated]
-           const Kx = JH.Kw().boundingBox;
-           JH.position.y = ((24 - Kx.maximum.y + Kx.minimum.y) / 2 - 1 / 32) / NH, JH.position.z = -1 / NH, JH.rotationQuaternion = null;
-           const hx = Math.PI / 18,
-             cx = Kx.maximum.y / NH;
-           JH.rotation.x = hx;
-           const Jx = Math.cos(hx),
- ... (10 more removed lines; see GitHub link above)
+     function UM(ee) {
+       let {
+         next: Me,
+         hidden: Pe
+       } = ee;
+       return (0, re.jsx)("div", {
+         className: Fe()("HotBarArrow", Me ? "Next" : "Previous", {
+           HudPreviewGhost: Pe
+         }),
+         ...PM("arrows"),
+         children: (0, re.jsx)("div", {
+           className: "UiItemIcon SmallTextBold",
+           children: (0, re.jsx)("div", {
+             className: "ScaleOnHover",
+             children: (0, re.jsx)(Je.c, {
+               name: Me ? "caret-right" : "caret-left"
+ ... (4 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L807-L824` → after: `L472-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L472-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L472-L517) · [Before (L807-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L807-L824)

```diff
-       return hx ??= Ox.e(248).then((() => Ox(38275))).then((xx => {
-         let {
-           ITEM_SPRITES: Hx,
-           ITEM_SPRITES_WITHOUT_FILE: Ox,
-           ITEM_FILES_WITHOUT_SPRITE: hx
-         } = xx;
-         Kx = function(xx, Hx, Ox) {
-           const Kx = new Set,
-             hx = (0, rx.z)(Hx);
-           let cx = 0;
-           for (const [rx, Jx] of xx.entries()) rx === hx[cx] ? cx++ : Kx.add(Jx);
-           if ("" !== Ox)
-             for (const Jx of Ox.split(rx.s)) Kx.add(Jx);
-           return Kx
-         }(Hx.split(rx.s), Ox, hx)
-       }), (xx => {
- ... (2 more removed lines; see GitHub link above)
+       return (0, re.jsx)("div", {
+         className: "SocialBarContainer",
+         children: (0, re.jsx)("div", {
+           className: "SocialBarOuter",
+           children: (0, re.jsx)("div", {
+             className: "SocialBar",
+             children: (0, re.jsx)("div", {
+               className: "CondensedSocialBarInner",
+               children: (0, re.jsx)("div", {
+                 className: "CondensedSectionsContainer",
+                 children: (0, re.jsxs)("div", {
+                   className: "CondensedSections",
+                   children: [(0, re.jsxs)("div", {
+                     className: "CondensedSection CondensedSectionFriendRequests",
+                     children: [(0, re.jsx)("div", {
+                       className: "CondensedSectionValue",
+ ... (30 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L828-L840` → after: `L537-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L537-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L537-L582) · [Before (L828-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L828-L840)

```diff
-       var Hx, Ox;
-       return null !== (Hx = null === (Ox = Kx) || void 0 === Ox ? void 0 : Ox.has(xx)) && void 0 !== Hx && Hx
-     }
-   },
-   35895: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => hx
-     });
-     var rx = Ox(1518);
- 
-     function Kx() {
-       var xx, Hx;
-       return null !== (xx = null === (Hx = screen.orientation) || void 0 === Hx ? void 0 : Hx.type) && void 0 !== xx ? xx : innerWidth > innerHeight ? "landscape" : "portrait"
+       let {
+         ghost: Me
+       } = ee;
+       const {
+         t: Pe
+       } = (0, Be.A)();
+       return (0, re.jsx)("div", {
+         className: Fe()("EffectInfosWrapper", {
+           HudPreviewGhost: Me
+         }),
+         ...PM("effects"),
+         children: kM.map((ee => {
+           let {
+             icon: Me,
+             labelKey: Be,
+             level: fe,
+ ... (30 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L958-L974` → after: `L585-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L585-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L585-L596) · [Before (L958-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L958-L974)

```diff
-         redTeam: hx.g,
-         blueTeam: Nx.g,
-         greenTeam: Tx.i,
-         yellowTeam: Ax.h,
-         cyanTeam: tx.d,
-         whiteTeam: Xx.faPlus,
-         pinkTeam: Dx.c,
-         grayTeam: ox.h,
-         blackTeam: jx.d,
-         orangeTeam: fx.h,
-         lilacTeam: cx.e,
-         purpleTeam: ix.f,
-         magentaTeam: Jx.d,
-         brownTeam: rx.e,
-         limeTeam: Kx.faBolt,
-         lightGrayTeam: Sx.f,
- ... (1 more removed lines; see GitHub link above)
+         J: "JumpKey",
+         C: "CrouchKey"
+       },
+       mM = {
+         P: {
+           icon: "crosshairs",
+           labelKey: "touchKeys:scope"
+         },
+         X: {
+           icon: "feather-pointed",
+           labelKey: "touchKeys:fly"
+         }
```

#### 33. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L976` → after: `L598-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L598-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L598-L605) · [Before (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L976)

```diff
-       zx = Object.fromEntries(Object.values(Px).map((xx => [Wx(xx), xx])));
+       OM = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
+       RM = {
+         0: "swords",
+         1: "hammer",
+         2: "cube",
+         3: "cubes",
+         5: "cookie"
+       };
```

#### 34. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L979-L993` → after: `L608-L953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L608-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L608-L953) · [Before (L979-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L979-L993)

```diff
-       return `team-${xx.iconName}`
-     }
-     const Yx = new Map;
-     for (const [Mx, Qx] of Object.entries(Px)) {
-       const xx = Wx(Qx),
-         Hx = ax.H[Mx];
-       Hx && Yx.set(Hx.toLowerCase(), {
-         icon: xx,
-         mainRGB: "transparent",
-         chatTag: [],
-         nameTag: {
-           iconRGB: "white",
-           iconShadowRGB: "black"
-         },
-         visible: !0
+       let {
+         presence: Me,
+         portraitPhone: Pe,
+         hidden: fe,
+         actionButtons: Ee,
+         joystickFixed: Ne,
+         keysAbove: Qe,
+         auraBar: ge,
+         trayState: Ue,
+         moved: ke
+       } = ee;
+       const {
+         t: ie
+       } = (0, Be.A)(), {
+         faces: de,
+         items: me
+ ... (330 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L999-L1003` → after: `L957-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L957-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L957-L961) · [Before (L999-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L999-L1003)

```diff
-     function dx(xx) {
-       if (xx !== Fx) {
-         Fx = xx;
-         for (const xx of ux) xx()
-       }
+     function ZM() {
+       const [ee, Me] = (0, fe.useState)({}), Pe = (0, fe.useCallback)((ee => {
+         Me((Me => [...new Set([...Object.keys(Me), ...Object.keys(ee)])].every((Pe => Me[Pe] === ee[Pe])) ? Me : ee))
+       }), []);
+       return [ee, Pe]
```

#### 36. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1008` → after: `L967-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L967-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L967-L1051) · [Before (L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1008)

```diff
-       return "string" === typeof xx && Fx && null !== (Hx = Yx.get(xx.toLowerCase())) && void 0 !== Hx ? Hx : null
+       let {
+         selected: Pe,
+         layout: fe,
+         actionButtons: Ee,
+         keyNames: Ne,
+         overlaps: Qe,
+         scaleCaps: Ue,
+         joystickFixed: Ke,
+         onScale: ke,
+         onHidden: ie,
+         onReset: de,
+         locked: me,
+         lockable: Oe,
+         onLocked: Re,
+         extra: ue
+       } = ee;
+ ... (69 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1011-L1013` → after: `L1067-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1067-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L1067-L1121) · [Before (L1011-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1011-L1013)

```diff
-     function bx(xx) {
-       return ux.add(xx), () => {
-         ux.delete(xx)
+     function wM(ee, Me, Pe, Be) {
+       const fe = new Map,
+         Ee = new Set,
+         Ne = new URL(ee.baseURI).origin,
+         Qe = Me => {
+           var Pe;
+           if ("LINK" !== Me.nodeName) return !0;
+           const Be = null === (Pe = Me.getAttribute("href")) || void 0 === Pe ? void 0 : Pe.trim();
+           if (!Be) return !1;
+           try {
+             return new URL(Be, ee.baseURI).origin === Ne
+           } catch {
+             return !1
+           }
+         };
+       let Fe = null;
+ ... (39 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1052-L1053` → after: `L1125-L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1125-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L1125-L1151) · [Before (L1052-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1052-L1053)

```diff
-     function Jx() {
-       return Kx
+     function JM(ee, Me, Pe) {
+       let {
+         keysAbove: Be
+       } = Pe;
+       const fe = [...ee.documentElement.classList].filter((ee => !nM.has(ee) && !aM.has(ee))),
+         Ee = [...Me.documentElement.classList].filter((ee => aM.has(ee))),
+         Ne = [bM, vM.hotbar, vM.hasShop, vM.hasBag];
+       Be && Ne.push(vM.keysAbove), Me.documentElement.className = [...fe, ...Ne, ...Ee].join(" ")
+     }
+     const XM = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];
+ 
+     function lM(ee, Me, Pe, Be, fe) {
+       const Ee = (0, ve.D)(Pe, Be, "joystick"),
+         Ne = (0, he.D)((0, he.R)(Pe, Be, fe), Be),
+         Qe = Ne.classes.filter((ee => !AM.has(ee))),
+         Fe = Me.documentElement,
+ ... (11 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1057` → after: `L1155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L1155) · [Before (L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1057)

```diff
-       return hx
+       return (0, he.N)(Ue.d.get("notchSize"), window.innerWidth, window.innerHeight)
```

#### 40. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1061-L1062` → after: `L1159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L1159) · [Before (L1061-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1061-L1062)

```diff
-       Kx = xx, hx++, (0, rx.e)();
-       for (const Hx of cx) Hx()
+       return (0, he.x)(GM(), (0, he.S)(ee))
```

#### 41. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1065-L1066` → after: `L1162-L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1162-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L1162-L1172) · [Before (L1065-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1065-L1066)

```diff
-     function Dx(xx) {
-       cx.add(xx)
+     function yM(ee, Me, Pe) {
+       const Be = ee.documentElement.style,
+         fe = (0, he.L)(Me),
+         Ee = Be.getPropertyValue(fe);
+       try {
+         return Pe((ee => {
+           Be.setProperty(fe, String(ee))
+         }))
+       } finally {
+         "" === Ee ? Be.removeProperty(fe) : Be.setProperty(fe, Ee)
+       }
```

#### 42. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1078-L1081` → after: `L1175-L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1175-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L1175-L1183) · [Before (L1078-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1078-L1081)

```diff
-     function cx() {
-       return Kx ??= Ox.e(75).then((() => Ox(43791))).catch((xx => {
-         throw Kx = null, xx
-       })), Kx
+     function LM(ee, Me) {
+       const [Pe, Be] = yM(ee, "hotbar", (Me => {
+         const Pe = Pe => {
+           var Be, fe;
+           return Me(Pe), null !== (Be = null === (fe = ee.querySelector(".HotBarGameItemsContainer")) || void 0 === fe ? void 0 : fe.getBoundingClientRect().width) && void 0 !== Be ? Be : 0
+         };
+         return [Pe(1), Pe(ve.k)]
+       }));
+       return Pe <= 0 ? ve.k : Math.min(ve.k, Math.max(1, Math.floor(Be / Pe / Me + 1e-6) * Me))
```

#### 43. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1084-L1124` → after: `L1190-L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1190-L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L1190-L1213) · [Before (L1084-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1084-L1124)

```diff
-     function Jx() {
-       return hx ??= Promise.all([cx(), (0, rx.e)()]).then((xx => {
-         let [Hx] = xx;
-         return Hx
-       }), (xx => {
-         throw hx = null, xx
-       })), hx
-     }
-   },
-   38315: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => zx
-     });
-     var rx = Ox(5566),
-       Kx = Ox(1452),
-       hx = Ox(716),
- ... (25 more removed lines; see GitHub link above)
+     function xM(ee, Me, Pe, Be, fe) {
+       let {
+         canKeep: Ee = () => !0,
+         passes: Ne = CM,
+         before: Qe
+       } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
+       const Fe = Me.hudLayouts[Pe].hudLocked.filter(Ee);
+       if (0 === Fe.length) return Me;
+       const ge = [...Xe.c].filter((Be => !Fe.includes(Be) && (0, ve.D)(ee, Pe, Be).join() === (0, ve.D)(Me, Pe, Be).join())),
+         Ue = ee => {
+           const Me = (0, ce.O)(ge.flatMap((Me => ee[Me] ? [ee[Me]] : [])));
+           return {
+             ...ee,
+             cluster: null !== Me && void 0 !== Me ? Me : void 0
+           }
+         };
+ ... (8 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1126-L1135` → after: `L1215-L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1215-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L1215-L1253) · [Before (L1126-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1126-L1135)

```diff
-         visible: !0
-       };
- 
-     function Nx(xx) {
-       return "object" !== typeof xx || null === xx || Array.isArray(xx) ? void 0 : xx
-     }
-     const Ax = new Set(rx.e);
- 
-     function fx(xx, Hx) {
-       return "string" === typeof xx ? (0, tx.u)(xx, Hx) : Hx
+         ie = Qe ? {
+           ...Qe,
+           boxes: Ue(Qe.boxes)
+         } : ke(ee),
+         de = ie && ke(Me);
+       if (!ie || !de) return Me;
+       const me = ie.boxes;
+       let Oe = de.boxes;
+       const Re = ie.keysAbove !== de.keysAbove,
+         ue = Re || Boolean(ie.shopAlone) !== Boolean(de.shopAlone),
+         Ze = new Set(Fe.filter((ee => !(0, Xe.A)(ee) || !("bag" === ee ? Re : ue))));
+       let Se = Me;
+       for (let De = 0; De < Ne && Ze.size > 0; De++) {
+         var re, Ie;
+         const ee = new Map;
+         for (const Me of Ze) {
+ ... (23 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1138-L1139` → after: `L1256-L1263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1256-L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L1256-L1263) · [Before (L1138-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1138-L1139)

```diff
-     function Tx(xx) {
-       return fx(xx.width, Dx)
+     function HM(ee, Me, Pe, Be, fe) {
+       let [Ee, Ne, Qe] = Me;
+       const Fe = ve.w[ee],
+         ge = {};
+       Fe.scale && YM(Be) > 0 && Math.abs(YM(Pe) - YM(Be)) > WM && (ge.scale = Math.max(ve.m, Math.min(ve.k, Qe * YM(Pe) / YM(Be))));
+       const Ue = (0, ce.e)(Pe).x - (0, ce.e)(Be).x,
+         Ke = (0, ce.e)(Pe).y - (0, ce.e)(Be).y;
+       return Fe.move && (Math.abs(Ue) > WM || Math.abs(Ke) > WM) && (ge.dx = Ee + Ue / fe.width, ge.dy = Ne + Ke / fe.height), void 0 === ge.scale && void 0 === ge.dx ? null : ge
```

#### 46. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1142-L1145` → after: `L1267-L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1267-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L1267-L1268) · [Before (L1142-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1142-L1145)

```diff
-     function ax(xx, Hx) {
-       var Ox;
-       const rx = null !== (Ox = xx.applyTo) && void 0 !== Ox ? Ox : "both";
-       return "both" === rx || rx === Hx
+     function zM() {
+       return qM > 0
```

#### 47. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1149-L1204` → after: `L1278-L1318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1278-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L1278-L1318) · [Before (L1149-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1149-L1204)

```diff
-       const Hx = Tx(xx);
-       return "glow" === xx.style ? Hx * ox : Math.ceil(Hx / 2) + 1
-     }
- 
-     function zx(xx, Hx, Ox) {
-       var rx, cx;
-       const Dx = null !== (rx = Nx(xx.info)) && void 0 !== rx ? rx : {},
-         zx = "string" === typeof xx.name ? xx.name : "",
-         Wx = Dx.subtitle;
-       if (Array.isArray(Dx.content) && 0 === Dx.content.length && !(Array.isArray(Wx) && Wx.length > 0)) return null;
-       const Yx = "number" === typeof xx.hideNameSeed ? xx.hideNameSeed : null,
-         Fx = "" === zx || !0 === xx.mesh ? zx : (0, Kx.e)(zx, !Ox.canSeeRealPlayerNames, Yx);
-       if (!Fx && !Dx.content) return null;
-       const ux = "string" === typeof xx.colour ? xx.colour : "default",
-         dx = Object.hasOwn(hx.r, ux) ? hx.r[ux] : void 0,
-         Gx = Dx.content ? (0, tx.i)(Dx.content, tx.d.DEFAULT_FONT_SIZE, Ox, dx) : [{
- ... (40 more removed lines; see GitHub link above)
+       let {
+         preview: Me,
+         stageRef: Pe,
+         ringRef: Be,
+         centreLineRef: Ee,
+         snapCentre: Ne,
+         ready: Qe,
+         measure: Fe,
+         k: ge,
+         viewport: Ue,
+         boxes: Ke,
+         pieces: ke,
+         selected: ie,
+         insets: de,
+         layout: me,
+         canMove: Oe,
+ ... (25 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1206-L1222` → after: `L1320-L1339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1320-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L1320-L1339) · [Before (L1206-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1206-L1222)

```diff
-         Lx = ex && ax(ex, "nametag") ? Px(ex) : 0,
-         Vx = fx(null === lx || void 0 === lx ? void 0 : lx.height, Sx),
-         wx = ex && ax(ex, "healthbar") ? Px(ex) : 0,
-         Bx = "never" === (null !== (cx = null === lx || void 0 === lx ? void 0 : lx.display) && void 0 !== cx ? cx : "onDamage") ? 0 : Vx + wx,
-         Zx = Math.max(qx.height, Lx),
-         gx = Math.max(tx.d.VERTICAL_PADDING, Bx, Lx);
-       let Cx = Math.max(Rx.width, Ux.width, qx.width);
-       if (ex) {
-         const xx = Px(ex) + tx.d.HORIZONTAL_PADDING / 2;
-         Cx = Math.max(Cx, Math.max(Rx.width, Ux.width) + tx.d.HORIZONTAL_PADDING + 2 * xx)
-       }
-       const kx = Rx.height + Ux.height + Zx + gx,
-         yx = Rx.width + tx.d.HORIZONTAL_PADDING,
-         vx = Ux.width + tx.d.HORIZONTAL_PADDING,
-         xH = Math.max(yx, vx),
-         HH = (Cx - xH) / 2,
- ... (1 more removed lines; see GitHub link above)
+         Ie = (ee, Pe) => {
+           var fe;
+           const Ne = Ze.current;
+           if (!Ne || Ne.pointerId !== ee.pointerId) return;
+           Ze.current = null, null === (fe = Ee.current) || void 0 === fe || fe.classList.remove("Shown", "Snapped");
+           const Qe = Be.current;
+           if (Qe && null !== Ne.ringStyle && Qe.setAttribute("style", Ne.ringStyle), Pe && Ne.moved) {
+             const ee = pM(Ne.to) ? null : Fe(Ne.id),
+               Me = ee ? (0, ce.M)(ee, (0, ce.I)(Ue.width, Ue.height, de)) : {
+                 x: 0,
+                 y: 0
+               },
+               Pe = {
+                 dx: Ne.to.dx + Me.x / Ue.width,
+                 dy: Ne.to.dy + Me.y / Ue.height
+               },
+ ... (4 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1224-L1245` → after: `L1341-L1432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1341-L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L1341-L1432) · [Before (L1224-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1224-L1245)

```diff
-         width: Cx,
-         height: kx,
-         draw: xx => {
-           const Hx = [];
-           if (xx.fillStyle = sx, xx.fillRect(HH, OH, xH, Rx.height), (0, tx.r)(bx, (Cx - yx) / 2 + tx.d.HORIZONTAL_PADDING / 2, OH, Rx.height, xx, Ox, Hx), mx) {
-             const rx = OH + Rx.height;
-             xx.fillStyle = nx, xx.fillRect(HH, rx, xH, Ux.height), (0, tx.r)(mx, (Cx - vx) / 2 + tx.d.HORIZONTAL_PADDING / 2, rx, Ux.height, xx, Ox, Hx)
-           }
-           let rx = null;
-           if (null !== Ex) {
-             const Hx = kx - Vx - wx;
-             null !== lx && void 0 !== lx && lx.backgroundColour && (xx.fillStyle = lx.backgroundColour, xx.fillRect(HH, Hx, xH, Vx)), xx.fillStyle = function(xx, Hx) {
-               const Ox = null === xx || void 0 === xx ? void 0 : xx.foregroundColour;
-               if ("string" === typeof Ox) return Ox;
-               const rx = [...Array.isArray(Ox) && Ox.length > 0 ? Ox : ix].sort(((xx, Hx) => xx.healthFraction - Hx.healthFraction)),
-                 Kx = rx.find((xx => Hx <= xx.healthFraction));
- ... (6 more removed lines; see GitHub link above)
+         busy: Se,
+         handlers: {
+           onPointerDown: ee => {
+             var Me;
+             if (!Qe || Ze.current || !ee.target.closest(".HudPreviewHandle")) return;
+             const Be = Pe.current.getBoundingClientRect(),
+               fe = {
+                 x: (ee.clientX - Be.left) / ge,
+                 y: (ee.clientY - Be.top) / ge
+               },
+               Ee = (0, ce.E)(fe, ke, 40 / ge),
+               Ne = null !== ie ? Xe.q.get(ie) : void 0,
+               Fe = void 0 !== Ne && null !== (0, ce.E)(fe, ke.filter((ee => {
+                 let {
+                   id: Me
+                 } = ee;
+ ... (76 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1247-L1271` → after: `L1434-L1443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1434-L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L1434-L1443) · [Before (L1247-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1247-L1271)

```diff
-           }
-           if (ex) {
-             const Hx = [];
-             ax(ex, "nametag") && Hx.push({
-               x: HH,
-               y: OH,
-               width: xH,
-               height: Rx.height + (mx ? Ux.height : 0)
-             }), rx && ax(ex, "healthbar") && Hx.push(rx), Hx.length > 0 && function(xx, Hx, Ox) {
-               const rx = Tx(Hx),
-                 Kx = rx / 2,
-                 hx = xx => xx.width > 0 && xx.height > 0,
-                 cx = Ox.map((xx => ({
-                   x: xx.x + Kx,
-                   y: xx.y + Kx,
-                   width: xx.width - rx,
- ... (9 more removed lines; see GitHub link above)
+             const Re = Pe.home;
+             let ue = !1;
+             const Se = ee => {
+                 ue = !1;
+                 let Be = (0, ce.u)(ee.box, fe / ge, Qe / ge, me);
+                 const Ee = Ue.width / 2;
+                 if (Ne && Math.abs((0, ce.e)(Pe.origin).x + Be.x - Ee) <= 8 / ge) {
+                   const Me = Ee - (0, ce.e)(Pe.origin).x,
+                     fe = (0, ce.u)(ee.box, Me, Be.y, me);
+                   ue = Math.abs(fe.x - Me) < .01, ue && (Be = fe)
```

#### 51. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1273-L1290` → after: `L1445-L1476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1445-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L1445-L1476) · [Before (L1273-L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1273-L1290)

```diff
-               };
-               if (xx.save(), xx.strokeStyle = Hx.colour, xx.lineWidth = rx, xx.lineJoin = "round", "glow" === Hx.style) xx.shadowColor = Hx.colour, xx.shadowBlur = rx * ox, Jx(cx), Jx(cx);
-               else if ("double" === Hx.style) {
-                 Jx(cx);
-                 const xx = rx + 2;
-                 Jx(cx.map((Hx => ({
-                   x: Hx.x + xx,
-                   y: Hx.y + xx,
-                   width: Hx.width - 2 * xx,
-                   height: Hx.height - 2 * xx
-                 }))))
-               } else Jx(cx);
-               xx.restore()
-             }(xx, ex, Hx)
-           }(0, tx.k)(Hx, xx);
-           for (let Kx = 0; Kx < px.length; Kx++) {
- ... (2 more removed lines; see GitHub link above)
+                 const Fe = (0, ce.B)(Pe.from, Be.x - ee.skew.x, Be.y - ee.skew.y, Ue.width, Ue.height);
+                 Pe.to = jM(Fe), Pe.anchor = ee, Me(Pe.id, Pe.to)
+               },
+               Ie = (0, ce.u)(Re.anchor.box, fe / ge, Qe / ge, me),
+               De = Ee.current,
+               be = (0, ce.e)(Pe.origin),
+               ne = ((0, ve.U)(Pe.id) ? 20 : 6) / ge;
+             if (Math.abs(be.x + Ie.x - Re.centre.x) <= ne && Math.abs(be.y + Ie.y - Re.centre.y) <= ne) Pe.to = {
+               dx: 0,
+               dy: 0
+             }, Pe.anchor = Re.anchor, ue = Ne && Math.abs(Re.centre.x - Ue.width / 2) < 1, Me(Pe.id, Pe.to);
+             else if (Pe.away) Se(Pe.away);
+             else {
+               var Ae;
+               Se(Re.anchor), Pe.away = null !== (Ae = re(Pe, Fe(Pe.id))) && void 0 !== Ae ? Ae : Re.anchor, Se(Pe.away)
+             }
+ ... (16 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1295-L1318` → after: `L1481-L1485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1481-L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L1481-L1485) · [Before (L1295-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1295-L1318)

```diff
-   },
-   38311: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => hx,
-       g: () => fx,
-       i: () => Xx,
-       k: () => Px,
-       n: () => ax,
-       r: () => Tx,
-       u: () => Sx,
-       w: () => ox
-     });
-     var rx = Ox(716),
-       Kx = Ox(390);
-     const hx = {
-         DEFAULT_FONT_SIZE: 47,
- ... (8 more removed lines; see GitHub link above)
+     var hM = Pe(10371);
+ 
+     function tM(ee, Me) {
+       return Object.keys(ee).filter((ee => ee !== Me)).map((Me => ee[Me]))
+     }
```

#### 53. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1321` → after: `L1488-L1494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1488-L1494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L1488-L1494) · [Before (L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1321)

```diff
-       return `bolder ${xx}px 'Jetbrains Mono'`
+       return ee.map((ee => {
+         let {
+           id: Me,
+           box: Pe
+         } = ee;
+         return `${Me}:${Pe.left},${Pe.top},${Pe.right},${Pe.bottom}`
+       })).join(";")
```

#### 54. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1325` → after: `L1498-L1531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1498-L1531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L1498-L1531) · [Before (L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1325)

```diff
-       return "object" === typeof xx && null !== xx
+       const Me = [],
+         Pe = Me => (0, ve.U)(Me) && !ee.documentElement.classList.contains((0, he.F)(Me));
+       for (const Qe of ee.querySelectorAll(`[${Xe.g}]`)) {
+         const ee = Pe(Qe.getAttribute(Xe.g)) ? Qe.querySelector(".ScaleOnHover") : null,
+           Be = (null !== ee && void 0 !== ee ? ee : Qe).getBoundingClientRect();
+         (Be.width > 0 || Be.height > 0) && Me.push({
+           id: Qe.getAttribute(Xe.g),
+           box: (0, ce.j)(Be)
+         })
+       }
+       const Be = ee => (0, ce.O)(Me.filter((Me => {
+           let {
+             id: Pe
+           } = Me;
+           return ee(Pe)
+         })).map((ee => {
+ ... (18 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1328-L1330` → after: `L1534-L1555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1534-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L1534-L1555) · [Before (L1328-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1328-L1330)

```diff
-     function Sx(xx, Hx) {
-       const Ox = "number" === typeof xx ? xx : "string" === typeof xx ? Number(xx.replace("px", "")) : NaN;
-       return Number.isFinite(Ox) && Ox > 0 ? Ox : Hx
+     function PP(ee, Me, Pe) {
+       const Be = Me.right - Me.left,
+         fe = Me.bottom - Me.top;
+       return yM(ee, "cluster", (Me => {
+         const Ee = Pe => {
+             Me(Pe);
+             const Be = [...ee.querySelectorAll(`[${Xe.g}]:not(.HudPreviewGhost)`)].filter((ee => Xe.c.has(ee.getAttribute(Xe.g)))).map((ee => (0, ce.j)(ee.getBoundingClientRect()))),
+               fe = (0, ce.O)(Be);
+             return fe ? {
+               w: fe.right - fe.left,
+               h: fe.bottom - fe.top
+             } : null
+           },
+           Ne = ee => !ee || ee.w <= Be && ee.h <= fe,
+           Qe = Ee(1),
+           Fe = Ee(ve.k);
+ ... (6 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1334` → after: `L1559-L1566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1559-L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L1559-L1566) · [Before (L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1334)

```diff
-       return tx(xx) ? xx : void 0
+       JM(document, ee, {
+         keysAbove: !1
+       });
+       const Me = parseFloat(getComputedStyle(ee.documentElement).getPropertyValue("--touch-hotbar-ends-spare")),
+         Pe = Number.isFinite(Me) && Me < 0;
+       return JM(document, ee, {
+         keysAbove: Pe
+       }), (0, hM.e)(ee), Pe
```

#### 57. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1338-L1339` → after: `L1570-L1571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1570-L1571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L1570-L1571) · [Before (L1338-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1338-L1339)

```diff
-       const Hx = "number" === typeof xx ? rx.s[xx] : xx;
-       return "string" === typeof Hx && Object.hasOwn(rx.i, Hx) ? rx.i[Hx] : void 0
+       const Me = ee.querySelector(".TouchInventoryKey.ShopKey");
+       return null !== Me && "1" === getComputedStyle(Me).getPropertyValue("--touch-shop-above").trim()
```

#### 58. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1343-L1374` → after: `L1575-L1632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1575-L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L1575-L1632) · [Before (L1343-L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1343-L1374)

```diff
-       return "string" === typeof xx ? xx : tx(xx) ? "string" === typeof xx.translationKey ? Hx.translate(xx.translationKey, xx.params).map((xx => "string" === typeof xx ? xx : xx.icon)).join("") : "string" === typeof xx.entityName ? Hx.shownPlayerName(xx.entityName) : "" : void 0 … [truncated]
-     }
- 
-     function Xx(xx, Hx, Ox, rx) {
-       if (!Array.isArray(xx)) return [];
-       const cx = [];
-       for (const Ix of xx) {
-         var Jx, ox;
-         if (tx(Ix) && "chatTag" in Ix) {
-           cx.push({
-             kind: "rank",
-             rank: Ix
-           });
-           continue
-         }
-         if (tx(Ix) && "icon" in Ix && !("mainRGB" in Ix)) {
- ... (16 more removed lines; see GitHub link above)
+       let {
+         layout: Pe,
+         orientation: Be,
+         viewport: Ee,
+         replicaKey: Ne,
+         joystickFixed: Qe,
+         busy: Fe
+       } = Me;
+       const [ge, Ue] = (0, fe.useState)(null), [Ke, ke] = (0, fe.useState)({
+         boxes: {},
+         pieces: []
+       }), [ie, de] = (0, fe.useState)({
+         top: 0,
+         right: 0,
+         bottom: 0,
+         left: 0
+ ... (42 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1376-L1393` → after: `L1634-L1675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1634-L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L1634-L1675) · [Before (L1376-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1376-L1393)

```diff
-         let xx, jx;
-         tx(Ix) && (0, Kx.tb)(Ix) ? (xx = Ox.keyBindingText(String(Ix.action)), jx = Dx(Ix.style)) : tx(Ix) && "str" in Ix ? (xx = Ix.str, jx = Dx(Ix.style)) : xx = Ix;
-         const Nx = Sx(null === (Jx = jx) || void 0 === Jx ? void 0 : Jx.fontSize, Hx),
-           Ax = null !== (ox = (0, Kx.Ub)(jx)) && void 0 !== ox ? ox : rx;
-         if (tx(xx) && "string" === typeof xx.translationKey) {
-           const Hx = Ox.translate(xx.translationKey, xx.params);
-           if (Hx.some((xx => "string" !== typeof xx))) {
-             for (const xx of Hx) cx.push("string" === typeof xx ? {
-               kind: "text",
-               text: xx,
-               size: Nx,
-               colour: Ax
-             } : {
-               kind: "icon",
-               icon: xx.icon,
-               size: Nx
- ... (2 more removed lines; see GitHub link above)
+       }), [ge, De, Fe, Ne]), {
+         doc: ge,
+         boxes: Ke.boxes,
+         pieces: Ke.pieces,
+         insets: ie,
+         keysAbove: me,
+         ready: Re,
+         settled: Ze
+       }
+     }
+     const NP = ["Above", "Below", "Left", "Right"];
+ 
+     function QP(ee, Me, Pe, Be, fe) {
+       const Ee = Pe[ee],
+         Ne = (Ee.left + Ee.right) / 2,
+         Qe = (Ee.top + Ee.bottom) / 2,
+ ... (26 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1395-L1407` → after: `L1677-L1687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1677-L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L1677-L1687) · [Before (L1395-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1395-L1407)

```diff
-         }
-         cx.push({
-           kind: "text",
-           text: ix(xx, Ox),
-           size: Nx,
-           colour: Ax
-         })
-       }
-       return cx
-     }
- 
-     function Ix(xx) {
-       return void 0 !== xx && "rank" !== xx.kind
+         },
+         Ke = tM(Pe, ee),
+         ke = {
+           left: 0,
+           top: 0,
+           right: fe.width,
+           bottom: fe.height
+         };
+       return NP[(0, ce.y)(NP.map((ee => Ue[ee])), Ke, {
+         bounds: ke
+       })]
```

#### 61. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1410-L1413` → after: `L1690-L1695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1690-L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L1690-L1695) · [Before (L1410-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1410-L1413)

```diff
-     function jx(xx, Hx) {
-       const Ox = Ix(xx),
-         rx = Ix(Hx);
-       return void 0 === xx && !rx || !Ox && void 0 === Hx ? 0 : Ox !== rx ? .5 * hx.HORIZONTAL_PADDING : 0
+     function FP() {
+       const [ee, Me] = (0, ze.c)();
+       return (0, fe.useMemo)((() => ({
+         width: ee,
+         height: Me
+       })), [ee, Me])
```

#### 62. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1417-L1441` → after: `L1699-L2003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1699-L2003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L1699-L2003) · [Before (L1417-L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1417-L1441)

```diff
-       return "rank" === xx.kind ? hx.DEFAULT_FONT_SIZE : xx.size
-     }
- 
-     function Ax(xx, Hx, Ox) {
-       return "icon" === xx.kind ? xx.size : "rank" === xx.kind ? function(xx, Hx) {
-         const Ox = Hx.rankIcon(xx.rank.icon);
-         return Ox ? cx * (Ox.width / Ox.height) : cx
-       }(xx, Ox) + hx.HORIZONTAL_PADDING : (Ox.glyphsShown(xx.text), Hx.font = Jx(xx.size), Hx.measureText(xx.text).width)
-     }
- 
-     function fx(xx, Hx, Ox) {
-       if (0 === xx.length) return {
-         width: 0,
-         height: 0,
-         sizes: []
-       };
- ... (9 more removed lines; see GitHub link above)
+       var Me;
+       const {
+         layout: Pe,
+         orientation: Ee,
+         selected: Ne,
+         onSelect: Qe,
+         onMove: ge,
+         canMove: Ue,
+         actionButtons: Ke,
+         joystickFixed: ke,
+         presence: ie,
+         keyNames: me,
+         maxHeight: Oe,
+         fill: Re = !1,
+         apiRef: ue
+       } = ee, {
+ ... (289 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1443-L1456` → after: `L2005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L2005) · [Before (L1443-L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1443-L1456)

```diff
-       }
-       return {
-         width: cx,
-         height: rx + hx.VERTICAL_PADDING,
-         sizes: Kx
-       }
-     }
- 
-     function Tx(xx, Hx, Ox, rx, Kx, hx, cx) {
-       Hx += jx(void 0, xx[0]);
-       for (let Jx = 0; Jx < xx.length; Jx++) {
-         const tx = ax(xx[Jx], Hx, Ox, rx, Kx, hx, cx);
-         Hx += 0 === tx ? 0 : tx + jx(xx[Jx], xx[Jx + 1])
-       }
+       })
```

#### 64. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1459-L1501` → after: `L2008-L2012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2008-L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L2008-L2012) · [Before (L1459-L1501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1459-L1501)

```diff
-     function ax(xx, Hx, Ox, rx, Kx, tx, Sx, Dx) {
-       var ox;
-       if ("icon" === xx.kind) {
-         const rx = tx.iconImage(xx.icon);
-         return rx && Sx.push({
-           image: rx,
-           x: Hx,
-           y: Ox + hx.VERTICAL_PADDING / 2,
-           size: xx.size
-         }), xx.size
-       }
-       if ("rank" === xx.kind) {
-         const Jx = null !== Dx && void 0 !== Dx ? Dx : Ax(xx, Kx, tx);
-         return function(xx, Hx, Ox, rx, Kx, Jx, tx) {
-           var Sx, Dx;
-           const {
- ... (27 more removed lines; see GitHub link above)
+     function UP(ee, Me) {
+       (0, fe.useEffect)((() => {
+         var Pe;
+         null === (Pe = ee.current) || void 0 === Pe || Pe.toggleAttribute("inert", Me)
+       }), [ee, Me])
```

#### 65. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1504-L1509` → after: `L2016-L2049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2016-L2049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L2016-L2049) · [Before (L1504-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1504-L1509)

```diff
-     function Px(xx, Hx) {
-       for (const {
-           image: Ox,
-           x: rx,
-           y: Kx,
-           size: hx
+     function kP(ee) {
+       let {
+         onScale: Me,
+         onHidden: Pe,
+         onReset: Ee,
+         locked: Ne,
+         lockable: Qe,
+         onLocked: Fe,
+         onClose: Ue,
+         ...Ke
+       } = ee;
+       const {
+         t: ke
+       } = (0, Be.A)(), ie = (0, fe.useRef)(null);
+       (0, qe.y)("popup", ie, Ue),
+       function(ee) {
+ ... (18 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1511-L1512` → after: `L2051-L2160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2051-L2160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L2051-L2160) · [Before (L1511-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1511-L1512)

```diff
-         of xx) Hx.imageSmoothingEnabled = !1, Hx.drawImage(Ox, rx, Kx, hx, hx)
-     }
+         return window.addEventListener("keydown", ee, !0), () => {
+           window.removeEventListener("keydown", ee, !0)
+         }
+       }), [Ue]);
+       const {
+         selected: de
+       } = Ke, me = (0, fe.useRef)(null), Oe = (0, fe.useRef)(null), [Re, ue] = (0, fe.useState)(!1);
+       UP(Oe, !Re);
+       const [Ze, Se] = (0, fe.useState)(null), [Ie, De] = (0, fe.useState)([]), [be, ve] = ZM(), ne = (0, fe.useRef)(Ke.selected);
+       ne.current = Ke.selected;
+       const Ae = (0, fe.useRef)({}),
+         ae = (0, fe.useCallback)((() => {
+           const ee = me.current;
+           ee && Se(function(ee, Me, Pe) {
+             var Be;
+             const {
+ ... (94 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1514-L1515` → after: `L2162-L2191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2162-L2191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L2162-L2191) · [Before (L1514-L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1514-L1515)

```diff
-     function zx(xx, Hx, Ox, rx, Kx, hx) {
-       xx.save(), xx.translate(Ox, rx), xx.scale(Kx, Kx), xx.fillStyle = hx, xx.fill(Hx), xx.restore()
+     function mP(ee) {
+       let {
+         colour: Me,
+         previewApi: Pe
+       } = ee;
+       const {
+         t: Ee
+       } = (0, Be.A)(), [Ne, Qe] = (0, fe.useState)(null), Fe = (0, fe.useRef)(null), ge = (0, fe.useRef)(), Ue = (0, fe.useRef)(!1), Ke = (0, fe.useCallback)((() => {
+         clearTimeout(ge.current), null !== Fe.current && ((0, ve.$)(Fe.current), Fe.current = null)
+       }), []);
+       return (0, fe.useEffect)((() => Ke), [Ke]), (0, re.jsx)(iP.b, {
+         label: Ee("hudLayout:keyColour"),
+         value: null !== Ne && void 0 !== Ne ? Ne : Me,
+         swatches: dP.map((ee => ({
+           colour: ee.colour,
+           label: Ee(`hudLayout:keyColour_${ee.name}`)
+ ... (14 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1517-L1556` → after: `L2193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L2193) · [Before (L1517-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1517-L1556)

```diff
-   },
-   38395: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => gx,
-       g: () => HH,
-       j: () => Lx,
-       n: () => wx,
-       r: () => Bx,
-       v: () => Zx,
-       z: () => KH,
-       B: () => Vx,
-       F: () => Ux
-     });
-     var rx = Ox(5566),
-       Kx = Ox(5591),
-       hx = Ox(35985),
- ... (24 more removed lines; see GitHub link above)
+     const OP = ee => `${Math.round(100*ee)}%`;
```

#### 69. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1559-L1564` → after: `L2196-L2220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2196-L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L2196-L2220) · [Before (L1559-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1559-L1564)

```diff
-       const [Hx, Ox, , , rx] = xx.icon;
-       return {
-         width: Hx,
-         height: Ox,
-         path: "string" === typeof rx ? rx : rx.join(" ")
-       }
+       let {
+         info: Me,
+         tuple: Pe,
+         props: fe
+       } = ee;
+       const {
+         t: Ee
+       } = (0, Be.A)();
+       return (0, re.jsx)(ie.j, {
+         name: Ee("hudLayout:size"),
+         min: ve.m,
+         max: ve.k,
+         step: SM,
+         initValue: Pe[2],
+         disabled: fe.locked.has(Me.id),
+         selectableMax: fe.scaleCaps[Me.id],
+ ... (9 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1578-L1581` → after: `L2224-L2362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2224-L2362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L2224-L2362) · [Before (L1578-L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1578-L1581)

```diff
-       return xx.split(",").map((xx => {
-         const [Hx, Ox = Hx] = xx.slice(2).split("-");
-         return [parseInt(Hx, 16), parseInt(Ox, 16)]
-       }))
+       const {
+         t: Me
+       } = (0, Be.A)(), {
+         present: Pe,
+         elements: Ee,
+         selected: Ne,
+         onSelect: Qe,
+         onHidden: ge,
+         onReset: Ue,
+         note: Ke,
+         actionButtons: ke,
+         keyNames: ie,
+         sizeBesidePreview: de,
+         locked: me,
+         lockable: Oe,
+         onLocked: Re
+ ... (123 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1590-L1592` → after: `L2366-L2428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2366-L2428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L2366-L2428) · [Before (L1590-L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1590-L1592)

```diff
-       return Hx => {
-         console.warn(`[bloxd-wasm-client] the text font's ${xx} file did not load`, Hx)
-       }
+       let {
+         preview: Me,
+         quick: Pe,
+         onFullScreen: Ee,
+         resting: Ne,
+         onSidePanel: Qe
+       } = ee;
+       const {
+         t: Fe
+       } = (0, Be.A)(), Ue = FP(), Ke = (0, fe.useRef)(null), {
+         width: ke
+       } = (0, pe.b)(Ke), ie = Math.floor(Ue.width * Math.min(1, Me.maxHeight / Ue.height)), de = ke - ie - 12, me = de >= 130, Oe = ke > 0;
+       (0, fe.useEffect)((() => {
+         Oe && Qe(me)
+       }), [Oe, me, Qe]);
+       const Re = (0, ce.F)(me ? ie : ke, Ue.width, Ue.height, Me.maxHeight),
+ ... (47 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1594-L1605` → after: `L2430-L2436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2430-L2436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L2430-L2436) · [Before (L1594-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1594-L1605)

```diff
-     const nx = 397,
-       lx = 1,
-       ex = {
-         translate: xx => [xx],
-         keyBindingText: xx => xx,
-         isFriend: () => !1,
-         hiddenNames: {},
-         loadsFontRest: !1
-       };
-     let px = null,
-       Ex = 0,
-       Rx = "none";
+     var SP = Pe(5383),
+       rP = Pe(3557),
+       IP = Pe(3515);
+     const DP = ee => {
+       const Me = he.r * ("sides" === ee ? window.innerWidth : window.innerHeight);
+       return Math.min(64, 2 * Math.floor(Me / 2))
+     };
```

#### 73. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1607-L1608` → after: `L2438-L2440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2438-L2440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L2438-L2440) · [Before (L1607-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1607-L1608)

```diff
-     function Ux() {
-       return Ex
+     function bP(ee, Me, Pe) {
+       const [Be, fe, Ee, Ne] = ee;
+       return "sides" === Me ? [Be, Pe, Ee, Pe] : [Pe, fe, Pe, Ne]
```

#### 74. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1610` → after: `L2442-L2443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2442-L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L2442-L2443) · [Before (L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1610)

```diff
-     const qx = new Set;
+     const vP = [null, null, null, null],
+       nP = ee => `${ee}px`;
```

#### 75. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1613-L1615` → after: `L2446-L2492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2446-L2492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L2446-L2492) · [Before (L1613-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1613-L1615)

```diff
-       return qx.add(xx), () => {
-         qx.delete(xx)
-       }
+       let {
+         safe: Me,
+         onPreview: Pe,
+         onCommit: Ee
+       } = ee;
+       const {
+         t: Ne
+       } = (0, Be.A)(), Qe = (0, he.z)(null !== Me && void 0 !== Me ? Me : vP, window.innerWidth, window.innerHeight, VM(document).map(Math.round)), Fe = (0, fe.useRef)(null !== Me && void 0 !== Me ? Me : vP);
+       Fe.current = null !== Me && void 0 !== Me ? Me : vP;
+       const Ue = ee => {
+         const Me = Math.min(DP(ee), "sides" === ee ? Math.max(Qe[1], Qe[3]) : Math.max(Qe[0], Qe[2]));
+         return (0, re.jsx)(ie.j, {
+           name: Ne("sides" === ee ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
+           min: 0,
+           max: DP(ee),
+           step: 2,
+ ... (31 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1619-L1642` → after: `L2506-L2630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2506-L2630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L2506-L2630) · [Before (L1619-L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1619-L1642)

```diff
-       Ex++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? Rx = "all" : "none" === Rx && (Rx = "notBoards");
-       for (const xx of qx) xx()
-     }(0, ix.l)((() => {
-       Vx(!1)
-     })), (0, tx.o)((() => {
-       (function() {
-         const xx = Yx;
-         return Yx = !1, xx
-       })() && Vx(!1)
-     }));
-     const wx = new class {
-       constructor(xx) {
-         this.loaded = xx, this.latin = null, this.rest = null, this.restWanted = !1
-       }
-       load() {
-         if (null === this.latin) {
- ... (8 more removed lines; see GitHub link above)
+       const {
+         t: ee
+       } = (0, Be.A)(), Me = (0, ve.nb)(), {
+         clientEscMenuOptions: Pe
+       } = (0, Ue.o)(["clientEscMenuOptions"]), Ee = (0, ne.h)(), Ne = Me.hudLayouts[Ee], [Qe, Fe] = (0, fe.useState)(null), {
+         rowIconsOpen: Ke,
+         onRowIconsOpen: ke,
+         select: de
+       } = function(ee, Me) {
+         const [Pe, Be] = (0, fe.useState)((() => ve.J.some((Me => void 0 !== ee.hudElements[Me] || ee.hudLocked.includes(Me))))), Ee = (0, fe.useCallback)((ee => {
+           Me(ee), (0, ve.U)(ee) && Be(!0)
+         }), [Me]);
+         return {
+           rowIconsOpen: Pe,
+           onRowIconsOpen: Be,
+           select: Ee
+ ... (109 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1644-L1646` → after: `L2632-L2646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2632-L2646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L2632-L2646) · [Before (L1644-L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1644-L1646)

```diff
-           document.fonts.add(xx), xx.loaded.then((() => {
-             this.loaded()
-           }), sx("rest")), this.rest = xx, this.restWanted && xx.load()
+           if (Be) return Be;
+           const fe = Pe && he.has(Me) ? ee("hudLayout:lockedNote") : null,
+             Ee = Pe && Ce.has(Me) ? ee("hudLayout:contextSlotNote") : null;
+           if (fe || Ee) return (0, re.jsxs)(re.Fragment, {
+             children: [fe && (0, re.jsx)("span", {
+               children: fe
+             }), Ee && (0, re.jsx)("span", {
+               children: Ee
+             })]
+           });
+           if (Pe && (0, se.v)(Me, Ne.hudElements[Me]) && EM(Me)) return ee("hudLayout:rowIconNote");
+           const Qe = aP[Me];
+           return Pe && Qe ? ee(Qe) : (0, Xe.A)(Me) && (0, ve.t)(Ne.hudElements, Me) ? ee("hudLayout:inventoryHiddenNote", {
+             name: (0, Xe.z)(Me, ye, ee, Le)
+           }) : null
```

#### 78. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1648-L1650` → after: `L2648-L2797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2648-L2797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L2648-L2797) · [Before (L1648-L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1648-L1650)

```diff
-         return this.latin
-       }
-       loadRest() {
+       };
+       return (0, re.jsxs)("div", {
+         ref: le,
+         className: "HudLayoutSettings",
+         children: [(0, re.jsxs)("div", {
+           ref: ze,
+           className: "HudLayoutBody",
+           children: [(0, re.jsx)("div", {
+             className: "HudLayoutOrientation",
+             children: ee("landscape" === Ee ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
+           }), (0, re.jsx)(ZP, {
+             preview: {
+               layout: Me,
+               orientation: Ee,
+               selected: Qe,
+               onSelect: de,
+ ... (134 more added lines; see GitHub link above)
```

#### 79. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1652-L1656` → after: `L2799-L2801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2799-L2801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L2799-L2801) · [Before (L1652-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1652-L1656)

```diff
-         this.restWanted || (this.restWanted = !0, null === (xx = this.rest) || void 0 === xx || xx.load())
-       }
-       async untilLoadedFor(xx) {
-         await this.load(), this.loadFor(xx), await document.fonts.load(`16px '${dx}'`, xx).catch((Hx => {
-           console.warn("[bloxd-wasm-client] the text font did not load for", xx, Hx)
+         Me && (null === (ee = Ee.current) || void 0 === ee || ee.scrollIntoView({
+           block: "start",
+           behavior: "smooth"
```

#### 80. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1658-L1662` → after: `L2803-L2913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2803-L2913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L2803-L2913) · [Before (L1658-L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1658-L1662)

```diff
-       }
-       loadFor(xx) {
-         !this.restWanted && mx.test(xx) && this.loadRest()
-       }
-     }(Vx);
+       }), [Me]), (0, re.jsxs)("div", {
+         className: "HudLayoutSection",
+         children: [(0, re.jsx)(oe.b, {
+           ref: Ee,
+           icon: "arrows-up-down-left-right",
+           title: ee("hudLayout:title"),
+           sub: ee("hudLayout:entrySub"),
+           expanded: Me,
+           onClick: () => {
+             Pe(!Me)
+           }
+         }), Me && (0, re.jsx)(oP, {})]
+       })
+     }, function() {
+       const {
+         t: ee
+ ... (95 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1664-L1665` → after: `L2915-L2918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2915-L2918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L2915-L2918) · [Before (L1664-L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1664-L1665)

```diff
-     function Bx(xx) {
-       Object.assign(ex, xx), ex.loadsFontRest && wx.loadRest(), Vx(!1)
+     function XP() {
+       return (0, re.jsx)(re.Fragment, {
+         children: JP.map(((ee, Me) => (0, re.jsx)(ee, {}, Me)))
+       })
```

#### 82. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1668-L1669` → after: `L2924-L2943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2924-L2943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L2924-L2943) · [Before (L1668-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1668-L1669)

```diff
-     function Zx(xx) {
-       xx !== px && (px = xx, Vx())
+     function yP() {
+       const {
+         t: ee
+       } = (0, Be.A)(), Me = (0, lP.r)(), Pe = GP.e.filter((ee => void 0 !== Me[ee])).length;
+       return (0, re.jsx)("div", {
+         className: "ControlsContainer QuickChatPhrasesSection",
+         children: (0, re.jsxs)(YP, {
+           title: ee("quickChat:settingsTitle"),
+           defaultOpen: !1,
+           children: [GP.e.map(((ee, Pe) => (0, re.jsx)(LP, {
+             phraseKey: ee,
+             number: Pe + 1,
+             custom: Me[ee]
+           }, ee))), Pe > 1 && (0, re.jsx)(ge.K, {
+             className: "QuickChatPhrasesResetAll",
+             onClick: lP.h,
+ ... (4 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1673-L1703` → after: `L2947-L2959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2947-L2959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L2947-L2959) · [Before (L1673-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1673-L1703)

```diff
-       if ("none" === Rx || null === xx) return;
-       xx(nx, "all" === Rx ? 0 : lx, new Uint8Array(0)) && (Rx = "none")
-     }
-     const Cx = new Map,
-       kx = new Map;
- 
-     function yx(xx, Hx, Ox) {
-       var rx;
-       const Kx = Ox ? `${xx}#${Ox.join(",")}` : xx,
-         hx = Cx.get(Kx);
-       if (hx) return hx.image;
-       const cx = {
-         image: null !== (rx = kx.get(Kx)) && void 0 !== rx ? rx : null
-       };
-       return Cx.set(Kx, cx), Hx().then((async xx => {
-         if (null === xx) return null;
- ... (15 more removed lines; see GitHub link above)
+       let {
+         phraseKey: Me,
+         number: Pe,
+         custom: Ee
+       } = ee;
+       const {
+         t: Ne
+       } = (0, Be.A)(), Qe = Ne(Me), Fe = null !== Ee && void 0 !== Ee ? Ee : Qe, Ue = (0, fe.useRef)(null);
+       return (0, fe.useEffect)((() => {
+         const ee = Ue.current;
+         return () => {
+           var Pe;
+           ee && (null !== (Pe = (0, lP.e)()[Me]) && void 0 !== Pe ? Pe : Qe) === Fe && (0, lP.n)(Me, ee.value, Qe)
```

#### 84. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1705-L1718` → after: `L2961-L2995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2961-L2995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L2961-L2995) · [Before (L1705-L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1705-L1718)

```diff
-       })).then((xx => {
-         Cx.get(Kx) === cx && kx.delete(Kx), xx !== cx.image && (cx.image = xx, Vx(!1))
-       }), (Hx => {
-         console.warn(`[bloxd-wasm-client] text icon ${xx} did not load`, Hx), Cx.get(Kx) === cx && (Cx.delete(Kx), kx.delete(Kx), null !== cx.image && Vx(!1))
-       })), cx.image
-     }(0, Xx.b)((() => {
-       kx.clear();
-       for (const [xx, {
-           image: Hx
-         }] of Cx) null !== Hx && kx.set(xx, Hx);
-       Cx.clear(), Vx(!1)
-     }));
-     const vx = new Set(rx.e),
-       xH = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);
+       }), [Me, Qe, Fe]), (0, re.jsxs)("div", {
+         className: "ControlRow QuickChatPhraseRow",
+         children: [(0, re.jsx)(VP.d, {
+           domRef: Ue,
+           className: "QuickChatPhraseInput",
+           defaultValue: Fe,
+           maxLength: eM.$c,
+           ariaLabel: Ne("quickChat:phraseNumber", {
+             number: Pe
+           }),
+           onEnter: () => {
+             var ee;
+             null === (ee = Ue.current) || void 0 === ee || ee.blur()
+           },
+           onBlur: () => {
+             var ee;
+ ... (19 more added lines; see GitHub link above)
```

#### 85. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1721` → after: `L2998-L3107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2998-L3107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L2998-L3107) · [Before (L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1721)

```diff
-       (0, Ix.e)().catch((() => {}))
+       const {
+         t: ee
+       } = (0, Be.A)(), {
+         isTouchScreen: Me,
+         clientEscMenuOptions: Pe,
+         gameState: Ne
+       } = (0, Ue.o)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), Qe = (0, de.k)("ezBridging"), Fe = (0, de.k)("ezTowering"), Oe = "inGame" !== Ne || !0 === Qe, Re = (0, me.f)(), Ze = null !== Re && ("inGame" !== Ne || !0 === Fe), [, Se] = (0, fe.useReducer)((ee => ee  … [truncated]
+       return (0, re.jsxs)("div", {
+         className: "SettingsMenuRightInner",
+         children: [Ie && (0, re.jsxs)("div", {
+           className: "SettingBox SettingBoxWithButton",
+           children: [(0, re.jsx)("div", {
+             children: ee("controller:settingsControlsNote")
+           }), (0, re.jsx)(ge.S, {
+             onClick: () => {
+               Ue.d.set({
+ ... (94 more added lines; see GitHub link above)
```

#### 86. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1725-L1728` → after: `L3111-L3138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R3111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L3111-L3138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L3111-L3138) · [Before (L1725-L1728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1725-L1728)

```diff
-       return vx.has(xx) ? yx(`icon:${xx}`, (async () => {
-         var Hx, Ox;
-         return null !== (Hx = null === (Ox = (0, Xx.h)()) || void 0 === Ox ? void 0 : Ox.textureUrl(xx)) && void 0 !== Hx ? Hx : (await (0, Ix.c)()).ingameIconUrl(xx)
-       })) : null
+       let {
+         title: Me,
+         defaultOpen: Pe,
+         children: Be
+       } = ee;
+       const [Ee, Ne] = (0, fe.useState)(Pe);
+       return (0, re.jsxs)("div", {
+         className: Fe()("ControlsSection", {
+           Collapsed: !Ee
+         }),
+         children: [(0, re.jsxs)("div", {
+           className: "ControlsSectionHeader",
+           "data-pad-focusable": !0,
+           onClick: () => {
+             Ne(!Ee)
+           },
+ ... (12 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1730-L1763` → after: `L3140-L3157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R3140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L3140-L3157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L3140-L3157) · [Before (L1730-L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1730-L1763)

```diff
-     let rH = "unasked";
-     const KH = {
-       get canSeeRealPlayerNames() {
-         return Dx.featureFlags.canSeeRealPlayerNames
-       },
-       get canSeePlayerWrittenText() {
-         return Dx.featureFlags.canSeePlayerWrittenText
-       },
-       get localPlayerDbId() {
-         return px
-       },
-       shownPlayerName: xx => (0, ox.f)(xx, ex.hiddenNames),
-       translate: (xx, Hx) => {
-         const Ox = "object" === typeof Hx && null !== Hx ? Hx : void 0;
-         return ex.translate(xx, (0, ox.h)(Ox, ex.hiddenNames))
-       },
- ... (18 more removed lines; see GitHub link above)
+ 
+     function TP(ee) {
+       let {
+         noaAction: Me,
+         forceUpdate: Pe,
+         clashesWith: Qe,
+         showPadGlyph: Ue
+       } = ee;
+       const {
+         t: Ke
+       } = (0, Be.A)(), ke = (0, Re.e)(Me), [ie, de] = (0, fe.useState)(!1), [me, ue] = (0, fe.useState)("controls:clickToEnterNewBinding"), [Ze, Se] = (0, fe.useState)(null), [Ie, De] = (0, fe.useState)(null), be = (0, fe.useRef)(null);
+       (0, fe.useEffect)((() => {
+         ie && be.current && be.current.focus()
+       }), [ie]);
+       const ve = Ee.s[Me].filter((ee => Ne.k[ee]));
+       let ne = null;
+ ... (2 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1765-L1780` → after: `L3159-L3164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R3159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L3159-L3164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L3159-L3164) · [Before (L1765-L1780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1765-L1780)

```diff
-           const Ox = (0, Xx.h)(),
-             rx = await (0, Ix.e)();
-           return null !== (xx = null !== (Hx = null === Ox || void 0 === Ox ? void 0 : Ox.textureUrl(Dx)) && void 0 !== Hx ? Hx : rx.itemSpriteUrl(Dx)) && void 0 !== xx ? xx : tx ? null : rx.notFoundUrl()
-         }), Sx ? (0, Kx.g)(xx) : void 0)
-       },
-       effectImage: OH,
-       rankIcon: function(xx) {
-         const Hx = Wx.get(xx);
-         if (Hx) return Hx;
-         const Ox = (0, tx.e)(xx, (0, tx.g)(xx));
-         if (!Ox) return (0, tx.f)("brands") && (0, tx.f)("solid") ? Fx.has(xx) || (Fx.add(xx), console.warn(`[bloxd-wasm-client] unknown rank icon "${xx}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : Yx = !0, null;
-         const rx = zx(Ox);
-         return Wx.set(xx, rx), rx
-       },
-       glyphsShown: xx => {
-         wx.loadFor(xx)
+           return null !== (Me = null === (Pe = Ee.f.find((Me => Me.id === ee))) || void 0 === Pe ? void 0 : Pe.actions) && void 0 !== Me ? Me : []
+         }));
+       for (const Be of ae) {
+         if (Be === Me) continue;
+         const ee = Ee.s[Be];
+         for (const Me of ee) ve.includes(Me) && Ae.push(Ke(Ee.t[Be].translationKey, Ee.t[Be].params))
```

#### 89. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1784-L1795` → after: `L3267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R3267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L3267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L3267) · [Before (L1784-L1795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1784-L1795)

```diff
-   38424: (xx, Hx, Ox) => {
-     function rx() {
-       return Ox(38432)
-     }
- 
-     function Kx() {
-       return Ox(38438)
-     }
- 
-     function hx(xx) {
-       return ["pl", "ru", "tr", "uk", "vi"].includes(xx)
-     }
+   10346: (ee, Me, Pe) => {
```

#### 90. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1797-L1800` → after: `L3269-L3305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R3269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L3269-L3305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L3269-L3305) · [Before (L1797-L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1797-L1800)

```diff
-       c: () => hx,
-       f: () => rx,
-       i: () => Kx
-     })
+       b: () => Ne
+     });
+     var Be = Pe(59),
+       fe = Pe(1585),
+       Ee = Pe(1456);
+     const Ne = (0, Be.forwardRef)((function(ee, Me) {
+       let {
+         icon: Pe,
+         title: Be,
+         sub: Ne,
+         expanded: Qe,
+         onClick: Fe
+       } = ee;
+       return (0, Ee.jsxs)("button", {
+         ref: Me,
+         type: "button",
+ ... (21 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1802` → after: `L3307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R3307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L3307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L3307) · [Before (L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1802)

```diff
-   43726: (xx, Hx, Ox) => {
+   10382: (ee, Me, Pe) => {
```

#### 92. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1804-L1806` → after: `L3309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R3309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L3309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L3309) · [Before (L1804-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1804-L1806)

```diff
-       c: () => qx,
-       g: () => Tx,
-       j: () => Cx
+       b: () => Ne
```

#### 93. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1808-L1822` → after: `L3311-L3313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R3311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L3311-L3313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L3311-L3313) · [Before (L1808-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1808-L1822)

```diff
-     var rx = Ox(43021),
-       Kx = Ox(43731),
-       hx = Ox(43772),
-       cx = Ox(43736),
-       Jx = Ox(40176),
-       tx = Ox(40179),
-       Sx = Ox(40188),
-       Dx = Ox(40192),
-       ox = Ox(39654),
-       ix = Ox(39610),
-       Xx = Ox(39612),
-       Ix = Ox(43742),
-       jx = Ox(39585),
-       Nx = Ox(39600),
-       Ax = Ox(39576);
+     var Be = Pe(1251),
+       fe = Pe.n(Be),
+       Ee = Pe(1456);
```

#### 94. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1824-L1828` → after: `L3315-L3366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R3315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L3315-L3366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L3315-L3366) · [Before (L1824-L1828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1824-L1828)

```diff
-     function fx(xx, Hx) {
-       return Object.assign((function(xx, Ox, rx, Kx) {
-         return Hx(this.featureState, xx, Ox, rx, Kx)
-       }), {
-         Go: xx
+     function Ne(ee) {
+       let {
+         label: Me,
+         value: Pe,
+         swatches: Be,
+         customLabel: Ne,
+         onChange: Qe
+       } = ee;
+       const Fe = !Be.some((ee => ee.colour === Pe));
+       return (0, Ee.jsxs)("div", {
+         className: "SettingBox SettingsColourRow",
+         children: [(0, Ee.jsx)("div", {
+           className: "SliderText",
+           children: Me
+         }), (0, Ee.jsxs)("div", {
+           className: "SettingsSwatches",
+ ... (36 more added lines; see GitHub link above)
```

#### 95. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1831-L1856` → after: `L3369-L3390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R3369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L3369-L3390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L3369-L3390) · [Before (L1831-L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1831-L1856)

```diff
- 
-     function Tx(xx) {
-       const Hx = class extends Ix.b {
-           constructor(Hx, Ox) {
-             const rx = (0, Nx.fb)(Hx),
-               Kx = rx && (0, Nx.A)(rx, xx.name);
-             for (var hx = arguments.length, cx = new Array(hx > 2 ? hx - 2 : 0), Jx = 2; Jx < hx; Jx++) cx[Jx - 2] = arguments[Jx];
-             super(Hx, xx.name, xx.priority, Kx ? Kx.defines : xx.defines(...cx), !1), this.featureState = void 0, this.featureState = Ox, this._pluginManager._addPlugin(this), this._enable(!0), (0, Nx.D)(this._material, xx, this.featureState, this._pluginDefineNames)
-           }
-           getClassName() {
-             return xx.className
-           }
-           isCompatible(xx) {
-             return xx === Ax.b.GLSL || xx === Ax.b.WGSL
-           }
-         },
- ... (10 more removed lines; see GitHub link above)
+   },
+   10117: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => Re,
+       f: () => Oe,
+       h: () => Ue,
+       i: () => ue,
+       j: () => Ze,
+       l: () => ke
+     });
+     var Be = Pe(1938),
+       fe = Pe(2041);
+     const Ee = ee => ee >= 56320 && ee <= 57343,
+       Ne = ee => ee >= 55296 && ee <= 56319,
+       Qe = (ee, Me) => Me >= 2 && Ee(ee.charCodeAt(Me - 1)) && Ne(ee.charCodeAt(Me - 2)) ? Me - 2 : Math.max(0, Me - 1),
+       Fe = (ee, Me) => {
+ ... (6 more added lines; see GitHub link above)
```

#### 96. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1858-L1867` → after: `L3392-L3397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R3392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L3392-L3397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L3392-L3397) · [Before (L1858-L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1858-L1867)

```diff
-       }
-       return Hx
-     }
-     class ax extends(Tx(Jx.b)) {}
-     var Px = Ox(42528),
-       zx = Ox(43747),
-       Wx = Ox(43754);
- 
-     function Yx(xx, Hx, Ox) {
-       return (0, Wx.c)(Ox, Hx.urls, (() => async function(xx, Hx, Ox) {
+       },
+       ge = ["text", "search", "url", "email", "tel", "password", "number"],
+       Ue = ee => !(!(0, fe.d)(ee) || ee.isContentEditable || ee.hasAttribute("data-pad-no-osk")) && (ee instanceof HTMLTextAreaElement || ee instanceof HTMLInputElement && ge.includes(ee.type)),
+       Ke = ee => null !== ee.selectionStart,
+       ke = ee => {
+         var Me, Pe;
```

#### 97. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1869-L1873` → after: `L3399-L3425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R3399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L3399-L3425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L3399-L3425) · [Before (L1869-L1873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1869-L1873)

```diff
-           width: rx
-         } = xx[0].getSize(), Kx = xx.map(((xx, Ox) => {
-           var Kx;
-           const hx = Math.round(xx.getSize().height / rx),
-             cx = null === Hx || void 0 === Hx ? void 0 : Hx[Ox];
+           value: Be
+         } = ee;
+         return {
+           value: Be,
+           start: null !== (Me = ee.selectionStart) && void 0 !== Me ? Me : Be.length,
+           end: null !== (Pe = ee.selectionEnd) && void 0 !== Pe ? Pe : Be.length
+         }
+       },
+       ie = (ee, Me, Pe) => {
+         if (ee.readOnly) return;
+         const fe = ee instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
+         Object.getOwnPropertyDescriptor(fe, "value").set.call(ee, Me.value), Ke(ee) && ee.setSelectionRange(Me.start, Me.end), (0, Be.h)(ee, new InputEvent("input", {
+           bubbles: !0,
+           inputType: Pe
+         }))
+       };
+ ... (11 more added lines; see GitHub link above)
```

#### 98. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1875-L1876` → after: `L3427-L3429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R3427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L3427-L3429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L3427-L3429) · [Before (L1875-L1876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1875-L1876)

```diff
-             pixels: cx && cx.byteLength === rx * rx * hx * 4 ? cx : null !== (Kx = Fx.get(xx.getInternalTexture())) && void 0 !== Kx ? Kx : xx._readPixelsSync(),
-             layers: hx
+             value: Be + Qe + fe,
+             start: Fe,
+             end: Fe
```

#### 99. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1878-L1882` → after: `L3431-L3435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R3431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L3431-L3435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L3431-L3435) · [Before (L1878-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1878-L1882)

```diff
-         })), hx = Math.min(Ox.rj().getCaps().texture2DArrayMaxLayerCount, 256), Jx = (0, Wx.b)(Kx, rx, hx).map((xx => {
-           let {
-             pixels: Hx,
-             layers: Kx
-           } = xx;
+         }(ke(ee), Me, ee.maxLength), "insertText")
+       },
+       Re = ee => {
+         me("delete") || ie(ee, (ee => {
+           const Me = ee.start === ee.end ? Qe(ee.value, ee.start) : ee.start;
```

#### 100. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1884-L1885` → after: `L3437-L3439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R3437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L3437-L3439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L3437-L3439) · [Before (L1884-L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1884-L1885)

```diff
-             atlas: new zx.d(Hx, rx, rx, Kx, Px.e.TEXTUREFORMAT_RGBA, Ox, !0, !1, cx.d.NEAREST_NEAREST_MIPLINEAR),
-             layers: Kx
+             value: ee.value.slice(0, Me) + ee.value.slice(ee.end),
+             start: Me,
+             end: Me
```

#### 101. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1887-L1967` → after: `L3441-L3449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R3441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L3441-L3449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L3441-L3449) · [Before (L1887-L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1887-L1967)

```diff
-         }));
-         return xx.forEach(((xx, Hx) => {
-           const rx = xx.getInternalTexture();
-           Fx.has(rx) || (! function(xx, Hx) {
-             const Ox = Hx.createRawTexture(new Uint8Array(4), 1, 1, Px.e.TEXTUREFORMAT_RGBA, !1, !1, cx.d.NEAREST_SAMPLINGMODE);
-             xx._hardwareTexture.release(), Hx.unbindAllTextures(), Ox._swapAndDie(xx, !1)
-           }(rx, Ox.rj()), Fx.set(rx, Kx[Hx].pixels))
-         })), Jx
-       }(xx, Hx.pixels, Ox)))
-     }
-     const Fx = new WeakMap;
-     var ux = Ox(40197);
-     class dx extends(Tx(tx.g)) {
-       constructor(xx, Hx) {
-         super(xx, Hx), this.loaded = new Set, this.mirrors = void 0, this.mirrors = Hx.textures.map((xx => xx.mirror)), Hx.useWebGL2 && !Hx.imagesPerAtlas.length && Hx.textureAtlases.splice(0, Hx.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((xx … [truncated]
-           xx.onLoadObservable.add((xx => {
- ... (65 more removed lines; see GitHub link above)
+         })(ke(ee)), "deleteContentBackward")
+       },
+       ue = (ee, Me) => {
+         if (!Ke(ee)) return;
+         const Pe = Fe(ke(ee), Me);
+         ee.setSelectionRange(Pe.start, Pe.end)
+       },
+       Ze = ee => {
+         Ke(ee) && 0 === ee.selectionStart && 0 === ee.selectionEnd && ee.setSelectionRange(ee.value.length, ee.value.length)
```

#### 102. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1969-L1980` → after: `L3451-L3454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R3451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L3451-L3454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L3451-L3454) · [Before (L1969-L1980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1969-L1980)

```diff
-     }
- 
-     function qx(xx, Hx) {
-       if (!(Hx instanceof rx.StandardMaterial) || Hx.specularTexture) return;
-       const {
-         r: Ox,
-         g: Kx,
-         b: hx
-       } = Hx.specularColor;
-       0 === Ox && 0 === Kx && 0 === hx && (xx.SPECULARTERM = !1)
-     }(0, Dx.c)({
-       disableUnusedSpecularTerm: qx
+   },
+   10287: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => Fe
```

#### 103. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1982-L2023` → after: `L3456-L3471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R3456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L3456-L3471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L3456-L3471) · [Before (L1982-L2023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L1982-L2023)

```diff
-     var Lx = Ox(39621),
-       Vx = Ox(39873);
-     const wx = new RegExp(`^#define ${Sx.e}\\s*$`, "m");
-     class Bx extends(Tx(Sx.m)) {
-       constructor(xx, Hx) {
-         super(xx, Hx), this.wI = !1, Hx.ditherOnlyWhileFading && (Vx.g.add(xx), this.prewarmDitherTwins(xx))
-       }
-       prewarmDitherTwins(xx) {
-         const Hx = new WeakSet;
-         xx.onEffectCreatedObservable.add((Ox => {
-           let {
-             effect: rx,
-             subMesh: Kx
-           } = Ox;
-           if (this.featureState.prewarmingDither || Hx.has(rx)) return;
-           Hx.add(rx);
- ... (26 more removed lines; see GitHub link above)
+     var Be = Pe(24),
+       fe = Pe(2516),
+       Ee = Pe(1605),
+       Ne = Pe(1646),
+       Qe = Pe(5197);
+     const Fe = async () => {
+       if ((0, Ne.j)()) {
+         if (!0 !== await Ee.NotificationProvider.showPromptPopup({
+             title: "controller:menusLeaveGameTitle",
+             confirmText: "controller:menusLeaveGameLeave",
+             cancelText: "controller:menusLeaveGameStay",
+             destructive: !0
+           }).getResult() || "inGame" !== Be.d.get("gameState")) return
+       }
+       const ee = await (0, Qe.c)();
+       "stay" !== ee && "inGame" === Be.d.get("gameState") && ("save" === ee && (0, Qe.k)(), (0, fe.g)())
```

#### 104. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2025-L2088` → after: `L3473-L3490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R3473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L3473-L3490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L3473-L3490) · [Before (L2025-L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L2025-L2088)

```diff
-     Cx(Jx.b, ax), Cx(tx.g, dx), Cx(Sx.m, Bx), Cx(Dx.g, Ux), Cx(ox.b, Zx), (0, ix.b)({
-       create: (xx, Hx) => {
-         const Ox = new rx.StandardMaterial(xx.name, Hx);
-         return (0, Lx.p)(xx, Ox), Ox.detailMap._pluginDefineNames
-       },
-       write: (xx, Hx, Ox) => {
-         (0, Lx.Z)(xx.mirror, Hx, Ox)
-       },
-       addFeature: (xx, Hx, Ox) => {
-         const rx = gx.get(Hx.feature);
-         if (!rx) throw new Error(`${Hx.feature.name} has no plugin class (registerPluginClass)`);
-         new rx(xx.mirror, Hx.state, ...Ox)
-       },
-       texture: (xx, Hx, Ox) => {
-         let {
-           url: rx,
- ... (48 more removed lines; see GitHub link above)
+   },
+   10294: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => Fe,
+       e: () => Ee,
+       g: () => Ne,
+       h: () => fe,
+       j: () => Qe
+     });
+     var Be = Pe(2298);
+     const fe = "controllerPadShopOpen",
+       Ee = ee => Be.i.includes(ee),
+       Ne = ee => Object.values(ee).some((ee => !1 !== ee.canBuy && !ee.isRewardedAd)),
+       Qe = (ee, Me, Pe) => {
+         var Be, fe, Ne, Qe;
+         const Fe = ee.filter((ee => !Ee(ee))),
+ ... (2 more added lines; see GitHub link above)
```

#### 105. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2090-L2107` → after: `L3492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R3492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L3492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L3492) · [Before (L2090-L2107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L2090-L2107)

```diff
-       canvas: (xx, Hx, Ox) => {
-         let {
-           width: rx,
-           height: Kx,
-           mipmaps: Jx,
-           samplingMode: tx,
-           hasAlpha: Sx = !1,
-           wrap: Dx = cx.d.CLAMP_ADDRESSMODE
-         } = Ox;
-         const ox = new hx.e(Hx, {
-           width: rx,
-           height: Kx
-         }, xx, Jx, tx);
-         ox.hasAlpha = Sx, ox.wrapU = Dx, ox.wrapV = Dx;
-         const ix = (0, Lx.B)(ox);
-         return (0, Lx.E)(ix, ox), ix
- ... (2 more removed lines; see GitHub link above)
+       Fe = ee => ee.userInput || ee.isRewardedAd || "boolean" === typeof ee.isSelected ? null : JSON.stringify([ee.image, ee.cost, ee.currency, ee.amount, ee.customTitle, ee.buyButtonText, ee.description, ee.canBuy])
```

#### 106. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2109` → after: `L3494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R3494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L3494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L3494) · [Before (L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L2109)

```diff
-   43767: (xx, Hx, Ox) => {
+   10318: (ee, Me, Pe) => {
```

#### 107. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2112-L2113` → after: `L3497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R3497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L3497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L3497) · [Before (L2112-L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L2112-L2113)

```diff
-       f: () => ox,
-       h: () => ix
+       f: () => Ue
```

#### 108. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2115-L2245` → after: `L3499-L3511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R3499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L3499-L3511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L3499-L3511) · [Before (L2115-L2245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L2115-L2245)

```diff
-     var rx = Ox(43756),
-       Kx = Ox(42811),
-       hx = Ox(43059),
-       cx = Ox(43170),
-       Jx = Ox(43763),
-       tx = Ox(43165),
-       Sx = Ox(39739);
-     class Dx extends cx.d {
-       constructor() {
-         super(...arguments), this.model = null, this.onGeometryUpdated = (xx, Hx) => {
-           this.releaseUnlessInstanced(Hx)
-         }, this.onLinked = null
-       }
-       link(xx) {
-         var Hx;
-         (0, Sx.n)(xx), this.model = xx, null === (Hx = this.onLinked) || void 0 === Hx || Hx.call(this, xx)
- ... (115 more removed lines; see GitHub link above)
+     var Be = Pe(59),
+       fe = Pe(1697),
+       Ee = Pe(2359),
+       Ne = Pe(1661),
+       Qe = Pe(1690),
+       Fe = Pe(1456);
+     const ge = () => {
+         const ee = (0, Ne.u)();
+         if ((0, Be.useEffect)((() => {
+             (0, Ne.k)()
+           }), []), !ee) return null;
+         const {
+           ControllerCategory: Me
```

#### 109. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2247-L2275` → after: `L3513-L3514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R3513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L3513-L3514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L3513-L3514) · [Before (L2247-L2275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L2247-L2275)

```diff
-       return Object.assign(new tx.d, {
-         positions: hx,
-         normals: cx,
-         uvs: Sx,
-         indices: Dx
-       }).applyToMesh(Kx, rx), Kx
-     }
-   },
-   43754: (xx, Hx, Ox) => {
-     function rx(xx, Hx, Ox) {
-       const rx = Hx * Hx * 4,
-         Kx = xx[0].layers,
-         hx = Kx * (xx.length - 1) + xx[xx.length - 1].layers,
-         cx = new Uint8Array(hx * rx);
-       xx.forEach(((Hx, Ox) => {
-         const hx = Ox + 1 < xx.length ? Math.min(Hx.layers, Kx) : Hx.layers;
- ... (13 more removed lines; see GitHub link above)
+         return (0, Fe.jsx)(Qe.b, {
+           children: (0, Fe.jsx)(Me, {})
```

#### 110. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2278-L2279` → after: `L3523-L3524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R3523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L3523-L3524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L3523-L3524) · [Before (L2278-L2279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L2278-L2279)

```diff
-       return tx
-     }
+   },
+   10108: (ee, Me, Pe) => {
```

#### 111. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2282` → after: `L3533-L3541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R3533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L3533-L3541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L3533-L3541) · [Before (L2282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L2282)

```diff
-       c: () => hx
+       c: () => ve,
+       f: () => re,
+       i: () => Se,
+       k: () => de,
+       o: () => me,
+       q: () => ke,
+       u: () => ie,
+       v: () => be,
+       y: () => ge
```

#### 112. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2284-L2307` → after: `L3543-L3666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R3543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L3543-L3666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/180.js#L3543-L3666) · [Before (L2284-L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/180.js#L2284-L2307)

```diff
-     const Kx = new WeakMap;
- 
-     function hx(xx, Hx, Ox) {
-       var rx, hx;
-       const cx = null !== (rx = Kx.get(xx)) && void 0 !== rx ? rx : new Map;
-       Kx.set(xx, cx);
-       const Jx = null !== (hx = cx.get(Hx[0])) && void 0 !== hx ? hx : [];
-       cx.set(Hx[0], Jx);
-       const tx = Jx.find((xx => xx.urls.length === Hx.length && xx.urls.every(((xx, Ox) => xx === Hx[Ox]))));
-       if (tx) return tx.built;
-       const Sx = {
-         urls: [...Hx],
-         built: Ox()
-       };
-       return Jx.push(Sx), Sx.built.catch((() => {
-         Jx.splice(Jx.indexOf(Sx), 1)
- ... (8 more removed lines; see GitHub link above)
+     var Be = Pe(26),
+       fe = Pe(1938),
+       Ee = Pe(10115),
+       Ne = Pe(10117),
+       Qe = Pe(3465);
+     const Fe = ee => (0, Ne.h)(ee),
+       ge = ee => {
+         const Me = ee.getBoundingClientRect();
+         return {
+           x: Me.left + Me.width / 2,
+           y: Me.top + Me.height / 2
+         }
+       },
+       Ue = (ee, Me, Pe) => ({
+         bubbles: !0,
+         cancelable: !0,
+ ... (108 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/181.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/181.js` (69 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8)

#### 1. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L4)

```diff
-   43712: (xx, Hx, Ox) => {
+   10371: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L8-L10` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L7) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L8-L10)

```diff
-       f: () => ox,
-       g: () => Dx,
-       k: () => ix
+       g: () => ye
```

#### 3. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L12-L21` → after: `L9-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L9-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L9-L32) · [Before (L12-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L12-L21)

```diff
-     var rx = Ox(1399),
-       Kx = Ox(3316),
-       hx = Ox(39515),
-       cx = Ox(39892);
-     class Jx {
-       constructor(xx, Hx) {
-         this.pose = xx, this.nodes = void 0, this.nodes = xx.boneNames.map((xx => Hx.get(xx)))
-       }
-       write(xx) {
-         this.pose.pose(xx), (0, cx.q)(this.pose, this.nodes)
+     var Be = Pe(59),
+       fe = Pe(26),
+       Ee = Pe(3645),
+       Ne = Pe(4857),
+       Qe = Pe(10378);
+     const Fe = 6,
+       ge = 4,
+       Ue = ["HudMove-inventory", "HudLocked-inventory"];
+ 
+     function Ke(ee) {
+       let {
+         left: Me,
+         right: Pe,
+         height: Be,
+         rowTop: fe,
+         besideBottom: Ee,
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L31-L32` → after: `L39-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L39-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L39-L42) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L31-L32)

```diff
-         keepTransforms: Kx,
-         backFaceCulling: cx
+         start: Me,
+         end: Pe,
+         width: Be,
+         zoneRight: fe
```

#### 5. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L34-L44` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L44-L45) · [Before (L34-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L34-L44)

```diff
-       const Jx = await (0, hx.q)(Hx, xx),
-         Sx = (0, hx.i)(null !== Ox && void 0 !== Ox ? Ox : Hx, xx, void 0, cx);
-       (0, hx.s)(Jx, Sx, {
-         keepTransforms: Kx,
-         backFaceCulling: cx,
-         onProcessedMesh: Hx => {
-           xx.Khx(Hx, !1), Hx.isVisible = !1
-         }
-       });
-       for (const hx of Jx.rootNodes) tx(hx);
-       return Jx
+       const Ee = Math.max(0, Math.floor(Pe - Me - Be));
+       return null === fe ? 0 : Math.min(Ee, Math.max(0, Math.ceil(fe + Fe - Me)))
```

#### 6. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L47-L48` → after: `L48-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L48-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L48-L54) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L47-L48)

```diff
-     function Dx(xx, Hx) {
-       for (const Ox of [xx, ...xx.getChildMeshes()]) "isVisible" in Ox && (Ox.isVisible = Hx)
+     function ie(ee) {
+       var Me;
+       const Pe = ee.querySelector(".JoystickZone"),
+         Be = null === Pe || void 0 === Pe ? void 0 : Pe.getBoundingClientRect();
+       if (!Pe || !Be || 0 === Be.width) return null;
+       const fe = null === (Me = Pe.parentElement) || void 0 === Me ? void 0 : Me.getBoundingClientRect();
+       return fe && fe.width > 0 ? Math.min(Be.right, fe.left + fe.width * de) : Be.right
```

#### 7. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L52-L54` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L59) · [Before (L52-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L52-L54)

```diff
-       const Hx = new Map;
-       for (const Ox of xx.getNodes()) Hx.set(Ox.name, Ox);
-       return Hx
+       return Array.from(ee.children).filter((ee => !ee.classList.contains("HotBarRow")))
```

#### 8. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L57-L58` → after: `L62-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L62-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L62-L73) · [Before (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L57-L58)

```diff
-     function ix(xx, Hx, Ox, rx) {
-       Dx(xx, !0), (0, hx.u)(xx, Hx.overlayColour), Ox.attachTransformNode(xx, rx, Ox.getNamedNode(rx, Hx.destNode))
+     function Oe(ee) {
+       return function(ee) {
+         const Me = [],
+           Pe = (ee, Be) => {
+             const fe = ee.getBoundingClientRect();
+             if (fe.width > 0 && fe.height > 0) Me.push(ee);
+             else if (Be < 2)
+               for (const Me of Array.from(ee.children)) Pe(Me, Be + 1)
+           };
+         for (const Be of ee) Pe(Be, 0);
+         return Me
+       }(me(ee).flatMap((ee => ee.classList.contains("AuraBarWrapper") ? [] : ee.classList.contains("BottomScreenStatBarList") ? Array.from(ee.children) : [ee]))).filter((ee => !ee.matches(Re)))
```

#### 9. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L60-L124` → after: `L75-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L75-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L75-L87) · [Before (L60-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L60-L124)

```diff
-     class Xx {
-       constructor(xx, Hx, Ox) {
-         this.oN = xx, this.thinInstMgr = Hx, this.KV = Ox, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
-       }
-       loadModel(xx, Hx, Ox) {
-         const rx = (0, hx.m)(xx, Hx);
-         return rx in this.modelCache || (this.modelCache[rx] = (async () => {
-           try {
-             const rx = ox(await Sx(this.oN, xx, Hx, {
-                 keepTransforms: void 0 !== Ox,
-                 backFaceCulling: !1
-               })),
-               Kx = void 0 === Ox ? null : (0, cx.k)(Ox, (xx => {
-                 const Hx = rx.get(xx);
-                 return Hx ? (0, cx.j)(Hx) : null
-               }));
- ... (49 more removed lines; see GitHub link above)
+     const Re = "[data-over-keys]",
+       ue = 8;
+ 
+     function Ze(ee, Me, Pe) {
+       const Be = (ee.top + ee.bottom) / 2;
+       let fe = ee.bottom;
+       for (let Ne = 0; Ne <= Me.length; Ne++) {
+         const Pe = fe - (ee.bottom - ee.top),
+           Ee = Me.filter((Me => Me.left < ee.right && Me.right > ee.left && Me.top < fe + ue && Me.bottom > Pe));
+         if (0 === Ee.length) break;
+         const Ne = Ee.reduce(((ee, Me) => Me.top < ee.top ? Me : ee));
+         if (Ne.top < Be && Ne.bottom < ee.bottom) return 0;
+         fe = Ne.top - ue
```

#### 10. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L155-L181` → after: `L94-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L94-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L94-L96) · [Before (L155-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L155-L181)

```diff
-       const Ox = function(xx) {
-         return xx.flatMap((xx => {
-           var Hx;
-           let [Ox, rx] = xx;
-           const Kx = void 0 === rx || null === (Hx = (0, ax.f)(Ox, rx)) || void 0 === Hx ? void 0 : Hx.attachments;
-           return null !== Kx && void 0 !== Kx ? Kx : []
-         }))
-       }(Hx).map((Hx => function(xx, Hx) {
-         let {
-           modelGlb: Ox,
-           texture: rx,
-           animation: Kx
-         } = Hx;
-         const hx = void 0 !== Kx,
-           cx = `${(0,Ax.m)(Ox,rx)}|${hx}`;
-         let Jx = Px.get(cx);
- ... (11 more removed lines; see GitHub link above)
+       var Pe;
+       const Be = null === (Pe = ee.querySelector(":scope > .AuraBarWrapper")) || void 0 === Pe ? void 0 : Pe.getBoundingClientRect();
+       return (Be && Be.height > 0 ? Be.top : Me) - ge
```

#### 11. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L183-L195` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L98) · [Before (L183-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L183-L195)

```diff
-     var Wx = Ox(40497),
-       Yx = Ox(40474),
-       Fx = Ox(40133),
-       ux = Ox(39983);
-     Ox(43719), Ox(43233), Ox(43721);
-     const dx = 22,
-       Gx = 13,
-       bx = Math.PI - Math.PI / 16,
-       Mx = 6,
-       Qx = Math.PI / 4;
-     let mx = null;
-     const sx = {},
-       nx = new Map;
+     const re = ".BottomScreenMessage, [data-passing-over-row]";
```

#### 12. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L197-L202` → after: `L100-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L100-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L100-L114) · [Before (L197-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L197-L202)

```diff
-     function lx() {
-       if (null !== mx) return mx;
-       const xx = document.createElement("canvas");
-       xx.classList.add("MobPreviewCanvas");
-       const Hx = new rx.e(xx, !0, {
-         preserveDrawingBuffer: !0
+     function Ie(ee, Me, Pe, Be, fe) {
+       const Ee = ee => ee.map((ee => ee.getBoundingClientRect())),
+         Ne = Ke({
+           ...Pe,
+           obstacles: Ee(Pe.obstacles.filter((ee => !ee.matches(re))))
+         }),
+         Qe = Me.ownerDocument.defaultView,
+         Fe = `${null===Qe||void 0===Qe?void 0:Qe.innerWidth}x${null===Qe||void 0===Qe?void 0:Qe.innerHeight}:${Be}:${Math.round(Pe.rowTop)}`,
+         ge = ee.get(Me),
+         Ue = (null === ge || void 0 === ge ? void 0 : ge.at) === Fe ? (ke = ge.rise, ie = Ne, null === ke ? ie : null === ie ? ke : Math.max(ke, ie)) : Ne;
+       var ke, ie;
+       const de = Ke({
+         ...Pe,
+         besideBottom: null === Ue ? Pe.besideBottom : Pe.rowTop - Ue,
+         obstacles: Ee(Pe.obstacles)
```

#### 13. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L204-L231` → after: `L116-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L116-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L116-L119) · [Before (L204-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L204-L231)

```diff
-       Hx.hhx = (0, fx.f)().yo.engine.hhx;
-       const Ox = new Kx.c(Hx);
-       Ox.clearColor = new cx.e(0, 0, 0, 0), Ox.ambientColor = new cx.Color3(1, 1, 1);
-       const Sx = new hx.d("AA", Math.PI / 2, Math.PI / 2, dx, Jx.hj.Zero(), Ox),
-         Dx = new tx.e("light", new Jx.hj(-.1, 1, -.3), Ox);
-       return Dx.diffuse = new cx.Color3(1, 1, 1), Dx.specular = new cx.Color3(1, 1, 1), Dx.groundColor = new cx.Color3(.5, .5, .5), mx = {
-         engine: Hx,
-         oN: Ox,
-         canvas: xx,
-         camera: Sx
-       }, mx
-     }
- 
-     function ex(xx) {
-       return sx[xx] ??= (0, Nx.x)(xx, lx().oN, !0).catch((Hx => {
-         throw delete sx[xx], Hx
- ... (12 more removed lines; see GitHub link above)
+       return fe && ee.set(Me, {
+         at: Fe,
+         rise: Ue
+       }), null !== de && void 0 !== de ? de : Ue
```

#### 14. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L234-L305` → after: `L122-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L122-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L122-L126) · [Before (L234-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L234-L305)

```diff
-     function Rx(xx) {
-       var Hx, Ox, rx;
-       let {
-         mobType: Kx,
-         variation: hx,
-         animation: cx
-       } = xx, tx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, ax = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const Px = null !== (Hx = null === tx || void 0 === tx ? void 0 : tx.size) && void 0 !== Hx ? Hx : 1,
-         dx = null !== (Ox = null === tx || void 0 === tx ? void 0 : tx.cosmetics) && void 0 !== Ox ? Ox : [],
-         Mx = null !== (rx = null === tx || void 0 === tx ? void 0 : tx.jF) && void 0 !== rx ? rx : null;
-       let Qx = !1,
-         mx = null,
-         sx = null;
-       const {
-         engine: nx,
-         oN: Rx
- ... (56 more removed lines; see GitHub link above)
+     function De(ee, Me, Pe, Be) {
+       var fe;
+       return (null === Me || void 0 === Me ? void 0 : Me.shift) !== Pe.shift && ee.style.setProperty(Be.shift, `${Pe.shift}px`), (null === Me || void 0 === Me ? void 0 : Me.rise) !== Pe.rise && function(ee, Me, Pe, Be) {
+         ee.classList.toggle(Me, null !== Be), null === Be ? ee.style.removeProperty(Pe) : ee.style.setProperty(Pe, `${Be}px`)
+       }(ee, Be.riseClass, Be.rise, Pe.rise), (null !== (fe = null === Me || void 0 === Me ? void 0 : Me.shift) && void 0 !== fe ? fe : 0) !== Pe.shift
```

#### 15. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L309-L313` → after: `L135-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L135-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L135-L143) · [Before (L309-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L309-L313)

```diff
-       return Rx({
-         mobType: "NPC",
-         variation: null,
-         animation: xx.animation
-       }, xx, Hx)
+       const Pe = ee.getBoundingClientRect();
+       if (0 === Pe.width) return null;
+       const Be = [Pe, ...Array.from(ee.children).filter((ee => !(ee => Me.contains(ee.classList.contains("ShopKey") ? "HudMove-shop" : "HudMove-bag"))(ee))).map((ee => ee.getBoundingClientRect())).filter((ee => ee.width > 0))];
+       return {
+         left: Math.min(...Be.map((ee => ee.left))),
+         top: Math.min(...Be.map((ee => ee.top))),
+         right: Math.max(...Be.map((ee => ee.right))),
+         bottom: Math.max(...Be.map((ee => ee.bottom)))
+       }
```

#### 16. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L317-L335` → after: `L147-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L147-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L147-L159) · [Before (L317-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L317-L335)

```diff
-       let {
-         mobType: Hx,
-         variation: Ox,
-         metaInfo: rx,
-         tamed: Kx
-       } = xx, hx = !1, cx = null, Jx = 0;
-       const tx = (0, fx.f)(),
-         Sx = tx.yo.rV,
-         Dx = xx => {
-           Jx += Qx * (xx / 1e3) % (2 * Math.PI), Sx.setRotationEulerY(cx, Jx)
-         };
-       return ex(Hx).then((xx => {
-         if (hx) return;
-         cx = (0, Nx.m)(Hx, Mx, !0, !0), Sx.setPosition(cx, 0, -Mx, 0), xx.meshApi.updateVariation(cx, Hx, Ox);
-         const Jx = {
-           wool: "Sheared" !== rx,
- ... (3 more removed lines; see GitHub link above)
+       var Me, Pe, Be;
+       const fe = ee.documentElement.classList;
+       if (!fe.contains("TouchHotbar") || !fe.contains("TouchHotbarKeysAbove") || Ue.some((ee => fe.contains(ee))) || !1 !== (null === (Me = ee.defaultView) || void 0 === Me || null === (Pe = Me.matchMedia) || void 0 === Pe ? void 0 : Pe.call(Me, ae).matches)) return !1;
+       const Ee = ee.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
+         Ne = null === Ee || void 0 === Ee ? void 0 : Ee.closest(".BottomMiddleElements"),
+         Qe = null === Ee || void 0 === Ee ? void 0 : Ee.parentElement,
+         Fe = null === Qe || void 0 === Qe ? void 0 : Qe.querySelector(".HotBarGameItemsContainer");
+       if (!Ee || !Ne || !Qe || !Fe || Ne.classList.contains("TouchInventoryOpen") || Ee.querySelector("[data-pressing]")) return !1;
+       const ge = oe(Ee, fe),
+         Ke = ne.get(Ne),
+         de = {
+           shift: 0,
+           rise: null
```

#### 17. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L337-L357` → after: `L161-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L161-L162) · [Before (L337-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L337-L357)

```diff
-         for (const [Hx, Ox] of Object.entries(Jx)) Sx.hasGroup(cx, Hx) && xx.meshApi.setMeshGroupVisibility(cx, Hx, Ox);
-         Sx.set(cx, "aOpacity", 1), tx.on("renderTickBegin", Dx)
-       })).catch((xx => {
-         console.error(`Pet preview: could not load ${Hx}`, xx)
-       })), () => {
-         hx = !0, tx.off("renderTickBegin", Dx), null !== cx && Sx.delete(cx)
-       }
-     }
-     class Lx {
-       constructor(xx, Hx) {
-         this.place = Hx, this.remove = null;
-         const {
-           engine: Ox,
-           oN: rx,
-           canvas: Kx
-         } = lx();
- ... (5 more removed lines; see GitHub link above)
+       let me = 0;
+       if (ge) {
```

#### 18. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L359-L417` → after: `L164-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L164-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L164-L191) · [Before (L359-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L359-L417)

```diff
-         null === (Hx = this.remove) || void 0 === Hx || Hx.call(this), this.remove = this.place(xx)
-       }
-       resize(xx, Hx) {
-         const {
-           engine: Ox,
-           canvas: rx
-         } = lx();
-         rx.width = xx, rx.height = Hx, Ox.resize()
-       }
-       close() {
-         var xx;
-         lx().engine.stopRenderLoop(), null === (xx = this.remove) || void 0 === xx || xx.call(this), this.remove = null
-       }
-     }
-     class Vx {
-       constructor(xx) {
- ... (43 more removed lines; see GitHub link above)
+         const Me = Fe.getBoundingClientRect(),
+           Pe = ge.right - ge.left,
+           Be = ge.bottom - ge.top;
+         de.shift = ke({
+           start: Me.left,
+           end: Me.right,
+           width: Pe,
+           zoneRight: ie(ee)
+         });
+         const Ee = Qe.getBoundingClientRect().top,
+           Ue = Se(Ne, Ee),
+           ue = Oe(Ne).filter((ee => !ee.classList.contains("BottomScreenMessage"))),
+           Ze = (null !== (Re = null === Ke || void 0 === Ke ? void 0 : Ke.shift) && void 0 !== Re ? Re : 0) === de.shift,
+           re = (ee, fe) => {
+             const Qe = Me.left + fe;
+             return Ie(ee, Ne, {
+ ... (12 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L422` → after: `L203-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L203-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L203-L223) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L422)

```diff
-       return new Lx(xx, Rx)
+       Ge(ee) && Ge(ee),
+         function(ee) {
+           we(ee) && we(ee)
+         }(ee),
+         function(ee) {
+           const Me = ee.querySelector(".BottomMiddleElements"),
+             Pe = Me ? Array.from(Me.querySelectorAll(Re)) : [];
+           if (0 === Pe.length || ee.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
+           const Be = Array.from(ee.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(Qe.e).filter((ee => null !== ee));
+           for (const fe of Pe) {
+             const ee = fe.getBoundingClientRect(),
+               Me = parseFloat(fe.style.getPropertyValue("--over-keys-lift")) || 0,
+               Pe = ee.width > 0 ? Ze({
+                 left: ee.left,
+                 top: ee.top + Me,
+                 right: ee.right,
+ ... (5 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L426` → after: `L227-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L227-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L227-L262) · [Before (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L426)

```diff
-       return new Vx(xx)
+       var Me, Pe, Be;
+       const fe = ee.documentElement.classList;
+       if (!fe.contains("TouchHotbar") || fe.contains("TouchHotbarKeysAbove") || Ue.some((ee => fe.contains(ee))) || null === (Me = ee.defaultView) || void 0 === Me || null === (Pe = Me.matchMedia) || void 0 === Pe || !Pe.call(Me, Ve).matches) return !1;
+       const Ee = ee.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
+         Ne = null === Ee || void 0 === Ee ? void 0 : Ee.parentElement,
+         Qe = null === Ee || void 0 === Ee ? void 0 : Ee.closest(".BottomMiddleElements"),
+         Fe = null === Qe || void 0 === Qe ? void 0 : Qe.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
+       if (!Ee || !Ne || !Qe || !Fe || Qe.classList.contains("TouchInventoryOpen")) return !1;
+       const ge = Ee.getBoundingClientRect();
+       if (0 === ge.width) return !1;
+       const Ke = Fe.getBoundingClientRect(),
+         de = Ne.getBoundingClientRect().top,
+         me = ke({
+           start: Ke.left,
+           end: Ke.right,
+           width: ge.width,
+ ... (20 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L429-L430` → after: `L266-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L266-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L266-L312) · [Before (L429-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L429-L430)

```diff
-     function Zx(xx) {
-       return new Lx(xx, qx)
+     function ye(ee, Me, Pe) {
+       (0, Be.useLayoutEffect)((() => {
+         var Me;
+         const Be = null === (Me = ee.current) || void 0 === Me ? void 0 : Me.closest(".BottomMiddleElements");
+         if (!Be || Pe) return;
+         const Qe = new ResizeObserver((() => {
+             Ke(!1)
+           })),
+           Fe = () => {
+             Qe.disconnect();
+             const ee = document.querySelector(".JoystickZone");
+             for (const Me of [ee, Be, Be.querySelector(".HotBarGameItemsContainer"), ...Oe(Be), ...Be.querySelectorAll(Re)]) Me && Qe.observe(Me)
+           };
+         let ge = null,
+           Ue = !1;
+         const Ke = ee => {
+ ... (31 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L433` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L315) · [Before (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L433)

```diff
-   41178: (xx, Hx, Ox) => {
+   10378: (ee, Me, Pe) => {
```

#### 23. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L435` → after: `L317-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L317-L318) · [Before (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L435)

```diff
-       b: () => ix
+       e: () => Ke,
+       h: () => me
```

#### 24. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L437-L441` → after: `L320-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L320-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L320-L326) · [Before (L437-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L437-L441)

```diff
-     var rx = Ox(39569),
-       Kx = Ox(39682),
-       hx = Ox(39663),
-       cx = Ox(39585),
-       Jx = Ox(39576);
+     var Be = Pe(59),
+       fe = Pe(26),
+       Ee = Pe(10352),
+       Ne = Pe(3645),
+       Qe = Pe(10365),
+       Fe = Pe(10361),
+       ge = Pe(4857);
```

#### 25. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L444-L454` → after: `L329-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L329-L330) · [Before (L444-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L444-L454)

```diff
-       return `\n\t\t\t\t${(0,Jx.v)(xx,"mat2","rotate",[{name:"ang",type:"float"}],`\
-       n\ t\ t\ t\ t\ t$ {
-         (0, Jx.C)(xx, "float", "s", "sin(ang)")
-       }\
-       n\ t\ t\ t\ t\ t$ {
-         (0, Jx.C)(xx, "float", "c", "cos(ang)")
-       }\
-       n\ t\ t\ t\ t\ treturn $ {
-         (0, Jx.l)(xx, "mat2", "c", "s", "-s", "c")
-       };\
-       n\ t\ t\ t\ t`)}\n\t\t\t`
+       const Me = ee.getBoundingClientRect();
+       return Me.width > 0 && Me.height > 0 ? (0, Ee.j)(Me) : null
```

#### 26. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L457-L461` → after: `L333-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L333-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L333-L336) · [Before (L457-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L457-L461)

```diff
-     function Sx(xx, Hx) {
-       let Ox = (0, Jx.Ab)(xx, "skele" + (Hx - 1));
-       for (let Kx = Hx - 2; Kx >= 0; Kx--) Ox = (0, Jx.pb)(xx, `boneIdx == ${Kx}`, (0, Jx.Ab)(xx, `skele${Kx}`), Ox);
-       const rx = "bone.yz + rotate(bone.x) * pivot - pivot";
-       return `\n\t\t\t\t${(0,Jx.C)(xx,"int","boneIdx",(0,Jx.tb)(xx,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,Jx.C)(xx,"vec3","bone",Ox)}\n\t\t\t\t${(0,Jx.C)(xx,"vec2","pivot",(0,Jx.l)(xx,"vec2","0.0",`${(0,Jx.Gb)(xx,"position")}.z`))}\n\t\t\t\t${(0,Jx.ab)(xx)?`posit … [truncated]
+     function Ke(ee) {
+       const Me = ee.ownerDocument.documentElement.classList,
+         Pe = ee.classList.contains("ShopKey") ? "HudHide-shop" : ee.classList.contains("BagKey") ? "HudHide-bag" : null;
+       return null !== Pe && (Me.contains(Pe) || Me.contains("HudHide-inventory")) ? null : Ue(ee)
```

#### 27. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L465` → after: `L340-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L340-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L340-L352) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L465)

```diff
-       return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,Jx.l)(xx,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
+       const Me = Ue(ee),
+         Pe = ee.firstElementChild;
+       if (null === Me) return null;
+       const {
+         x: Be,
+         y: fe
+       } = (0, Ee.e)(Me), Ne = Pe.offsetWidth / 2, Qe = Pe.offsetHeight / 2;
+       return {
+         left: Be - Ne,
+         top: fe - Qe,
+         right: Be + Ne,
+         bottom: fe + Qe
+       }
```

#### 28. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L467-L505` → after: `L354-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L354-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L354-L361) · [Before (L467-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L467-L505)

```diff
-     const ox = {
-         x: 0,
-         y: 0,
-         z: 0,
-         zo(xx, Hx) {
-           return this.x = xx[Hx], this.y = xx[Hx + 1], this.z = xx[Hx + 2], this
-         }
-       },
-       ix = {
-         name: "Cape",
-         className: "CapeMaterialPlugin",
-         priority: 200,
-         defines: (xx, Hx) => ({
-           ...(0, rx.d)("CAPE"),
-           BLOXD_CAPE_BONES: `${xx}`,
-           BLOXD_CAPE_MAX_Y: (0, Kx.vb)(Hx)
- ... (23 more removed lines; see GitHub link above)
+     const ie = `.TouchInventoryKey, .TouchSprintKey, ${Ne.d}`;
+ 
+     function de(ee, Me) {
+       const Pe = Me.map((Me => {
+         const Pe = ee.ownerDocument.createElement("div");
+         return Pe.className = `TouchSlotProbe TouchSlot${Me}`, {
+           slot: Me,
+           probe: Pe
```

#### 29. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L507-L544` → after: `L363-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L363-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L363-L375) · [Before (L507-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L507-L544)

```diff
-       };
-     (0, cx.r)(ix)
-   },
-   41076: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => Dx,
-       f: () => ox
-     });
-     var rx = Ox(39569),
-       Kx = Ox(39663),
-       hx = Ox(39576),
-       cx = Ox(39585);
-     const Jx = "bloxdTextLodBias",
-       tx = [{
-         name: Jx,
-         type: "float"
- ... (22 more removed lines; see GitHub link above)
+       }));
+       ee.append(...Pe.map((ee => {
+         let {
+           probe: Me
+         } = ee;
+         return Me
+       })));
+       try {
+         const Be = Pe.map((ee => {
+           let {
+             slot: Me,
+             probe: Pe
+           } = ee;
```

#### 30. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L546-L547` → after: `L377-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L377-L378) · [Before (L546-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L546-L547)

```diff
-             CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${Ox} {\n\t\t\t\t\t${(0,hx.C)(Hx,"vec4","texel",rx)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,hx … [truncated]
-             [(0, hx.D)(Hx)]: `baseColor = ${cx};`
+             slot: Me,
+             face: Ue(Pe)
```

#### 31. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L549-L575` → after: `L380-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L380-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L380-L411) · [Before (L549-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L549-L575)

```diff
-         }
-       };
-     (0, cx.r)(ox)
-   },
-   43721: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       CapeMaterialPlugin: () => ax,
-       HueTintMaterialPlugin: () => Px,
-       LifeformMaterialPlugin: () => zx,
-       OverlayMaterialPlugin: () => Wx
-     });
-     var rx = Ox(43726),
-       Kx = Ox(40366);
-     class hx extends((0, rx.g)(Kx.e)) {}(0, rx.j)(Kx.e, hx);
-     var cx = Ox(39676);
-     class Jx extends((0, rx.g)(cx.e)) {}(0, rx.j)(cx.e, Jx);
- ... (11 more removed lines; see GitHub link above)
+         }));
+         if (Be.every((ee => {
+             let {
+               face: Me
+             } = ee;
+             return null === Me
+           }))) return null;
+         const fe = [...ee.querySelectorAll(":scope > .TouchKeyHit")].filter((ee => ee.classList.contains("BoostKey") || !Me.some((Me => ee.classList.contains(`TouchSlot${Me}`))))).map(ke),
+           Ne = [...ee.ownerDocument.querySelectorAll(ie)].map(Ke);
+         return function(ee, Me) {
+           const Pe = [...Me],
+             Be = [],
+             fe = [];
+           for (const {
+               face: Qe,
+               slot: ge
+ ... (16 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L577-L590` → after: `L413-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L413-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L413-L438) · [Before (L577-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L577-L590)

```diff
-     }(0, rx.j)(ix.i, Xx), (0, ix.k)({
-       disableUnusedSpecularTerm: rx.c,
-       isLightingDisabled: xx => xx instanceof ox.StandardMaterial && xx.disableLighting
-     });
-     var Ix = Ox(41076);
-     class jx extends((0, rx.g)(Ix.f)) {}(0, rx.j)(Ix.f, jx);
-     var Nx = Ox(41178),
-       Ax = Ox(39560),
-       fx = Ox(40478),
-       Tx = Ox(39686);
-     class ax extends((0, rx.g)(Nx.b)) {}(0, rx.j)(Nx.b, ax);
-     class Px extends((0, rx.g)(Ax.c)) {}(0, rx.j)(Ax.c, Px);
-     class zx extends((0, rx.g)(fx.p)) {}(0, rx.j)(fx.p, zx);
-     class Wx extends((0, rx.g)(Tx.e)) {}(0, rx.j)(Tx.e, Wx)
+     }
+ 
+     function me(ee, Me) {
+       const [Pe, Ee] = (0, Be.useState)((() => (0, Qe.k)(ee)));
+       return (0, Be.useLayoutEffect)((() => {
+         var Pe;
+         const Be = Me.current;
+         if (!Be) return;
+         const Fe = (0, Qe.k)(ee),
+           Ue = () => {
+             const ee = de(Be, Fe);
+             Ee((Me => {
+               const Pe = null !== ee && void 0 !== ee ? ee : Me.length === Fe.length ? Me : Fe;
+               return Pe.join() === Me.join() ? Me : Pe
+             }))
+           };
+ ... (10 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L592` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L440) · [Before (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L592)

```diff
-   10354: (xx, Hx, Ox) => {
+   10352: (ee, Me, Pe) => {
```

#### 34. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L596-L597` → after: `L450-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L450-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L450-L461) · [Before (L596-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L596-L597)

```diff
-       i: () => Jx,
-       m: () => tx
+       j: () => Be,
+       n: () => me,
+       q: () => ie,
+       u: () => Ue,
+       v: () => Ne,
+       y: () => Oe
+     });
+     const Be = ee => ({
+       left: ee.left,
+       top: ee.top,
+       right: ee.right,
+       bottom: ee.bottom
```

#### 35. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L603-L604` → after: `L464-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L464-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L464-L468) · [Before (L603-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L603-L604)

```diff
-     function cx() {
-       return hx
+     function fe(ee) {
+       return {
+         x: (ee.left + ee.right) / 2,
+         y: (ee.top + ee.bottom) / 2
+       }
```

#### 36. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L608` → after: `L472-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L472-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L472-L477) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L608)

```diff
-       xx !== hx && (hx = xx, rx.j.ao(Kx, xx))
+       return 0 === ee.length ? null : ee.reduce(((ee, Me) => ({
+         left: Math.min(ee.left, Me.left),
+         top: Math.min(ee.top, Me.top),
+         right: Math.max(ee.right, Me.right),
+         bottom: Math.max(ee.bottom, Me.bottom)
+       })))
```

#### 37. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L612` → after: `L481-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L481-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L481-L488) · [Before (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L612)

```diff
-       return null !== xx && null !== Hx && xx > Hx
+       const Pe = Math.max(0, (Me - (ee.right - ee.left)) / 2),
+         Be = Math.max(0, (Me - (ee.bottom - ee.top)) / 2);
+       return {
+         left: ee.left - Pe,
+         top: ee.top - Be,
+         right: ee.right + Pe,
+         bottom: ee.bottom + Be
+       }
```

#### 38. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L638-L642` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L492) · [Before (L638-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L638-L642)

```diff
-       return Object.assign((function(xx, Ox, rx, Kx) {
-         return Hx(this.featureState, xx, Ox, rx, Kx)
-       }), {
-         Go: xx
-       })
+       return Me.x >= ee.left && Me.x <= ee.right && Me.y >= ee.top && Me.y <= ee.bottom
```

#### 39. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L645-L669` → after: `L495-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L495-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L495-L500) · [Before (L645-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L645-L669)

```diff
-     function Tx(xx) {
-       const Hx = class extends Ix.b {
-           constructor(Hx, Ox) {
-             const rx = (0, Nx.fb)(Hx),
-               Kx = rx && (0, Nx.A)(rx, xx.name);
-             for (var hx = arguments.length, cx = new Array(hx > 2 ? hx - 2 : 0), Jx = 2; Jx < hx; Jx++) cx[Jx - 2] = arguments[Jx];
-             super(Hx, xx.name, xx.priority, Kx ? Kx.defines : xx.defines(...cx), !1), this.featureState = void 0, this.featureState = Ox, this._pluginManager._addPlugin(this), this._enable(!0), (0, Nx.D)(this._material, xx, this.featureState, this._pluginDefineNames)
-           }
-           getClassName() {
-             return xx.className
-           }
-           isCompatible(xx) {
-             return xx === Ax.b.GLSL || xx === Ax.b.WGSL
-           }
-         },
-         Ox = (0, jx.m)(xx);
- ... (9 more removed lines; see GitHub link above)
+     function Fe(ee, Me, Pe) {
+       let Be = null,
+         Ee = 1 / 0;
+       for (const {
+           id: fe,
+           box: Ne
```

#### 40. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L680-L732` → after: `L522-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L522-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L522-L526) · [Before (L680-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L680-L732)

```diff
-       return (0, Wx.c)(Ox, Hx.urls, (() => async function(xx, Hx, Ox) {
-         const {
-           width: rx
-         } = xx[0].getSize(), Kx = xx.map(((xx, Ox) => {
-           var Kx;
-           const hx = Math.round(xx.getSize().height / rx),
-             cx = null === Hx || void 0 === Hx ? void 0 : Hx[Ox];
-           return {
-             pixels: cx && cx.byteLength === rx * rx * hx * 4 ? cx : null !== (Kx = Fx.get(xx.getInternalTexture())) && void 0 !== Kx ? Kx : xx._readPixelsSync(),
-             layers: hx
-           }
-         })), hx = Math.min(Ox.rj().getCaps().texture2DArrayMaxLayerCount, 256), Jx = (0, Wx.b)(Kx, rx, hx).map((xx => {
-           let {
-             pixels: Hx,
-             layers: Kx
-           } = xx;
- ... (37 more removed lines; see GitHub link above)
+       return {
+         left: Pe.left,
+         top: Pe.top,
+         right: ee - Pe.right,
+         bottom: Me - Pe.bottom
```

#### 41. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L735-L750` → after: `L529-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L529-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L529-L534) · [Before (L735-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L735-L750)

```diff
-     var Gx = Ox(43756),
-       bx = Ox(43059),
-       Mx = Ox(39424),
-       Qx = Ox(43763),
-       mx = Ox(43165),
-       sx = Ox(43047),
-       nx = Ox(43704),
-       lx = Ox(39859),
-       ex = Ox(43767);
-     class px extends Gx.c {
-       getData() {
-         return null
-       }
-       _rebuild() {}
-       restore() {
-         super._rebuild()
+ 
+     function Ue(ee, Me, Pe, Be) {
+       const fe = (ee, Me, Pe) => Math.max(Math.min(Me, 0), Math.min(Math.max(Pe, 0), ee));
+       return {
+         x: fe(Me, Be.left - ee.left, Be.right - ee.right),
+         y: fe(Pe, Be.top - ee.top, Be.bottom - ee.bottom)
```

#### 42. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L753-L777` → after: `L537-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L537-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L537-L544) · [Before (L753-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L753-L777)

```diff
-     const Ex = {
-       Mesh: Qx.e,
-       TransformNode: nx.e,
-       Po: Gx.c,
-       VertexBuffer: Gx.g,
-       BoundingInfo: bx.c,
-       hj: Mx.hj,
-       ArenaBuffer: px,
-       SubMesh: sx.e,
-       VertexData: mx.d,
-       MirroredGeometry: ex.e,
-       meshFromArrays: ex.f,
-       plainMeshFromArrays: ex.h
-     };
-     (0, lx.e)(Ex);
-     var Rx = Ox(39699);
- ... (9 more removed lines; see GitHub link above)
+ 
+     function Ke(ee, Me, Pe, Be, fe) {
+       const Ee = ee.dx * Be + Me,
+         Ne = ee.dy * fe + Pe,
+         Qe = ee => Math.max(-1, Math.min(1, ee));
+       return {
+         dx: Qe(Ee / Be),
+         dy: Qe(Ne / fe)
```

#### 43. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L779-L780` → after: `L546-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L546-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L546-L560) · [Before (L779-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L779-L780)

```diff
-       dispose(xx) {
-         (0, Rx.l)(this._material), super.dispose(xx)
+     }
+ 
+     function ke(ee, Me, Pe, Be) {
+       return Me <= 0 || Pe <= 0 ? 1 : Math.max(.05, Math.min(1, ee / Me, Be / Pe))
+     }
+ 
+     function ie(ee, Me, Pe) {
+       return Math.min(ee.right, Me.right) - Math.max(ee.left, Me.left) > Pe && Math.min(ee.bottom, Me.bottom) - Math.max(ee.top, Me.top) > Pe
+     }
+ 
+     function de(ee, Me) {
+       const Pe = (ee, Me, Pe, Be) => Me - ee > Be - Pe ? Pe - ee > Me - Be ? Be - Me : Pe - ee : ee < Pe ? Pe - ee : Me > Be ? Be - Me : 0;
+       return {
+         x: Pe(ee.left, ee.right, Me.left, Me.right),
+         y: Pe(ee.top, ee.bottom, Me.top, Me.bottom)
```

#### 44. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L785-L793` → after: `L574-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L574-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/181.js#L574-L600) · [Before (L785-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/181.js#L785-L793)

```diff
-       if (!(Hx instanceof rx.StandardMaterial) || Hx.specularTexture) return;
-       const {
-         r: Ox,
-         g: Kx,
-         b: hx
-       } = Hx.specularColor;
-       0 === Ox && 0 === Kx && 0 === hx && (xx.SPECULARTERM = !1)
-     }(0, Dx.c)({
-       disableUnusedSpecularTerm: qx
+       let {
+         avoid: Pe = null,
+         bounds: Be = null
+       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, fe = 0, Ee = 1 / 0;
+       return ee.forEach(((ee, Ne) => {
+         const Qe = Me.filter((Me => ie(ee, Me, 0))).length,
+           Fe = null !== Be && (ee.left < Be.left || ee.top < Be.top || ee.right > Be.right || ee.bottom > Be.bottom),
+           ge = Qe + (Pe && ie(ee, Pe, 0) ? 1e3 : 0) + (Fe ? 1e6 : 0);
+         ge < Ee && (fe = Ne, Ee = ge)
+       })), fe
+     }
+   },
+   10350: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       A: () => ge,
+       E: () => ie,
+ ... (11 more added lines; see GitHub link above)
```
