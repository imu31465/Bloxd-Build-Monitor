# Changed — Bundle Modifications Report (Part 011 / 092)

- **Updated at**: `2026-12-31T00:15 JST`
- **Part**: `11 / 92` (**300** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 010](part-010.md) · [Part 012 →](part-012.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/152.js` (vzkonn.8dead62b → f61kqq.249dffbe · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/152.js` (85 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27)

#### 18. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L3818-L3838` → after: `L373-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L373-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L373-L448) · [Before (L3818-L3838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L3818-L3838)

```diff
-         })().finally(xh)
-       }
-       failed() {
-         this.runsInJoinedGame() && (this.playing ? this.fail(Qh) : this.failedWhileJoining = !0)
-       }
-       fail(hh) {
-         const bh = this.replayGame !== this.game;
-         this.leave(), this.deps.failInGame(hh, bh)
-       }
-       notifyFallback(hh) {
-         this.notified.has(hh) || (this.notified.add(hh), this.notify(vh.i[hh].notice))
-       }
-       notify(hh, bh) {
-         const Bh = this.game;
-         this.deps.notify(hh, (() => Bh === this.game && this.joined), bh)
-       }
- ... (5 more removed lines; see GitHub link above)
+         }(mm, Rm)), (() => ({
+           next: "matchmake"
+         }))));
+         const Hm = im.current;
+         im.current = !1, (0, Sm.U)(), Ym.gameBridge.send("setRequestedReview", null !== (xm = dm.review) && void 0 !== xm ? xm : null), Xm.e.set({
+           gameState: "loadingScreen"
+         });
+         const mx = function() {
+             xx.wanted = !1;
+             const mm = {
+               wanted: !0
+             };
+             return xx = mm, () => mm.wanted
+           }(),
+           ax = new Kx.e,
+           cx = dm.gameNameWithVariation,
+ ... (60 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L3840-L3897` → after: `L450-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L450-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L450-L458) · [Before (L3840-L3897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L3840-L3897)

```diff
-         const bh = this.packCore();
-         null !== bh && "active" === (null === (hh = this.loaded) || void 0 === hh ? void 0 : hh.status) && (Kh(bh, {
-           ...this.loaded.pack,
-           policy: this.policy
-         }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
-       }
-       handOverToPreviews(hh, bh) {
-         const {
-           previews: Bh
-         } = this.deps;
-         null === Bh || null !== this.deps.looks && void 0 === hh.builtIn || Kh(Bh, {
-           ...hh,
-           policy: bh
-         })
-       }
-       homePolicy(hh) {
- ... (42 more removed lines; see GitHub link above)
+         const Zx = null !== lm.current;
+         lm.current = null, (0, Fx.i)(null);
+         const kx = () => {
+           Hm || Ym.gameBridge.latest("connectedGame").review ? (0, cm.navigateToHomePage)() : (im.current = Zx, Tm(-1))
+         };
+         return (0, bx.e)(sm, Px, (mm => {
+           let {
+             next: xm,
+             discordContext: Qm
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L3899-L3908` → after: `L460-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L460-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L460-L512) · [Before (L3899-L3908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L3899-L3908)

```diff
-           if (void 0 !== vh.builtIn) {
-             if (null !== hh) {
-               if (ph) return {
-                 status: "none"
-               };
-               try {
-                 await hh.ensure("low")
-               } catch (Rh) {
-                 return bh("WebGL2's built-in Low look did not load: the page draws the default's", Rh), {
-                   status: "none"
+           Rm() && (ax.mark("phase_gate"), "matchmake" === xm ? fx(null !== Qm && void 0 !== Qm ? Qm : dm.lobbyName, Qm ? "classic" : dm.gameNameWithVariation, dm.directJoinVmUrl, ax).then((mm => {
+             if (null !== mm && Rm())
+               if (mm.isError()) {
+                 var xm, Qm;
+                 const am = mm.asError(),
+                   Om = null !== (xm = am.debugResult.severity) && void 0 !== xm ? xm : "high";
+                 if (tm.k.LK("joinFailed", {
+                     step: null !== (Qm = am.code) && void 0 !== Qm ? Qm : null,
+                     severity: Om
+                   }), (0, Jx.d)(am.debugResult.error)) return void Jx.h.reload();
+                 if (am.code === Dm.k.SHADER_PACK) return void(0, Yx.e)(am.message, Tm);
+                 const nm = Xm.e.get("gameEntrySource"),
+                   gm = (0, Im.k)(),
+                   cm = am.code === Dm.k.INITIALISE_WEBGL ? (0, fm.e)() : null,
+                   {
+                     error: Vm
+ ... (37 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L3911-L3924` → after: `L537-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L537-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L537-L593) · [Before (L3911-L3924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L3911-L3924)

```diff
-             }
-             const Bh = (0, xh.l)(vh.builtIn) && (null !== hh || Th());
-             return {
-               status: "active",
-               pack: {
-                 builtIn: vh.builtIn,
-                 plantless: Bh
-               },
-               harnessPolicy: kh()
-             }
-           }
-           const {
-             shaderPackTextures: Zh
-           } = await Bh.e(167).then((() => Bh(10894)));
+           })).catch((mm => {
+             if (!Rm()) return;
+             tm.k.LK("joinFailed", {
+               step: null,
+               severity: "unexpected"
+             });
+             const xm = (0, Im.k)();
+             Km.NotificationProvider.showPromptPopup({
+               icon: "face-dizzy",
+               title: "Unexpected Error",
+               subtitle: (0, zm.jsxs)(zm.Fragment, {
+                 children: [ym("homePage:pleaseCopyError"), (0, zm.jsx)("div", {
+                   style: {
+                     fontSize: "0.9rem",
+                     paddingTop: "1rem"
+                   },
+ ... (41 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L3926-L3932` → after: `L595-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L595-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L595-L597) · [Before (L3926-L3932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L3926-L3932)

```diff
-             status: "active",
-             pack: {
-               variants: vh.variants,
-               layers: Zh().layers,
-               keepCircleShadows: vh.keepCircleShadows
-             },
-             harnessPolicy: kh()
+             mounted: cm || xm && Om,
+             shown: cm,
+             key: Qm
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L3934-L3969` → after: `L599-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L599-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L599-L615) · [Before (L3934-L3969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L3934-L3969)

```diff
-         }(nh, kh)),
-         policyOf: gh,
-         likelyGame: th.i,
-         core: Wh,
-         previews: Hh,
-         noWebGpu: Vh,
-         notify: (hh, bh, Bh) => {
-           const xh = {
-             translationKey: hh,
-             stillCurrent: bh,
-             reasonKey: Bh
-           };
-           Oh.i.OW(Sh, xh, !0)
-         },
-         failInGame: (hh, bh) => {
-           bh && Promise.all([Bh.e(166), Bh.e(328)]).then((() => Bh(44544))).then((hh => {
- ... (20 more removed lines; see GitHub link above)
+         }(wm),
+         Hm = function() {
+           const [, mm] = (0, nm.useState)(0);
+           return (0, nm.useEffect)((() => {
+             if (void 0 !== Om.JoinWaitPrewarm) return;
+             let xm = !0;
+             return Om.inGameUiLibrariesPromise.then((() => {
+               xm && mm((mm => mm + 1))
+             }), (() => {})), () => {
+               xm = !1
+             }
+           }), []), Om.JoinWaitPrewarm
+         }();
+       return (0, zm.jsxs)(zm.Fragment, {
+         children: [(0, Xm.k)(wm) && void 0 !== Hm && (0, zm.jsx)(Hm, {}), Rm.mounted && (0, zm.jsx)(Om.InGameUi, {
+           shown: Rm.shown
+ ... (1 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L3983` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L619) · [Before (L3983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L3983)

```diff
-   42335: (hh, bh, Bh) => {
+   13725: (mm, xm, Qm) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L3985` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L621) · [Before (L3985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L3985)

```diff
-       b: () => Oh,
+       d: () => Dm,
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L3988-L3999` → after: `L624-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L624-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L624-L636) · [Before (L3988-L3999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L3988-L3999)

```diff
-     var xh = Bh(8389);
-     const Vh = new Map([
-       [1, "entities"],
-       [2, "particle bursts"],
-       [3, "particle systems"],
-       [4, "particle rings"],
-       [5, "particle opts"],
-       [6, "particle updates"],
-       [7, "view model"],
-       [8, "animations"],
-       [9, "text"]
-     ]);
+     var am = Qm(433),
+       Xm = Qm(898),
+       Om = Qm(127),
+       nm = Qm(1319),
+       gm = Qm(715),
+       Ym = Qm(2695),
+       cm = Qm(3233),
+       Km = Qm(1994),
+       ym = Qm(1805),
+       em = Qm(1397),
+       Fm = Qm(13721),
+       bm = Qm(2007),
+       Vm = Qm(2033);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4001-L4003` → after: `L638-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L638-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L638-L669) · [Before (L4001-L4003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4001-L4003)

```diff
-     function kh(hh) {
-       const bh = Vh.get(hh >>> xh.Fd.STORE_SHIFT);
-       return void 0 === bh ? "unnamed store full" : `${bh} full at ${hh&xh.Fd.ROWS}`
+     function Dm(mm, xm) {
+       const Qm = !0 === xm.debugResult.gameRefused,
+         Om = Qm || xm.code === am.k.REQUEST_TO_MATCHMAKING ? (0, Fm.i)(xm.message) : null;
+       if (null !== Om) return Am(mm, mm((0, Fm.n)(Om)), mm(Fm.j[Om])), !0;
+       if (Qm) return async function(mm) {
+         const {
+           gameNameWithVariation: xm,
+           lobbyName: Qm,
+           shownLobbyName: am
+         } = Ym.gameBridge.latest("connectedGame"), Xm = "classic" === xm && (0, gm.q)(Qm) ? am : await (0, cm.j)(mm, xm, Qm);
+         return "" !== Xm ? mm("general:cantJoinGame", {
+           game: Xm
+         }) : mm("general:cantJoinThisGame")
+       }(mm).then((Qm => {
+         Am(mm, Qm, xm.message)
+       })), !0;
+ ... (16 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4006-L4026` → after: `L672-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L672-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L672-L675) · [Before (L4006-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4006-L4026)

```diff
-     function Oh(hh) {
-       return "store " + (hh >>> xh.Fd.STORE_SHIFT)
-     }
-   },
-   42454: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => vh,
-       h: () => fh,
-       l: () => Zh,
-       n: () => Rh,
-       r: () => nh,
-       u: () => Wh
-     });
-     var xh = Bh(42076),
-       Vh = Bh(42461);
-     const kh = "atlas:",
- ... (5 more removed lines; see GitHub link above)
+     function um(mm, xm) {
+       !0 !== (null === xm || void 0 === xm ? void 0 : xm.takenDown) ? Am(mm, mm("general:cantJoinThisGame"), Xm.c.customGameTakenDown.text) : tm(mm, "lock", mm("studio:gameTakenDownTitle", {
+         game: xm.name
+       }), mm("studio:viewInStudio"), xm.schematicId)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4029-L4032` → after: `L678-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L678-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L678-L679) · [Before (L4029-L4032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4029-L4032)

```diff
-     function Zh(hh) {
-       if (!hh.startsWith(kh)) return null;
-       const bh = Number(hh.slice(kh.length));
-       return Number.isInteger(bh) && bh >= 0 ? bh : null
+     function Pm() {
+       return (0, Om.p)(Ym.gameBridge.latest("connectedGame").gameNameWithVariation)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4034-L4042` → after: `L681-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L681-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L681-L687) · [Before (L4034-L4042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4034-L4042)

```diff
-     async function Rh() {
-       const hh = await Bh.e(9).then((() => Bh(40021)));
-       return {
-         atlasSheets: hh.blockAtlasUrls,
-         texture: bh => {
-           var Bh, xh, kh;
-           return null !== (Bh = null !== (xh = null !== (kh = hh.animatedBlockTextures[bh]) && void 0 !== kh ? kh : hh.rotatedBlockTextures[bh]) && void 0 !== xh ? xh : Vh.b[bh]) && void 0 !== Bh ? Bh : null
-         }
-       }
+     async function tm(mm, xm, Qm, am, Xm) {
+       !0 === await ym.NotificationProvider.showPromptPopup({
+         icon: xm,
+         title: Qm,
+         confirmText: am,
+         cancelText: mm("general:cancel")
+       }).getResult() && (0, bm.navigatePreserveSearch)((0, Vm.s)((0, nm.e)(Xm), "manage"))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4064-L4066` → after: `L691-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L691-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L691-L693) · [Before (L4064-L4066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4064-L4066)

```diff
-         return Wh(Vh)
-       } finally {
-         Vh.close()
+         return await Km.b.getGame(await em.userContextManager.getCurrentUserContext(), mm, !0)
+       } catch (xm) {
+         return (0, Km.c)(xm) || console.error(`Failed to get game ${mm}`, xm), null
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4071` → after: `L697-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L697-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L697-L724) · [Before (L4071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4071)

```diff
-     function Wh(hh) {
+     function Am(mm, xm, Qm) {
+       ym.NotificationProvider.showPromptPopup({
+         icon: "lock",
+         title: xm,
+         subtitle: Qm,
+         confirmText: mm("general:ok"),
+         cancelText: ""
+       })
+     }
+   },
+   10860: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => Vm,
+       h: () => bm,
+       k: () => Fm,
+       n: () => ym,
+ ... (12 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4073-L4089` → after: `L726-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L726-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L726-L729) · [Before (L4073-L4089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4073-L4089)

```diff
-         width: bh,
-         height: Bh
-       } = hh, Vh = Math.max(1, Math.min(Bh, oh)), kh = (0, xh.f)(bh, Vh, {
-         willReadFrequently: !0
-       });
-       if (!kh) throw new Error("no 2D context to read the texture back");
-       kh.globalCompositeOperation = "copy";
-       const Oh = new Uint8Array(bh * Bh * 4);
-       for (let xh = 0; xh < Bh; xh += Vh) {
-         const vh = Math.min(Vh, Bh - xh);
-         kh.drawImage(hh, 0, xh, bh, vh, 0, 0, bh, vh), Oh.set(kh.getImageData(0, 0, bh, vh).data, xh * bh * 4)
-       }
-       return {
-         width: bh,
-         height: Bh,
-         pixels: Oh
- ... (1 more removed lines; see GitHub link above)
+         from: Qm,
+         followEntityId: Xm
+       } = xm, Om = null !== Xm && am.e.test(Xm) ? `~${Xm}` : "";
+       return "start" === Qm ? "" === Om ? mm : `${mm}${Km}${Om}` : `${mm}${cm}${Om}`
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4091-L4123` → after: `L731-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L731-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L731-L744) · [Before (L4091-L4123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4091-L4123)

```diff
-     async function Th(hh, bh) {
-       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nh;
-       const xh = [],
-         Vh = await Promise.all(hh.map((async hh => {
-           var Vh, Oh;
-           const vh = null !== (Vh = null === (Oh = bh.decoded) || void 0 === Oh ? void 0 : Oh.call(bh, hh)) && void 0 !== Vh ? Vh : null,
-             Rh = null === vh ? function(hh, bh) {
-               if (hh.startsWith(kh)) {
-                 var Bh;
-                 const xh = Zh(hh);
-                 return null === xh ? null : null !== (Bh = bh.atlasSheets[xh]) && void 0 !== Bh ? Bh : null
-               }
-               return bh.texture(hh)
-             }(hh, bh) : null,
-             nh = null !== vh && void 0 !== vh ? vh : null === Rh ? null : Bh(Rh);
-           if (null === nh) return xh.push({
- ... (17 more removed lines; see GitHub link above)
+ 
+     function em() {
+       const mm = nm.currentUrl.getSearchParam(nm.MATCH_REPLAY_PARAM);
+       return null === mm ? null : (nm.currentUrl.removeSearchParam(nm.MATCH_REPLAY_PARAM), function(mm) {
+         const xm = mm.includes(Km),
+           Qm = xm ? Km : cm,
+           Xm = mm.indexOf(Qm),
+           Om = Xm < 0 ? mm : mm.slice(0, Xm);
+         if (!(0, am.j)(Om)) return null;
+         if (Xm < 0) return {
+           key: Om,
+           start: {
+             from: "start",
+             followEntityId: null
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4125-L4151` → after: `L746-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L746-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L746-L755) · [Before (L4125-L4151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4125-L4151)

```diff
-         }))),
-         Oh = Vh.filter((hh => null !== hh)),
-         vh = new Uint32Array(2 * Oh.length);
-       Oh.forEach(((hh, bh) => {
-         let {
-           texture: Bh
-         } = hh;
-         vh[2 * bh] = Bh.width, vh[2 * bh + 1] = Bh.height
-       }));
-       return {
-         handOver: {
-           names: Oh.map((hh => {
-             let {
-               name: bh
-             } = hh;
-             return bh
- ... (11 more removed lines; see GitHub link above)
+         };
+         const nm = mm.slice(Xm + Qm.length);
+         return "" === nm || nm.startsWith("~") ? {
+           key: Om,
+           start: {
+             from: xm ? "start" : "playOfTheGame",
+             followEntityId: am.e.test(nm.slice(1)) ? nm.slice(1) : null
+           }
+         } : null
+       }(mm))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4155-L4181` → after: `L758-L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L758-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L758-L775) · [Before (L4155-L4181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4155-L4181)

```diff
-     function th() {}
-     class fh {
-       constructor(hh) {
-         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Hh,
-           Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
-         this.core = hh, this.retryMs = bh, this.keepBelow = Bh, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
-       }
-       async swap(hh) {
-         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rh,
-           Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const xh = ++this.started,
-           Vh = {
-             decode: Bh.decode,
-             wholeAtlas: Bh.wholeAtlas
-           };
-         return this.loadAndHandOver(bh, Vh, hh, (() => {
- ... (11 more removed lines; see GitHub link above)
+     function Fm() {
+       return nm.currentUrl.getSearchParam(nm.MATCH_REPLAY_PARAM)
+     }
+ 
+     function bm(mm) {
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fm();
+       if (null === xm) return mm;
+       const Qm = new URL(mm, window.location.origin);
+       return Qm.searchParams.set(nm.MATCH_REPLAY_PARAM, xm), Qm.pathname + Qm.search + Qm.hash
+     }
+     async function Vm(mm) {
+       (0, Ym.l)(Ym.d.matchDownloading);
+       try {
+         return {
+           bytes: await Om.b.getMatchReplay(await gm.userContextManager.getCurrentUserContext(), mm),
+           source: {
+ ... (2 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4277` → after: `L778-L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L778-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L778-L784) · [Before (L4277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4277)

```diff
-         return Hh
+       } catch (xm) {
+         const mm = xm instanceof Xm.d && 435 === xm.httpCode && (0, am.h)(xm.responseBody) ? Ym.d.matchNotKept : Ym.d.matchDownloadFailed;
+         throw new Error(mm.text, {
+           cause: xm
+         })
+       } finally {
+         (0, Ym.h)(Ym.d.matchDownloading)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4281-L4284` → after: `L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L788) · [Before (L4281-L4284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4281-L4284)

```diff
-   42485: (hh, bh, Bh) => {
-     function xh(hh) {
-       return "fetch" === hh || "timeout" === hh || "integrity" === hh ? "download" : "browser"
-     }
+   10867: (mm, xm, Qm) => {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4293-L4294` → after: `L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L793) · [Before (L4293-L4294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4293-L4294)

```diff
-       m: () => xh,
-       p: () => Rh
+       o: () => Ym
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4296` → after: `L795-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L795-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L795-L797) · [Before (L4296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4296)

```diff
-     const Vh = "https://discord.gg/playbloxd",
+     var am = Qm(23);
+     const Xm = 1500,
+       Om = 1e3,
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4298-L4300` → after: `L799-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L799-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L799-L801) · [Before (L4298-L4300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4298-L4300)

```diff
-         app: {
-           first: "wasmUnsupported:noContextHelpApp",
-           still: "wasmUnsupported:noContextStillHelpApp"
+         recordingStarted: {
+           text: "Started recording",
+           type: "Success"
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4302-L4304` → after: `L803-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L803-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L803-L805) · [Before (L4302-L4304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4302-L4304)

```diff
-         graphicsSetting: {
-           first: "wasmUnsupported:noContextHelpGraphics",
-           still: "wasmUnsupported:noContextStillHelpGraphics"
+         recordingStopped: {
+           text: "Stopped recording",
+           type: "Success"
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4306-L4308` → after: `L807-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L807-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L807-L809) · [Before (L4306-L4308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4306-L4308)

```diff
-         hardwareSetting: {
-           first: "wasmUnsupported:noContextHelp",
-           still: "wasmUnsupported:noContextStillHelp"
+         recordingSaved: {
+           text: "Recording saved",
+           type: "Success"
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4310-L4312` → after: `L811-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L811-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L811-L813) · [Before (L4310-L4312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4310-L4312)

```diff
-         openBrowser: {
-           first: "wasmUnsupported:noContextHelpOpenBrowser",
-           still: "wasmUnsupported:noContextStillHelpOpenBrowser"
+         clipSaved: {
+           text: "Clip saved",
+           type: "Success"
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4314-L4316` → after: `L815-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L815-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L815-L817) · [Before (L4314-L4316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4314-L4316)

```diff
-         otherBrowser: {
-           first: "wasmUnsupported:noContextHelpOtherBrowser",
-           still: "wasmUnsupported:noContextStillHelpOtherBrowser"
+         limitReached: {
+           text: "Your recording reached its size limit, so it was saved.",
+           type: "Warning"
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4318-L4320` → after: `L819-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L819-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L819-L821) · [Before (L4318-L4320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4318-L4320)

```diff
-         iphone: {
-           first: "wasmUnsupported:noContextHelpWait",
-           still: "wasmUnsupported:noContextStillHelpWait"
+         recordingDiscarded: {
+           text: "Your recording stopped and couldn't be saved.",
+           type: "Error"
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4322-L4344` → after: `L823-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L823-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L823-L826) · [Before (L4322-L4344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4322-L4344)

```diff
-         chromebook: {
-           first: "wasmUnsupported:noContextHelpWait",
-           still: "wasmUnsupported:noContextStillHelpWait"
-         }
-       },
-       Oh = {
-         first: "wasmUnsupported:graphicsLostHelpApp",
-         still: "wasmUnsupported:stillBlockedHelpApp"
-       },
-       vh = {
-         waiting: {
-           closeBrowser: {
-             first: "wasmUnsupported:graphicsLostHelpReload",
-             still: "wasmUnsupported:graphicsLostStillHelpReload"
-           },
-           iphone: {
- ... (7 more removed lines; see GitHub link above)
+         recordingTurnedOff: {
+           text: "This game turned off recording, so your recording was discarded",
+           type: "Error",
+           timeoutMs: 3e3
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4346-L4352` → after: `L828-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L828-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L828-L830) · [Before (L4346-L4352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4346-L4352)

```diff
-         framed: {
-           closeBrowser: {
-             first: "wasmUnsupported:graphicsLostHelp",
-             still: "wasmUnsupported:graphicsLostStillHelp"
-           },
-           iphone: kh.iphone,
-           chromebook: kh.chromebook
+         recordingFailed: {
+           text: "Your recording couldn't be saved, so try again.",
+           type: "Error"
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4354-L4436` → after: `L832-L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L832-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L832-L834) · [Before (L4354-L4436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4354-L4436)

```diff
-         last: {
-           closeBrowser: {
-             first: "wasmUnsupported:graphicsLostHelpTryAgain",
-             still: "wasmUnsupported:graphicsLostStillHelpTryAgain"
-           },
-           iphone: {
-             first: "wasmUnsupported:graphicsLostHelpTryAgainDevice",
-             still: "wasmUnsupported:graphicsLostStillHelpTryAgainIphone"
-           },
-           chromebook: {
-             first: "wasmUnsupported:graphicsLostHelpTryAgainDevice",
-             still: "wasmUnsupported:graphicsLostStillHelpTryAgainChromebook"
-           }
-         }
-       };
- 
- ... (67 more removed lines; see GitHub link above)
+         clipFailed: {
+           text: "Your clip couldn't be saved, so try again.",
+           type: "Error"
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4438-L4442` → after: `L836-L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L836-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L836-L907) · [Before (L4438-L4442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4438-L4442)

```diff
-         discordLink: bh,
-         confirm: "general:reload",
-         cancel: "general:back"
-       }
-     }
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
+         closeViewerFirst: {
+           text: "Close Replay Mode to start recording",
+           type: "Error"
+         },
+ ... (56 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4444-L4449` → after: `L909-L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L909-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L909-L910) · [Before (L4444-L4449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4444-L4449)

```diff
-     function Th(hh, bh, Bh) {
-       const xh = bh ? "wasmScreens:glOpenLostHelpApp" : Bh ? "wasmScreens:glOpenLostHelp" : "wasmScreens:glOpenLostHelpNoDiscord";
-       return {
-         ...Wh(hh, Bh),
-         help: xh
-       }
+     function Ym(mm) {
+       return mm instanceof Error && gm.has(mm.message) ? mm.message : void 0
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4452-L4461` → after: `L913-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L913-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L913-L914) · [Before (L4452-L4461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4452-L4461)

```diff
-     function Hh() {
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:turnstilePageTitle",
-         help: "wasmScreens:turnstilePageHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:ok",
-         cancel: null
-       }
+     function cm(mm) {
+       am.k.LK("hideBottomMessage", mm.text)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4464-L4475` → after: `L917-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L917-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L917-L924) · [Before (L4464-L4475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4464-L4475)

```diff
-     function th(hh, bh, Bh) {
-       return {
-         icon: "wifi",
-         title: "wasmScreens:disconnectedTitle",
-         help: Bh ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
-         helpValues: {
-           reason: hh.reason
-         },
-         discordLink: null === hh.name,
-         confirm: bh ? "general:reconnect" : hh.requiresRefresh ? "general:reload" : "general:ok",
-         cancel: null
-       }
+     function Km(mm) {
+       var xm;
+       const Qm = null !== (xm = mm.timeoutMs) && void 0 !== xm ? xm : "Error" === mm.type ? Xm : Om;
+       am.k.LK("showBottomMessage", {
+         message: mm.text,
+         timeoutLength: Qm,
+         type: mm.type
+       })
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4478` → after: `L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L927) · [Before (L4478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4478)

```diff
-   42318: (hh, bh, Bh) => {
+   13751: (mm, xm, Qm) => {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4481` → after: `L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L932) · [Before (L4481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4481)

```diff
-       g: () => Rh
+       h: () => Om
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4483-L4485` → after: `L934-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L934-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L934-L935) · [Before (L4483-L4485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4483-L4485)

```diff
-     var xh = Bh(87),
-       Vh = Bh(7361);
-     const kh = "webgpuPipeline";
+     let am = Promise.resolve(),
+       Xm = !1;
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4488` → after: `L938-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L938-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L938-L942) · [Before (L4488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4488)

```diff
-       return hh.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
+       am = mm, Xm = !1;
+       const xm = () => {
+         am === mm && (Xm = !1)
+       };
+       mm.then(xm, xm)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4503-L4544` → after: `L950-L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L950-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L950-L954) · [Before (L4503-L4544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4503-L4544)

```diff
-       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
-       const bh = `WGPU-${Zh()}`,
-         xh = (hh, xh) => {
-           const {
-             reason: Oh,
-             message: vh
-           } = xh, Zh = String(vh);
-           if ((0, Vh.u)(Oh, Zh)) return;
-           const Rh = {
-             pipeline: null !== hh && void 0 !== hh ? hh : "",
-             reason: String(Oh),
-             browserMessage: Zh
-           };
-           Promise.resolve().then((() => Bh(42302))).then((hh => {
-             let {
-               reportCrash: Bh
- ... (26 more removed lines; see GitHub link above)
+       Xm = !0
+     }
+ 
+     function Ym() {
+       return Xm
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4547` → after: `L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L957) · [Before (L4547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4547)

```diff
-   8533: (hh, bh, Bh) => {
+   13721: (mm, xm, Qm) => {
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4557-L4561` → after: `L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L965) · [Before (L4557-L4561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4557-L4561)

```diff
-       l: () => Wh,
-       p: () => fh,
-       q: () => Zh,
-       u: () => xh,
-       y: () => Th
+       n: () => em
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4563-L4590` → after: `L967-L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L967-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L967-L968) · [Before (L4563-L4590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4563-L4590)

```diff
-     const xh = ["public", "unlisted", "private"],
-       Vh = {
-         public: "Public",
-         unlisted: "Unlisted",
-         private: "Private"
-       },
-       kh = 20,
-       Oh = {
-         adminLocked: "Lobby was locked by a Bloxd admin.",
-         banned: "Banned from lobby.",
-         private: "Lobby was locked by owner.",
-         notWhitelisted: "Only players on this world's whitelist can join."
-       },
-       vh = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
-       Zh = ["default", "customSchematic"],
-       Rh = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
- ... (12 more removed lines; see GitHub link above)
+     var am = Qm(898),
+       Xm = Qm(8682);
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4593` → after: `L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L971) · [Before (L4593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4593)

```diff
-       return nh.includes(hh)
+       return nm(mm) === am.c.gameOrPluginOnPlayerAuthRejected.code
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4597` → after: `L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L975) · [Before (L4597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4597)

```diff
-       return oh.includes(hh)
+       return "object" === typeof mm && null !== mm ? mm.code : void 0
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4599-L4626` → after: `L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L977) · [Before (L4599-L4626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4599-L4626)

```diff
-     const fh = ["global", "perLobby", "none"]
-   },
-   10897: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => dh,
-       f: () => Ih,
-       h: () => Qh,
-       j: () => Yh
-     });
-     var xh = Bh(6322);
-     const Vh = 8,
-       kh = 3,
-       Oh = 1,
-       vh = 2,
-       Zh = 4,
-       Rh = 8,
- ... (12 more removed lines; see GitHub link above)
+     const gm = new Set([am.c.failedConnectionArgs.code, am.c.failedConnectionArgs2.code, am.c.failedConnectionArgs4.code, am.c.failedConnectionArgs5.code]);
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4629-L4632` → after: `L980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L980) · [Before (L4629-L4632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4629-L4632)

```diff
-       if (!hh) return 0;
-       const bh = lh.indexOf(hh);
-       if (bh <= 0) throw new Error(`"${hh}" is not a shader pack hook function`);
-       return bh
+       return "refused" === (null === mm || void 0 === mm ? void 0 : mm.at) && gm.has(mm.code)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4635-L4639` → after: `L984-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L984-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L984-L985) · [Before (L4635-L4639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4635-L4639)

```diff
-     function ih(hh) {
-       if (0 === hh) return null;
-       const bh = lh[hh];
-       if (void 0 === bh) throw new Error(`${hh} is not a shader pack hook function id`);
-       return bh
+     function Km() {
+       return cm++, 1 === cm ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4643-L4647` → after: `L989-L990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L989-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L989-L990) · [Before (L4643-L4647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4643-L4647)

```diff
-       const bh = xh.d.length;
-       return {
-         strict: hh >= bh,
-         program: xh.d[hh % bh]
-       }
+       var xm;
+       return null !== (xm = Object.keys(Xm.e).find((xm => Xm.e[xm] === mm))) && void 0 !== xm ? xm : null
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4651` → after: `L994-L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L994-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L994-L1013) · [Before (L4651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4651)

```diff
-       return Number(hh.strict) * xh.d.length + xh.d.indexOf(hh.program)
+       return "notWhitelisted" === mm ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+     }
+     const Fm = {
+       private: "customLobby:cantJoinPrivate",
+       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
+       banned: "customLobby:cantJoinBanned",
+       adminLocked: "customLobby:cantJoinAdminLocked"
+     }
+   },
+   13756: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => nm
+     });
+     var am = Qm(16),
+       Xm = Qm(1131),
+       Om = Qm(89);
+ ... (4 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4655` → after: `L1024-L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1024-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L1024-L1037) · [Before (L4655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4655)

```diff
-       return "" === hh ? [] : hh.split(" ")
+       if (!mm.startsWith("{")) return mm;
+       let xm;
+       try {
+         xm = JSON.parse(mm)
+       } catch {
+         return mm
+       }
+       return function(mm) {
+         if (null === (0, am.qd)(mm)) return !1;
+         const {
+           params: xm
+         } = mm;
+         return void 0 === xm || "object" === typeof xm && null !== xm && Object.values(xm).every((mm => "string" === typeof mm))
+       }(xm) ? xm : mm
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4659-L4662` → after: `L1043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L1043) · [Before (L4659-L4662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4659-L4662)

```diff
-       if (null === hh) return 0;
-       if (hh === xh.k) return Hh;
-       if (hh === xh.g) return th;
-       throw new Error(`"${hh}" is not what bloxdSky calls`)
+       return (0, Om.u)(nm.g.get().getCurrentLanguageCode(), mm.translationKey, mm.params)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4666-L4682` → after: `L1047-L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1047-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L1047-L1048) · [Before (L4666-L4682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4666-L4682)

```diff
-       const bh = {
-         variantFlags: new Uint16Array(Vh),
-         hooks: new Uint8Array(Vh * kh),
-         moduleCodes: Array(Vh).fill(""),
-         reads: Array(2 * Vh).fill("")
-       };
-       for (const Bh of hh) {
-         const hh = Qh(Bh.key),
-           xh = (hh, bh) => null === Bh.hooks.surface || Bh.reads.fragment.includes(hh) ? 0 : bh;
-         bh.variantFlags[hh] = (Bh.sceneDepth ? Oh : 0) | (Bh.movesVertices ? vh : 0) | (Bh.sunShadow ? Zh : 0) | (Bh.airShadow ? Rh : 0) | (Bh.discards ? nh : 0) | xh("localPosition", oh) | xh("enchantSpeed", Wh) | xh("enchantTier", Th) | ph(Bh.sky) | (Bh.noise ? fh : 0) | (Bh.st … [truncated]
-       }
-       if (hh.some((hh => void 0 !== hh.retryModuleCode))) {
-         const Bh = Array(Vh).fill("");
-         for (const bh of hh) Bh[Qh(bh.key)] = bh.retryModuleCode ?? "";
-         bh.moduleCodes.push(...Bh)
-       }
- ... (1 more removed lines; see GitHub link above)
+       const xm = Xm(mm);
+       return "string" === typeof xm ? xm : gm(xm)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4686-L4720` → after: `L1052-L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1052-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L1052-L1056) · [Before (L4686-L4720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4686-L4720)

```diff
-       const {
-         hooks: bh,
-         moduleCodes: Bh,
-         reads: oh
-       } = hh;
-       return Array.from(hh.variantFlags, ((hh, Wh) => {
-         const Th = Wh * kh,
-           lh = Bh[Vh + Wh];
-         return {
-           key: Yh(Wh),
-           hooks: {
-             vertex: ih(bh[Th]),
-             surface: ih(bh[Th + 1]),
-             light: ih(bh[Th + 2])
-           },
-           moduleCode: Bh[Wh],
- ... (19 more removed lines; see GitHub link above)
+       const xm = Xm(mm);
+       return "string" === typeof xm ? xm : gm({
+         translationKey: "moderation:kicked",
+         params: {
+           reason: gm(xm)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4722` → after: `L1058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L1058) · [Before (L4722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4722)

```diff
-       }))
+       })
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4725` → after: `L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L1061) · [Before (L4725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4725)

```diff
-   42427: (hh, bh, Bh) => {
+   10870: (mm, xm, Qm) => {
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4736-L4742` → after: `L1065-L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1065-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L1065-L1066) · [Before (L4736-L4742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4736-L4742)

```diff
-       j: () => th,
-       k: () => Th,
-       n: () => wh,
-       r: () => nh,
-       s: () => oh,
-       v: () => kh,
-       z: () => Rh
+       h: () => Xm,
+       j: () => em
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4744-L4810` → after: `L1068-L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1068-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L1068-L1070) · [Before (L4744-L4810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4744-L4810)

```diff
-     const xh = 3,
-       Vh = 0,
-       kh = 1,
-       Oh = 2,
-       vh = {
-         uniform: 3,
-         WH: 4,
-         special: 5,
-         volume: 6,
-         sampler: 7,
-         entities: 8,
-         entityGrids: 9
-       },
-       Zh = 10,
-       Rh = {
-         uniform: 11,
- ... (51 more removed lines; see GitHub link above)
+     const am = {
+       reason: "matchNotKept"
+     };
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4812-L4818` → after: `L1072-L1073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1072-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L1072-L1073) · [Before (L4812-L4818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4812-L4818)

```diff
-     function Xh() {
-       const hh = new Uint8Array(oh * oh * 4);
-       for (let bh = 0; bh < hh.length; bh++) {
-         let Bh = bh ^ bh >>> 16;
-         Bh = Math.imul(Bh, 2146121005), Bh ^= Bh >>> 15, Bh = Math.imul(Bh, 2221713035), hh[bh] = (Bh ^ Bh >>> 16) >>> 24
-       }
-       return hh
+     function Xm(mm) {
+       return "object" === typeof mm && null !== mm && mm.reason === am.reason
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4821-L4825` → after: `L1080-L1081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1080-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L1080-L1081) · [Before (L4821-L4825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4821-L4825)

```diff
-     function Kh(hh, bh) {
-       const Bh = new DataView(hh, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, th),
-         [xh, Vh, kh, Oh, vh, Zh] = Hh;
-       Bh.setFloat32(xh.offset, bh.seconds, !0), Bh.setUint32(Vh.offset, bh.lit ? 1 : 0, !0);
-       for (let Rh = 0; Rh < 3; Rh++) Bh.setInt32(kh.offset + 4 * Rh, bh.renderOffset[Rh], !0), Bh.setFloat32(Oh.offset + 4 * Rh, bh.sunDirection[Rh], !0), Bh.setFloat32(vh.offset + 4 * Rh, bh.eyePosition[Rh], !0), Bh.setFloat32(Zh.offset + 4 * Rh, bh.shadowDirection[Rh], !0)
+     function cm(mm) {
+       return "string" === typeof mm && Ym.test(mm)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4829-L4841` → after: `L1088-L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1088-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L1088-L1090) · [Before (L4829-L4841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4829-L4841)

```diff
-       const bh = new Uint32Array(Math.max(1, hh.length));
-       return hh.forEach(((hh, Bh) => {
-         let {
-           id: xh,
-           rotation: Vh
-         } = hh;
-         bh[Bh] = 65535 & xh | (3 & Vh) << 16
-       })), bh
-     }
-     const wh = {
-       off: 0,
-       strict: 1,
-       allow: 2
+       return cm(mm) || function(mm) {
+         return "string" === typeof mm && ym.test(mm)
+       }(mm)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4844` → after: `L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L1093) · [Before (L4844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4844)

```diff
-   42494: (hh, bh, Bh) => {
+   8682: (mm, xm, Qm) => {
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4846-L4847` → after: `L1095-L1098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1095-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L1095-L1098) · [Before (L4846-L4847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4846-L4847)

```diff
-       c: () => xh,
-       d: () => kh,
+       C: () => Vm,
+       E: () => Om,
+       H: () => gm,
+       L: () => cm,
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4850` → after: `L1101-L1107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1101-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L1101-L1107) · [Before (L4850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4850)

```diff
-       j: () => Vh
+       j: () => ym,
+       m: () => em,
+       q: () => Dm,
+       s: () => Ym,
+       t: () => am,
+       x: () => Fm,
+       y: () => bm
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4852-L4869` → after: `L1109-L1135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1109-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L1109-L1135) · [Before (L4852-L4869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4852-L4869)

```diff
-     const xh = /^alloc_failed (\d+) bytes$/;
- 
-     function Vh(hh, bh) {
-       return kh(hh, bh) ? `trap=alloc_failed ${bh} bytes` : `trap=${hh}`
-     }
- 
-     function kh(hh, bh) {
-       return "unreachable" === hh && bh > 0
-     }
- 
-     function Oh(hh, bh, Bh) {
-       const xh = function(hh) {
-         return hh instanceof WebAssembly.RuntimeError ? /unreachable/i.test(hh.message) ? "unreachable" : /out of bounds/i.test(hh.message) ? "out_of_bounds" : "runtime_error" : (hh instanceof RangeError || hh instanceof Error && "InternalError" === hh.name) && /call stack|recurs … [truncated]
-       }(hh);
-       if ("unreachable" !== xh) return {
-         kind: xh,
- ... (2 more removed lines; see GitHub link above)
+     const am = ["public", "unlisted", "private"],
+       Xm = {
+         public: "Public",
+         unlisted: "Unlisted",
+         private: "Private"
+       },
+       Om = 20,
+       nm = {
+         adminLocked: "Lobby was locked by a Bloxd admin.",
+         banned: "Banned from lobby.",
+         private: "Lobby was locked by owner.",
+         notWhitelisted: "Only players on this world's whitelist can join."
+       },
+       gm = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
+       Ym = ["default", "customSchematic"],
+       cm = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
+ ... (11 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4871-L4877` → after: `L1137-L1139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1137-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L1137-L1139) · [Before (L4871-L4877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4871-L4877)

```diff
-       const Vh = bh(),
-         kh = Bh();
-       return {
-         kind: xh,
-         panic: kh > 0 ? null : Vh,
-         refusedBytes: kh
-       }
+ 
+     function bm(mm) {
+       return Km.includes(mm)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4882` → after: `L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/152.js#L1143) · [Before (L4882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/152.js#L4882)

```diff
-       return hh.replace(/\s*\n\s*/g, " / ").slice(0, vh)
+       return ym.includes(mm)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/153.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/153.js` (109 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L2)

```diff
- export const ids = [150, 153];
+ export const ids = [151, 153];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L4-L6` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4-L12) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L4-L6)

```diff
-   45044: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       LobbyManageView: () => lb
+   13721: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Om,
+       d: () => Ym,
+       f: () => nm,
+       h: () => Km,
+       i: () => ym,
+       j: () => Fm,
+       n: () => em
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L8-L34` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L14-L15) · [Before (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L8-L34)

```diff
-     var xh = Bh(52),
-       Vh = Bh(1950),
-       kh = Bh(43155),
-       Oh = Bh(4893),
-       vh = Bh(4901),
-       Zh = Bh(43002),
-       Rh = Bh(1326),
-       nh = Bh.n(Rh),
-       oh = Bh(1467),
-       Wh = Bh(39827),
-       Th = Bh(1835),
-       Hh = Bh(1937),
-       th = Bh(1123);
-     var fh = Bh(2706),
-       Xh = Bh(3867),
-       Kh = Bh(1924),
- ... (11 more removed lines; see GitHub link above)
+     var am = Qm(898),
+       Xm = Qm(8682);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L37-L47` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L18) · [Before (L37-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L37-L47)

```diff
-       let {
-         status: bh
-       } = hh;
-       return (0, Ih.jsx)("span", {
-         className: nh()("LobbyManageStatus", {
-           LobbyManageStatusRefused: !bh.ok
-         }),
-         children: (0, Ih.jsx)(ph.c, {
-           text: bh.text
-         })
-       })
+       return nm(mm) === am.c.gameOrPluginOnPlayerAuthRejected.code
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L51-L87` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L22) · [Before (L51-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L51-L87)

```diff
-       let {
-         names: bh,
-         cap: Bh,
-         filterFrom: Vh,
-         moreLabel: kh,
-         reveal: Oh = null,
-         renderRow: vh
-       } = hh;
-       const {
-         t: Zh
-       } = (0, oh.D)(), [Rh, nh] = (0, xh.useState)(!1), [Wh, Hh] = (0, xh.useState)(""), th = Rh || null !== Oh && bh.indexOf(Oh) >= Bh, fh = (th || bh.length <= Bh) && null !== Vh && bh.length > Vh, Kh = Wh.trim().toLowerCase();
-       let mh = th ? bh : bh.slice(0, Bh);
-       return fh && "" !== Kh && (mh = mh.filter((hh => hh.toLowerCase().includes(Kh)))), (0, Ih.jsxs)(Ih.Fragment, {
-         children: [fh && (0, Ih.jsx)(dh.b, {
-           className: "LobbyManageFilter",
-           placeholderText: Zh("lobbyManage:findName"),
- ... (21 more removed lines; see GitHub link above)
+       return "object" === typeof mm && null !== mm ? mm.code : void 0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L91-L137` → after: `L27-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L27-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L27-L32) · [Before (L91-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L91-L137)

```diff
-       let {
-         value: bh,
-         placeholder: Bh,
-         ariaLabel: Vh,
-         maxLength: kh,
-         wide: Oh = !1,
-         onSave: vh
-       } = hh;
-       const Zh = (0, xh.useRef)(null),
-         [Rh, oh] = (0, xh.useState)(0),
-         Wh = (0, xh.useRef)(!0),
-         Th = (0, xh.useRef)(null),
-         Hh = (0, xh.useRef)({
-           value: bh,
-           onSave: vh
-         });
- ... (31 more removed lines; see GitHub link above)
+       return "refused" === (null === mm || void 0 === mm ? void 0 : mm.at) && gm.has(mm.code)
+     }
+     let cm = 0;
+ 
+     function Km() {
+       return cm++, 1 === cm ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L148-L193` → after: `L36-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L36-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L36-L69) · [Before (L148-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L148-L193)

```diff
-       var bh, Bh, kh, Oh;
-       let {
-         name: vh,
-         place: Rh,
-         openedIn: nh,
-         isYou: Wh,
-         manage: Hh,
-         hiddenNames: th,
-         zIndex: fh
-       } = hh;
-       const {
-         t: Xh,
-         selectedLanguage: ph
-       } = (0, oh.D)(), [dh, Sh] = (0, xh.useState)(null), {
-         state: ah
-       } = Hh, Fh = `player:${vh}`, sh = (0, mh.d)(Rh, null !== ah.gamemodes), qh = Hh.statusOf(Fh), zh = Hh.isPending(Fh), ch = (0, Zh.f)(), Dh = Date.now(), jh = hh => {
- ... (30 more removed lines; see GitHub link above)
+       var xm;
+       return null !== (xm = Object.keys(Xm.e).find((xm => Xm.e[xm] === mm))) && void 0 !== xm ? xm : null
+     }
+ 
+     function em(mm) {
+       return "notWhitelisted" === mm ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+     }
+     const Fm = {
+       private: "customLobby:cantJoinPrivate",
+       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
+       banned: "customLobby:cantJoinBanned",
+       adminLocked: "customLobby:cantJoinAdminLocked"
+     }
+   },
+   42260: (mm, xm, Qm) => {
+     function am(mm) {
+ ... (18 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L195-L352` → after: `L71-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L71-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L71-L162) · [Before (L195-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L195-L352)

```diff
-       } else "banned" === Rh.section ? null !== Rh.bannedAt && (Eh = (0, Lh.d)(Xh, ph.code, "lobbyManage:bannedAgo", Rh.bannedAt, Dh)) : "banned" === nh && (Eh = Xh("lobbyManageEntry:unbanned"));
-       return (0, Ih.jsx)("div", {
-         className: "LobbyManagePlayerRow",
-         "data-lobby-manage-row": vh,
-         children: (0, Ih.jsxs)(wh.g, {
-           playerSocialPreview: Uh,
-           isFriend: rh,
-           onFriendRemoved: hh => {
-             Yh.d.removeFriendFromState(hh)
-           },
-           status: Eh,
-           opensProfileCard: !Wh && (0, lh.i)(!0, vh, th),
-           zIndex: fh,
-           children: [null !== dh && (0, Ih.jsxs)("div", {
-             className: "LobbyManageButtons",
-             children: ["ban" === dh.kind && (0, Ih.jsxs)(Kh.R, {
- ... (142 more removed lines; see GitHub link above)
+       }
+       get open() {
+         return null !== this.startMs && !this.over
+       }
+       start(mm, xm) {
+         let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
+         return null === this.startMs && !this.over && (this.startMs = mm, this.step = Qm, this.stepAtMs = mm, xm || this.show(mm), !0)
+       }
+       reach(mm, xm) {
+         !this.open || Xm.indexOf(mm) <= Xm.indexOf(this.step) || (this.step = mm, this.stepAtMs = xm, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(xm - this.visibleFromMs, 0), this.visibleFromMs = xm, this.gap.restart(xm)))
+       }
+       pageShown(mm) {
+         this.open && null === this.visibleFromMs && this.show(mm)
+       }
+       done() {
+         this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
+ ... (76 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L354` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L164) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L354)

```diff
-     var sh = Bh(3880);
+     const Ym = "You were removed from the game.";
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L357-L362` → after: `L167-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L167-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L167-L177) · [Before (L357-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L357-L362)

```diff
-       var bh, Bh, Vh, kh;
-       let {
-         manage: Oh,
-         focusRequest: vh,
-         onFocused: Zh
-       } = hh;
+       var xm;
+       let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       const Om = null !== (xm = Object.keys(am.c).find((xm => am.c[xm].code === mm))) && void 0 !== xm ? xm : null;
+       if (null === Om) return {
+         code: mm,
+         name: Om,
+         reason: null !== Qm && void 0 !== Qm ? Qm : `${nm}\nCode: ${mm}`,
+         canReconnect: !1,
+         automaticallyReconnect: !1,
+         requiresRefresh: !1
+       };
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L364-L378` → after: `L179-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L179-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L179-L183) · [Before (L364-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L364-L378)

```diff
-         t: Rh
-       } = (0, oh.D)(), nh = (0, fh.m)("players"), Wh = (0, fh.m)("hiddenPlayerNames"), Hh = (0, xh.useRef)(null), {
-         state: th
-       } = Oh, wh = null === nh.localId ? null : null !== (bh = null === (Bh = nh.byId[nh.localId]) || void 0 === Bh ? void 0 : Bh.name) && void 0 !== bh ? bh : null, [lh] = (0, xh.useState)((() => (0, mh.k)(th, wh))), Ch = (0, mh.g)(lh, th, wh), [ih, Yh] = (0, xh.useState)(!1), Q … [truncated]
-       (0, xh.useEffect)((() => {
-         var hh, bh;
-         if (null === vh) return;
-         const Bh = null === (hh = Hh.current) || void 0 === hh ? void 0 : hh.querySelector(`[data-lobby-manage-row="${CSS.escape(vh.name)}"]`);
-         null === Bh || void 0 === Bh || Bh.scrollIntoView({
-           block: "center"
-         }), null === Bh || void 0 === Bh || null === (bh = Bh.querySelector(".ProfilePreview")) || void 0 === bh || bh.focus({
-           preventScroll: !0
-         }), Zh(vh.seq)
-       }), [null === vh || void 0 === vh ? void 0 : vh.seq]);
-       const ph = hh => (bh, Bh) => (0, Ih.jsx)(Fh, {
+         text: gm,
+         canReconnect: cm = !1
+       } = am.c[Om], Km = mm === am.c.outdatedVersion.code || mm === am.c.loadRecaptchaError.code;
+       return {
+         code: mm,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L380-L479` → after: `L185-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L185-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L185-L232) · [Before (L380-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L380-L479)

```diff
-         place: (0, mh.b)(th, bh),
-         openedIn: hh,
-         isYou: bh === wh,
-         manage: Oh,
-         hiddenNames: Wh,
-         zIndex: Bh
-       }, bh);
-       return (0, Ih.jsxs)("div", {
-         ref: Hh,
-         className: "LobbyManagePage LobbyManagePlayers",
-         children: [Ch.here.length > 0 && (0, Ih.jsxs)(sh.e, {
-           className: "LobbyManageBox",
-           children: [(0, Ih.jsxs)("div", {
-             className: "LobbyManageBoxHeading",
-             children: [(0, Ih.jsx)(Xh.e, {
-               label: Rh("lobbyManage:here"),
- ... (84 more removed lines; see GitHub link above)
+         reason: "" !== gm ? gm : null !== Qm && void 0 !== Qm ? Qm : mm === am.c.gameOrPluginKick.code ? Ym : `Code: ${mm}`,
+         canReconnect: cm,
+         automaticallyReconnect: (0, Xm.v)(mm),
+         requiresRefresh: Km
+       }
+     }
+   },
+   42373: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => am
+     });
+     const am = {
+       destroy_stage_0: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAK0lEQVQYlWP8//8/IwMewIRPknQFjIyM/wmaYGdn9w9FE7IjYSagiFHsCwCM7A/Ccc+NjAAAAABJRU5ErkJggg==",
+       destroy_stage_1: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAQklEQVQYlYWPMQ4AIAgDOeO7+v9XWScMOGinpjmgYJt4aKQB/ASqKtwASeuGZxrbAEhyRJxe1JJ1debtRIZt6PfmBqYNG36KBWHbAAAAAElFTkSuQmCC",
+       destroy_stage_2: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAARUlEQVQYlYWPwQnAMAwDdaVr2ftPVfWVIBJC9DI6LMvYRpIAjzn1rMaq9wQAbwnd/SWUJNkmb1eVkx07zPK5PaLTu37xA3+wH3UI6vmHAAAAAElFTkSuQmCC",
+       destroy_stage_3: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAASUlEQVQYlW2PwQ3AMAjEfFXXYv+x3A+pSNqT+IBPMlEDkEQ6awdwMaJGzYTfVJUL4GydUFW5AbM5j2o+DrMEcE+g5dKzf/FrDjw47TfQdOS/BAAAAABJRU5ErkJggg==",
+ ... (32 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L490-L492` → after: `L235-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L235-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L235-L243) · [Before (L490-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L490-L492)

```diff
-     function rh(hh) {
-       const bh = new Set;
-       for (const Bh of hh) bh.add(Bh.toLowerCase());
+     function Km() {
+       if (null === nm) {
+         const mm = Om();
+         nm = mm, mm.then((xm => {
+           nm === mm && (gm = xm)
+         }), (() => {
+           nm === mm && (nm = null)
+         }))
+       }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L498-L607` → after: `L423-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L423-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L423-L492) · [Before (L498-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L498-L607)

```diff
-       let {
-         state: Vh,
-         lobbyName: kh,
-         listed: Oh,
-         isListed: vh,
-         ZC: Zh,
-         kS: Rh,
-         statusOf: nh
-       } = hh;
-       const {
-         t: Wh,
-         selectedLanguage: Th
-       } = (0, oh.D)(), Hh = (0, Yh.n)(), th = (0, fh.m)("players"), Kh = null === th.localId ? null : null !== (bh = null === (Bh = th.byId[th.localId]) || void 0 === Bh ? void 0 : Bh.name) && void 0 !== bh ? bh : null, mh = (0, xh.useMemo)((() => (0, eh.j)(Hh.friends, kh, Vh.her … [truncated]
-         let {
-           refused: bh,
-           listed: Bh,
- ... (94 more removed lines; see GitHub link above)
+       const [, am, Xm] = null !== (xm = /^panicked at (\S+?:\d+:\d+):?\s*(.*)/.exec(mm)) && void 0 !== xm ? xm : [];
+       return void 0 === am || void 0 === Xm ? {
+         at: "unknown",
+         words: "withheld"
+       } : {
+         at: am.slice(-Dm),
+         words: (null !== (Qm = Zm(Xm)) && void 0 !== Qm ? Qm : "withheld").slice(0, um)
+       }
+     }
+     let om = !1;
+     var Sm = Qm(8528),
+       Tm = Qm(42251),
+       rm = Qm(42260),
+       dm = Qm(42268),
+       sm = Qm(4214),
+       Gm = Qm(2491);
+ ... (54 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L612-L613` → after: `L602-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L602-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L602-L604) · [Before (L612-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L612-L613)

```diff
-         manage: bh,
-         listing: Bh
+         backend: Xm,
+         adPreload: Om,
+         coreRecycles: nm
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L616-L631` → after: `L607-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L607-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L607-L624) · [Before (L616-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L616-L631)

```diff
-         t: xh
-       } = (0, oh.D)(), kh = (hh, Bh) => ((0, Vh.reportAnalyticsClick)({
-         id: "lobby_manage.set_listing",
-         value: hh
-       }), bh.send({
-         type: "setListing",
-         field: hh,
-         value: Bh
-       }, `listing:${hh}`)), Oh = hh => {
-         const Bh = bh.statusOf(`listing:${hh}`);
-         return Bh && !Bh.ok && (0, Ih.jsx)("div", {
-           className: "LobbyManageFieldError",
-           children: (0, Ih.jsx)(Jh, {
-             status: Bh
-           })
-         })
+         kind: Ym,
+         code: cm,
+         site: Km,
+         fatal: em,
+         details: Fm
+       } = mm;
+       if (!em)
+         if (null === am || (0, ym.b)(am.errorKind) || Lx.has(am.dedupe)) {
+           if (zx >= qx) return;
+           zx++
+         } else Lx.add(am.dedupe);
+       const bm = {
+         ...Fm,
+         kind: Ym,
+         code: cm,
+         site: Km,
+ ... (2 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L633-L671` → after: `L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L626) · [Before (L633-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L633-L671)

```diff
-       return (0, Ih.jsxs)(sh.e, {
-         className: "LobbyManageBox LobbyManageListing",
-         children: [(0, Ih.jsx)(Xh.e, {
-           label: xh("lobbyManage:inWorldsList")
-         }), (0, Ih.jsxs)("div", {
-           className: "LobbyManageRuleRow",
-           children: [(0, Ih.jsx)("div", {
-             className: "SliderText",
-             children: xh("lobbyManage:description")
-           }), (0, Ih.jsx)(ah, {
-             value: Bh.description,
-             ariaLabel: xh("lobbyManage:description"),
-             wide: !0,
-             onSave: hh => kh("description", hh)
-           })]
-         }), Oh("description"), (0, Ih.jsxs)("div", {
- ... (23 more removed lines; see GitHub link above)
+       Om && (bm.adPreload = "true"), nm > 0 && (bm.coreRecycles = String(nm)), null !== am && (bm.errorKind = am.errorKind, bm.fingerprint = am.fingerprint), xm instanceof Error && "string" === typeof xm.stack && (bm.causeStack = xm.stack.slice(0, 2e3)), (0, gm.zD)(AQ(mm, xm), bm … [truncated]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L675-L716` → after: `L631-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L631-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L631-L632) · [Before (L675-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L675-L716)

```diff
-       let {
-         value: bh,
-         ariaLabel: Bh,
-         onSave: Vh
-       } = hh;
-       const kh = (0, xh.useRef)(null),
-         Oh = (0, xh.useRef)({
-           value: bh,
-           onSave: Vh
-         });
-       Oh.current = {
-         value: bh,
-         onSave: Vh
-       };
-       const vh = (0, xh.useRef)(null),
-         Zh = (0, xh.useRef)(!1),
- ... (26 more removed lines; see GitHub link above)
+       const xm = Hx;
+       return Hx = mm, xm
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L720-L734` → after: `L637-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L637-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L637-L638) · [Before (L720-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L720-L734)

```diff
-       let {
-         manage: bh
-       } = hh;
-       const {
-         lobbyName: Bh,
-         shownLobbyName: xh
-       } = (0, fh.m)("connectedGame");
-       return bh.state.you.canSetVisibility && null !== Bh ? (0, Ih.jsx)(hb, {
-         manage: bh,
-         lobbyName: Bh,
-         worldCode: null !== xh && void 0 !== xh ? xh : Bh
-       }, Bh) : (0, Ih.jsx)(bb, {
-         manage: bh,
-         lobbyName: null !== Bh && void 0 !== Bh ? Bh : ""
-       })
+       const xm = xQ;
+       return xQ = mm, xm
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L738` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L645) · [Before (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L738)

```diff
-       return hh.map((hh => hh.toLowerCase())).sort().join(",")
+       aQ = mm
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L742-L881` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L649) · [Before (L742-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L742-L881)

```diff
-       var bh;
-       let {
-         manage: Bh,
-         lobbyName: kh,
-         worldCode: Oh
-       } = hh;
-       const {
-         t: vh
-       } = (0, oh.D)(), {
-         settings: Zh,
-         loading: Rh,
-         change: nh,
-         retry: Wh,
-         refresh: Th
-       } = (0, ch.k)(kh), th = (0, Yh.n)(), {
-         state: fh
- ... (124 more removed lines; see GitHub link above)
+       XQ = mm
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L885-L889` → after: `L653-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L653-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L653-L721) · [Before (L885-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L885-L889)

```diff
-       var bh;
-       let {
-         manage: Bh,
-         lobbyName: xh
-       } = hh;
+       OQ = mm
+     }
+     const vQ = {
+         crash: "wasm_load",
+         unsupported: "wasm_load",
+         model: "wasm_load",
+         join: "matchmake_failed",
+         pageJoin: null,
+         coreError: null,
+         meshHeap: null,
+         recovered: null,
+         unstreamedLoad: null,
+         modelLate: null,
+         worldgenLoad: null,
+         texturePackLoad: null,
+         texturePackKeptOut: null,
+ ... (53 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L891-L952` → after: `L723-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L723-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L723-L800) · [Before (L891-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L891-L952)

```diff
-         t: kh
-       } = (0, oh.D)(), {
-         state: Oh
-       } = Bh, vh = (0, Zh.f)(), Rh = null !== (bh = Oh.whitelist) && void 0 !== bh ? bh : [];
-       return (0, Ih.jsxs)("div", {
-         className: "LobbyManagePage",
-         children: [(0, Ih.jsxs)(sh.e, {
-           className: "LobbyManageBox",
-           children: [(0, Ih.jsx)(Xh.e, {
-             label: kh("worldSocial:whoCanJoin")
-           }), (0, Ih.jsx)("div", {
-             className: "LobbyManageModeText",
-             children: kh(`worldSocial:${Oh.visibility}`)
-           })]
-         }), "whitelist" === Oh.visibility && Oh.you.canEditWhitelist && (0, Ih.jsx)(Uh, {
-           state: Oh,
- ... (46 more removed lines; see GitHub link above)
+         kind: Xm,
+         code: Om,
+         site: nm,
+         fatal: gm,
+         message: cm,
+         error: Km
+       } = mm, ym = !1 !== mm.toTransport && !KQ.has(Xm), em = !gm && ym && !yQ.has(Xm), Fm = {
+         kind: Xm,
+         code: Om,
+         site: nm,
+         fatal: gm,
+         message: cm,
+         details: null !== (xm = mm.details) && void 0 !== xm ? xm : {}
+       };
+       void 0 !== mm.countContext && (Fm.countContext = mm.countContext);
+       const bm = `${Om}@${nm}${void 0===mm.instance?"":`#${mm.instance}`}${gm?"!":""}`,
+ ... (62 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L954-L958` → after: `L802-L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L802-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L802-L873) · [Before (L954-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L954-L958)

```diff
-     var Bb = Bh(10949),
-       xb = Bh(1815);
-     const Vb = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
-     const kb = (0, xh.memo)((function(hh) {
-       var bh;
+ 
+     function kQ(mm) {
+       wQ("counts", (async () => {
+         null !== (0, pm.s)() && (await mm(), FQ = !0)
+       }))
+     }
+ 
+     function oQ() {
+       Qm.e(306).then((() => Qm(41923))).catch((mm => {
+         console.warn(`${kx} the counts' module didn't load ahead`, mm)
+       }))
+     }
+ 
+     function SQ(mm) {
+       PQ.has(mm.errorKind) || (PQ.add(mm.errorKind), kQ((async () => {
+         const {
+ ... (56 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L960-L966` → after: `L875-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L875-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L875-L876) · [Before (L960-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L960-L966)

```diff
-         rule: Bh,
-         value: xh,
-         status: Vh,
-         pending: kh,
-         hiddenNames: Oh,
-         rM: vh,
-         onAction: Zh
+         noGraphics: xm,
+         help: Qm
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L969-L981` → after: `L1024-L1155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1024-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L1024-L1155) · [Before (L969-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L969-L981)

```diff
-         t: Rh
-       } = (0, oh.D)(), nh = hh => vh(Bh, hh), Wh = (hh, bh) => {
-         Zh(Bh, hh, bh)
-       }, Th = (0, Lh.c)(Rh, Bh.label, Oh), Hh = Bh.info ? (0, Lh.c)(Rh, Bh.info, Oh) : void 0, th = Bh.placeholder ? (0, Lh.c)(Rh, Bh.placeholder, Oh) : void 0, fh = (null !== (bh = Bh.options) && void 0 !== bh ? bh : []).map((hh => ({
-         value: hh.value,
-         label: (0, Lh.c)(Rh, hh.label, Oh)
-       }))), Xh = Math.max(0, ...fh.map((hh => function(hh) {
-         let bh = 0;
-         for (const Bh of hh) bh += Vb.test(Bh) ? 2 : 1;
-         return bh
-       }(hh.label)))), mh = Vh && (0, Ih.jsx)("div", {
-         className: "LobbyManageRuleStatus",
-         children: (0, Ih.jsx)(Jh, {
+         gameNameWithVariation: xm,
+         lobbyName: Qm
+       } = (0, Om.e)();
+       return null !== xm && (!!(0, am.g)(xm) || mm === Sm.R.AudioUnknownSound && (0, Xm.i)(xm, Qm))
+     }
+ 
+     function qQ(mm, xm) {
+       if (mm !== Sm.R.RenderDeviceLost) return;
+       const Qm = xm >>> Sm.Z.LINKS_IN_FLIGHT_SHIFT & Sm.Z.LINKS_IN_FLIGHT_MAX,
+         am = xm >>> Sm.Z.OLDEST_LINK_SHIFT & Sm.Z.OLDEST_LINK_MAX;
+       return {
+         linksInFlight: String(Qm),
+         oldestLinkMs: String(am * Sm.Z.OLDEST_LINK_UNIT_MS)
+       }
+     }
+ 
+ ... (116 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L984-L1030` → after: `L3371-L3391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3371-L3391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3371-L3391) · [Before (L984-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L984-L1030)

```diff
-       }), wh = (0, Ih.jsxs)("div", {
-         className: "SliderText",
-         children: [Th, void 0 !== Hh && (0, Ih.jsx)(xb.b, {
-           className: "SettingsTextInputCircleInfo",
-           hoverInfo: Hh
-         })]
-       });
-       return "toggle" === Bh.kind ? (0, Ih.jsxs)(Ih.Fragment, {
-         children: [(0, Ih.jsx)(Bb.b, {
-           label: Th,
-           checked: !0 === xh,
-           circleInfoText: Hh,
-           disabled: kh,
-           onClick: nh
-         }), mh]
-       }) : "choice" === Bh.kind && fh.length <= 3 ? (0, Ih.jsxs)(Ih.Fragment, {
- ... (31 more removed lines; see GitHub link above)
+       }
+       async resendIfChanged(mm) {
+         var xm;
+         if (0 !== (mm & bm.h)) return;
+         let Qm;
+         try {
+           Qm = await this.wanted(mm)
+         } catch {
+           return
+         }(null !== (xm = Qm.url) && void 0 !== xm ? xm : void 0) === this.drawn.get(mm) || this.pending.has(mm) || this.written.has(mm) || this.fetch(mm, this.yy(mm, !1), Qm.url, Qm.inPlaceOf)
+       }
+       drain(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         if (null === mm) return;
+         let Qm = 0,
+           am = 0;
+ ... (5 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1032-L1043` → after: `L3393-L3407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3393-L3407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3393-L3407) · [Before (L1032-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1032-L1043)

```diff
-         }), "action" === Bh.kind && (0, Ih.jsxs)("div", {
-           className: "LobbyManageRuleInput",
-           children: [fh.length > 3 && (0, Ih.jsx)(Qh.e, {
-             options: fh,
-             value: {
-               value: "",
-               label: null !== th && void 0 !== th ? th : Th
-             },
-             disabled: kh,
-             revealOnOpen: !0,
-             onChange: hh => {
-               Wh(hh.value)
+           const gm = this.nextSeq;
+           new DataView(nm.payload.buffer, nm.payload.byteOffset, nm.payload.byteLength).setUint32(Vm.c, gm, !0);
+           const Ym = nm.attempt.held && nm.glb.byteLength > 0 && this.drawn.get(nm.file) === nm.url;
+           if (mm(um, Ym ? 1 : 0, nm.payload)) {
+             if (this.nextSeq = gm >= Pm - 1 ? 1 : gm + 1, this.ready.splice(am, 1), Qm += nm.payload.byteLength, this.pending.delete(nm.file), this.startupLeft.delete(nm.file), this.written.set(nm.file, {
+                 seq: gm,
+                 url: nm.url,
+                 empty: 0 === nm.glb.byteLength,
+                 failed: (0, Vm.f)(nm.payload),
+                 attempt: nm.attempt
+               }), nm.glb.byteLength > 0) try {
+               var Xm;
+               null === (Xm = this.onWritten) || void 0 === Xm || Xm.call(this, nm.file, nm.glb)
+             } catch (Om) {
+               console.warn("ModelFeed: reading the file's images failed", Om)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1045-L1066` → after: `L3409-L3417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3409-L3417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3409-L3417) · [Before (L1045-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1045-L1066)

```diff
-           }), fh.length > 0 && fh.length <= 3 && fh.map((hh => (0, Ih.jsx)(Kh.f, {
-             className: "SmallTextLight",
-             disabled: kh,
-             onClick: () => {
-               Wh(hh.value)
-             },
-             children: hh.label
-           }, hh.value))), 0 === fh.length && (0, Ih.jsx)(Kh.f, {
-             className: "SmallTextLight",
-             disabled: kh,
-             onClick: () => {
-               Wh()
-             },
-             children: null !== th && void 0 !== th ? th : Th
-           })]
-         }), "names" === Bh.kind && (0, Ih.jsx)(Ob, {
- ... (6 more removed lines; see GitHub link above)
+           } else {
+             if (null === xm || 0 === nm.glb.byteLength || xm(nm.payload.byteLength)) return;
+             this.ready.splice(am, 1);
+             const mm = new Jm(`${om(nm.url)}'s record is ${nm.payload.byteLength-Vm.b} bytes, more than the cmd ring can grow to take`);
+             this.ringRefused(nm.file, nm.attempt, nm.url, mm, !0)
+           }
+         }
+       }
+     }
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1069-L1118` → after: `L3420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3420) · [Before (L1069-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1069-L1118)

```diff
-       let {
-         names: bh,
-         pending: Bh,
-         onAction: Vh
-       } = hh;
-       const {
-         t: kh
-       } = (0, oh.D)(), Oh = (0, xh.useRef)(null), [vh, Zh] = (0, xh.useState)(""), Rh = () => {
-         const hh = vh.trim();
-         "" !== hh && (Vh(hh, "add"), Oh.current && (Oh.current.value = ""), Zh(""))
-       };
-       return (0, Ih.jsxs)("div", {
-         className: "LobbyManageNames",
-         children: [bh.map((hh => (0, Ih.jsxs)("div", {
-           className: "LobbyManageName",
-           children: [(0, Ih.jsx)("span", {
- ... (34 more removed lines; see GitHub link above)
+       return new Am(`presentation refused ${om(mm)}`)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1128-L1146` → after: `L3423-L3424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3423-L3424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3423-L3424) · [Before (L1128-L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1128-L1146)

```diff
-     function Zb(hh, bh) {
-       return vb.map((Bh => {
-         let {
-           group: xh,
-           title: Vh
-         } = Bh;
-         const kh = hh.filter((hh => hh.group === xh && void 0 === hh.parent)).map((Bh => {
-           const xh = !0 === bh(Bh) ? hh.filter((hh => hh.parent === Bh.key)) : [];
-           return {
-             rule: Bh,
-             children: xh
-           }
-         }));
-         return {
-           group: xh,
-           title: Vh,
- ... (3 more removed lines; see GitHub link above)
+     function om(mm) {
+       return mm.startsWith("data:") ? `${mm.slice(0,Math.min(Math.max(mm.indexOf(","),5),64))},...` : mm
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1150-L1161` → after: `L3442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3442) · [Before (L1150-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1150-L1161)

```diff
-       return hh.flatMap((hh => {
-         let {
-           items: bh
-         } = hh;
-         return bh.flatMap((hh => {
-           let {
-             rule: bh,
-             children: Bh
-           } = hh;
-           return [bh, ...Bh]
-         }))
-       }))
+       return mm.startsWith("data:")
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1166-L1200` → after: `L3447-L3461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3447-L3461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3447-L3461) · [Before (L1166-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1166-L1200)

```diff
-         manage: bh,
-         rowsShown: Bh
-       } = hh;
-       const {
-         t: kh
-       } = (0, oh.D)(), Oh = (0, fh.m)("hiddenPlayerNames"), {
-         rules: vh
-       } = bh.state, Rh = (0, Zh.f)(), nh = hh => {
-         const bh = Rh.get(hh.key);
-         return void 0 === bh ? hh.value : bh
-       }, Wh = Zb(vh, nh), [Th] = (0, xh.useState)((() => Rb(Wh).map((hh => hh.key)))), Hh = Bh === 1 / 0 ? null : new Set(Th.slice(0, Bh)), th = hh => null === Hh || Hh.has(hh.key), {
-         hold: Kh
-       } = Rh, mh = (0, xh.useCallback)(((hh, Bh) => {
-         (0, Vh.reportAnalyticsClick)({
-           id: "lobby_manage.set_rule",
-           value: hh.key
- ... (19 more removed lines; see GitHub link above)
+         onTableFailed: xm,
+         packUrl: Qm
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       cm().catch((mm => {
+         null === xm || void 0 === xm || xm(mm)
+       }));
+       const am = async xm => (await cm()).fileUrl((xm & ~Om) >>> 0, mm);
+       return {
+         startup: [],
+         url: async mm => {
+           if (Qm && 0 === (mm & Om)) {
+             const xm = await cm(),
+               am = xm.filePackName(mm),
+               Xm = null === am || "lifeform" === xm.fileSource(mm) ? null : Qm(am);
+             if (null !== Xm) return Xm
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1202-L1244` → after: `L3463-L3466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3463-L3466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3463-L3466) · [Before (L1202-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1202-L1244)

```diff
-         }, `rule:${hh.key}`, void 0 === xh ? kh("lobbyManage:setJustNow") : void 0)
-       }), [bh, kh]), lh = hh => {
-         const Bh = `rule:${hh.key}`;
-         return (0, Ih.jsx)(kb, {
-           rule: hh,
-           value: nh(hh),
-           status: bh.statusOf(Bh),
-           pending: bh.isPending(Bh),
-           hiddenNames: Oh,
-           rM: mh,
-           onAction: wh
-         }, hh.key)
-       };
-       return (0, Ih.jsx)("div", {
-         className: "LobbyManagePage LobbyManageRules",
-         children: Wh.map((hh => {
- ... (27 more removed lines; see GitHub link above)
+           return am(mm)
+         },
+         shippedUrl: am
+       }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1249-L1267` → after: `L3469-L3475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3469-L3475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3469-L3475) · [Before (L1249-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1249-L1267)

```diff
-     function Tb(hh) {
-       let {
-         sectionRef: bh,
-         held: Bh,
-         heading: xh,
-         children: Vh
-       } = hh;
-       return (0, Ih.jsxs)("section", {
-         ref: bh,
-         className: "ScrollSection",
-         "data-pad-initial-area": Bh || void 0,
-         children: [xh && (0, Ih.jsx)("div", {
-           className: "ScrollSectionHeading",
-           "data-pad-focusable": Bh || void 0,
-           "data-pad-unavailable": Bh || void 0,
-           children: (0, Ih.jsx)(Xh.e, {
- ... (3 more removed lines; see GitHub link above)
+     function cm() {
+       return Qm.e(60).then((() => Qm(45712)))
+     }
+     async function Km(mm) {
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+       return mm.startsWith("data:") ? (0, Xm.b)(mm.slice(mm.indexOf(",") + 1), xm) : (0, am.C)(mm, {
+         spare: xm
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1270-L1315` → after: `L3478-L3496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3478-L3496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3478-L3496) · [Before (L1270-L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1270-L1315)

```diff
-     var Hb = Bh(44987);
-     const tb = {
-         players: {
-           icon: "user-group",
-           title: "lobbyManage:players"
-         },
-         joining: {
-           icon: "door-open",
-           title: "lobbyManage:joining"
-         },
-         rules: {
-           icon: "list",
-           title: "lobbyManage:rules"
-         },
-         leaderboard: {
-           icon: "trophy",
- ... (30 more removed lines; see GitHub link above)
+   },
+   42369: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => cm,
+       c: () => Km,
+       f: () => Vm,
+       g: () => Dm,
+       j: () => Fm,
+       n: () => em,
+       r: () => bm
+     });
+     const am = 826427981,
+       Xm = 0,
+       Om = 1,
+       nm = 2,
+       gm = 44,
+ ... (3 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1317-L1328` → after: `L3498-L3505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3498-L3505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3498-L3505) · [Before (L1317-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1317-L1328)

```diff
-     function Kb(hh) {
-       let {
-         page: bh
-       } = hh;
-       const {
-         t: Bh
-       } = (0, oh.D)(), xh = tb[bh];
-       return (0, Ih.jsxs)(Ih.Fragment, {
-         children: [(0, Ih.jsx)(Th.b, {
-           name: xh.icon
-         }), " ", Bh(xh.title)]
-       })
+     function ym(mm, xm, Qm) {
+       const Xm = (new TextEncoder).encode(Qm),
+         Om = cm + 4 * (xm.length + 2),
+         nm = new Uint8Array(Om + (Xm.byteLength + 3 & -4)),
+         gm = new DataView(nm.buffer);
+       return gm.setUint32(0, mm, !0), gm.setUint32(cm, am, !0), xm.forEach(((mm, xm) => {
+         gm.setUint32(cm + 4 * (xm + 1), mm, !0)
+       })), gm.setUint32(Om - 4, Xm.byteLength, !0), nm.set(Xm, Om), nm
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1331-L1424` → after: `L3508-L3517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3508-L3517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3508-L3517) · [Before (L1331-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1331-L1424)

```diff
-     function mb(hh) {
-       var bh;
-       const {
-         t: Bh
-       } = (0, oh.D)(), {
-         pages: kh,
-         landing: Oh
-       } = hh, vh = (0, xh.useRef)(null), Zh = (0, xh.useRef)(null), Rh = (0, xh.useRef)(null), [Th] = (0, xh.useState)(null !== (bh = null === Oh || void 0 === Oh ? void 0 : Oh.page) && void 0 !== bh ? bh : null), Hh = null !== Th && kh.includes(Th) ? [Th, ...kh.filter((hh => hh  … [truncated]
-         const bh = Rb(Zb(hh.manage.state.rules, (hh => hh.value)));
-         return Math.max(1, Math.ceil(bh.length / fb))
-       })), Xh = Hh.flatMap((hh => "rules" === hh ? Array(fh).fill(hh) : [hh])), Kh = function(hh, bh) {
-         const [Bh, Vh] = (0, xh.useState)(hh), kh = Bh >= bh;
-         return kh && Bh !== 1 / 0 && Vh(1 / 0), (0, xh.useLayoutEffect)((() => {
-           if (kh) return;
-           let hh = !0;
-           return (0, th.g)().then((() => {
- ... (78 more removed lines; see GitHub link above)
+     function em(mm, xm) {
+       return ym(mm, [nm], xm)
+     }
+ 
+     function Fm(mm, xm) {
+       return ym(mm, [Om, Ym], xm)
+     }
+ 
+     function bm(mm, xm) {
+       return ym(mm, [Om, gm], xm)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1428-L1431` → after: `L3521-L3524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3521-L3524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3521-L3524) · [Before (L1428-L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1428-L1431)

```diff
-       return void 0 === (null === hh || void 0 === hh ? void 0 : hh.page) ? null : {
-         page: hh.page,
-         seq: hh.seq
-       }
+       const xm = cm;
+       if (mm.byteLength < xm + 8) return !1;
+       const Qm = new DataView(mm.buffer, mm.byteOffset, mm.byteLength);
+       return Qm.getUint32(xm, !0) === am && Qm.getUint32(xm + 4, !0) !== Xm
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1435-L1460` → after: `L3528-L3531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3528-L3531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3528-L3531) · [Before (L1435-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1435-L1460)

```diff
-       let {
-         leaderboard: bh
-       } = hh;
-       const Bh = (0, Zh.b)(),
-         Rh = (0, vh.l)((0, kh.d)()),
-         nh = (0, Oh.j)(),
-         [oh, Wh] = (0, xh.useState)((() => wb(nh))),
-         [Th, Hh] = (0, xh.useState)(null);
-       return (0, xh.useEffect)((() => {
-         null === nh && (0, Vh.reportAnalyticsClick)({
-           id: "lobby_manage.open",
-           value: "menu_tab"
-         })
-       }), []), (0, xh.useEffect)((() => {
-         null !== nh && (Wh((hh => (null === hh || void 0 === hh ? void 0 : hh.seq) === nh.seq ? hh : wb(nh))), void 0 !== nh.focusName && "players" === nh.page ? Hh({
-           name: nh.focusName,
- ... (10 more removed lines; see GitHub link above)
+       const xm = cm;
+       if (mm.byteLength < xm + 12) return !1;
+       const Qm = new DataView(mm.buffer, mm.byteOffset, mm.byteLength);
+       return Qm.getUint32(xm, !0) === am && Qm.getUint32(xm + 4, !0) === Om && Qm.getUint32(xm + 8, !0) === gm
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1463` → after: `L3534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3534) · [Before (L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1463)

```diff
-   42792: (hh, bh, Bh) => {
+   42145: (mm, xm, Qm) => {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1465-L1466` → after: `L3536-L3539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3536-L3539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3536-L3539) · [Before (L1465-L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1465-L1466)

```diff
-       e: () => nh,
-       h: () => Zh
+       d: () => Xm,
+       h: () => Km,
+       j: () => nm,
+       l: () => Ym
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1468-L1472` → after: `L3541-L3550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3541-L3550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3541-L3550) · [Before (L1468-L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1468-L1472)

```diff
-     var xh = Bh(1950),
-       Vh = Bh(2678),
-       kh = Bh(2639);
-     const Oh = 1e4;
-     let vh = 0;
+     var am = Qm(41938);
+     class Xm extends Error {
+       constructor(mm, xm) {
+         let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         super(`${mm}: the module trapped${Qm?" in an earlier call":""}: ${String(xm)}`, {
+           cause: xm
+         }), this.site = mm, this.trap = xm, this.earlier = Qm, this.name = "ModuleTrapError", xm instanceof Error && void 0 !== xm.stack && (this.stack = `${this.name}: ${this.message}\n${xm.stack}`)
+       }
+     }
+     const Om = new WeakMap;
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1475-L1497` → after: `L3553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3553) · [Before (L1475-L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1475-L1497)

```diff
-       const bh = ++vh;
-       return new Promise((Bh => {
-         const vh = bh => {
-             Zh(), clearTimeout(Rh), !1 === (null === bh || void 0 === bh ? void 0 : bh.ok) && (0, xh.reportAnalyticsClick)({
-               id: "lobby_manage.refused",
-               value: hh.type
-             }), Bh(bh)
-           },
-           Zh = Vh.c.subscribe("lobbyManage", (hh => {
-             const Bh = function(hh, bh) {
-               var Bh;
-               return null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.results.find((hh => hh.requestId === bh))) && void 0 !== Bh ? Bh : null
-             }(hh, bh);
-             null !== Bh && vh(Bh)
-           })),
-           Rh = setTimeout((() => {
- ... (7 more removed lines; see GitHub link above)
+       return Om.has(mm)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1499-L1552` → after: `L3555-L3557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3555-L3557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3555-L3557) · [Before (L1499-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1499-L1552)

```diff
-     const Rh = [{
-       translationKey: "lobbyManageEntry:noAnswer"
-     }];
-     class nh {
-       constructor(hh) {
-         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zh;
-         this.onChange = hh, this.sendAction = bh, this.pending = new Map, this.statuses = new Map
-       }
-       send(hh, bh, Bh) {
-         var xh;
-         return this.statuses.delete(bh), this.pending.set(bh, (null !== (xh = this.pending.get(bh)) && void 0 !== xh ? xh : 0) + 1), this.sendAction(hh).then((hh => {
-           var xh;
-           const Vh = null !== hh && void 0 !== hh ? hh : {
-               requestId: -1,
-               ok: !1,
-               message: Rh
- ... (38 more removed lines; see GitHub link above)
+ 
+     function gm(mm, xm) {
+       Om.has(mm) || Om.set(mm, xm)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1563-L1568` → after: `L3560-L3561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3560-L3561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3560-L3561) · [Before (L1563-L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1563-L1568)

```diff
-     function kh(hh, bh, Bh) {
-       return bh.map((bh => {
-         if ("string" === typeof bh) return bh;
-         const xh = "str" in bh ? bh.str : bh;
-         return "string" === typeof xh ? xh : "entityName" in xh ? xh.entityName : "translationKey" in xh ? hh(xh.translationKey, (0, Vh.t)(xh.params, Bh)) : ""
-       })).join("")
+     function Ym(mm, xm) {
+       return !!(0, am.c)(xm) && (gm(mm, xm), !0)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1571-L1574` → after: `L3568-L3597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3568-L3597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3568-L3597) · [Before (L1571-L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1571-L1574)

```diff
-     function Oh(hh, bh, Bh, kh, Oh) {
-       return Oh - kh < 6e4 ? hh(`${Bh}JustNow`) : hh(Bh, {
-         time: (0, xh.R)((0, Vh.p)(bh, Bh), kh, Oh)
-       })
+     function Km(mm, xm, Qm) {
+       let nm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
+       return Om.has(mm) ? Promise.reject(new Xm(xm, Om.get(mm), !0)) : new Promise(((Om, Ym) => {
+         const Km = Qm => {
+             gm(mm, Qm), Fm(), Ym(new Xm(xm, Qm))
+           },
+           ym = mm => {
+             mm instanceof WebAssembly.RuntimeError ? Km(mm) : (Fm(), Ym(mm))
+           },
+           em = cm.map((mm => {
+             let [xm, Qm] = mm;
+             return [xm, mm => {
+               const xm = Qm(mm);
+               (0, am.c)(xm) && Km(xm)
+             }]
+           })),
+ ... (14 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1577` → after: `L3600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3600) · [Before (L1577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1577)

```diff
-   42798: (hh, bh, Bh) => {
+   42251: (mm, xm, Qm) => {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1585` → after: `L3616-L3620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3616-L3620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3616-L3620) · [Before (L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1585)

```diff
-       k: () => kh
+       k: () => zm,
+       o: () => jm,
+       r: () => Wm,
+       t: () => qm,
+       x: () => Mm
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1587` → after: `L3622-L3661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3622-L3661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3622-L3661) · [Before (L1587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1587)

```diff
-     const xh = 2;
+     var am = Qm(896),
+       Xm = Qm(8532),
+       Om = Qm(42254),
+       nm = Qm(42260);
+     const gm = 1,
+       Ym = 18,
+       cm = 19,
+       Km = 20,
+       ym = 21,
+       em = 22,
+       Fm = 25,
+       bm = 23,
+       Vm = 24,
+       Dm = {
+         [gm]: "link",
+         2: "draw",
+ ... (24 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1590-L1593` → after: `L3664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3664) · [Before (L1590-L1593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1590-L1593)

```diff
-       const xh = hh.filter((hh => hh.name !== bh)),
-         Vh = xh.filter((hh => "none" === hh.role)).sort(((hh, bh) => bh.at - hh.at)),
-         kh = xh.filter((hh => "none" !== hh.role)).sort(((hh, bh) => Bh.indexOf(hh.role) - Bh.indexOf(bh.role) || bh.at - hh.at));
-       return [...hh.some((hh => hh.name === bh)) && null !== bh ? [bh] : [], ...[...Vh, ...kh].map((hh => hh.name))]
+       return mm === Ym ? "program retry" : mm === gm ? "program link" : mm === ym ? "program link stall" : mm === em ? "program link pending" : mm === Fm ? "program preview link pending" : mm === cm || mm === Km || mm === bm || mm === Vm ? `program ${xm} ${Qm}` : "program"
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1597-L1603` → after: `L3679-L3737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3679-L3737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3679-L3737) · [Before (L1597-L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1597-L1603)

```diff
-       const Bh = hh.banned.map((hh => hh.name)),
-         xh = new Set(Bh);
-       return {
-         here: Vh(hh.here, bh, hh.roles.map((hh => hh.role))),
-         away: hh.away.filter((hh => !xh.has(hh.name))).map((hh => hh.name)),
-         banned: Bh
-       }
+       return mm !== Xm.I.RenderInternal ? null : xm === Pm ? "recovered" : xm === tm ? "failed" : null
+     }
+ 
+     function Zm(mm, xm) {
+       return void 0 !== mm && null !== xm && mm.includes("model code") ? `${xm} pack: ${mm}` : mm
+     }
+ 
+     function km(mm) {
+       return "recovered" === mm ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
+     }
+     const om = {
+         0: "transform",
+         1: "object",
+         2: "instance batch",
+         3: "material",
+         4: "terrain part",
+ ... (43 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1607-L1618` → after: `L3765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3765) · [Before (L1607-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1607-L1618)

```diff
-       const xh = new Set([...hh.here, ...hh.away, ...hh.banned]),
-         Vh = kh(bh, Bh),
-         Oh = bh => {
-           const Bh = Vh[bh].filter((hh => !xh.has(hh)));
-           for (const hh of Bh) xh.add(hh);
-           return [...hh[bh], ...Bh]
-         };
-       return {
-         here: Oh("here"),
-         away: Oh("away"),
-         banned: Oh("banned")
-       }
+       return mm === Xm.I.RenderSerialLinks && (xm & (1 << Bm) - 1) === Qm ? xm >>> Bm : null
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1622-L1638` → after: `L3769-L3773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3769-L3773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3769-L3773) · [Before (L1622-L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1622-L1638)

```diff
-       const Bh = hh.here.find((hh => hh.name === bh));
-       if (Bh) return {
-         section: "here",
-         player: Bh
-       };
-       const xh = hh.banned.find((hh => hh.name === bh));
-       if (xh) return {
-         section: "banned",
-         bannedAt: xh.at
-       };
-       const Vh = hh.away.find((hh => hh.name === bh));
-       return Vh ? {
-         section: "away",
-         player: Vh
-       } : {
-         section: "gone"
- ... (1 more removed lines; see GitHub link above)
+       return mm === Xm.I.RenderSerialLinks && (255 & xm) === rm
+     }
+ 
+     function Mm(mm, xm) {
+       return mm === Xm.I.RenderSerialLinks && (void 0 !== sm[255 & xm] || null !== pm(mm, xm, Im) || null !== pm(mm, xm, Em))
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1641-L1646` → after: `L3776-L3778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3776-L3778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3776-L3778) · [Before (L1641-L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1641-L1646)

```diff
-       gamemode: !1,
-       roles: [],
-       fixedRole: null,
-       kick: !1,
-       ban: !1,
-       unban: !1
+       8: "view",
+       9: "minute",
+       10: "loss"
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1649-L1651` → after: `L3781-L3782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3781-L3782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3781-L3782) · [Before (L1649-L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1649-L1651)

```diff
-     function Rh(hh) {
-       const bh = hh.can.roles.filter((bh => "none" !== bh || "none" !== hh.role));
-       return bh.some((bh => bh !== hh.role)) ? bh : []
+     function Wm(mm, xm) {
+       return mm === Xm.I.RenderSerialLinks && void 0 !== Nm[xm]
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1655-L1670` → after: `L3786-L3790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3786-L3790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3786-L3790) · [Before (L1655-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1655-L1670)

```diff
-       if ("banned" === hh.section) return {
-         ...Zh,
-         unban: !0
-       };
-       if ("gone" === hh.section) return Zh;
-       const {
-         player: Bh
-       } = hh, xh = "here" === hh.section, Vh = Rh(Bh), kh = xh && bh && null !== Bh.gamemode && Bh.can.gamemode;
-       return {
-         gamemode: kh,
-         roles: Vh,
-         fixedRole: 0 !== Vh.length || "none" === Bh.role && !kh ? null : Bh.role,
-         kick: xh && Bh.can.kick,
-         ban: Bh.can.ban,
-         unban: !1
-       }
+       return mm === Xm.I.RenderInternal && (xm >>> 8 & 255) === em
+     }
+ 
+     function qm(mm, xm) {
+       return mm === Xm.I.RenderInternal && (xm >>> 8 & 255) === Fm
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1674` → after: `L3794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3794) · [Before (L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1674)

```diff
-       return hh.here.filter((hh => hh.name !== bh && "none" === hh.role && hh.can.kick)).length
+       return mm === Xm.I.RenderSerialLinks && void 0 !== im[15 & xm]
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1676-L1684` → after: `L3796-L3803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3796-L3803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3796-L3803) · [Before (L1676-L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1676-L1684)

```diff
-   },
-   43002: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => Oh,
-       f: () => vh
-     });
-     var xh = Bh(52),
-       Vh = Bh(4869),
-       kh = Bh(42792);
+     const Lm = {
+       1280: "invalid enum",
+       1281: "invalid value",
+       1282: "invalid operation",
+       1285: "out of memory",
+       1286: "invalid framebuffer operation",
+       37442: "context lost"
+     };
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1686-L1710` → after: `L3805-L3807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3805-L3807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3805-L3807) · [Before (L1686-L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1686-L1710)

```diff
-     function Oh() {
-       const hh = (0, Vh.h)("lobbyManage"),
-         [bh, Bh] = (0, xh.useReducer)((hh => hh + 1), 0),
-         [Oh] = (0, xh.useState)((() => new kh.e(Bh)));
-       return (0, xh.useEffect)((() => {
-         const hh = Oh.nextDeadline();
-         if (null === hh) return;
-         const bh = setTimeout((() => {
-           Oh.expire(Date.now()), Bh()
-         }), Math.max(0, hh - Date.now()));
-         return () => {
-           clearTimeout(bh)
-         }
-       })), (0, xh.useMemo)((() => null === hh ? null : {
-         state: hh,
-         send: (hh, bh, xh) => {
- ... (9 more removed lines; see GitHub link above)
+     function Cm(mm, xm) {
+       var Qm;
+       return null !== (Qm = mm[xm]) && void 0 !== Qm ? Qm : (0, nm.e)(xm)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1714-L1725` → after: `L3811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3811) · [Before (L1714-L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1714-L1725)

```diff
-       const [hh, bh] = (0, xh.useState)(new Map);
-       return {
-         get: bh => hh.get(bh),
-         hold: (0, xh.useCallback)(((hh, Bh, xh) => {
-           bh((bh => new Map(bh).set(hh, Bh))), xh.then((() => {
-             bh((bh => {
-               const Bh = new Map(bh);
-               return Bh.delete(hh), Bh
-             }))
-           }))
-         }), [])
-       }
+       return (0, nm.e)((0, Om.b)())
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1734-L1791` → after: `L3814-L3827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3814-L3827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3814-L3827) · [Before (L1734-L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1734-L1791)

```diff
-     function Vh(hh) {
-       let {
-         pages: bh,
-         bodyRef: Bh,
-         innerRef: Vh,
-         tabsRef: kh,
-         mountedCount: Oh,
-         lastMounted: vh,
-         placeFocused: Zh
-       } = hh;
-       const Rh = (0, xh.useRef)(new Map),
-         [nh, oh] = (0, xh.useState)(null),
-         Wh = (0, xh.useRef)(nh),
-         Th = (0, xh.useRef)(0),
-         [Hh, th] = (0, xh.useState)(bh[0]),
-         fh = null !== nh && void 0 !== nh ? nh : bh.includes(Hh) ? Hh : bh[0],
- ... (42 more removed lines; see GitHub link above)
+     function Hm(mm, xm) {
+       switch (mm) {
+         case Xm.I.RenderSceneRowNotDrawn:
+           return {
+             words: ` ${Cm(om,xm)}`, instance: String(xm), group: String(mm)
+           };
+         case Xm.I.RenderChunkMeshNotDrawn: {
+           const Qm = 0 === (128 & xm) ? "" : " shortage",
+             am = xm >>> 8;
+           return {
+             words: ` ${Cm(Sm,127&xm)}${Qm}${0===am?"":` kind ${(0,nm.e)(am)}`}`,
+             instance: String(xm),
+             group: String(mm)
+           }
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1793-L1819` → after: `L3829-L3923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3829-L3923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3829-L3923) · [Before (L1793-L1819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1793-L1819)

```diff
-       }), []);
-       const ih = (0, xh.useRef)(new Map);
-       return {
-         lit: fh,
-         held: nh,
-         jumpTo: hh => {
-           Kh(hh), mh(hh)
-         },
-         placeHeld: wh,
-         sectionRef: hh => {
-           let bh = ih.current.get(hh);
-           return void 0 === bh && (bh = bh => {
-             bh ? Rh.current.set(hh, bh) : Rh.current.delete(hh)
-           }, ih.current.set(hh, bh)), bh
-         },
-         scrollerProps: {
- ... (11 more removed lines; see GitHub link above)
+         case Xm.I.RenderInternal: {
+           const Qm = Cm(Jm, 255 & xm),
+             am = xm >>> 8 & 255;
+           if (0 === am) {
+             const am = Am(mm, xm);
+             return null !== am ? {
+               words: ` ${Qm}`,
+               instance: String(xm),
+               group: "model pack retry",
+               gpuDetails: {
+                 modelPackRetry: am
+               }
+             } : {
+               words: ` ${Qm}`,
+               instance: String(xm),
+               group: String(mm)
+ ... (79 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1824-L1836` → after: `L3930-L3931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3930-L3931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3930-L3931) · [Before (L1824-L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1824-L1836)

```diff
-   },
-   42921: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => oh
-     });
-     var xh = Bh(52),
-       Vh = Bh(1326),
-       kh = Bh.n(Vh),
-       Oh = Bh(2240),
-       vh = Bh(1924),
-       Zh = Bh(1937),
-       Rh = Bh(1835),
-       nh = Bh(1364);
+     const mx = 2,
+       xx = new Map;
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1840-L1896` → after: `L3935-L3938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3935-L3938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3935-L3938) · [Before (L1840-L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1840-L1896)

```diff
-         label: bh,
-         icon: Bh,
-         placeholder: Vh,
-         onSubmit: oh
-       } = hh;
-       const Wh = (0, xh.useRef)(null),
-         [Th, Hh] = (0, xh.useState)(""),
-         [th, fh] = (0, xh.useState)("Enter"),
-         [Xh, Kh] = (0, xh.useState)(null);
-       (0, xh.useEffect)((() => {
-         if ("Success" !== th && "Error" !== th) return;
-         const hh = setTimeout((() => {
-           "Success" === th && Wh.current && (Wh.current.value = "", Hh("")), fh("Enter")
-         }), "Success" === th ? 1e3 : 4e3);
-         return () => {
-           clearTimeout(hh)
- ... (41 more removed lines; see GitHub link above)
+         group: xm,
+         instance: Qm
+       } = mm, am = xx.get(xm);
+       return void 0 === am && (am = [], xx.set(xm, am)), !am.includes(Qm) && (am.length >= mx || (am.push(Qm), !1))
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1917-L1968` → after: `L3941-L3946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3941-L3946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3941-L3946) · [Before (L1917-L1968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1917-L1968)

```diff
-     function oh(hh) {
-       let {
-         visibility: bh,
-         onPick: Bh
-       } = hh;
-       const {
-         t: Vh
-       } = (0, Oh.D)(), oh = (0, xh.useRef)([]);
-       return (0, Zh.jsx)("div", {
-         className: "WorldSocialTiles",
-         role: "group",
-         "aria-label": Vh("worldSocial:whoCanJoin"),
-         children: nh.map(((hh, xh) => {
-           const Oh = hh === bh;
-           return (0, Zh.jsxs)("button", {
-             ref: hh => {
- ... (36 more removed lines; see GitHub link above)
+     function ax() {
+       return xx.size > 0
+     }
+ 
+     function Xx() {
+       xx.clear()
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1971` → after: `L3949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3949) · [Before (L1971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1971)

```diff
-   42916: (hh, bh, Bh) => {
+   42334: (mm, xm, Qm) => {
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1975-L1978` → after: `L3954-L4001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3954-L4001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3954-L4001) · [Before (L1975-L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1975-L1978)

```diff
-     var xh = Bh(1467),
-       Vh = Bh(3860),
-       kh = Bh(7290),
-       Oh = Bh(1364);
+     var am = Qm(6531),
+       Xm = Qm(6538),
+       Om = Qm(2365),
+       nm = Qm(23),
+       gm = Qm(7347),
+       Ym = Qm(6444),
+       cm = Qm(941),
+       Km = Qm(32),
+       ym = (Qm(6485), Qm(6502));
+     const em = "lowFullModelDraw";
+ 
+     function Fm() {
+       const mm = (0, cm.y)(),
+         xm = null === mm ? void 0 : function(mm) {
+           return "adreno_6" === mm ? (0, ym.f)() ? .1 : 1 : "adreno_7" === mm ? .1 : void 0
+         }(mm);
+ ... (32 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1981-L1995` → after: `L4004-L4158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4004-L4158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4004-L4158) · [Before (L1981-L1995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1981-L1995)

```diff
-       let {
-         pW: bh,
-         children: Bh,
-         ...vh
-       } = hh;
-       const {
-         t: Zh
-       } = (0, xh.D)();
-       return (0, Oh.jsx)("div", {
-         className: "WhitelistTickRow",
-         "data-click-sound": "on",
-         onClick: () => {
-           bh.onChange(!bh.on)
-         },
-         children: (0, Oh.jsx)(Vh.g, {
+       var xm;
+       return null !== (xm = mm.harnessPolicy) && void 0 !== xm ? xm : dm
+     }
+     class Gm {
+       constructor(mm) {
+         this.deps = mm, this.pagePack = void 0, this.loaded = null, this.policy = dm, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this. … [truncated]
+           status: "none"
+         }))).then((async mm => (this.loaded = mm, "active" === mm.status && (this.handOverToPreviews(mm.pack, sm(mm)), this.policy = await this.homePolicy(mm), this.handOver()), mm)))
+       }
+       async join(mm) {
+         this.leave();
+         const xm = this.game,
+           [Qm, Om] = await Promise.all([this.pagePack, this.policyOf(mm)]);
+         if (xm !== this.game || "none" === Qm.status || rm) return null;
+         const nm = "active" === Qm.status ? (0, am.v)(Qm.pack, Om) : (0, Xm.p)(Qm.variants, Om);
+         if (nm && "active" === Qm.status && null === this.packCore()) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
+ ... (139 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1997-L2017` → after: `L4160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4160) · [Before (L1997-L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L1997-L2017)

```diff
-           opensProfileCard: !1,
-           children: (0, Oh.jsxs)("div", {
-             className: "WhitelistTickRowActions",
-             "data-click-sound": "off",
-             onClick: hh => {
-               hh.stopPropagation()
-             },
-             children: [Bh, (0, Oh.jsx)("label", {
-               className: "WhitelistTickRowTick",
-               children: (0, Oh.jsx)(kh.c, {
-                 checked: bh.on,
-                 disabled: !1,
-                 ariaLabel: Zh("worldSocial:letJoin", {
-                   playerName: vh.playerSocialPreview.name
-                 }),
-                 onChange: hh => {
- ... (5 more removed lines; see GitHub link above)
+           policy: xm
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2019` → after: `L4162-L4169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4162-L4169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4162-L4169) · [Before (L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L2019)

```diff
-       })
+       }
+       homePolicy(mm) {
+         const xm = this.deps.likelyGame();
+         return null !== mm.harnessPolicy || null === xm ? Promise.resolve(sm(mm)) : this.policyOf(xm)
+       }
+       policyOf(mm) {
+         return this.deps.policyOf(mm).catch((mm => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", mm), dm)))
+       }
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2021-L2040` → after: `L4171-L4172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4171-L4172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4171-L4172) · [Before (L2021-L2040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L2021-L2040)

```diff
-   },
-   42908: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => Kh
-     });
-     var xh = Bh(52),
-       Vh = Bh(1326),
-       kh = Bh.n(Vh),
-       Oh = Bh(1467),
-       vh = Bh(2150),
-       Zh = Bh(87),
-       Rh = Bh(19),
-       nh = Bh(1950),
-       oh = Bh(6017),
-       Wh = Bh(7226),
-       Th = Bh(39615),
- ... (4 more removed lines; see GitHub link above)
+     const fm = "wasmShaderPackNotice";
+     let hm = !1;
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2042-L2077` → after: `L4174-L4217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4174-L4217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4174-L4217) · [Before (L2042-L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L2042-L2077)

```diff
-     function Kh(hh) {
-       let {
-         worldCode: bh,
-         message: Bh,
-         discordInvite: Vh,
-         pending: Kh
-       } = hh;
-       const {
-         t: mh
-       } = (0, Oh.D)(), {
-         isTouchScreen: wh
-       } = (0, Rh.m)(["isTouchScreen"]), [lh] = (0, xh.useState)(wh), Ch = Zh.featureFlags.canUseInviteLinks || (0, oh.c)(), ih = (0, Th.j)(Ch && null === Bh), [Yh, Qh] = (0, oh.k)(), Lh = (0, xh.useRef)(null);
-       if (null !== Bh) return (0, Xh.jsxs)("div", {
-         className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
-         children: [(0, Xh.jsx)(th.b, {
-           name: "lock"
- ... (20 more removed lines; see GitHub link above)
+     function Um(mm, xm, Xm, Om, cm) {
+       let Km = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
+       const ym = "compatibility_mode" === (null === cm || void 0 === cm ? void 0 : cm.reason),
+         em = ym ? null : mm,
+         bm = ym ? null : xm,
+         Dm = Promise.all([Promise.resolve().then((() => Qm(6464))), Promise.resolve().then((() => Qm(6511)))]).then((mm => {
+           let [{
+             noteShaderPackPresetRenderer: xm
+           }, {
+             noteShaderPackPresetV2Renderer: Qm,
+             presetV2RendererOf: am
+           }] = mm;
+           xm((() => Promise.resolve(null !== em && "webgpu" === (null === cm || void 0 === cm ? void 0 : cm.backend)))), Qm(am(null !== em, cm))
+         })).catch((mm => {
+           Om("the shader pack preset test could not load", mm)
+         }));
+ ... (28 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2080-L2099` → after: `L4220-L4228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4220-L4228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4220-L4228) · [Before (L2080-L2099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L2080-L2099)

```diff
-           })
-         };
-       return (0, Xh.jsxs)("div", {
-         className: kh()("WorldSocialLinkRow", {
-           WorldSocialLinkRowShares: dh
-         }),
-         children: [!Ch && (0, Xh.jsx)("span", {
-           className: "WorldSocialCodeLabel",
-           children: mh("worldSocial:worldCode")
-         }), (0, Xh.jsx)(fh.c, {
-           as: "input",
-           level: 2,
-           surface: "input",
-           ref: Lh,
-           className: "WorldSocialLink",
-           readOnly: !0,
- ... (4 more removed lines; see GitHub link above)
+             const Qm = (0, am.n)(gm.builtIn) && (null !== mm || Fm());
+             return {
+               status: "active",
+               pack: {
+                 builtIn: gm.builtIn,
+                 plantless: Qm
+               },
+               harnessPolicy: Om()
+             }
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2101-L2126` → after: `L4230-L4277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4230-L4277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4230-L4277) · [Before (L2101-L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L2101-L2126)

```diff
-         }), (0, Xh.jsxs)(Hh.c, {
-           className: "WorldSocialCopy",
-           disabled: Kh || null === ph,
-           onClick: () => {
-             Ih(!1)
-           },
-           children: [(0, Xh.jsx)(th.b, {
-             name: Yh ? "check" : "copy"
-           }), " ", mh(Yh ? "general:copied" : "general:copy")]
-         }), Vh && (0, Xh.jsxs)(Hh.c, {
-           className: "WorldSocialCopy",
-           disabled: Kh,
-           onClick: Wh.openDiscordInvite,
-           children: [(0, Xh.jsx)(th.b, {
-             name: "user-plus"
-           }), " ", mh("general:invite")]
- ... (10 more removed lines; see GitHub link above)
+           const {
+             shaderPackTextures: Ym
+           } = await Qm.e(168).then((() => Qm(11074)));
+           return {
+             status: "active",
+             pack: {
+               variants: gm.variants,
+               layers: Ym().layers,
+               keepCircleShadows: gm.keepCircleShadows
+             },
+             harnessPolicy: Om()
+           }
+         }(Km, Om)),
+         policyOf: Nm,
+         likelyGame: Vm.i,
+         core: em,
+ ... (32 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2130` → after: `L4291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4291) · [Before (L2130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L2130)

```diff
-   42913: (hh, bh, Bh) => {
+   42268: (mm, xm, Qm) => {
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2133-L2134` → after: `L4294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4294) · [Before (L2133-L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L2133-L2134)

```diff
-       h: () => Wh,
-       i: () => oh
+       f: () => Om
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2136-L2157` → after: `L4296-L4307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4296-L4307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4296-L4307) · [Before (L2136-L2157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L2136-L2157)

```diff
-     var xh = Bh(391),
-       Vh = Bh(1467),
-       kh = Bh(2139),
-       Oh = Bh(3860),
-       vh = Bh(3306),
-       Zh = Bh(1924),
-       Rh = Bh(42916),
-       nh = Bh(1364);
- 
-     function oh(hh, bh) {
-       var Bh;
-       return {
-         isError: !1,
-         name: hh,
-         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
-         cosmetics: null !== bh && void 0 !== bh ? bh : {},
- ... (6 more removed lines; see GitHub link above)
+     var am = Qm(8528);
+     const Xm = new Map([
+       [1, "entities"],
+       [2, "particle bursts"],
+       [3, "particle systems"],
+       [4, "particle rings"],
+       [5, "particle opts"],
+       [6, "particle updates"],
+       [7, "view model"],
+       [8, "animations"],
+       [9, "text"]
+     ]);
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2160-L2202` → after: `L4310-L4311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4310-L4311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4310-L4311) · [Before (L2160-L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L2160-L2202)

```diff
-       let {
-         player: bh,
-         isFriend: Bh = !1,
-         status: xh,
-         showLocation: Zh = void 0 === xh,
-         pW: oh,
-         onSendFriendRequest: Wh,
-         actions: Th,
-         zIndex: Hh
-       } = hh;
-       const {
-         t: th
-       } = (0, Vh.D)();
-       let fh = xh;
-       null !== oh && void 0 !== oh && oh.on && (fh = (0, nh.jsxs)(nh.Fragment, {
-         children: [null !== xh && void 0 !== xh ? xh : (0, nh.jsx)(vh.c, {
- ... (27 more removed lines; see GitHub link above)
+       const xm = Xm.get(mm >>> am.Hd.STORE_SHIFT);
+       return void 0 === xm ? "unnamed store full" : `${xm} full at ${mm&am.Hd.ROWS}`
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2206-L2232` → after: `L4315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4315) · [Before (L2206-L2232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L2206-L2232)

```diff
-       let {
-         row: bh,
-         pW: Bh,
-         canInvite: xh,
-         pending: kh,
-         invited: Oh,
-         onInvite: vh,
-         zIndex: Rh
-       } = hh;
-       const {
-         t: oh
-       } = (0, Vh.D)(), Th = "online" === bh.place ? Zh.c : Zh.f;
-       return (0, nh.jsx)(Wh, {
-         player: bh.friend,
-         isFriend: !0,
-         status: "here" === bh.place ? oh("worldSocial:inThisWorld") : void 0,
- ... (11 more removed lines; see GitHub link above)
+       return "store " + (mm >>> am.Hd.STORE_SHIFT)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2235` → after: `L4318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4318) · [Before (L2235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L2235)

```diff
-   42899: (hh, bh, Bh) => {
+   42371: (mm, xm, Qm) => {
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2239` → after: `L4324-L4325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4324-L4325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4324-L4325) · [Before (L2239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L2239)

```diff
-       k: () => Th
+       l: () => Km,
+       m: () => em
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2241-L2245` → after: `L4327-L4335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4327-L4335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4327-L4335) · [Before (L2241-L2245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L2241-L2245)

```diff
-     var xh = Bh(52),
-       Vh = Bh(3127),
-       kh = Bh(2678),
-       Oh = Bh(1391),
-       vh = Bh(2150);
+     var am = Qm(42e3),
+       Xm = Qm(42373);
+     const Om = "atlas:",
+       nm = 3e4;
+     class gm extends Error {
+       constructor(mm, xm) {
+         super(`fetching ${mm} answered HTTP ${xm}`), this.url = mm, this.status = xm, this.name = "TerrainTextureFetchError"
+       }
+     }
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2248-L2255` → after: `L4338-L4375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4338-L4375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4338-L4375) · [Before (L2248-L2255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L2248-L2255)

```diff
-       const bh = {
-         lobbyName: hh,
-         answer: null,
-         response: Vh.e.getSocialSettings(hh)
-       };
-       return bh.response.then((hh => {
-         bh.answer = hh
-       })), bh
+       if (!mm.startsWith(Om)) return null;
+       const xm = Number(mm.slice(Om.length));
+       return Number.isInteger(xm) && xm >= 0 ? xm : null
+     }
+     async function cm() {
+       const mm = await Qm.e(9).then((() => Qm(40004)));
+       return {
+         atlasSheets: mm.blockAtlasUrls,
+         texture: xm => {
+           var Qm, am, Om;
+           return null !== (Qm = null !== (am = null !== (Om = mm.animatedBlockTextures[xm]) && void 0 !== Om ? Om : mm.rotatedBlockTextures[xm]) && void 0 !== am ? am : Xm.b[xm]) && void 0 !== Qm ? Qm : null
+         }
+       }
+     }
+     async function Km(mm) {
+       const xm = new AbortController,
+ ... (22 more added lines; see GitHub link above)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2257` → after: `L4377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4377) · [Before (L2257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L2257)

```diff
-     const Rh = new Map;
+     const ym = 8192;
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2260` → after: `L4380-L4397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4380-L4397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4380-L4397) · [Before (L2260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L2260)

```diff
-       Rh.set(hh.lobbyName, hh)
+       const {
+         width: xm,
+         height: Qm
+       } = mm, Xm = Math.max(1, Math.min(Qm, ym)), Om = (0, am.h)(xm, Xm, {
+         willReadFrequently: !0
+       });
+       if (!Om) throw new Error("no 2D context to read the texture back");
+       Om.globalCompositeOperation = "copy";
+       const nm = new Uint8Array(xm * Qm * 4);
+       for (let am = 0; am < Qm; am += Xm) {
+         const gm = Math.min(Xm, Qm - am);
+         Om.drawImage(mm, 0, am, xm, gm, 0, 0, xm, gm), nm.set(Om.getImageData(0, 0, xm, gm).data, am * xm * 4)
+       }
+       return {
+         width: xm,
+         height: Qm,
+ ... (2 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2262-L2266` → after: `L4399-L4459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4399-L4459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4399-L4459) · [Before (L2262-L2266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L2262-L2266)

```diff
-     const oh = new Map;
- 
-     function Wh() {
-       var hh, bh;
-       return null !== (hh = null === (bh = Oh.userContextManager.peekCurrentUserContextOwner()) || void 0 === bh ? void 0 : bh.whamm) && void 0 !== hh ? hh : null
+     async function Fm(mm, xm) {
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Km;
+       const am = [],
+         Xm = await Promise.all(mm.map((async mm => {
+           var Xm, nm;
+           const gm = null !== (Xm = null === (nm = xm.decoded) || void 0 === nm ? void 0 : nm.call(xm, mm)) && void 0 !== Xm ? Xm : null,
+             cm = null === gm ? function(mm, xm) {
+               if (mm.startsWith(Om)) {
+                 var Qm;
+                 const am = Ym(mm);
+                 return null === am ? null : null !== (Qm = xm.atlasSheets[am]) && void 0 !== Qm ? Qm : null
+               }
+               return xm.texture(mm)
+             }(mm, xm) : null,
+             Km = null !== gm && void 0 !== gm ? gm : null === cm ? null : Qm(cm);
+           if (null === Km) return am.push({
+ ... (45 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2269-L2279` → after: `L4463-L4478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4463-L4478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4463-L4478) · [Before (L2269-L2279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L2269-L2279)

```diff
-     function Th(hh) {
-       const [bh] = (0, xh.useState)((() => function(hh) {
-         var bh;
-         const Bh = null !== (bh = Rh.get(hh)) && void 0 !== bh ? bh : null;
-         return null !== Bh && void 0 !== Bh && Bh.answer && "error" in Bh.answer ? null : Bh
-       }(hh))), [Bh] = (0, xh.useState)((() => function(hh, bh) {
-         if (null !== bh && void 0 !== bh && bh.answer && "settings" in bh.answer) return {
-           settings: bh.answer.settings,
-           cached: !1
-         };
-         const Bh = function(hh) {
+     function Vm() {}
+     class Dm {
+       constructor(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bm,
+           Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
+         this.core = mm, this.retryMs = xm, this.keepBelow = Qm, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
+       }
+       async swap(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cm,
+           Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         const am = ++this.started,
+           Xm = {
+             decode: Qm.decode,
+             wholeAtlas: Qm.wholeAtlas
+           };
+         return this.loadAndHandOver(xm, Xm, mm, (() => {
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2281-L2286` → after: `L4480-L4489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4480-L4489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4480-L4489) · [Before (L2281-L2286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L2281-L2286)

```diff
-           if (!hh) return null;
-           const Bh = "owner" === hh.you.role || "coOwner" === hh.you.role;
-           return {
-             visibility: hh.visibility,
-             canManage: Bh,
-             whitelist: Bh ? [...null !== (bh = hh.whitelist) && void 0 !== bh ? bh : []] : []
+           return am < this.landed || !1 === (null === (mm = Qm.wanted) || void 0 === mm ? void 0 : mm.call(Qm))
+         }), {
+           onTaken: (mm, Qm) => {
+             this.landed = am, this.current = {
+               mine: am,
+               sources: xm,
+               load: Xm,
+               RK: mm,
+               failed: Qm
+             }
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2288-L2291` → after: `L4491-L4502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4491-L4502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4491-L4502) · [Before (L2288-L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L2288-L2291)

```diff
-         }(kh.c.get("lobbyManage"));
-         if (Bh) return {
-           settings: Bh,
-           cached: !1
+         })
+       }
+       restore(mm) {
+         var xm;
+         const Qm = this.current;
+         if (null === Qm) return Promise.resolve(null);
+         if ((null === (xm = this.restoring) || void 0 === xm ? void 0 : xm.mine) === Qm.mine) return this.restoring.done;
+         const am = {
+           mine: Qm.mine,
+           done: this.restoreLanded(Qm, mm).finally((() => {
+             this.restoring === am && (this.restoring = null)
+           }))
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2293-L2298` → after: `L4504-L4525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4504-L4525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4504-L4525) · [Before (L2293-L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L2293-L2298)

```diff
-         const xh = oh.get(hh),
-           Vh = Wh(),
-           Oh = xh && null !== Vh && xh.account === Vh && !xh.settings.canManage ? xh.settings : null;
-         return {
-           settings: Oh,
-           cached: null !== Oh
+         return this.restoring = am, am.done
+       }
+       get isRestoring() {
+         return null !== this.restoring && this.restoring.mine === this.landed
+       }
+       async restoreLanded(mm, xm) {
+         const Qm = () => this.landed !== mm.mine,
+           {
+             RK: am
+           } = mm;
+         if (null !== am) return this.stopped() ? null : this.core.setTerrainTextures(am.names, am.textures, am.sizes);
+         let Xm = xm;
+         for (let Om = 0;; Om++) {
+           const xm = this.retryMs.at(Om),
+             am = {
+               allOrNothingExcept: void 0 === xm ? void 0 : mm.failed
+ ... (6 more added lines; see GitHub link above)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2300-L2358` → after: `L4527-L4569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4527-L4569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4527-L4569) · [Before (L2300-L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L2300-L2358)

```diff
-       }(hh, bh))), [Oh, Zh] = (0, xh.useState)(Bh.settings), [nh, Th] = (0, xh.useState)(null === Bh.settings || Bh.cached), [Hh, th] = (0, xh.useState)(!0), fh = (0, xh.useRef)(Oh);
-       fh.current = Oh;
-       const Xh = (0, xh.useRef)(Bh.cached),
-         Kh = (0, xh.useRef)(0),
-         mh = (0, xh.useRef)(0),
-         wh = (0, xh.useRef)(!1),
-         lh = (0, xh.useRef)(!0),
-         Ch = (0, xh.useCallback)(((bh, Bh) => {
-           Xh.current = !1, null !== Bh && Bh === Wh() && oh.set(hh, {
-             account: Bh,
-             settings: bh
-           })
-         }), [hh]),
-         ih = (0, xh.useCallback)((async bh => {
-           const Bh = ++Kh.current,
-             xh = Wh(),
- ... (43 more removed lines; see GitHub link above)
+       }
+       stopped() {
+         return !0 === this.core.isStopped
+       }
+       async loadAndHandOver(mm, xm, Qm, am) {
+         let Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
+         if (this.stopped()) return null;
+         const Om = this.core.terrainTextureNames();
+         var nm;
+         if (0 === Om.length) return null === (nm = Xm.onTaken) || void 0 === nm || nm.call(Xm, null, new Set), !0;
+         let gm, cm;
+         try {
+           gm = await mm(), cm = await Fm(Om, gm, xm.decode)
+         } catch (Dm) {
+           return am() ? null : (Qm({
+             name: null,
+ ... (27 more added lines; see GitHub link above)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2360-L2363` → after: `L4571-L4586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4571-L4586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4571-L4586) · [Before (L2360-L2363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L2360-L2363)

```diff
-             });
-           if (mh.current > 0) return nh;
-           const oh = wh.current;
-           return wh.current = !1, !oh && "settings" in Rh ? (Ch(Rh.settings, Zh), Lh(Rh.settings)) : (oh || Lh(Oh), ih()), nh
+               of mm) {
+               const mm = am;
+               var Qm;
+               if (!mm.detached) null === (Qm = mm.transfer) || void 0 === Qm || Qm.call(mm, 0)
+             }
+           }(ym.textures, gm.heldUntil)
+         });
+         if (bm) {
+           var Vm;
+           const mm = new Set(cm.failures.flatMap((mm => {
+             let {
+               name: xm
+             } = mm;
+             return null === xm ? [] : [xm]
+           })));
+           null === (Vm = Xm.onTaken) || void 0 === Vm || Vm.call(Xm, em ? ym : null, mm)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2368-L2373` → after: `L4592-L4594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4592-L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4592-L4594) · [Before (L2368-L2373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L2368-L2373)

```diff
-   42905: (hh, bh, Bh) => {
-     function xh(hh, bh) {
-       const Bh = bh.toLowerCase();
-       for (const xh of hh)
-         if (xh.toLowerCase() === Bh) return !0;
-       return !1
+   42389: (mm, xm, Qm) => {
+     function am(mm) {
+       return "fetch" === mm || "timeout" === mm || "integrity" === mm ? "download" : "browser"
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2377-L2390` → after: `L4682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4682) · [Before (L2377-L2390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L2377-L2390)

```diff
-       const Vh = [],
-         kh = [],
-         Oh = [];
-       for (const vh of hh) !vh.isError && vh.name && ("inGame" === vh.location.status && vh.location.inLobbyName === bh || xh(Bh, vh.name) ? kh.push({
-         friend: vh,
-         place: "here"
-       }) : "offline" === vh.location.status ? Oh.push({
-         friend: vh,
-         place: "offline"
-       }) : Vh.push({
-         friend: vh,
-         place: "online"
-       }));
-       return [...Vh, ...kh, ...Oh]
+       return "noContext" === mm || "openBrowser" === xm ? Om[xm] : "app" === xm ? nm : gm[Qm]["iphone" === xm || "chromebook" === xm ? xm : "closeBrowser"]
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2393-L2397` → after: `L4685-L4714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4685-L4714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4685-L4714) · [Before (L2393-L2397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L2393-L2397)

```diff
-     function kh(hh, bh, Bh) {
-       const Vh = [],
-         kh = hh.flatMap((hh => "here" === hh.place ? [hh.friend.name] : []));
-       for (const Oh of [...kh, ...bh]) xh(Vh, Oh) || xh(Bh, Oh) || Vh.push(Oh);
-       return Vh
+     function cm(mm, xm) {
+       const Qm = "app" === xm;
+       return "download" === mm ? {
+         icon: "wifi",
+         title: "wasmScreens:downloadFailedTitle",
+         help: "wasmScreens:downloadFailedHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       } : "memory" === mm || "noContext" === mm || "graphicsLost" === mm ? {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${mm}Title`,
+         help: "memory" === mm ? "wasmUnsupported:memory" + (Qm ? "HelpApp" : "Help") : Ym(mm, xm, "last").first,
+         helpValues: {},
+         discordLink: !1,
+ ... (14 more added lines; see GitHub link above)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2401` → after: `L4718-L4721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4718-L4721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4718-L4721) · [Before (L2401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L2401)

```diff
-       return null === hh || void 0 === hh || !hh.canManage || xh(hh.whitelist, bh) ? "none" : "whitelist" === hh.visibility ? "required" : "quiet"
+       return {
+         ...cm(mm, xm),
+         help: Ym(mm, xm, "last").still
+       }
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2404-L2407` → after: `L4724-L4728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4724-L4728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4724-L4728) · [Before (L2404-L2407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L2404-L2407)

```diff
-     function vh(hh) {
-       if (null === hh) return !0;
-       const {
-         visibility: bh
+     function ym(mm, xm, Qm) {
+       let {
+         stillNone: am,
+         keepsTrying: Xm,
+         framed: Om
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2409` → after: `L4730-L4752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4730-L4752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4730-L4752) · [Before (L2409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L2409)

```diff
-       return "public" === bh || "unlisted" === bh || "whitelist" === bh && hh.canManage
+       const nm = Ym(mm, xm, Om ? "framed" : "waiting"),
+         gm = {
+           ...cm(mm, xm),
+           help: am ? nm.still : nm.first
+         };
+       return Xm ? {
+         ...gm,
+         note: "wasmUnsupported:keepsTrying"
+       } : gm
+     }
+ 
+     function em(mm, xm) {
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:crashTitle",
+         help: xm ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
+ ... (7 more added lines; see GitHub link above)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2413-L2418` → after: `L4756-L4759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4756-L4759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4756-L4759) · [Before (L2413-L2418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L2413-L2418)

```diff
-       if (Bh) {
-         const Bh = bh.filter((bh => !xh(hh.whitelist, bh)));
-         return {
-           ...hh,
-           whitelist: [...hh.whitelist, ...Bh]
-         }
+       const am = xm ? "wasmScreens:glOpenLostHelpApp" : Qm ? "wasmScreens:glOpenLostHelp" : "wasmScreens:glOpenLostHelpNoDiscord";
+       return {
+         ...em(mm, Qm),
+         help: am
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2421-L2422` → after: `L4765-L4771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4765-L4771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4765-L4771) · [Before (L2421-L2422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L2421-L2422)

```diff
-         ...hh,
-         whitelist: hh.whitelist.filter((hh => !xh(bh, hh)))
+         icon: "face-dizzy",
+         title: "wasmScreens:turnstilePageTitle",
+         help: "wasmScreens:turnstilePageHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:ok",
+         cancel: null
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2426-L2429` → after: `L4775-L4786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4775-L4786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4775-L4786) · [Before (L2426-L2429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L2426-L2429)

```diff
-     function Rh(hh, bh) {
-       const Bh = [];
-       for (let xh = 0; xh < hh.length; xh += bh) Bh.push(hh.slice(xh, xh + bh));
-       return Bh
+     function Vm(mm, xm, Qm) {
+       return {
+         icon: "wifi",
+         title: "wasmScreens:disconnectedTitle",
+         help: Qm ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
+         helpValues: {
+           reason: mm.reason
+         },
+         discordLink: null === mm.name,
+         confirm: xm ? "general:reconnect" : mm.requiresRefresh ? "general:reload" : "general:ok",
+         cancel: null
+       }
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2441` → after: `L4789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4789) · [Before (L2441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L2441)

```diff
-   43155: (hh, bh, Bh) => {
+   42254: (mm, xm, Qm) => {
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2445-L2446` → after: `L4794-L4801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4794-L4801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4794-L4801) · [Before (L2445-L2446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L2445-L2446)

```diff
-     var xh = Bh(52),
-       Vh = Bh(4869);
+     var am = Qm(89),
+       Xm = Qm(7530);
+     const Om = "webgpuPipeline";
+ 
+     function nm(mm) {
+       return mm.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
+     }
+     let gm = null;
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2449-L2461` → after: `L4804-L4855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4804-L4855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4804-L4855) · [Before (L2449-L2461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L2449-L2461)

```diff
-       const hh = (0, Vh.h)("lobbyLeaderboardInfo");
-       return (0, xh.useMemo)((() => function(hh) {
-         if (null === hh) return null;
-         const bh = Object.entries(hh),
-           Bh = bh.filter((hh => {
-             let [, bh] = hh;
-             return void 0 !== bh
-           }));
-         if (Bh.length === bh.length) return hh;
-         const xh = Object.fromEntries(Bh),
-           Vh = Object.keys(hh).filter((hh => !Object.hasOwn(xh, hh)));
-         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Vh.join(", ")}`), xh
-       }(hh)), [hh])
+       if (null === gm) try {
+         mm = (0, am.getBrowserName)(), xm = (0, am.getBrowserVersion)(), Qm = (0, am.getOperatingSystem)(), Xm = (0, am.getOperatingSystemVersion)(), gm = `${mm.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===xm?"unknown":nm(xm)}-${Qm}${void 0===Xm?"":`_${nm(Xm)}`}`
+       } catch (Om) {
+         console.warn("The user agent couldn't be read for its browser code", Om), gm = "unknown"
+       }
+       var mm, xm, Qm, Xm;
+       return gm
+     }
+ 
+     function cm() {
+       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
+       const xm = `WGPU-${Ym()}`,
+         am = (mm, am) => {
+           const {
+             reason: nm,
+             message: gm
+ ... (36 more added lines; see GitHub link above)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2464` → after: `L4858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4858) · [Before (L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L2464)

```diff
-   8533: (hh, bh, Bh) => {
+   8682: (mm, xm, Qm) => {
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2471` → after: `L4863-L4864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4863-L4864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4863-L4864) · [Before (L2471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L2471)

```diff
-       b: () => Oh,
+       L: () => cm,
+       e: () => nm,
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2474-L2475` → after: `L4867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4867) · [Before (L2474-L2475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L2474-L2475)

```diff
-       l: () => Wh,
-       p: () => fh,
+       m: () => em,
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2477` → after: `L4869-L4871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4869-L4871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4869-L4871) · [Before (L2477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/153.js#L2477)

```diff
-       u: () => xh,
+       s: () => Ym,
+       t: () => am,
+       x: () => Fm,
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/154.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/154.js` (115 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L2)

```diff
- export const ids = [154];
+ export const ids = [151, 154];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L4)

```diff
-   10222: (hh, bh, Bh) => {
+   44998: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L6)

```diff
-       default: () => oB
+       LobbyManageView: () => Ax
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L8-L11` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L8-L17) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L8-L11)

```diff
-     Bh(8482);
-     var xh = Bh(52),
-       Vh = Bh(1986),
-       kh = Bh(1467),
+     var am = Qm(54),
+       Xm = Qm(1969),
+       Om = Qm(43124),
+       nm = Qm(5088),
+       gm = Qm(5092),
+       Ym = Qm(42958),
+       cm = Qm(1349),
+       Km = Qm.n(cm),
+       ym = Qm(1469),
+       em = Qm(39801),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L13-L51` → after: `L19-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L19-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L19-L34) · [Before (L13-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L13-L51)

```diff
-       vh = Bh(1937),
-       Zh = Bh(1924),
-       Rh = Bh(1384),
-       nh = Bh(1388),
-       oh = Bh(1114),
-       Wh = Bh(10226),
-       Th = Bh(10229),
-       Hh = Bh(7804),
-       th = Bh(10240),
-       fh = Bh(10183),
-       Xh = Bh(10199),
-       Kh = (Bh(10190), Bh(429)),
-       mh = Bh(1535),
-       wh = Bh(734),
-       lh = Bh(1965),
-       Ch = Bh(7534),
- ... (23 more removed lines; see GitHub link above)
+       bm = Qm(1949),
+       Vm = Qm(1139);
+     var Dm = Qm(2762),
+       um = Qm(4014),
+       Pm = Qm(1934),
+       tm = Qm(42719),
+       Jm = Qm(3999),
+       Am = Qm(3947),
+       Zm = Qm(2759),
+       km = Qm(42859),
+       om = Qm(2177),
+       Sm = Qm(6111),
+       Tm = Qm(43115),
+       rm = Qm(2653),
+       dm = Qm(2307),
+       sm = Qm(1375);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L56-L60` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L38) · [Before (L56-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L56-L60)

```diff
-         game: xh,
-         opening: Vh,
-         dimmed: Zh,
-         failed: Rh,
-         onOpen: nh
+         status: xm
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L62-L104` → after: `L40-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L40-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L40-L46) · [Before (L62-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L62-L104)

```diff
-       const {
-         t: oh
-       } = (0, kh.D)();
-       return (0, Ih.jsxs)("li", {
-         children: [(0, Ih.jsxs)("button", {
-           type: "button",
-           className: "StudioMonetiseGame",
-           "aria-disabled": Vh || Zh,
-           "aria-busy": Vh,
-           onClick: nh,
-           children: [(0, Ih.jsx)("span", {
-             className: "StudioMonetiseFoundThumbnail",
-             children: (0, Ih.jsx)(Yh.c, {
-               game: xh
-             })
-           }), (0, Ih.jsxs)("span", {
- ... (27 more removed lines; see GitHub link above)
+       return (0, sm.jsx)("span", {
+         className: Km()("LobbyManageStatus", {
+           LobbyManageStatusRefused: !xm.ok
+         }),
+         children: (0, sm.jsx)(rm.b, {
+           text: xm.text
+         })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L110-L143` → after: `L52-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L52-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L52-L57) · [Before (L110-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L110-L143)

```diff
-         games: bh
-       } = hh;
-       const {
-         userContext: Bh
-       } = (0, nh.e)(), Vh = (0, ih.useNavigatePreserveSearch)(), [kh, Oh] = (0, xh.useState)(null), [vh, Zh] = (0, xh.useState)(null), Rh = (0, dh.b)();
-       return (0, Ih.jsx)(Ih.Fragment, {
-         children: bh.map((hh => (0, Ih.jsx)(Nh, {
-           game: hh,
-           opening: kh === hh.schematicId,
-           dimmed: null !== kh && kh !== hh.schematicId,
-           failed: vh === hh.schematicId,
-           onOpen: () => {
-             (async hh => {
-               if (null === kh) {
-                 Oh(hh), Zh(null);
-                 try {
- ... (18 more removed lines; see GitHub link above)
+         names: xm,
+         cap: Qm,
+         filterFrom: Xm,
+         moreLabel: Om,
+         reveal: nm = null,
+         renderRow: gm
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L147-L192` → after: `L61-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L61-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L61-L69) · [Before (L147-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L147-L192)

```diff
-       } = (0, kh.D)(), vh = "fulfilled" === Bh.status ? Bh.value : null, Zh = "fulfilled" === xh.status ? xh.value : [], Rh = null === vh && 0 === Zh.length, nh = "rejected" === Bh.status && "rejected" === xh.status, oh = [Rh && !nh ? (Wh = "rejected" === Bh.status, Th = "rejecte … [truncated]
-       var Wh, Th;
-       return (0, Ih.jsxs)(Ih.Fragment, {
-         children: [!Rh && (0, Ih.jsxs)("ul", {
-           className: "StudioMonetiseGames",
-           children: [null !== vh && (0, Ih.jsx)("li", {
-             children: (0, Ih.jsxs)(ih.LinkPreserveSearch, {
-               className: "StudioMonetiseGame",
-               to: (0, Xh.c)(vh.dbId, !0),
-               children: [(0, Ih.jsxs)("span", {
-                 className: "StudioMonetiseGameText",
-                 children: [(0, Ih.jsx)("span", {
-                   className: "StudioMonetiseGameTitle",
-                   children: null !== (bh = vh.name) && void 0 !== bh ? bh : vh.dbId
-                 }), (0, Ih.jsx)("span", {
-                   className: "StudioMonetiseGameCounts",
- ... (30 more removed lines; see GitHub link above)
+       } = (0, ym.A)(), [cm, Km] = (0, am.useState)(!1), [em, bm] = (0, am.useState)(""), Vm = cm || null !== nm && xm.indexOf(nm) >= Qm, Dm = (Vm || xm.length <= Qm) && null !== Xm && xm.length > Xm, Pm = em.trim().toLowerCase();
+       let tm = Vm ? xm : xm.slice(0, Qm);
+       return Dm && "" !== Pm && (tm = tm.filter((mm => mm.toLowerCase().includes(Pm)))), (0, sm.jsxs)(sm.Fragment, {
+         children: [Dm && (0, sm.jsx)(dm.b, {
+           className: "LobbyManageFilter",
+           placeholderText: Ym("lobbyManage:findName"),
+           ariaLabel: Ym("lobbyManage:findName"),
+           onValueChange: mm => {
+             bm(mm)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L194-L240` → after: `L71-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L71-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L71-L85) · [Before (L194-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L194-L240)

```diff
-         }(Vh, hh).then((hh => {
-           bh === wh.current && (Kh({
-             ...hh,
-             search: bh
-           }), fh(!1))
-         }))
-       }, dh = () => {
-         const hh = Wh.trim();
-         hh !== oh ? Rh((bh => {
-           (0, Ch.j)(bh, Sh, "" === hh ? null : hh)
-         })) : "" === hh || th || Yh(hh)
-       };
-       return (0, xh.useEffect)((() => {
-         Th(oh), null !== lh.current && (lh.current.value = oh), "" === oh ? (wh.current++, Kh(null), fh(!1)) : Yh(oh)
-       }), [oh]), (0, ph.b)(ih, th), (0, Ih.jsxs)(Qh.c, {
-         level: 2,
- ... (31 more removed lines; see GitHub link above)
+         }), tm.length > 0 && (0, sm.jsx)("div", {
+           className: "PlayerRows",
+           children: tm.map(((mm, xm) => gm(mm, tm.length - xm)))
+         }), !Vm && xm.length > Qm && (0, sm.jsx)("div", {
+           className: "LobbyManageMore",
+           children: (0, sm.jsx)(um.f, {
+             label: (0, sm.jsxs)(sm.Fragment, {
+               children: [Om, " ", (0, sm.jsx)(Fm.d, {
+                 name: "angle-down"
+               })]
+             }),
+             onClick: () => {
+               Km(!0)
+             }
+           })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L253` → after: `L92-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L92-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L92-L97) · [Before (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L253)

```diff
-         canEdit: bh
+         value: xm,
+         placeholder: Qm,
+         ariaLabel: Xm,
+         maxLength: Om,
+         wide: nm = !1,
+         onSave: gm
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L255-L277` → after: `L99-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L99-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L99-L136) · [Before (L255-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L255-L277)

```diff
-       const {
-         t: Bh
-       } = (0, kh.D)(), xh = (0, fh.l)(), Vh = (0, Ih.jsxs)(Ih.Fragment, {
-         children: [Bh("creatorMonetise:noGamesLink"), (0, Ih.jsx)(Oh.b, {
-           name: "arrow-right"
-         })]
-       });
-       return (0, Ih.jsxs)(Qh.c, {
-         level: 2,
-         surface: "panel",
-         className: "StudioMonetiseSection StudioMonetiseNoGames",
-         children: [(0, Ih.jsx)(Oh.b, {
-           name: "gamepad"
-         }), (0, Ih.jsx)("p", {
-           children: Bh(bh ? "creatorMonetise:noGames" : "creatorMonetise:noGamesDev")
-         }), bh && xh && (0, Ih.jsx)("span", {
- ... (7 more removed lines; see GitHub link above)
+       const Ym = (0, am.useRef)(null),
+         [cm, ym] = (0, am.useState)(0),
+         em = (0, am.useRef)(!0),
+         Fm = (0, am.useRef)(null),
+         bm = (0, am.useRef)({
+           value: xm,
+           onSave: gm
+         });
+       bm.current = {
+         value: xm,
+         onSave: gm
+       };
+       const Vm = () => {
+         const mm = Fm.current;
+         Fm.current = null, null !== mm && mm !== bm.current.value && bm.current.onSave(mm).then((() => {
+           em.current && ym((mm => mm + 1))
+ ... (22 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L283` → after: `L150-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L150-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L150-L156) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L283)

```diff
-         game: bh
+         name: gm,
+         place: cm,
+         openedIn: Km,
+         isYou: em,
+         manage: bm,
+         hiddenNames: Vm,
+         zIndex: Dm
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L286-L297` → after: `L159-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L159-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L159-L238) · [Before (L286-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L286-L297)

```diff
-         t: Bh
-       } = (0, kh.D)(), xh = (0, fh.l)(), Vh = bh.products.filter((hh => "membership" === hh.kind)).length, vh = bh.products.filter(qh.m).length, Zh = bh.products.filter(jh.s).length;
-       return (0, Ih.jsx)("li", {
-         children: (0, Ih.jsxs)(ih.LinkPreserveSearch, {
-           className: "StudioMonetiseGame",
-           to: (0, Xh.g)(bh.schematicId, xh),
-           children: [(0, Ih.jsxs)("span", {
-             className: "StudioMonetiseGameText",
-             children: [(0, Ih.jsx)("span", {
-               className: "StudioMonetiseGameTitle",
-               children: bh.published ? bh.name : Bh("creatorMonetise:gameDraft", {
-                 name: bh.name
+         t: um,
+         selectedLanguage: rm
+       } = (0, ym.A)(), [dm, fm] = (0, am.useState)(null), {
+         state: hm
+       } = bm, wm = `player:${gm}`, Im = (0, tm.i)(cm, null !== hm.gamemodes), Em = bm.statusOf(wm), Bm = bm.isPending(wm), pm = (0, Ym.c)(), lm = Date.now(), Mm = mm => {
+         var xm, Qm;
+         return null !== (xm = null === (Qm = (mm => hm.roles.find((xm => xm.role === mm)))(mm)) || void 0 === Qm ? void 0 : Qm.label) && void 0 !== xm ? xm : mm
+       }, im = mm => {
+         const xm = Nm[mm];
+         return void 0 === xm ? void 0 : um(xm)
+       }, Wm = "here" === cm.section || "away" === cm.section ? cm.player : null, jm = null !== (xm = pm.get("role")) && void 0 !== xm ? xm : null === Wm || void 0 === Wm ? void 0 : Wm.role, qm = "here" === cm.section ? cm.player.id : null, zm = (0, Zm.e)(gm), Lm = null === qm ? n … [truncated]
+         bm.send(...arguments)
+       }, Rm = (mm, xm) => {
+         pm.hold("role", mm, bm.send({
+           type: "setRole",
+           name: gm,
+ ... (64 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L299-L313` → after: `L240-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L240-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L240-L347) · [Before (L299-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L299-L313)

```diff
-             }), (0, Ih.jsxs)("span", {
-               className: "StudioMonetiseGameCounts",
-               children: [Bh("creatorMonetise:gameCounts", {
-                 products: bh.products.length - Vh,
-                 memberships: Vh
-               }), Zh > 0 && (0, Ih.jsx)("span", {
-                 className: "StudioMonetiseGameRejected",
-                 children: Bh("creatorMonetise:gameRejected", {
-                   count: Zh
-                 })
-               }), vh > 0 && (0, Ih.jsx)("span", {
-                 className: "StudioMonetiseGameInReview",
-                 children: Bh("creatorMonetise:gameInReview", {
-                   count: vh
-                 })
+             }), (0, sm.jsx)(Pm.g, {
+               className: "LobbyManageIconButton SmallTextLight",
+               onClick: () => {
+                 fm(null)
+               },
+               children: um("general:cancel")
+             })]
+           }), null === dm && (0, sm.jsxs)(sm.Fragment, {
+             children: [(0, sm.jsxs)("div", {
+               className: "LobbyManageChoices",
+               children: [Im.gamemode && null !== Wm && (0, sm.jsx)(Sm.c, {
+                 options: (null !== (Om = hm.gamemodes) && void 0 !== Om ? Om : []).map((mm => ({
+                   value: mm.value,
+                   label: (0, Tm.e)(um, mm.label, Vm)
+                 }))),
+                 value: null !== (nm = pm.get("gamemode")) && void 0 !== nm ? nm : Wm.gamemode,
+ ... (92 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L325-L327` → after: `L359-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L359-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L359-L361) · [Before (L325-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L325-L327)

```diff
-         owner: bh,
-         justAccepted: Bh,
-         state: xh
+         manage: nm,
+         focusRequest: gm,
+         onFocused: Ym
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L331-L367` → after: `L365-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L365-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L365-L434) · [Before (L331-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L331-L367)

```diff
-       } = (0, kh.D)(), Zh = null === bh, Rh = "loaded" === xh.status ? xh.data : null, nh = null === Rh ? 0 : (0, Dh.c)(Rh);
-       return (0, Ih.jsxs)(Ih.Fragment, {
-         children: [Bh && (0, Ih.jsxs)("div", {
-           className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
-           children: [(0, Ih.jsx)(Oh.b, {
-             name: "circle-check"
-           }), Vh("creatorMonetise:accepted")]
-         }), "monetiseRevoked" === (null === bh || void 0 === bh ? void 0 : bh.tab) && (0, Ih.jsxs)("div", {
-           className: "StudioMonetiseNotice",
-           children: [(0, Ih.jsx)(Oh.b, {
-             name: "ban"
-           }), Vh("creatorMonetise:offForCreator")]
-         }), "loading" === xh.status && (0, Ih.jsx)("div", {
-           className: "StudioPageLoader",
-           children: (0, Ih.jsx)(vh.c, {})
-         }), "error" === xh.status && (0, Ih.jsx)("div", {
- ... (21 more removed lines; see GitHub link above)
+       } = (0, ym.A)(), Km = (0, Dm.k)("players"), em = (0, Dm.k)("hiddenPlayerNames"), bm = (0, am.useRef)(null), {
+         state: Vm
+       } = nm, Jm = null === Km.localId ? null : null !== (xm = null === (Qm = Km.byId[Km.localId]) || void 0 === Qm ? void 0 : Qm.name) && void 0 !== xm ? xm : null, [Am] = (0, am.useState)((() => (0, tm.s)(Vm, Jm))), Zm = (0, tm.l)(Am, Vm, Jm), [km, om] = (0, am.useState)(!1), S … [truncated]
+       (0, am.useEffect)((() => {
+         var mm, xm;
+         if (null === gm) return;
+         const Qm = null === (mm = bm.current) || void 0 === mm ? void 0 : mm.querySelector(`[data-lobby-manage-row="${CSS.escape(gm.name)}"]`);
+         null === Qm || void 0 === Qm || Qm.scrollIntoView({
+           block: "center"
+         }), null === Qm || void 0 === Qm || null === (xm = Qm.querySelector(".ProfilePreview")) || void 0 === xm || xm.focus({
+           preventScroll: !0
+         }), Ym(gm.seq)
+       }), [null === gm || void 0 === gm ? void 0 : gm.seq]);
+       const rm = mm => (xm, Qm) => (0, sm.jsx)(wm, {
+         name: xm,
+         place: (0, tm.c)(Vm, xm),
+ ... (54 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L369-L373` → after: `L436-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L436-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L436-L476) · [Before (L369-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L369-L373)

```diff
-           }), (0, Ih.jsx)("ul", {
-             className: "StudioMonetiseGames",
-             children: Rh.map((hh => (0, Ih.jsx)(yh, {
-               game: hh
-             }, hh.schematicId)))
+           }), Tm && (0, sm.jsx)("div", {
+             className: "LobbyManageBoxStatus",
+             children: (0, sm.jsx)(Gm, {
+               status: Tm
+             })
+           }), (0, sm.jsx)(fm, {
+             names: Zm.here,
+             cap: Zm.here.length,
+             filterFrom: 20,
+             moreLabel: "",
+             renderRow: rm("here")
+           })]
+         }), Zm.away.length > 0 && (0, sm.jsxs)(Im.d, {
+           className: "LobbyManageBox",
+           children: [(0, sm.jsx)(um.f, {
+             label: cm("lobbyManage:notHere"),
+ ... (25 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L378-L386` → after: `L481-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L481-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L481-L488) · [Before (L378-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L378-L386)

```diff
-     var rh = Bh(8411),
-       Uh = Bh(10051),
-       Ah = Bh(10456);
- 
-     function Mh(hh, bh) {
-       const Bh = new Set(hh);
-       for (const xh of bh) Bh.add(xh.product.schematicId);
-       return [...Bh]
-     }
+     var Bm = Qm(8682),
+       pm = Qm(42830),
+       lm = Qm(42851),
+       Mm = Qm(42842),
+       im = Qm(42835),
+       Wm = Qm(3203),
+       jm = Qm(42863),
+       qm = Qm(42870);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L389-L399` → after: `L491-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L491-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L491-L493) · [Before (L389-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L389-L399)

```diff
-       let {
-         items: bh,
-         games: Bh
-       } = hh;
-       return Bh.flatMap((hh => {
-         const Bh = bh.filter((bh => bh.product.schematicId === hh));
-         return 0 === Bh.length ? [] : [{
-           schematicId: hh,
-           items: Bh
-         }]
-       }))
+       const xm = new Set;
+       for (const Qm of mm) xm.add(Qm.toLowerCase());
+       return xm
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L403` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L497) · [Before (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L403)

```diff
-       var bh;
+       var xm, Qm;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L405-L406` → after: `L499-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L499-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L499-L505) · [Before (L405-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L405-L406)

```diff
-         schematicId: Bh,
-         items: xh
+         state: Xm,
+         lobbyName: Om,
+         listed: nm,
+         isListed: gm,
+         qP: Ym,
+         hG: cm,
+         statusOf: Km
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L408` → after: `L507-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L507-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L507-L607) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L408)

```diff
-       return null !== (bh = xh[0].gameName) && void 0 !== bh ? bh : Bh
+       const {
+         t: em,
+         selectedLanguage: Fm
+       } = (0, ym.A)(), bm = (0, om.i)(), Vm = (0, Dm.k)("players"), Pm = null === Vm.localId ? null : null !== (xm = null === (Qm = Vm.byId[Vm.localId]) || void 0 === Qm ? void 0 : Qm.name) && void 0 !== xm ? xm : null, tm = (0, am.useMemo)((() => (0, im.h)(bm.friends, Om, Xm.her … [truncated]
+         let {
+           refused: xm,
+           listed: Qm,
+           here: am,
+           friends: Xm,
+           excluded: Om
+         } = mm;
+         const nm = zm(Om),
+           gm = mm => mm.filter((mm => {
+             const xm = mm.toLowerCase();
+             return !nm.has(xm) && (nm.add(xm), !0)
+           }));
+ ... (85 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L413-L415` → after: `L612-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L612-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L612-L613) · [Before (L413-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L413-L415)

```diff
-         items: bh,
-         gamesWithMore: Bh,
-         cursor: xh
+         manage: xm,
+         listing: Qm
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L417-L428` → after: `L615-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L615-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L615-L671) · [Before (L417-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L417-L428)

```diff
-       return {
-         games: Eh({
-           items: bh,
-           games: Mh([], bh)
-         }).map((hh => ({
-           ...hh,
-           more: Bh.includes(hh.schematicId) ? {
-             from: null
-           } : null
-         }))),
-         cursor: xh
-       }
+       const {
+         t: am
+       } = (0, ym.A)(), Om = (mm, Qm) => ((0, Xm.reportAnalyticsClick)({
+         id: "lobby_manage.set_listing",
+         value: mm
+       }), xm.send({
+         type: "setListing",
+         field: mm,
+         value: Qm
+       }, `listing:${mm}`)), nm = mm => {
+         const Qm = xm.statusOf(`listing:${mm}`);
+         return Qm && !Qm.ok && (0, sm.jsx)("div", {
+           className: "LobbyManageFieldError",
+           children: (0, sm.jsx)(Gm, {
+             status: Qm
+           })
+ ... (41 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L434-L436` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L674) · [Before (L434-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L434-L436)

```diff
-     function Vb() {}
-     const kb = (0, xh.memo)((function(hh) {
-       var bh, Bh;
+     function Rm(mm) {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L438-L443` → after: `L676-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L676-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L676-L678) · [Before (L438-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L438-L443)

```diff
-         game: xh,
-         counts: Vh,
-         players: vh,
-         assets: Zh,
-         review: Rh,
-         footer: nh
+         value: xm,
+         ariaLabel: Qm,
+         onSave: Xm
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L445-L497` → after: `L680-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L680-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L680-L715) · [Before (L445-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L445-L497)

```diff
-       const {
-         t: oh
-       } = (0, kh.D)(), {
-         schematicId: Wh,
-         items: Th
-       } = xh, [{
-         product: Hh,
-         ownerName: th
-       }] = Th, fh = void 0 !== Rh, Kh = (null !== (bh = null === Vh || void 0 === Vh ? void 0 : Vh.sold) && void 0 !== bh ? bh : 0) > 0 || Th.some((hh => "product" === hh.product.kind && null !== hh.product.live));
-       return (0, Ih.jsxs)("li", {
-         className: "StudioMonetiseProductGame",
-         children: [(0, Ih.jsxs)("div", {
-           className: "StudioMonetiseProductGameHead",
-           children: [(0, Ih.jsxs)(ih.LinkPreserveSearch, {
-             className: "StudioMonetiseLink StudioMonetiseArrowLink",
-             to: (0, Xh.g)(Wh),
- ... (37 more removed lines; see GitHub link above)
+       const Om = (0, am.useRef)(null),
+         nm = (0, am.useRef)({
+           value: xm,
+           onSave: Xm
+         });
+       nm.current = {
+         value: xm,
+         onSave: Xm
+       };
+       const gm = (0, am.useRef)(null),
+         Ym = (0, am.useRef)(!1),
+         cm = mm => {
+           Ym.current && mm.value !== nm.current.value && mm.value !== gm.current && (gm.current = mm.value, nm.current.onSave(mm.value))
+         };
+       return (0, am.useEffect)((() => {
+         Om.current && document.activeElement !== Om.current && (Om.current.value = xm)
+ ... (20 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L499` → after: `L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L717) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L499)

```diff
-     }));
+     }
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L503-L512` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L721) · [Before (L503-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L503-L512)

```diff
-         icon: bh,
-         title: Bh,
-         failed: xh,
-         empty: Vh,
-         more: kh,
-         status: Rh,
-         hasGames: nh,
-         loadingMore: oh,
-         onMore: Wh,
-         children: Th
+         manage: xm
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L514-L541` → after: `L723-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L723-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L723-L733) · [Before (L514-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L514-L541)

```diff
-       return (0, Ih.jsxs)(Qh.c, {
-         level: 2,
-         surface: "panel",
-         as: "section",
-         className: "StudioMonetiseSection StudioMonetiseProductsByGame",
-         children: [(0, Ih.jsxs)("h2", {
-           className: "StudioMonetiseSectionTitle",
-           children: [(0, Ih.jsx)(Oh.b, {
-             name: bh
-           }), Bh]
-         }), "loading" === Rh && (0, Ih.jsx)("div", {
-           className: "StudioPageLoader",
-           children: (0, Ih.jsx)(vh.c, {})
-         }), "error" === Rh && (0, Ih.jsx)("div", {
-           className: "StudioMonetiseSectionNone",
-           children: xh
- ... (12 more removed lines; see GitHub link above)
+       const {
+         lobbyName: Qm,
+         shownLobbyName: am
+       } = (0, Dm.k)("connectedGame");
+       return xm.state.you.canSetVisibility && null !== Qm ? (0, sm.jsx)(xx, {
+         manage: xm,
+         lobbyName: Qm,
+         worldCode: null !== am && void 0 !== am ? am : Qm
+       }, Qm) : (0, sm.jsx)(Qx, {
+         manage: xm,
+         lobbyName: null !== Qm && void 0 !== Qm ? Qm : ""
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L547-L556` → after: `L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L738) · [Before (L547-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L547-L556)

```diff
-       const [bh, Bh] = (0, xh.useState)(!1);
-       return [bh, (0, xh.useCallback)((bh => {
-         Bh(!0), bh.catch((bh => {
-           console.error(`Failed to load more: ${hh}`, bh), vb.NotificationProvider.showAlertPopup({
-             title: hh
-           })
-         })).finally((() => {
-           Bh(!1)
-         }))
-       }), [hh])]
+       return mm.map((mm => mm.toLowerCase())).sort().join(",")
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L562-L564` → after: `L749-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L749-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L749-L761) · [Before (L562-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L562-L564)

```diff
-         userContext: bh,
-         isUserContextUpdating: Bh
-       } = (0, nh.e)(), [Vh, kh] = (0, xh.useState)(0), [Oh, vh] = (0, xh.useState)(0);
+         t: gm
+       } = (0, ym.A)(), {
+         settings: Ym,
+         loading: cm,
+         change: Km,
+         retry: em,
+         refresh: Fm
+       } = (0, pm.k)(Om), Vm = (0, om.i)(), {
+         state: Dm
+       } = Qm, tm = (0, am.useRef)(Ym);
+       tm.current = Ym;
+       const Jm = mx(null !== (xm = Dm.whitelist) && void 0 !== xm ? xm : []),
+         Am = null !== Dm.whitelist;
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L566-L586` → after: `L763-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L763-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L763-L771) · [Before (L566-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L566-L586)

```diff
-         const hh = setTimeout((() => {
-           vh(Vh)
-         }), Rb);
-         return () => {
-           clearTimeout(hh)
-         }
-       }), [Vh]);
-       const [Zh, Rh] = (0, Uh.g)((async () => hb(await (0, th.v)(bh, null))), [bh, Oh], hh && !Bh, "Failed to load creator products on sale", {
-         keepOnReload: () => !0,
-         keepOnFailedReload: !0
-       }), oh = (0, xh.useCallback)((async hh => {
-         const Bh = await (0, th.v)(bh, hh);
-         Rh((bh => function(hh, bh, Bh) {
-           if (hh.cursor !== bh) return hh;
-           const {
-             games: xh,
- ... (5 more removed lines; see GitHub link above)
+         const mm = tm.current;
+         null !== mm && (mm.visibility !== Dm.visibility || Am && mx(mm.whitelist) !== Jm) && Fm()
+       }), [Dm.visibility, Jm, Am, Fm]);
+       const Zm = async (mm, xm) => {
+         let Qm = null;
+         return await Km(mm, xm, {
+           quiet: !0,
+           onAnswer: mm => {
+             Qm = mm
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L588-L604` → after: `L773-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L773-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L773-L788) · [Before (L588-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L588-L604)

```diff
-         }(bh, hh, Bh)))
-       }), [bh, Rh]), Wh = (0, xh.useCallback)((async (hh, Bh) => {
-         const xh = await (0, th.v)(bh, Bh, hh);
-         Rh((bh => function(hh, bh, Bh, xh) {
-           const Vh = hh.games.flatMap((hh => {
-             var Vh;
-             if (hh.schematicId !== bh || (null === (Vh = hh.more) || void 0 === Vh ? void 0 : Vh.from) !== Bh) return [hh];
-             const kh = null === Bh ? xh.items : [...hh.items, ...xh.items];
-             return 0 === kh.length ? [] : [{
-               schematicId: bh,
-               items: kh,
-               more: null === xh.cursor ? null : {
-                 from: xh.cursor
-               }
-             }]
-           }));
- ... (1 more removed lines; see GitHub link above)
+         }), Qm
+       }, km = (mm, xm) => {
+         null !== xm && "error" in xm && Qm.showStatus(mm, {
+           ok: !1,
+           text: [gm(xm.error)]
+         })
+       }, Sm = async mm => {
+         if (null === Ym || mm === Ym.visibility) return;
+         (0, Xm.reportAnalyticsClick)({
+           id: "lobby_manage.set_mode",
+           value: mm
+         });
+         const xm = "whitelist" === mm ? (0, im.e)((0, im.h)(Vm.friends, Om, Dm.here.map((mm => mm.name))), Wm.e.getRecentlyInvited(Om), Ym.whitelist) : [],
+           Qm = await Zm({
+             setVisibility: mm
+           }, (xm => ({
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L606-L645` → after: `L790-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L790-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L790-L826) · [Before (L606-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L606-L645)

```diff
-             games: Vh
-           }
-         }(bh, hh, Bh, xh)))
-       }), [bh, Rh]), Th = (0, xh.useCallback)((() => {
-         kh((hh => hh + 1))
-       }), []);
-       return (0, xh.useMemo)((() => ({
-         state: Zh,
-         loadMoreGames: oh,
-         loadMoreOfGame: Wh,
-         onReviewed: Th
-       })), [Zh, oh, Wh, Th])
-     }
-     const ob = (0, xh.memo)((function(hh) {
-         let {
-           game: bh,
- ... (24 more removed lines; see GitHub link above)
+             visibility: mm
+           })));
+         km("mode", Qm), null === Qm || "error" in Qm || await (async mm => {
+           for (const xm of (0, im.n)(mm, Bm.E))
+             if (!await Km({
+                 whitelistAdd: xm
+               }, (mm => (0, im.p)(mm, xm, !0)))) return !1;
+           return !0
+         })(xm)
+       }, Tm = (0, am.useMemo)((() => {
+         var mm;
+         if (null === Ym) return [];
+         const xm = null !== (mm = Dm.whitelist) && void 0 !== mm ? mm : [];
+         return [...xm.filter((mm => (0, im.l)(Ym.whitelist, mm))), ...Ym.whitelist.filter((mm => !(0, im.l)(xm, mm)))]
+       }), [Ym, Dm.whitelist]), rm = Qm.statusOf("mode");
+       return (0, sm.jsxs)("div", {
+ ... (21 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L647-L671` → after: `L828-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L828-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L828-L851) · [Before (L647-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L647-L671)

```diff
-           })
-         })
-       })),
-       Wb = (0, xh.memo)((function(hh) {
-         let {
-           load: {
-             state: bh,
-             loadMoreGames: Bh,
-             loadMoreOfGame: xh
-           }
-         } = hh;
-         const {
-           t: Vh
-         } = (0, kh.D)(), Oh = (0, rh.c)(), [vh, Zh] = Zb("creatorMonetise:onSaleFailed"), Rh = "loaded" === bh.status ? bh.data.games : [], nh = "loaded" === bh.status ? bh.data.cursor : null, oh = (0, Ah.e)(Rh);
-         return (0, Ih.jsx)(Ob, {
-           icon: "store",
- ... (9 more removed lines; see GitHub link above)
+           }), null !== Ym && "private" !== Ym.visibility && (0, sm.jsx)(Mm.e, {
+             worldCode: nm,
+             message: null,
+             discordInvite: !1,
+             pending: !1
+           })]
+         }), "whitelist" === (null === Ym || void 0 === Ym ? void 0 : Ym.visibility) && (0, sm.jsx)(Lm, {
+           state: Dm,
+           lobbyName: Om,
+           listed: Tm,
+           isListed: mm => (0, im.l)(Ym.whitelist, mm),
+           qP: (mm, xm) => {
+             (0, Xm.reportAnalyticsClick)(xm ? {
+               id: "lobby_manage.whitelist_add",
+               value: "Py"
+             } : {
+ ... (8 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L673-L717` → after: `L853-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L853-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L853-L880) · [Before (L673-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L673-L717)

```diff
-           children: Rh.map((hh => (0, Ih.jsx)(ob, {
-             game: hh,
-             ...oh(hh.schematicId),
-             assets: Oh,
-             loadMoreOfGame: xh
-           }, hh.schematicId)))
-         })
-       }));
-     var Tb = Bh(1326),
-       Hb = Bh.n(Tb),
-       tb = Bh(1334),
-       fb = Bh(2973),
-       Xb = Bh(4803),
-       Kb = Bh(3928);
-     const mb = [{
-       id: "Products",
- ... (29 more removed lines; see GitHub link above)
+           hG: async mm => {
+             (0, Xm.reportAnalyticsClick)({
+               id: "lobby_manage.whitelist_add",
+               value: "field"
+             });
+             const xm = await Zm({
+               whitelistAdd: [mm]
+             }, (xm => (0, im.p)(xm, [mm], !0)));
+             return null === xm ? {
+               ok: !1,
+               error: gm("worldSocial:changeFailed")
+             } : "error" in xm ? {
+               ok: !1,
+               error: gm(xm.error)
+             } : (0, im.l)(xm.notFound, mm) ? {
+               ok: !1,
+ ... (12 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L721` → after: `L884-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L884-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L884-L889) · [Before (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L721)

```diff
-     function lb() {
+     function Qx(mm) {
+       var xm;
+       let {
+         manage: Qm,
+         lobbyName: am
+       } = mm;
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L724-L732` → after: `L892-L951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L892-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L892-L951) · [Before (L724-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L724-L732)

```diff
-       } = (0, kh.D)(), bh = (0, fh.l)();
-       return (0, Ih.jsx)(Zh._, {
-         className: "StudioMonetiseFix",
-         disabled: bh,
-         href: zh.p.myGames,
-         onClick: () => {
-           (0, ih.navigatePreserveSearch)(zh.p.myGames)
-         },
-         children: hh("studio:myGames")
+       } = (0, ym.A)(), {
+         state: nm
+       } = Qm, gm = (0, Ym.c)(), cm = null !== (xm = nm.whitelist) && void 0 !== xm ? xm : [];
+       return (0, sm.jsxs)("div", {
+         className: "LobbyManagePage",
+         children: [(0, sm.jsxs)(Im.d, {
+           className: "LobbyManageBox",
+           children: [(0, sm.jsx)(um.f, {
+             label: Om("worldSocial:whoCanJoin")
+           }), (0, sm.jsx)("div", {
+             className: "LobbyManageModeText",
+             children: Om(`worldSocial:${nm.visibility}`)
+           })]
+         }), "whitelist" === nm.visibility && nm.you.canEditWhitelist && (0, sm.jsx)(Lm, {
+           state: nm,
+           lobbyName: am,
+ ... (44 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L735-L736` → after: `L954-L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L954-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L954-L958) · [Before (L735-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L735-L736)

```diff
- 
-     function Cb(hh) {
+     var ax = Qm(11133),
+       Xx = Qm(1809);
+     const Ox = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
+     const nx = (0, am.memo)((function(mm) {
+       var xm;
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L739` → after: `L963-L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L963-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L963-L966) · [Before (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L739)

```diff
-         isOwn: Bh
+         pending: Om,
+         hiddenNames: nm,
+         vW: gm,
+         onAction: Ym
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L743-L771` → after: `L970-L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L970-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L970-L1064) · [Before (L743-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L743-L771)

```diff
-       } = (0, kh.D)();
-       return (0, Ih.jsx)("ul", {
-         className: "StudioMonetiseRequirementList",
-         children: Hh.h.map((hh => {
-           const Vh = bh.requirements[hh];
-           return (0, Ih.jsxs)(Qh.c, {
-             level: 2,
-             surface: "card",
-             as: "li",
-             className: Hb()("StudioMonetiseRequirement", {
-               StudioMonetiseRequirementMet: Vh
-             }),
-             children: [(0, Ih.jsx)("span", {
-               className: "StudioMonetiseRequirementIcon",
-               children: (0, Ih.jsx)(Oh.b, {
-                 name: Vh ? "check" : "xmark"
- ... (13 more removed lines; see GitHub link above)
+       } = (0, ym.A)(), Km = mm => gm(Qm, mm), em = (mm, xm) => {
+         Ym(Qm, mm, xm)
+       }, Fm = (0, Tm.e)(cm, Qm.label, nm), bm = Qm.info ? (0, Tm.e)(cm, Qm.info, nm) : void 0, Vm = Qm.placeholder ? (0, Tm.e)(cm, Qm.placeholder, nm) : void 0, Dm = (null !== (xm = Qm.options) && void 0 !== xm ? xm : []).map((mm => ({
+         value: mm.value,
+         label: (0, Tm.e)(cm, mm.label, nm)
+       }))), um = Math.max(0, ...Dm.map((mm => function(mm) {
+         let xm = 0;
+         for (const Qm of mm) xm += Ox.test(Qm) ? 2 : 1;
+         return xm
+       }(mm.label)))), tm = Xm && (0, sm.jsx)("div", {
+         className: "LobbyManageRuleStatus",
+         children: (0, sm.jsx)(Gm, {
+           status: Xm
+         })
+       }), Jm = (0, sm.jsxs)("div", {
+         className: "SliderText",
+ ... (79 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L773` → after: `L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1066) · [Before (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L773)

```diff
-     }
+     }));
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L777-L779` → after: `L1070-L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1070-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1070-L1072) · [Before (L777-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L777-L779)

```diff
-         status: bh,
-         isOwn: Bh,
-         onAccepted: Vh
+         names: xm,
+         pending: Qm,
+         onAction: Xm
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L783-L848` → after: `L1076-L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1076-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1076-L1097) · [Before (L783-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L783-L848)

```diff
-       } = (0, kh.D)(), [Rh, nh] = (0, xh.useState)(!1), oh = null !== bh.agreement, Th = (0, fh.l)(), {
-         unmetCount: th,
-         canAccept: Xh
-       } = (0, Hh.v)(bh, Bh && !Th), Kh = function(hh) {
-         return 0 === hh ? null : 1 === hh ? "creatorMonetise:acceptNeedsOne" : "creatorMonetise:acceptNeedsBoth"
-       }(th);
-       return (0, Ih.jsxs)(Ih.Fragment, {
-         children: [(0, Ih.jsxs)(Qh.c, {
-           level: 2,
-           surface: "panel",
-           as: "section",
-           className: "StudioMonetiseOnboarding",
-           children: [(0, Ih.jsx)(Zh.K, {}), (0, Ih.jsxs)("header", {
-             className: "StudioMonetiseHero",
-             children: [(0, Ih.jsx)("span", {
-               className: "StudioMonetiseHeroIcon",
- ... (50 more removed lines; see GitHub link above)
+       } = (0, ym.A)(), nm = (0, am.useRef)(null), [gm, Ym] = (0, am.useState)(""), cm = () => {
+         const mm = gm.trim();
+         "" !== mm && (Xm(mm, "add"), nm.current && (nm.current.value = ""), Ym(""))
+       };
+       return (0, sm.jsxs)("div", {
+         className: "LobbyManageNames",
+         children: [xm.map((mm => (0, sm.jsxs)("div", {
+           className: "LobbyManageName",
+           children: [(0, sm.jsx)("span", {
+             className: "LobbyManageNameText",
+             children: mm
+           }), (0, sm.jsx)(Pm.g, {
+             className: "LobbyManageIconButton SmallTextLight",
+             ariaLabel: Om("lobbyManage:removeName", {
+               name: mm
+             }),
+ ... (6 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L851-L858` → after: `L1100-L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1100-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1100-L1116) · [Before (L851-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L851-L858)

```diff
-         }), Rh && (0, Ih.jsx)(Wh.b, {
-           close: () => {
-             nh(!1)
-           },
-           mode: {
-             kind: "accept",
-             onAccepted: Vh
-           }
+         }, mm))), (0, sm.jsxs)("div", {
+           className: "LobbyManageRuleInput",
+           children: [(0, sm.jsx)(dm.b, {
+             domRef: nm,
+             placeholderText: Om("lobbyManage:namePlaceholder"),
+             ariaLabel: Om("lobbyManage:namePlaceholder"),
+             maxLength: 32,
+             onValueChange: mm => {
+               Ym(mm)
+             },
+             onEnter: cm
+           }), (0, sm.jsx)(Pm.g, {
+             className: "SmallTextLight",
+             disabled: Qm || "" === gm.trim(),
+             onClick: cm,
+             children: Om("lobbyManage:addHere")
+ ... (1 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L865-L866` → after: `L1121-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1121-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1121-L1122) · [Before (L865-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L865-L866)

```diff
-       icon: "store",
-       key: "creatorPayout:helpStores"
+       group: "gameplay",
+       title: "lobbyManage:gameplay"
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L868-L875` → after: `L1124-L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1124-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1124-L1125) · [Before (L868-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L868-L875)

```diff
-       icon: "globe",
-       key: "creatorPayout:helpServers"
-     }, {
-       icon: "rocket-launch",
-       key: "creatorPayout:helpMarketing"
-     }, {
-       icon: "house",
-       key: "creatorPayout:helpTeam"
+       group: "world",
+       title: "lobbyManage:world"
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L878-L952` → after: `L1128-L1146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1128-L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1128-L1146) · [Before (L878-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L878-L952)

```diff
-     function pb() {
-       const {
-         t: hh
-       } = (0, kh.D)(), [bh, Bh] = (0, xh.useState)(!1), Vh = () => {
-         Bh(!1)
-       };
-       return (0, Ih.jsxs)(Ih.Fragment, {
-         children: [(0, Ih.jsx)("button", {
-           type: "button",
-           className: "CreatorPayoutHelpButton",
-           "aria-label": hh("creatorPayout:help"),
-           onClick: () => {
-             Bh(!0)
-           },
-           children: (0, Ih.jsx)(Oh.b, {
-             name: "circle-question"
- ... (59 more removed lines; see GitHub link above)
+     function vx(mm, xm) {
+       return Yx.map((Qm => {
+         let {
+           group: am,
+           title: Xm
+         } = Qm;
+         const Om = mm.filter((mm => mm.group === am && void 0 === mm.parent)).map((Qm => {
+           const am = !0 === xm(Qm) ? mm.filter((mm => mm.parent === Qm.key)) : [];
+           return {
+             rule: Qm,
+             children: am
+           }
+         }));
+         return {
+           group: am,
+           title: Xm,
+ ... (3 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L956` → after: `L1150-L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1150-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1150-L1161) · [Before (L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L956)

```diff
-       return Math.round(hh * Jb)
+       return mm.flatMap((mm => {
+         let {
+           items: xm
+         } = mm;
+         return xm.flatMap((mm => {
+           let {
+             rule: xm,
+             children: Qm
+           } = mm;
+           return [xm, ...Qm]
+         }))
+       }))
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L985-L986` → after: `L1166-L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1166-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1166-L1167) · [Before (L985-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L985-L986)

```diff
-         visible: Bh,
-         fading: xh
+         manage: xm,
+         rowsShown: Qm
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L989-L1010` → after: `L1170-L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1170-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1170-L1200) · [Before (L989-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L989-L1010)

```diff
-         milestones: Vh,
-         rolledOver: kh,
-         barPosition: Oh
-       } = hh, vh = Vh.length - 1, Zh = Math.max(0, vh - (Bh - 1)), Rh = 0 === Zh ? 0 : Vh[Zh - 1].payoutUsd, nh = 0 === Zh ? 0 : Vh[Zh - 1].barSuperGems, oh = Bh + xh, Wh = [];
-       for (let ih = Zh, Yh = Rh; Wh.length < oh; ih++) {
-         var Th, Hh;
-         const hh = ih < Vh.length ? Vh[ih] : null;
-         Yh = null !== (Th = null === hh || void 0 === hh ? void 0 : hh.payoutUsd) && void 0 !== Th ? Th : gb(Yh);
-         const bh = ih < vh ? "reached" : ih === vh ? "next" : "ahead",
-           xh = Math.max(0, Wh.length + 1 - Bh);
-         Wh.push({
-           usd: Yh,
-           barSuperGems: null !== (Hh = null === hh || void 0 === hh ? void 0 : hh.barSuperGems) && void 0 !== Hh ? Hh : Fb(Yh),
-           state: bh,
-           distance: xh
-         })
- ... (6 more removed lines; see GitHub link above)
+         t: Om
+       } = (0, ym.A)(), nm = (0, Dm.k)("hiddenPlayerNames"), {
+         rules: gm
+       } = xm.state, cm = (0, Ym.c)(), Km = mm => {
+         const xm = cm.get(mm.key);
+         return void 0 === xm ? mm.value : xm
+       }, em = vx(gm, Km), [Fm] = (0, am.useState)((() => cx(em).map((mm => mm.key)))), bm = Qm === 1 / 0 ? null : new Set(Fm.slice(0, Qm)), Vm = mm => null === bm || bm.has(mm.key), {
+         hold: Pm
+       } = cm, tm = (0, am.useCallback)(((mm, Qm) => {
+         (0, Xm.reportAnalyticsClick)({
+           id: "lobby_manage.set_rule",
+           value: mm.key
+         });
+         const am = xm.send({
+           type: "setRule",
+           key: mm.key,
+ ... (15 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1012-L1033` → after: `L1202-L1244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1202-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1202-L1244) · [Before (L1012-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1012-L1033)

```diff
-           return 1
-         },
-         fh = th(Oh),
-         Xh = Math.min(fh, th(kh)),
-         Kh = Math.max(0, hh.superGems),
-         mh = (wh = hh.memberCoreDays, Math.round(wh * Sb * Ib / 7));
-       var wh;
-       const lh = Kh + mh === 0 ? 0 : mh / (Kh + mh),
-         Ch = fh - Xh;
-       return {
-         startUsd: Rh,
-         milestones: Wh,
-         fadeFrom: Bh / oh,
-         filled: fh,
-         fill: {
-           rolledOver: Xh,
- ... (6 more removed lines; see GitHub link above)
+         }, `rule:${mm.key}`, void 0 === am ? Om("lobbyManage:setJustNow") : void 0)
+       }), [xm, Om]), Am = mm => {
+         const Qm = `rule:${mm.key}`;
+         return (0, sm.jsx)(nx, {
+           rule: mm,
+           value: Km(mm),
+           status: xm.statusOf(Qm),
+           pending: xm.isPending(Qm),
+           hiddenNames: nm,
+           vW: tm,
+           onAction: Jm
+         }, mm.key)
+       };
+       return (0, sm.jsx)("div", {
+         className: "LobbyManagePage LobbyManageRules",
+         children: em.map((mm => {
+ ... (27 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1037` → after: `L1250-L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1250-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1250-L1268) · [Before (L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1037)

```diff
-       return hh < 1e4 ? hh.toLocaleString() : (0, zb.d)(hh)
+       let {
+         sectionRef: xm,
+         held: Qm,
+         heading: am,
+         children: Xm
+       } = mm;
+       return (0, sm.jsxs)("section", {
+         ref: xm,
+         className: "ScrollSection",
+         "data-pad-initial-area": Qm || void 0,
+         children: [am && (0, sm.jsx)("div", {
+           className: "ScrollSectionHeading",
+           "data-pad-focusable": Qm || void 0,
+           "data-pad-unavailable": Qm || void 0,
+           children: (0, sm.jsx)(um.f, {
+             label: am
+ ... (3 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1039-L1040` → after: `L1270-L1315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1270-L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1270-L1315) · [Before (L1039-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1039-L1040)

```diff
-     var eb = Bh(10493),
-       Gb = Bh(10470);
+     var bx = Qm(44947);
+     const Vx = {
+         players: {
+           icon: "user-group",
+           title: "lobbyManage:players"
+         },
+         joining: {
+           icon: "door-open",
+           title: "lobbyManage:joining"
+         },
+         rules: {
+           icon: "list",
+           title: "lobbyManage:rules"
+         },
+         leaderboard: {
+           icon: "trophy",
+ ... (30 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1044` → after: `L1319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1319) · [Before (L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1044)

```diff
-         line: bh
+         page: xm
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1048-L1053` → after: `L1323-L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1323-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1323-L1368) · [Before (L1048-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1048-L1053)

```diff
-       } = (0, kh.D)(), xh = function(hh) {
-         return null !== hh.priceSuperGems && hh.barSuperGems < hh.priceSuperGems ? hh.priceSuperGems : null
-       }(bh);
-       return (0, Ih.jsxs)("span", {
-         className: Hb()("CreatorPayoutLineCount", {
-           CreatorPayoutLineCountLost: null !== xh && bh.barSuperGems <= 0
+       } = (0, ym.A)(), am = Vx[xm];
+       return (0, sm.jsxs)(sm.Fragment, {
+         children: [(0, sm.jsx)(Fm.d, {
+           name: am.icon
+         }), " ", Qm(am.title)]
+       })
+     }
+ 
+     function tx(mm) {
+       var xm;
+       const {
+         t: Qm
+       } = (0, ym.A)(), {
+         pages: Om,
+         landing: nm
+       } = mm, gm = (0, am.useRef)(null), Ym = (0, am.useRef)(null), cm = (0, am.useRef)(null), [Fm] = (0, am.useState)(null !== (xm = null === nm || void 0 === nm ? void 0 : nm.page) && void 0 !== xm ? xm : null), bm = null !== Fm && Om.includes(Fm) ? [Fm, ...Om.filter((mm => mm  … [truncated]
+ ... (30 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1055-L1061` → after: `L1370-L1423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1370-L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1370-L1423) · [Before (L1055-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1055-L1061)

```diff
-         children: [(0, Ih.jsx)(Xb.n, {}), null !== xh && (0, Ih.jsx)("s", {
-           className: "CreatorPayoutLineStruck",
-           children: xh.toLocaleString()
-         }), bh.barSuperGems.toLocaleString(), null !== bh.reason && (0, Ih.jsx)("span", {
-           className: "CreatorPayoutLineReason",
-           children: Bh(`creatorPayout:reason_${bh.reason}`)
-         })]
+         Sm = mm => {
+           (0, Xm.reportAnalyticsClick)({
+             id: "lobby_manage.page",
+             value: mm
+           }), om.jumpTo(mm)
+         };
+       (0, am.useLayoutEffect)((() => {
+         null !== nm && Om.includes(nm.page) && Sm(nm.page)
+       }), [null === nm || void 0 === nm ? void 0 : nm.seq]);
+       const {
+         onFocused: Tm
+       } = mm, {
+         placeHeld: rm
+       } = om, dm = (0, am.useCallback)((mm => {
+         rm(), Tm(mm)
+       }), [Tm]);
+ ... (38 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1065-L1071` → after: `L1427-L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1427-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1427-L1430) · [Before (L1065-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1065-L1071)

```diff
-     function Pb(hh, bh) {
-       var Bh, xh;
-       switch (bh.kind) {
-         case "adjustment":
-           return null !== (Bh = bh.note) && void 0 !== Bh ? Bh : hh("creatorPayout:lineAdjustment");
-         case "superGemSale":
-           return null !== (xh = bh.productName) && void 0 !== xh ? xh : bh.sku
+     function Jx(mm) {
+       return void 0 === (null === mm || void 0 === mm ? void 0 : mm.page) ? null : {
+         page: mm.page,
+         seq: mm.seq
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1120` → after: `L1436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1436) · [Before (L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1120)

```diff
-         children: bh
+         leaderboard: xm
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1122-L1123` → after: `L1438-L1459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1438-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1438-L1459) · [Before (L1122-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1122-L1123)

```diff
-       return (0, Ih.jsx)(Ih.Fragment, {
-         children: (0, db.b)() && bh
+       const Qm = (0, Ym.b)(),
+         cm = (0, gm.g)((0, Om.e)()),
+         Km = (0, nm.k)(),
+         [ym, em] = (0, am.useState)((() => Jx(Km))),
+         [Fm, bm] = (0, am.useState)(null);
+       return (0, am.useEffect)((() => {
+         null === Km && (0, Xm.reportAnalyticsClick)({
+           id: "lobby_manage.open",
+           value: "menu_tab"
+         })
+       }), []), (0, am.useEffect)((() => {
+         null !== Km && (em((mm => (null === mm || void 0 === mm ? void 0 : mm.seq) === Km.seq ? mm : Jx(Km))), void 0 !== Km.focusName && "players" === Km.page ? bm({
+           name: Km.focusName,
+           seq: Km.seq
+         }) : (0, nm.i)(Km.seq))
+       }), [null === Km || void 0 === Km ? void 0 : Km.seq]), null === Qm ? null : (0, sm.jsx)(tx, {
+ ... (6 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1128-L1131` → after: `L1564-L1568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1564-L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1564-L1568) · [Before (L1128-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1128-L1131)

```diff
-       return (0, Ih.jsx)(rb, {
-         line: hh,
-         isOwn: Bh
-       }, bh)
+       return xm.map((xm => {
+         if ("string" === typeof xm) return xm;
+         const am = "str" in xm ? xm.str : xm;
+         return "string" === typeof am ? am : "entityName" in am ? am.entityName : "translationKey" in am ? mm(am.translationKey, (0, Xm.q)(am.params, Qm)) : ""
+       })).join("")
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1134-L1173` → after: `L1571-L1573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1571-L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1571-L1573) · [Before (L1134-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1134-L1173)

```diff
-     function ub(hh) {
-       let {
-         progress: bh,
-         isOwn: Bh
-       } = hh;
-       const {
-         t: Vh
-       } = (0, kh.D)(), [vh, Zh] = (0, xh.useState)(!1), {
-         transactions: Rh
-       } = bh, nh = Rh.slice(0, vh ? Ab : Ub);
-       return (0, Ih.jsxs)("div", {
-         className: "CreatorPayoutSales",
-         children: [(0, Ih.jsx)("h3", {
-           className: "CreatorPayoutSubTitle",
-           children: Vh(null === bh.periodStart ? "creatorPayout:salesTitle" : "creatorPayout:salesTitleMonth")
-         }), 0 === Rh.length && (0, Ih.jsx)("p", {
- ... (24 more removed lines; see GitHub link above)
+     function nm(mm, xm, Qm, Om, nm) {
+       return nm - Om < 6e4 ? mm(`${Qm}JustNow`) : mm(Qm, {
+         time: (0, am.K)((0, Xm.n)(xm, Qm), Om, nm)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1177-L1179` → after: `L1641-L1646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1641-L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1641-L1646) · [Before (L1177-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1177-L1179)

```diff
-       rolledOver: "CreatorPayoutSwatch CreatorPayoutSwatchRolledOver",
-       gems: "CreatorPayoutSwatch CreatorPayoutSwatchGems",
-       cores: "CreatorPayoutSwatch CreatorPayoutSwatchCores"
+       gamemode: !1,
+       roles: [],
+       fixedRole: null,
+       kick: !1,
+       ban: !1,
+       unban: !1
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1183-L1188` → after: `L1650-L1651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1650-L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1650-L1651) · [Before (L1183-L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1183-L1188)

```diff
-       let {
-         part: bh
-       } = hh;
-       return (0, Ih.jsx)("span", {
-         className: hB[bh]
-       })
+       const xm = mm.can.roles.filter((xm => "none" !== xm || "none" !== mm.role));
+       return xm.some((xm => xm !== mm.role)) ? xm : []
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1190-L1198` → after: `L1653-L1657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1653-L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1653-L1657) · [Before (L1190-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1190-L1198)

```diff
-     var BB = Bh(1941);
-     const xB = 4,
-       VB = {
-         visible: 7,
-         fading: 2
-       },
-       kB = {
-         visible: 3,
-         fading: 1
+ 
+     function Km(mm, xm) {
+       if ("banned" === mm.section) return {
+         ...Ym,
+         unban: !0
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1200-L1207` → after: `L1659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1659) · [Before (L1200-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1200-L1207)

```diff
-     const OB = (0, xh.memo)((function(hh) {
-       let {
-         usd: bh,
-         barSuperGems: Bh,
-         state: Vh,
-         leftPercent: vh,
-         distance: Zh
-       } = hh;
+       if ("gone" === mm.section) return Ym;
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1209-L1215` → after: `L1661-L1703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1661-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1661-L1703) · [Before (L1209-L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1209-L1215)

```diff
-         t: Rh
-       } = (0, kh.D)(), nh = (0, xh.useRef)(null), oh = "next" === Vh;
-       return (0, BB.b)(nh, oh), (0, Ih.jsxs)("li", {
-         ref: nh,
-         className: Hb()("CreatorPayoutTrackMilestone", `CreatorPayoutTrackMilestone_${Vh}`, Zh > 0 && `CreatorPayoutTrackMilestone_far${Zh}`),
-         style: {
-           left: `${vh}%`
+         player: Qm
+       } = mm, am = "here" === mm.section, Xm = cm(Qm), Om = am && xm && null !== Qm.gamemode && Qm.can.gamemode;
+       return {
+         gamemode: Om,
+         roles: Xm,
+         fixedRole: 0 !== Xm.length || "none" === Qm.role && !Om ? null : Qm.role,
+         kick: am && Qm.can.kick,
+         ban: Qm.can.ban,
+         unban: !1
+       }
+     }
+ 
+     function ym(mm, xm) {
+       return mm.here.filter((mm => mm.name !== xm && "none" === mm.role && mm.can.kick)).length
+     }
+   },
+ ... (27 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1217-L1234` → after: `L1705-L1711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1705-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1705-L1711) · [Before (L1217-L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1217-L1234)

```diff
-         children: [oh && (0, Ih.jsx)("span", {
-           className: "CreatorPayoutTrackRays"
-         }), (0, Ih.jsx)("span", {
-           className: "CreatorPayoutTrackUsd",
-           children: Rh("creatorPayout:usd", {
-             amount: jb(bh)
-           })
-         }), (0, Ih.jsx)("span", {
-           className: "CreatorPayoutTrackMarker",
-           children: "reached" === Vh && (0, Ih.jsx)(Oh.b, {
-             name: "check"
-           })
-         }), (0, Ih.jsxs)("span", {
-           className: "CreatorPayoutTrackGems",
-           children: [(0, Ih.jsx)(Xb.n, {}), (0, zb.d)(Bh)]
-         })]
- ... (2 more removed lines; see GitHub link above)
+         statusOf: mm => nm.statusOf(mm, Date.now()),
+         showStatus: (mm, xm) => {
+           nm.show(mm, xm)
+         },
+         isPending: mm => nm.isPending(mm)
+       }), [mm, xm, nm])
+     }
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1236-L1334` → after: `L1713-L1725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1713-L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1713-L1725) · [Before (L1236-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1236-L1334)

```diff
-     function vB(hh) {
-       let {
-         track: bh
-       } = hh;
-       const {
-         t: Bh
-       } = (0, kh.D)(), {
-         milestones: xh,
-         fill: Vh,
-         filled: vh,
-         startUsd: Zh,
-         fadeFrom: Rh,
-         nextUsd: nh
-       } = bh, oh = xh.length, Wh = {
-         transform: `translateX(${0===vh?"-100%":`max(${100*(vh-1)}%, -100% + ${xB}px)`})`
-       };
- ... (83 more removed lines; see GitHub link above)
+     function gm() {
+       const [mm, xm] = (0, am.useState)(new Map);
+       return {
+         get: xm => mm.get(xm),
+         hold: (0, am.useCallback)(((mm, Qm, am) => {
+           xm((xm => new Map(xm).set(mm, Qm))), am.then((() => {
+             xm((xm => {
+               const Qm = new Map(xm);
+               return Qm.delete(mm), Qm
+             }))
+           }))
+         }), [])
+       }
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1339-L1346` → after: `L1736-L1742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1736-L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1736-L1742) · [Before (L1339-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1339-L1346)

```diff
-         progress: bh,
-         joined: Bh
-       } = hh;
-       const {
-         t: xh
-       } = (0, kh.D)(), Vh = Db(bh, (0, oh.k)(Rh.p) ? kB : VB), {
-         fill: vh,
-         unlockedUsd: nh
+         pages: xm,
+         bodyRef: Qm,
+         innerRef: Xm,
+         tabsRef: Om,
+         mountedCount: nm,
+         lastMounted: gm,
+         placeFocused: Ym
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1348-L1393` → after: `L1744-L1822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1744-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1744-L1822) · [Before (L1348-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1348-L1393)

```diff
-       return (0, Ih.jsxs)(Ih.Fragment, {
-         children: [(0, Ih.jsx)(vB, {
-           track: Vh
-         }), Bh && (0, Ih.jsxs)("div", {
-           className: "CreatorPayoutFoot",
-           children: [(0, Ih.jsxs)("span", {
-             className: "CreatorPayoutLegend",
-             children: [vh.rolledOver > 0 && (0, Ih.jsxs)("span", {
-               className: "CreatorPayoutLegendItem",
-               children: [(0, Ih.jsx)(bB, {
-                 part: "rolledOver"
-               }), xh("creatorPayout:legendRolledOver")]
-             }), (0, Ih.jsxs)("span", {
-               className: "CreatorPayoutLegendItem",
-               children: [(0, Ih.jsx)(bB, {
-                 part: "gems"
- ... (30 more removed lines; see GitHub link above)
+       const cm = (0, am.useRef)(new Map),
+         [Km, ym] = (0, am.useState)(null),
+         em = (0, am.useRef)(Km),
+         Fm = (0, am.useRef)(0),
+         [bm, Vm] = (0, am.useState)(xm[0]),
+         Dm = null !== Km && void 0 !== Km ? Km : xm.includes(bm) ? bm : xm[0],
+         um = (0, am.useRef)(Ym);
+       um.current = Ym;
+       const Pm = mm => {
+           em.current = mm, ym(mm)
+         },
+         tm = mm => {
+           var xm;
+           const am = Qm.current,
+             Xm = cm.current.get(mm);
+           void 0 !== Xm && (!0 !== (null === (xm = um.current) || void 0 === xm ? void 0 : xm.call(um, Xm)) && (null === Xm.previousElementSibling ? am.scrollTop = 0 : Xm.scrollIntoView({
+ ... (63 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1398-L1400` → after: `L1840-L1843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1840-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1840-L1843) · [Before (L1398-L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1398-L1400)

```diff
-         isOwn: bh,
-         joined: Bh,
-         state: xh
+         label: xm,
+         icon: Qm,
+         placeholder: Xm,
+         onSubmit: ym
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1402-L1410` → after: `L1845-L1868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1845-L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1845-L1868) · [Before (L1402-L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1402-L1410)

```diff
-       const {
-         t: Vh
-       } = (0, kh.D)();
-       let Zh = cb;
-       return Bh && (Zh = "loaded" === xh.status ? xh.data : null), (0, Ih.jsxs)(Qh.c, {
-         level: 2,
-         surface: "panel",
-         as: "section",
-         className: "StudioMonetiseSection StudioMonetisePayout",
+       const em = (0, am.useRef)(null),
+         [Fm, bm] = (0, am.useState)(""),
+         [Vm, Dm] = (0, am.useState)("Enter"),
+         [um, Pm] = (0, am.useState)(null);
+       (0, am.useEffect)((() => {
+         if ("Success" !== Vm && "Error" !== Vm) return;
+         const mm = setTimeout((() => {
+           "Success" === Vm && em.current && (em.current.value = "", bm("")), Dm("Enter")
+         }), "Success" === Vm ? 1e3 : 4e3);
+         return () => {
+           clearTimeout(mm)
+         }
+       }), [Vm]);
+       const tm = () => {
+         const mm = Fm.trim();
+         "" !== mm && "Enter" === Vm && (Dm("Loading"), ym(mm).then((mm => {
+ ... (8 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1412-L1434` → after: `L1870-L1893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1870-L1893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1870-L1893) · [Before (L1412-L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1412-L1434)

```diff
-           className: "CreatorPayoutTitleRow",
-           children: [(0, Ih.jsxs)("h2", {
-             className: "StudioMonetiseSectionTitle",
-             children: [(0, Ih.jsx)(Oh.b, {
-               name: "coins"
-             }), Vh(bh ? "creatorPayout:title" : "creatorPayout:titleDev")]
-           }), (0, Ih.jsx)(pb, {})]
-         }), (0, Ih.jsx)("p", {
-           className: "StudioMonetiseSectionIntro",
-           children: Vh(Bh ? "creatorPayout:intro" : "creatorPayout:introNotYet")
-         }), Bh && "loading" === xh.status && (0, Ih.jsx)("div", {
-           className: "StudioPageLoader",
-           children: (0, Ih.jsx)(vh.c, {})
-         }), Bh && "error" === xh.status && (0, Ih.jsx)("p", {
-           className: "StudioMonetiseSectionNone",
-           children: Vh("creatorPayout:failedToLoad")
- ... (7 more removed lines; see GitHub link above)
+           className: Om()("AddFriendBodyOverlay", `AddFriendBodyOverlay${Vm}`),
+           children: ["Loading" === Vm && (0, Km.jsx)(Ym.c, {}), "Success" === Vm && (0, Km.jsx)(cm.d, {
+             name: "check"
+           }), "Error" === Vm && um]
+         }), (0, Km.jsxs)("div", {
+           className: "PlayerSearch",
+           children: [(0, Km.jsx)(nm.b, {
+             className: "PlayerSearchInput",
+             domRef: em,
+             maxLength: 32,
+             placeholderText: Xm,
+             ariaLabel: Xm,
+             stopPropagation: !1,
+             onValueChange: mm => {
+               bm(mm)
+             },
+ ... (8 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1443-L1449` → after: `L1919-L1920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1919-L1920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1919-L1920) · [Before (L1443-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1443-L1449)

```diff
-         load: {
-           state: Bh,
-           loadingMore: Vh,
-           loadMore: Oh,
-           onProduct: vh,
-           onDeleted: Zh
-         }
+         visibility: xm,
+         onPick: Qm
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1453-L1486` → after: `L1924-L1967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1924-L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1924-L1967) · [Before (L1453-L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1453-L1486)

```diff
-       } = (0, kh.D)(), nh = (0, rh.c)(), oh = "loaded" === Bh.status ? Bh.data : null, Wh = (0, xh.useMemo)((() => null === oh ? [] : Eh(oh)), [oh]), Th = (0, Ah.e)(Wh), Hh = (0, xh.useMemo)((() => ({
-         onProduct: vh,
-         onDeleted: Zh
-       })), [vh, Zh]), th = null !== (bh = null === oh || void 0 === oh ? void 0 : oh.cursor) && void 0 !== bh ? bh : null;
-       return (0, Ih.jsx)(Ob, {
-         icon: "shield-halved",
-         title: Rh("creatorMonetise:queueTitle"),
-         failed: Rh("creatorMonetise:queueFailed"),
-         empty: Rh("creatorMonetise:queueEmpty"),
-         more: Rh("creatorMonetise:queueMore"),
-         status: Bh.status,
-         hasGames: Wh.length > 0,
-         loadingMore: Vh,
-         onMore: null === th ? null : () => {
-           Oh(th)
-         },
- ... (18 more removed lines; see GitHub link above)
+       } = (0, nm.A)(), ym = (0, am.useRef)([]);
+       return (0, Ym.jsx)("div", {
+         className: "WorldSocialTiles",
+         role: "group",
+         "aria-label": Xm("worldSocial:whoCanJoin"),
+         children: Km.map(((mm, am) => {
+           const nm = mm === xm;
+           return (0, Ym.jsxs)("button", {
+             ref: mm => {
+               ym.current[am] = mm
+             },
+             type: "button",
+             className: Om()("WorldSocialTile", {
+               WorldSocialTileSelected: nm
+             }),
+             "aria-pressed": nm,
+ ... (28 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1492` → after: `L1982-L1984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1982-L1984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1982-L1984) · [Before (L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1492)

```diff
-         dbId: bh
+         Py: xm,
+         children: Qm,
+         ...gm
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1496-L1552` → after: `L1988-L2002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1988-L2002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1988-L2002) · [Before (L1496-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1496-L1552)

```diff
-       } = (0, kh.D)(), Vh = (0, fh.l)(), {
-         userContext: Kh
-       } = (0, nh.e)(), mh = (0, Hh.x)(bh, {
-         refresh: !0
-       }), [wh, lh] = (0, xh.useState)(!1), [Ch, ih] = (0, xh.useState)(!1), Yh = (0, xh.useRef)(null), Qh = () => {
-         Yh.current ??= Hh.f.prefetch(Kh)
-       };
-       (0, xh.useEffect)((() => () => {
-         var hh;
-         null === (hh = Yh.current) || void 0 === hh || hh.call(Yh)
-       }), []);
-       const Lh = void 0 === bh,
-         ph = Lh || Vh,
-         dh = "loaded" === mh.kind ? mh.status.tab : null,
-         Jh = "loaded" === mh.kind && "monetiseOnboarding" === dh && null !== mh.status.agreement,
-         Sh = "monetiseManage" === dh || "monetiseRevoked" === dh || Jh,
- ... (41 more removed lines; see GitHub link above)
+       } = (0, am.A)();
+       return (0, nm.jsx)("div", {
+         className: "WhitelistTickRow",
+         "data-click-sound": "on",
+         onClick: () => {
+           xm.onChange(!xm.on)
+         },
+         children: (0, nm.jsx)(Xm.f, {
+           ...gm,
+           opensProfileCard: !1,
+           children: (0, nm.jsxs)("div", {
+             className: "WhitelistTickRowActions",
+             "data-click-sound": "off",
+             onClick: mm => {
+               mm.stopPropagation()
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1554-L1571` → after: `L2004-L2013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2004-L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2004-L2013) · [Before (L1554-L1571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1554-L1571)

```diff
-             onProduct: (0, xh.useCallback)((hh => {
-               Oh((bh => {
-                 const Bh = bh.items.flatMap((bh => bh.product.schematicId !== hh.schematicId || bh.product.sku !== hh.sku ? [bh] : (0, qh.m)(hh) ? [{
-                   ...bh,
-                   product: hh
-                 }] : []));
-                 return {
-                   ...bh,
-                   items: Bh
-                 }
-               })), bh(hh)
-             }), [Oh, bh]),
-             onDeleted: (0, xh.useCallback)((hh => {
-               Oh((bh => {
-                 const Bh = bh.items.filter((bh => bh.product.schematicId !== hh.schematicId || bh.product.sku !== hh.sku));
-                 return {
- ... (2 more removed lines; see GitHub link above)
+             children: [Qm, (0, nm.jsx)("label", {
+               className: "WhitelistTickRowTick",
+               children: (0, nm.jsx)(Om.c, {
+                 checked: xm.on,
+                 disabled: !1,
+                 ariaLabel: Ym("worldSocial:letJoin", {
+                   playerName: gm.playerSocialPreview.name
+                 }),
+                 onChange: mm => {
+                   xm.onChange(mm.target.checked)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1573-L1639` → after: `L2015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2015) · [Before (L1573-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1573-L1639)

```diff
-               }))
-             }), [Oh])
-           }
-         }(Gh, (0, xh.useCallback)((hh => {
-           rh(hh), Ah()
-         }), [rh, Ah])),
-         [uh, hb] = (0, xh.useState)(!1);
-       !uh && "loaded" === Eh.state.status && Eh.state.data.games.length > 0 && hb(!0);
-       const bb = (0, Ih.jsxs)(Ih.Fragment, {
-         children: [Vh && void 0 !== bh && (0, Ih.jsx)(fh.c, {
-           name: "loaded" === mh.kind ? mh.status.name : null,
-           exitTo: (0, Xh.c)(bh)
-         }), !ph && eh && (0, Ih.jsx)(fh.h, {
-           to: (0, Xh.c)(bh, !0)
-         })]
-       });
- ... (51 more removed lines; see GitHub link above)
+               })
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1641-L1664` → after: `L2017-L2018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2017-L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2017-L2018) · [Before (L1641-L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1641-L1664)

```diff
-           })]
-         }), Gh && (0, Ih.jsx)(sh, {}), Gh && uh && Ob, "monetiseOnboarding" === Bb.tab && (0, Ih.jsx)(ib, {
-           status: Bb,
-           isOwn: ph,
-           onAccepted: () => {
-             lh(!0)
-           }
-         }), "monetiseRevoked" === Bb.tab && ph && (0, Ih.jsx)(Th.c, {
-           status: Bb
-         }), Dh && vb, (Sh || "monetiseOnboarding" === Bb.tab && ph) && (0, Ih.jsx)(RB, {
-           isOwn: ph,
-           joined: Sh,
-           state: gh
-         }), !Dh && vb, Gh && !uh && Ob, Gh && (0, Ih.jsx)(Wb, {
-           load: yh
-         }), Ch && xb && (0, Ih.jsx)(Wh.b, {
- ... (8 more removed lines; see GitHub link above)
+           })
+         })
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1668` → after: `L2022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2022) · [Before (L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1668)

```diff
-   8547: (hh, bh, Bh) => {
+   42842: (mm, xm, Qm) => {
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1670` → after: `L2024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2024) · [Before (L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1670)

```diff
-       d: () => Zh
+       e: () => ym
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1672-L1676` → after: `L2026-L2033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2026-L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2026-L2033) · [Before (L1672-L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1672-L1676)

```diff
-     var xh = Bh(52),
-       Vh = Bh(1326),
-       kh = Bh.n(Vh),
-       Oh = Bh(2260),
-       vh = Bh(1364);
+     var am = Qm(1469),
+       Xm = Qm(5111),
+       Om = Qm(7380),
+       nm = Qm(39607),
+       gm = Qm(39611),
+       Ym = Qm(1934),
+       cm = Qm(1835),
+       Km = Qm(1375);
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1680-L1683` → after: `L2037-L2040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2037-L2040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2037-L2040) · [Before (L1680-L1683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1680-L1683)

```diff
-         children: bh,
-         className: Bh,
-         padDefaultFocus: Vh = !1,
-         onScrolledToEnd: Zh
+         worldCode: xm,
+         message: Qm,
+         discordInvite: ym,
+         pending: em
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1685-L1700` → after: `L2042-L2065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2042-L2065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2042-L2065) · [Before (L1685-L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1685-L1700)

```diff
-       const Rh = (0, xh.useRef)(null),
-         {
-           after: nh
-         } = (0, Oh.k)(Rh, "y");
-       return (0, xh.useEffect)((() => {
-         nh || null === Zh || void 0 === Zh || Zh()
-       }), [nh, Zh]), (0, vh.jsx)("div", {
-         ref: Rh,
-         className: kh()("ScrollToEndText", Bh, {
-           ScrollToEndTextMoreBelow: nh
-         }),
-         tabIndex: 0,
-         "data-pad-focusable": !0,
-         "data-click-sound": "off",
-         "data-pad-default-focus": Vh || void 0,
-         children: bh
+       const {
+         t: Fm
+       } = (0, am.A)(), bm = (0, Xm.e)(), Vm = (0, nm.e)(bm && null === Qm);
+       return null !== Qm ? (0, Km.jsxs)("div", {
+         className: "InviteLinkRow WorldLinkRowMessage",
+         children: [(0, Km.jsx)(cm.d, {
+           name: "lock"
+         }), (0, Km.jsx)("span", {
+           children: Qm
+         })]
+       }) : (0, Km.jsx)(gm.e, {
+         kind: bm ? "link" : "code",
+         text: bm ? Vm : xm,
+         label: Fm(bm ? "worldSocial:worldLink" : "worldSocial:worldCode"),
+         clickId: "world_social.copy_link",
+         pending: em,
+ ... (8 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1704` → after: `L2069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2069) · [Before (L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1704)

```diff
-   10503: (hh, bh, Bh) => {
+   42859: (mm, xm, Qm) => {
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1707` → after: `L2072-L2073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2072-L2073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2072-L2073) · [Before (L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1707)

```diff
-       h: () => Oh
+       h: () => em,
+       l: () => ym
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1709-L1889` → after: `L2075-L2082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2075-L2082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2075-L2082) · [Before (L1709-L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1709-L1889)

```diff
-     const xh = [{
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
- ... (165 more removed lines; see GitHub link above)
+     var am = Qm(428),
+       Xm = Qm(1469),
+       Om = Qm(2177),
+       nm = Qm(3999),
+       gm = Qm(3392),
+       Ym = Qm(1934),
+       cm = Qm(42863),
+       Km = Qm(1375);
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1891-L1898` → after: `L2084-L2093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2084-L2093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2084-L2093) · [Before (L1891-L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1891-L1898)

```diff
-     function Vh(hh) {
-       let bh, Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
-       if ("number" === typeof hh) {
-         if (!Number.isFinite(hh)) return "0";
-         if (Math.abs(hh) < 100) {
-           const bh = hh < 0 ? "-" : "",
-             Bh = Math.abs(hh);
-           return Bh >= 10 ? `${bh}${Bh.toFixed(1).replace(/\.0$/,"")}` : `${bh}${Bh.toFixed(2).replace(/\.?0+$/,"")}`
+     function ym(mm, xm) {
+       var Qm;
+       return {
+         isError: !1,
+         name: mm,
+         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
+         cosmetics: null !== xm && void 0 !== xm ? xm : {},
+         nameColour: null !== (Qm = null === xm || void 0 === xm ? void 0 : xm.nameColour) && void 0 !== Qm ? Qm : am.b,
+         location: {
+           status: "offline"
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1920-L1929` → after: `L2097-L2098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2097-L2098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2097-L2098) · [Before (L1920-L1929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1920-L1929)

```diff
-     const kh = xh.map((hh => {
-       let {
-         threshold: bh,
-         suffix: Bh
-       } = hh;
-       return {
-         threshold: Number(bh),
-         suffix: Bh
-       }
-     })).filter((hh => {
+ 
+     function em(mm) {
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1931` → after: `L2100-L2107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2100-L2107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2100-L2107) · [Before (L1931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1931)

```diff
-         threshold: bh
+         player: xm,
+         isFriend: Qm = !1,
+         status: am,
+         showLocation: Ym = void 0 === am,
+         Py: ym,
+         onSendFriendRequest: em,
+         actions: Fm,
+         zIndex: bm
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1933-L1934` → after: `L2109-L2142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2109-L2142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2109-L2142) · [Before (L1933-L1934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1933-L1934)

```diff
-       return Number.isFinite(bh)
-     }));
+       const {
+         t: Vm
+       } = (0, Xm.A)();
+       let Dm = am;
+       null !== ym && void 0 !== ym && ym.on && (Dm = (0, Km.jsxs)(Km.Fragment, {
+         children: [null !== am && void 0 !== am ? am : (0, Km.jsx)(gm.c, {
+           socialPreview: xm
+         }), (0, Km.jsxs)("span", {
+           className: "WorldSocialCanJoin",
+           children: [" \xb7 ", Vm("worldSocial:canJoin")]
+         })]
+       }));
+       const um = {
+         playerSocialPreview: xm,
+         isFriend: Qm,
+         hideFriendBadge: !0,
+ ... (18 more added lines; see GitHub link above)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1937-L1949` → after: `L2145-L2171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2145-L2171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2145-L2171) · [Before (L1937-L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1937-L1949)

```diff
-       const bh = Math.abs(hh),
-         Bh = hh < 0 ? "-" : "";
-       for (const {
-           threshold: xh,
-           suffix: Vh
-         }
-         of kh)
-         if (bh >= xh) {
-           const hh = bh / xh;
-           if (hh >= 1e3) return `${Bh}${bh.toExponential(2).replace("e+","e")}`;
-           let kh;
-           return kh = hh >= 100 ? Math.floor(hh).toString() : hh >= 10 ? hh.toFixed(1).replace(/\.0$/, "") : hh.toFixed(2).replace(/\.?0+$/, ""), `${Bh}${kh}${Vh}`
-         } return `${Bh}${bh}`
+       let {
+         row: xm,
+         Py: Qm,
+         canInvite: am,
+         pending: Om,
+         invited: nm,
+         onInvite: gm,
+         zIndex: cm
+       } = mm;
+       const {
+         t: ym
+       } = (0, Xm.A)(), Fm = "online" === xm.place ? Ym.f : Ym.g;
+       return (0, Km.jsx)(em, {
+         player: xm.friend,
+         isFriend: !0,
+         status: "here" === xm.place ? ym("worldSocial:inThisWorld") : void 0,
+ ... (11 more added lines; see GitHub link above)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1952` → after: `L2174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2174) · [Before (L1952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1952)

```diff
-   10073: (hh, bh, Bh) => {
+   42830: (mm, xm, Qm) => {
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1961-L1970` → after: `L2177-L2178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2177-L2178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2177-L2178) · [Before (L1961-L1970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1961-L1970)

```diff
-       e: () => vh,
-       h: () => Oh,
-       i: () => th,
-       k: () => Wh,
-       m: () => nh,
-       q: () => kh,
-       r: () => Vh,
-       t: () => wh,
-       v: () => Ch,
-       w: () => fh
+       g: () => Ym,
+       k: () => Fm
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1972-L1974` → after: `L2180-L2184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2180-L2184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2180-L2184) · [Before (L1972-L1974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1972-L1974)

```diff
-     var xh = Bh(8471);
-     const Vh = 2e3,
-       kh = 2e4;
+     var am = Qm(54),
+       Xm = Qm(3216),
+       Om = Qm(2724),
+       nm = Qm(1397),
+       gm = Qm(2196);
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1977` → after: `L2187-L2194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2187-L2194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2187-L2194) · [Before (L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1977)

```diff
-       return hh.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
+       const xm = {
+         lobbyName: mm,
+         answer: null,
+         response: Xm.b.getSocialSettings(mm)
+       };
+       return xm.response.then((mm => {
+         xm.answer = mm
+       })), xm
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1981` → after: `L2199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2199) · [Before (L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1981)

```diff
-       return hh.replace(/\$/g, "\\$")
+       cm.set(mm.lobbyName, mm)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1983` → after: `L2201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2201) · [Before (L1983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1983)

```diff
-     const Zh = /[.!?](?=\s|\*|_|$)|\n|$/g;
+     const ym = new Map;
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1985-L1988` → after: `L2203-L2205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2203-L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2203-L2205) · [Before (L1985-L1988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1985-L1988)

```diff
-     function Rh(hh, bh) {
-       Zh.lastIndex = bh;
-       const Bh = Zh.exec(hh);
-       return Bh.index + Bh[0].length
+     function em() {
+       var mm, xm;
+       return null !== (mm = null === (xm = nm.userContextManager.peekCurrentUserContextOwner()) || void 0 === xm ? void 0 : xm.whamm) && void 0 !== mm ? mm : null
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1992` → after: `L2209-L2304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2209-L2304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2209-L2304) · [Before (L1992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1992)

```diff
-       return (0, xh.z)(hh, /\s+/g, (0, xh.s)(".!?")).flatMap((hh => hh.split("\n")))
+       const [xm] = (0, am.useState)((() => function(mm) {
+         var xm;
+         const Qm = null !== (xm = cm.get(mm)) && void 0 !== xm ? xm : null;
+         return null !== Qm && void 0 !== Qm && Qm.answer && "error" in Qm.answer ? null : Qm
+       }(mm))), [Qm] = (0, am.useState)((() => function(mm, xm) {
+         if (null !== xm && void 0 !== xm && xm.answer && "settings" in xm.answer) return {
+           settings: xm.answer.settings,
+           cached: !1
+         };
+         const Qm = function(mm) {
+           var xm;
+           if (!mm) return null;
+           const Qm = "owner" === mm.you.role || "coOwner" === mm.you.role;
+           return {
+             visibility: mm.visibility,
+             canManage: Qm,
+ ... (80 more added lines; see GitHub link above)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1994` → after: `L2306-L2307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2306-L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2306-L2307) · [Before (L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1994)

```diff
- 
+   },
+   42835: (mm, xm, Qm) => {
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1996-L2000` → after: `L2309-L2312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2309-L2312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2309-L2312) · [Before (L1996-L2000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L1996-L2000)

```diff
-       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bh;
-       const xh = [...hh.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((hh => hh.index)),
-         Vh = xh.filter((hh => hh < bh)),
-         kh = xh.find((hh => hh >= Bh));
-       return [0 === Vh.length ? 0 : Vh.at(-1) + 1, void 0 === kh ? hh.length : kh + 1]
+       const Qm = xm.toLowerCase();
+       for (const am of mm)
+         if (am.toLowerCase() === Qm) return !0;
+       return !1
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L2003-L2005` → after: `L2315-L2329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2315-L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2315-L2329) · [Before (L2003-L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L2003-L2005)

```diff
-     function Wh(hh, bh) {
-       const Bh = hh.charCodeAt(bh - 1);
-       return hh.slice(0, bh > 0 && bh < hh.length && Bh >= 55296 && Bh <= 56319 ? bh - 1 : bh)
+     function Xm(mm, xm, Qm) {
+       const Xm = [],
+         Om = [],
+         nm = [];
+       for (const gm of mm) !gm.isError && gm.name && ("inGame" === gm.location.status && gm.location.inLobbyName === xm || am(Qm, gm.name) ? Om.push({
+         friend: gm,
+         place: "here"
+       }) : "offline" === gm.location.status ? nm.push({
+         friend: gm,
+         place: "offline"
+       }) : Xm.push({
+         friend: gm,
+         place: "online"
+       }));
+       return [...Xm, ...Om, ...nm]
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L2008-L2009` → after: `L2332-L2336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2332-L2336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2332-L2336) · [Before (L2008-L2009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L2008-L2009)

```diff
-     function Th(hh, bh) {
-       return `${bh}${hh.replace(/\\/g,"\\\\").split(bh).join(`\\${bh}`)}${bh}`
+     function Om(mm, xm, Qm) {
+       const Xm = [],
+         Om = mm.flatMap((mm => "here" === mm.place ? [mm.friend.name] : []));
+       for (const nm of [...Om, ...xm]) am(Xm, nm) || am(Qm, nm) || Xm.push(nm);
+       return Xm
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L2012-L2013` → after: `L2339-L2340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2339-L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2339-L2340) · [Before (L2012-L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L2012-L2013)

```diff
-     function Hh(hh) {
-       return hh.charAt(0).toUpperCase() + hh.slice(1)
+     function nm(mm, xm) {
+       return null === mm || void 0 === mm || !mm.canManage || am(mm.whitelist, xm) ? "none" : "whitelist" === mm.visibility ? "required" : "quiet"
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L2017` → after: `L2344-L2348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2344-L2348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2344-L2348) · [Before (L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L2017)

```diff
-       return Math.round(hh).toLocaleString("en-US")
+       if (null === mm) return !0;
+       const {
+         visibility: xm
+       } = mm;
+       return "public" === xm || "unlisted" === xm || "whitelist" === xm && mm.canManage
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L2020-L2021` → after: `L2351-L2362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2351-L2362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2351-L2362) · [Before (L2020-L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L2020-L2021)

```diff
-     function fh(hh) {
-       return hh.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((hh => "" !== hh))
+     function Ym(mm, xm, Qm) {
+       if (Qm) {
+         const Qm = xm.filter((xm => !am(mm.whitelist, xm)));
+         return {
+           ...mm,
+           whitelist: [...mm.whitelist, ...Qm]
+         }
+       }
+       return {
+         ...mm,
+         whitelist: mm.whitelist.filter((mm => !am(xm, mm)))
+       }
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L2026-L2030` → after: `L2366-L2368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2366-L2368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2366-L2368) · [Before (L2026-L2030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L2026-L2030)

```diff
-       return fh(hh).filter((hh => hh.length >= Xh && !/\d/.test(hh))).map((hh => `${hh} ${bh}`))
-     }
- 
-     function mh(hh) {
-       return hh.split(/[\s:_]+/).filter((hh => "" !== hh)).map(Oh).join("[`:_\\s]+")
+       const Qm = [];
+       for (let am = 0; am < mm.length; am += xm) Qm.push(mm.slice(am, am + xm));
+       return Qm
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L2033-L2034` → after: `L2387-L2400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2387-L2400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2387-L2400) · [Before (L2033-L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L2033-L2034)

```diff
-     function wh(hh) {
-       return fh(hh.split(".").pop())
+     function Om() {
+       const mm = (0, Xm.j)("lobbyLeaderboardInfo");
+       return (0, am.useMemo)((() => function(mm) {
+         if (null === mm) return null;
+         const xm = Object.entries(mm),
+           Qm = xm.filter((mm => {
+             let [, xm] = mm;
+             return void 0 !== xm
+           }));
+         if (Qm.length === xm.length) return mm;
+         const am = Object.fromEntries(Qm),
+           Xm = Object.keys(mm).filter((mm => !Object.hasOwn(am, mm)));
+         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Xm.join(", ")}`), am
+       }(mm)), [mm])
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L2038` → after: `L2449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2449) · [Before (L2038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L2038)

```diff
-       return hh.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
+       return Km.includes(mm)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L2042-L2048` → after: `L2453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2453) · [Before (L2042-L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/154.js#L2042-L2048)

```diff
-       let bh = null;
-       return () => {
-         const Bh = bh ??= hh();
-         return Bh.catch((() => {
-           bh === Bh && (bh = null)
-         })), Bh
-       }
+       return ym.includes(mm)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/155.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/155.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L4-L21` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L4-L6) · [Before (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L4-L21)

```diff
-   8582: (hh, bh) => {
-     bh.b = function(hh, bh) {
-       if (hh && bh) {
-         var Bh = Array.isArray(bh) ? bh : bh.split(","),
-           xh = hh.name || "",
-           Vh = (hh.type || "").toLowerCase(),
-           kh = Vh.replace(/\/.*$/, "");
-         return Bh.some((function(hh) {
-           var bh = hh.trim().toLowerCase();
-           return "." === bh.charAt(0) ? xh.toLowerCase().endsWith(bh) : bh.endsWith("/*") ? kh === bh.replace(/\/.*$/, "") : Vh === bh
-         }))
-       }
-       return !0
-     }
-   },
-   8563: (hh, bh, Bh) => {
- ... (2 more removed lines; see GitHub link above)
+   10355: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       default: () => FQ
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L23-L25` → after: `L8-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L8-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L8-L51) · [Before (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L23-L25)

```diff
-     var xh = Bh(52),
-       Vh = Bh(8568),
-       kh = Bh.n(Vh);
+     Qm(8625);
+     var am = Qm(54),
+       Xm = Qm(2014),
+       Om = Qm(1469),
+       nm = Qm(1835),
+       gm = Qm(1949),
+       Ym = Qm(1934),
+       cm = Qm(1391),
+       Km = Qm(1394),
+       ym = Qm(1136),
+       em = Qm(10361),
+       Fm = Qm(10365),
+       bm = Qm(7984),
+       Vm = Qm(10378),
+       Dm = Qm(10316),
+       um = Qm(10327),
+ ... (28 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L27-L35` → after: `L53-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L53-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L53-L106) · [Before (L27-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L27-L35)

```diff
-     function Oh(hh, bh, Bh, xh) {
-       return new(Bh || (Bh = Promise))((function(Vh, kh) {
-         function Oh(hh) {
-           try {
-             Zh(xh.next(hh))
-           } catch (bh) {
-             kh(bh)
-           }
-         }
+     function Um(mm) {
+       var xm, Qm;
+       let {
+         game: am,
+         opening: Xm,
+         dimmed: Ym,
+         failed: cm,
+         onOpen: Km
+       } = mm;
+       const {
+         t: ym
+       } = (0, Om.A)();
+       return (0, sm.jsxs)("li", {
+         children: [(0, sm.jsxs)("button", {
+           type: "button",
+           className: "StudioMonetiseGame",
+ ... (38 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L37-L41` → after: `L108-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L108-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L108-L134) · [Before (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L37-L41)

```diff
-         function vh(hh) {
-           try {
-             Zh(xh.throw(hh))
-           } catch (bh) {
-             kh(bh)
+     function Nm(mm) {
+       let {
+         games: xm
+       } = mm;
+       const {
+         userContext: Qm
+       } = (0, Km.d)(), Xm = (0, km.useNavigatePreserveSearch)(), [Om, nm] = (0, am.useState)(null), [gm, Ym] = (0, am.useState)(null), cm = (0, dm.d)();
+       return (0, sm.jsx)(sm.Fragment, {
+         children: xm.map((mm => (0, sm.jsx)(Um, {
+           game: mm,
+           opening: Om === mm.schematicId,
+           dimmed: null !== Om && Om !== mm.schematicId,
+           failed: gm === mm.schematicId,
+           onOpen: () => {
+             (async mm => {
+               if (null === Om) {
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L43-L52` → after: `L136-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L136-L137) · [Before (L43-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L43-L52)

```diff
-         }
- 
-         function Zh(hh) {
-           var bh;
-           hh.done ? Vh(hh.value) : (bh = hh.value, bh instanceof Bh ? bh : new Bh((function(hh) {
-             hh(bh)
-           }))).then(Oh, vh)
-         }
-         Zh((xh = xh.apply(hh, bh || [])).next())
-       }))
+         }, mm.schematicId)))
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L55-L63` → after: `L179-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L179-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L179-L204) · [Before (L55-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L55-L63)

```diff
-     function vh(hh, bh) {
-       var Bh, xh, Vh, kh, Oh = {
-         label: 0,
-         sent: function() {
-           if (1 & Vh[0]) throw Vh[1];
-           return Vh[1]
-         },
-         trys: [],
-         ops: []
+     function Im() {
+       var mm, xm;
+       const {
+         t: Qm
+       } = (0, Om.A)(), {
+         userContext: Xm
+       } = (0, Km.d)(), [gm, cm] = (0, Zm.p)(), ym = null !== (mm = null === (xm = gm.get(fm)) || void 0 === xm ? void 0 : xm.trim()) && void 0 !== mm ? mm : "", [em, Fm] = (0, am.useState)(ym), [Vm, Dm] = (0, am.useState)(!1), [um, Pm] = (0, am.useState)(null), Jm = (0, am.useRef … [truncated]
+         const xm = ++Jm.current;
+         Dm(!0), async function(mm, xm) {
+           const [Qm, am] = await Promise.allSettled([xm.length > tm.g ? null : (0, bm.l)(mm, xm), hm(mm, xm)]);
+           for (const Xm of [Qm, am]) "rejected" === Xm.status && console.error("Failed to search for a creator", Xm.reason);
+           return {
+             player: Qm,
+             games: am
+           }
+         }(Xm, mm).then((mm => {
+ ... (10 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L65-L71` → after: `L206-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L206-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L206-L249) · [Before (L65-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L65-L71)

```diff
-       return kh = {
-         next: vh(0),
-         throw: vh(1),
-         return: vh(2)
-       }, "function" === typeof Symbol && (kh[Symbol.iterator] = function() {
-         return this
-       }), kh;
+       return (0, am.useEffect)((() => {
+         Fm(ym), null !== Am.current && (Am.current.value = ym), "" === ym ? (Jm.current++, Pm(null), Dm(!1)) : om(ym)
+       }), [ym]), (0, rm.c)(km, Vm), (0, sm.jsxs)(Sm.e, {
+         level: 2,
+         surface: "panel",
+         as: "section",
+         className: "StudioMonetiseSection StudioMonetiseCreatorFinder",
+         children: [(0, sm.jsxs)("h2", {
+           className: "StudioMonetiseSectionTitle",
+           children: [(0, sm.jsx)(nm.d, {
+             name: "magnifying-glass"
+           }), Qm("creatorMonetise:findTitle")]
+         }), (0, sm.jsxs)("div", {
+           className: "StudioMonetiseCreatorFinderSearch",
+           children: [(0, sm.jsx)(Tm.b, {
+             domRef: Am,
+ ... (28 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L73-L128` → after: `L251-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L251-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L251-L278) · [Before (L73-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L73-L128)

```diff
-       function vh(vh) {
-         return function(Zh) {
-           return function(vh) {
-             if (Bh) throw new TypeError("Generator is already executing.");
-             for (; kh && (kh = 0, vh[0] && (Oh = 0)), Oh;) try {
-               if (Bh = 1, xh && (Vh = 2 & vh[0] ? xh.return : vh[0] ? xh.throw || ((Vh = xh.return) && Vh.call(xh), 0) : xh.next) && !(Vh = Vh.call(xh, vh[1])).done) return Vh;
-               switch (xh = 0, Vh && (vh = [2 & vh[0], Vh.value]), vh[0]) {
-                 case 0:
-                 case 1:
-                   Vh = vh;
-                   break;
-                 case 4:
-                   return Oh.label++, {
-                     value: vh[1],
-                     done: !1
-                   };
- ... (40 more removed lines; see GitHub link above)
+     function Wm(mm) {
+       let {
+         canEdit: xm
+       } = mm;
+       const {
+         t: Qm
+       } = (0, Om.A)(), am = (0, Dm.p)(), Xm = (0, sm.jsxs)(sm.Fragment, {
+         children: [Qm("creatorMonetise:noGamesLink"), (0, sm.jsx)(nm.d, {
+           name: "arrow-right"
+         })]
+       });
+       return (0, sm.jsxs)(Sm.e, {
+         level: 2,
+         surface: "panel",
+         className: "StudioMonetiseSection StudioMonetiseNoGames",
+         children: [(0, sm.jsx)(nm.d, {
+ ... (12 more added lines; see GitHub link above)
```
