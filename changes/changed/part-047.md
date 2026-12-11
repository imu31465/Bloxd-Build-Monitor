# Changed — Bundle Modifications Report (Part 047 / 117)

- **Updated at**: `2026-12-12T01:36 JST`
- **Part**: `47 / 117` (**302** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 046](part-046.md) · [Part 048 →](part-048.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/307.js` (b4ruis.e87503e6 → bvbs3a.145410a6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/307.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a)

#### 25. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L3794-L3811` → after: `L1240-L1482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1240-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/307.js#L1240-L1482) · [Before (L3794-L3811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/307.js#L3794-L3811)

```diff
-           unregisterConsumer(ff) {
-             this.consumers.delete(ff)
-           }
-           onEvent(ff) {
-             if (this.hasEventBeenHandled(ff)) return !1;
-             let tf = !1;
-             return this.consumers.forEach((If => {
-               this.isEventForConsumer(ff, If) && (tf = !0, this.sendToConsumer(ff, If), this.saveEventToCache(ff))
-             })), this.hasHandledPotentialRedirect || ! function(ff) {
-               switch (ff.type) {
-                 case "signInViaRedirect":
-                 case "linkViaRedirect":
-                 case "reauthViaRedirect":
-                   return !0;
-                 case "unknown":
-                   return Se(ff);
- ... (2 more removed lines; see GitHub link above)
+         }(xx, Hx),
+         {
+           id: vx
+         } = rx,
+         Bx = "number" === typeof vx && Hx.styleTextIds.has(vx);
+       let ox = null;
+       for (const [fx, cx] of Object.entries(rx)) {
+         const xx = LE(cx, JE.has(fx) || Bx && ("textContent" === fx || "value" === fx), Hx);
+         xx !== cx && (ox ??= {
+           ...rx
+         }, ox[fx] = xx)
+       }
+       return null !== (Kx = ox) && void 0 !== Kx ? Kx : rx
+     }
+     const OE = "brv-styles",
+       WE = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".b … [truncated]
+ ... (227 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L3813-L3838` → after: `L1484-L1632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1484-L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/307.js#L1484-L1632) · [Before (L3813-L3838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/307.js#L3813-L3838)

```diff
-             }(ff) || (this.hasHandledPotentialRedirect = !0, tf || (this.queuedRedirectEvent = ff, tf = !0)), tf
-           }
-           sendToConsumer(ff, tf) {
-             var If;
-             if (ff.error && !Se(ff)) {
-               const bf = (null === (If = ff.error.code) || void 0 === If ? void 0 : If.split("auth/")[1]) || "internal-error";
-               tf.onError(Tf(this.auth, bf))
-             } else tf.onAuthEvent(ff)
-           }
-           isEventForConsumer(ff, tf) {
-             const If = null === tf.eventId || !!ff.eventId && ff.eventId === tf.eventId;
-             return tf.filter.includes(ff.type) && If
-           }
-           hasEventBeenHandled(ff) {
-             return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(Ae(ff))
-           }
- ... (10 more removed lines; see GitHub link above)
+               return Hx
+             }(Ex, Hx), {
+               type: "video/mp4"
+             })
+           }(Kx);
+         return null !== rx && Kx.length === Ex.length && this.remember(rH(xx, Ex.length), rx), rx
+       }
+       remember(xx, Ex) {
+         this.blobs.delete(xx), this.blobs.set(xx, Ex), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
+       }
+     }
+ 
+     function rH(xx, Ex) {
+       return `${xx}/${Ex}`
+     }
+ 
+ ... (133 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L3840-L3841` → after: `L1634-L1638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1634-L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/307.js#L1634-L1638) · [Before (L3840-L3841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/307.js#L3840-L3841)

```diff
-             type: tf,
-             error: If
+             targetS: Ex,
+             currentS: Hx,
+             playing: Kx,
+             speed: rx,
+             frameDurationS: vx
```

#### 28. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L3843-L3861` → after: `L1640-L1936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1640-L1936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/307.js#L1640-L1936) · [Before (L3843-L3861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/307.js#L3843-L3861)

```diff
-           return "unknown" === tf && "auth/no-auth-event" === (null === If || void 0 === If ? void 0 : If.code)
-         }
-         const Ve = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
-           je = /^https?/;
-         async function Re(ff) {
-           if (ff.config.emulator) return;
-           const {
-             authorizedDomains: tf
-           } = await async function(ff) {
-             return hf(ff, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
-           }(ff);
-           for (const bf of tf) try {
-             if (Pe(bf)) return
-           } catch (If) {}
-           rf(ff, "unauthorized-domain")
-         }
- ... (3 more removed lines; see GitHub link above)
+           const Bx = Hx - Ex;
+           if (!Kx) return Math.abs(Bx) > vx / 2 ? {
+             kind: "seek",
+             mediaTimeS: Ex
+           } : {
+             kind: "none"
+           };
+           if (Math.abs(Bx) > fH(rx)) return {
+             kind: "seek",
+             mediaTimeS: Ex
+           };
+           if (Math.abs(Bx) < vx / 4) return {
+             kind: "rate",
+             playbackRate: cH(rx)
+           };
+           const ox = rx - Bx / .5;
+ ... (281 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L3863-L3897` → after: `L1938-L1953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1938-L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/307.js#L1938-L1953) · [Before (L3863-L3897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/307.js#L3863-L3897)

```diff
-               protocol: If,
-               hostname: bf
-             } = new URL(tf);
-           if (ff.startsWith("chrome-extension://")) {
-             const ef = new URL(ff);
-             return "" === ef.hostname && "" === bf ? "chrome-extension:" === If && ff.replace("chrome-extension://", "") === tf.replace("chrome-extension://", "") : "chrome-extension:" === If && ef.hostname === bf
-           }
-           if (!je.test(If)) return !1;
-           if (Ve.test(ff)) return bf === ff;
-           const ef = ff.replace(/\./g, "\\.");
-           return new RegExp("^(.+\\." + ef + "|" + ef + ")$", "i").test(bf)
-         }
-         const ye = new Vf(3e4, 6e4);
- 
-         function me() {
-           const ff = Qb().___jsl;
- ... (19 more removed lines; see GitHub link above)
+               actions: Bx,
+               keys: ox
+             } = xx.input,
+             hx = function(xx, Ex) {
+               const Hx = cx(xx, Ex);
+               return Hx < 0 ? 0 : xx[Hx].bits
+             }(Bx, vx),
+             Px = function(xx, Ex, Hx, Kx) {
+               const rx = Math.floor(Ex / Hx) * Hx,
+                 vx = new Map;
+               for (let Bx = cx(xx, rx + Hx); Bx >= 0 && xx[Bx].atMs >= rx; Bx--) {
+                 const Ex = xx[Bx];
+                 if (!Ex.down || !Ex.inPlay || Ex.atMs === rx + Hx) continue;
+                 const Kx = {
+                     code: Ex.code,
+                     unbound: fx(Ex)
```

#### 30. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L3899-L3910` → after: `L1955-L1960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1955-L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/307.js#L1955-L1960) · [Before (L3899-L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/307.js#L3899-L3910)

```diff
-                   timeout: ye.get()
-                 })
-               }
-               if (null === (ef = null === (bf = Qb().gapi) || void 0 === bf ? void 0 : bf.iframes) || void 0 === ef ? void 0 : ef.Iframe) tf(gapi.iframes.getContext());
-               else {
-                 if (!(null === (Lf = Qb().gapi) || void 0 === Lf ? void 0 : Lf.load)) {
-                   const tf = Yt("iframefcb");
-                   return Qb()[tf] = () => {
-                     gapi.load ? nf() : If(Tf(ff, "network-request-failed"))
-                   }, Qt(`https://apis.google.com/js/api.js?onload=${tf}`).catch((ff => If(ff)))
-                 }
-                 nf()
+                   ox = Tx(Kx),
+                   cx = vx.get(ox);
+                 void 0 === cx ? vx.set(ox, {
+                   key: Kx,
+                   presses: 1
+                 }) : cx.presses++
```

#### 31. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L3912-L3913` → after: `L1962-L2049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1962-L2049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/307.js#L1962-L2049) · [Before (L3912-L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/307.js#L3912-L3913)

```diff
-             })).catch((ff => {
-               throw he = null, ff
+               return [...vx].sort(((xx, Ex) => px([xx[0], xx[1].presses], [Ex[0], Ex[1].presses]))).slice(0, Kx).map((xx => {
+                 let [, {
+                   key: Ex
+                 }] = xx;
+                 return Ex
+               }))
+             }(ox, vx, ZH, jH),
+             Zx = `${hx};${Px.map((xx=>Tx(xx))).join(",")}`;
+           Zx !== Kx && (Kx = Zx, Hx({
+             bits: hx,
+             presses: Px
+           }))
+         };
+         return rx(), () => {
+           cancelAnimationFrame(Ex)
+         }
+ ... (72 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L3915-L3926` → after: `L2051-L2259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR2051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L2051-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/307.js#L2051-L2259) · [Before (L3915-L3926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/307.js#L3915-L3926)

```diff
-           }(ff), he
-         }
-         const Ne = new Vf(5e3, 15e3),
-           Ge = {
-             style: {
-               position: "absolute",
-               top: "-100px",
-               width: "1px",
-               height: "1px"
-             },
-             "aria-hidden": "true",
-             tabindex: "-1"
+           })]
+         })]
+       })
+     }
+     const uH = {
+       play: "Play (space)",
+       pause: "Pause (space)",
+       speed: "Playback speed",
+       skipInactive: "Skip idle",
+       fullscreen: "Fullscreen (F)",
+       tabHidden: "They switched to another tab.",
+       videoFailed: "The video couldn't load.",
+       nothingToShow: "Nothing was recorded here.",
+       videoGap: "The game's video wasn't recorded here.",
+       error: "Error",
+       graphicsCrash: "The game's graphics crashed",
+ ... (193 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L3928-L3946` → after: `L2261-L2386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR2261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L2261-L2386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/307.js#L2261-L2386) · [Before (L3928-L3946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/307.js#L3928-L3946)

```diff
-           Ze = new Map([
-             ["identitytoolkit.googleapis.com", "p"],
-             ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
-             ["test-identitytoolkit.sandbox.googleapis.com", "t"]
-           ]);
- 
-         function xe(ff) {
-           const tf = ff.config;
-           lf(tf.authDomain, ff, "auth-domain-config-required");
-           const If = tf.emulator ? jf(tf, "emulator/auth/iframe") : `https://${ff.config.authDomain}/__/auth/iframe`,
-             Lf = {
-               apiKey: tf.apiKey,
-               appName: ff.name,
-               v: ef.g
-             },
-             nf = Ze.get(ff.config.apiHost);
- ... (3 more removed lines; see GitHub link above)
+           children: [null !== jx && null !== jx.notice && (0, Yx.jsx)("div", {
+             className: "brv-overlay",
+             children: Bx[jx.notice]
+           }), null !== Px && Gx && tx && (0, Yx.jsx)(GH, {
+             controller: Px,
+             labels: Bx
+           })]
+         }), null !== Px && null !== jx && (0, Yx.jsxs)(Yx.Fragment, {
+           children: [(0, Yx.jsx)(Rx, {
+             controller: Px,
+             frames: Px.frames,
+             input: Px.input,
+             markers: Px.markers,
+             inactiveRanges: Px.inactiveRanges,
+             videoGaps: Px.videoGaps,
+             labels: Bx
+ ... (110 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L3948-L3961` → after: `L2388-L2425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR2388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L2388-L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/307.js#L2388-L2425) · [Before (L3948-L3961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/307.js#L3948-L3961)

```diff
-         const ie = {
-           location: "yes",
-           resizable: "yes",
-           statusbar: "yes",
-           toolbar: "no"
-         };
-         class Me {
-           constructor(ff) {
-             this.window = ff, this.associatedEvent = null
-           }
-           close() {
-             if (this.window) try {
-               this.window.close()
-             } catch (ff) {}
+       }(Bx)), [Bx]), hx = (0, Kx.useMemo)((() => ({
+         resourceHosts: nH,
+         loadTelemetryChunk: Dx.E,
+         refreshUrls: async () => (0, Dx.w)(await QH.c.getReplay(rx, Ex, Hx)),
+         segmentUrls: {
+           load: async xx => (await QH.c.getReplaySegmentUrls(rx, Ex, Hx, xx, [])).videoSegments,
+           maxSequences: Xx.b
+         },
+         telemetryUrls: {
+           load: async xx => (await QH.c.getReplaySegmentUrls(rx, Ex, Hx, [], xx)).telemetrySegments,
+           maxSequences: Xx.g
+         }
+       })), [Ex, Hx]);
+       return (0, Kx.useEffect)((() => {
+         let xx = !1;
+         return fx({
+ ... (22 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L3963-L3975` → after: `L2427-L2696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR2427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L2427-L2696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/307.js#L2427-L2696) · [Before (L3963-L3975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/307.js#L3963-L3975)

```diff
-         }
- 
-         function We(ff, tf, If) {
-           let ef = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
-             Lf = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
-           const nf = Math.max((window.screen.availHeight - Lf) / 2, 0).toString(),
-             Ef = Math.max((window.screen.availWidth - ef) / 2, 0).toString();
-           let af = "";
-           const df = Object.assign(Object.assign({}, ie), {
-               width: ef.toString(),
-               height: Lf.toString(),
-               top: nf,
-               left: Ef
+         })).catch((Ex => {
+           console.error("Failed to load studio replay", Ex), xx || fx({
+             status: "error",
+             message: (0, Dx.p)(Ex, Bx("studio:replayLoadFailed"))
+           })
+         })), () => {
+           xx = !0
+         }
+       }), [Ex, Hx, cx]), "loading" === ox.status ? (0, Yx.jsx)("div", {
+         className: "StudioReplaysMessage",
+         children: (0, Yx.jsx)(Qx.d, {})
+       }) : "preparing" === ox.status ? (0, Yx.jsxs)("div", {
+         className: "StudioReplaysMessage",
+         children: [(0, Yx.jsx)(Qx.d, {}), Bx("studio:replayPreparing")]
+       }) : "error" === ox.status ? (0, Yx.jsxs)("div", {
+         className: "StudioReplaysMessage",
+ ... (254 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L3977-L4026` → after: `L2698-L2715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR2698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L2698-L2715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/307.js#L2698-L2715) · [Before (L3977-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/307.js#L3977-L4026)

```diff
-             sf = (0, bf.J)().toLowerCase();
-           If && (af = ot(sf) ? "_blank" : If), ut(sf) && (tf = tf || "http://localhost", df.scrollbars = "yes");
-           const Df = Object.entries(df).reduce(((ff, tf) => {
-             let [If, bf] = tf;
-             return `${ff}${If}=${bf},`
-           }), "");
-           if (function() {
-               var ff;
-               return rt(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, bf.J)()) && !!(null === (ff = window.navigator) || void 0 === ff ? void 0 : ff.standalone)
-             }(sf) && "_self" !== af) return function(ff, tf) {
-             const If = document.createElement("a");
-             If.href = ff, If.target = tf;
-             const bf = document.createEvent("MouseEvent");
-             bf.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), If.dispatchEvent(bf)
-           }(tf || "", af), new Me(null);
-           const zf = window.open(tf || "", af, Df);
- ... (34 more removed lines; see GitHub link above)
+             children: [!yx && (0, Yx.jsx)(wH, {
+               gameAnalyticsId: rx,
+               recordingId: Sx,
+               userContext: Bx,
+               autoPlay: ux
+             }, Sx), yx && (0, Yx.jsx)(DH, {
+               onPlay: () => {
+                 qx(Sx)
+               }
+             })]
+           })]
+         })]
+       })
+     }
+   }
+ };
+ ... (2 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/308.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/308.js` (104 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e)

#### 1. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L4)

```diff
-   41866: (ff, tf, If) => {
+   42005: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L6-L143` → after: `L7-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L7-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L7-L10) · [Before (L6-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L6-L143)

```diff
-       $c: () => ut,
-       $f: () => bb,
-       A: () => Mt,
-       Ab: () => hf,
-       Ac: () => Et,
-       Ae: () => tt,
-       Af: () => ZI,
-       Ag: () => HI,
-       Bd: () => Cf,
-       Bg: () => vI,
-       C: () => Mf,
-       Ce: () => Zf,
-       Cg: () => NI,
-       Dc: () => Uf,
-       Df: () => db,
-       Eb: () => nI,
- ... (122 more removed lines; see GitHub link above)
+       d: () => nB,
+       f: () => wB,
+       i: () => DB,
+       k: () => Tf
```

#### 3. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L145-L570` → after: `L12-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L12-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L12-L31) · [Before (L145-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L145-L570)

```diff
-     const bf = -2147483648,
-       ef = 12,
-       Lf = 12,
-       nf = 4095,
-       Ef = {
-         Lifeform: 1,
-         Throwable: 2,
-         Mesh: 3,
-         Audio: 4,
-         Item: 5
-       },
-       af = {
-         Alive: 1,
-         Crouching: 2,
-         OnGround: 4,
-         InFluid: 8,
- ... (410 more removed lines; see GitHub link above)
+     var Kx, rx = Object.defineProperty,
+       vx = (xx, Ex, Hx) => ((xx, Ex, Hx) => Ex in xx ? rx(xx, Ex, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: Hx
+       }) : xx[Ex] = Hx)(xx, "symbol" !== typeof Ex ? Ex + "" : Ex, Hx),
+       Bx = Object.defineProperty,
+       ox = (xx, Ex, Hx) => ((xx, Ex, Hx) => Ex in xx ? Bx(xx, Ex, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: Hx
+       }) : xx[Ex] = Hx)(xx, "symbol" !== typeof Ex ? Ex + "" : Ex, Hx),
+       fx = (xx => (xx[xx.Document = 0] = "Document", xx[xx.DocumentType = 1] = "DocumentType", xx[xx.Element = 2] = "Element", xx[xx.Text = 3] = "Text", xx[xx.CDATA = 4] = "CDATA", xx[xx.Comment = 5] = "Comment", xx))(fx || {});
+     const cx = {
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L573-L574` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L34-L37) · [Before (L573-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L573-L574)

```diff
-         BYTES: 4,
-         Xn: (ff, tf) => ff.getUint16(tf + 0, !0)
+         Node: ["contains", "getRootNode"],
+         ShadowRoot: ["getSelection"],
+         Element: [],
+         MutationObserver: ["constructor"]
```

#### 5. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L576-L628` → after: `L39-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L39-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L39-L92) · [Before (L576-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L576-L628)

```diff
-       xt = {
-         BYTES: 360,
-         eye: (ff, tf, If) => ff.getFloat64(tf + 0 + 8 * If, !0),
-         localPos: (ff, tf, If) => ff.getFloat64(tf + 24 + 8 * If, !0),
-         Mff: (ff, tf, If) => ff.getFloat64(tf + 48 + 8 * If, !0),
-         viewProj: (ff, tf, If) => ff.getFloat32(tf + 72 + 4 * If, !0),
-         origin: (ff, tf, If) => ff.getInt32(tf + 136 + 4 * If, !0),
-         heading: (ff, tf) => ff.getFloat32(tf + 148, !0),
-         pitch: (ff, tf) => ff.getFloat32(tf + 152, !0),
-         tanHalfFovX: (ff, tf) => ff.getFloat32(tf + 156, !0),
-         tanHalfFovY: (ff, tf) => ff.getFloat32(tf + 160, !0),
-         viewportCss: (ff, tf, If) => ff.getFloat32(tf + 164 + 4 * If, !0),
-         localVel: (ff, tf, If) => ff.getFloat32(tf + 172 + 4 * If, !0),
-         actionDir: (ff, tf, If) => ff.getFloat32(tf + 184 + 4 * If, !0),
-         localId: (ff, tf) => ff.getInt32(tf + 196, !0),
-         playerFlags: (ff, tf) => ff.getUint32(tf + 200, !0),
- ... (37 more removed lines; see GitHub link above)
+       px = {},
+       hx = {};
+ 
+     function Px(xx) {
+       if (px[xx]) return px[xx];
+       const Ex = globalThis[xx],
+         Hx = Ex.prototype,
+         Kx = xx in cx ? cx[xx] : void 0,
+         rx = Boolean(Kx && Kx.every((xx => {
+           var Ex, Kx;
+           return Boolean(null == (Kx = null == (Ex = Object.getOwnPropertyDescriptor(Hx, xx)) ? void 0 : Ex.get) ? void 0 : Kx.toString().includes("[native code]"))
+         }))),
+         vx = xx in Tx ? Tx[xx] : void 0,
+         Bx = Boolean(vx && vx.every((xx => {
+           var Ex;
+           return "function" === typeof Hx[xx] && (null == (Ex = Hx[xx]) ? void 0 : Ex.toString().includes("[native code]"))
+ ... (38 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L630-L635` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L94-L95) · [Before (L630-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L630-L635)

```diff
-       it = {
-         BYTES: 16,
-         voxelsPtr: (ff, tf) => ff.getUint32(tf + 0, !0),
-         version: (ff, tf) => ff.getUint32(tf + 4, !0),
-         generation: (ff, tf) => ff.getUint32(tf + 8, !0),
-         held: (ff, tf) => ff.getUint32(tf + 12, !0)
+       childNodes: function(xx) {
+         return jx("Node", xx, "childNodes")
```

#### 7. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L637-L645` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L97-L98) · [Before (L637-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L637-L645)

```diff
-       Mt = {
-         BYTES: 64,
-         listener: (ff, tf, If) => ff.getFloat64(tf + 0 + 8 * If, !0),
-         forward: (ff, tf, If) => ff.getFloat32(tf + 24 + 4 * If, !0),
-         up: (ff, tf, If) => ff.getFloat32(tf + 36 + 4 * If, !0),
-         dropped: (ff, tf) => ff.getUint32(tf + 48, !0),
-         unfollowed: (ff, tf) => ff.getUint32(tf + 52, !0),
-         underwater: (ff, tf) => ff.getUint32(tf + 56, !0),
-         waterNear: (ff, tf) => ff.getUint32(tf + 60, !0)
+       parentNode: function(xx) {
+         return jx("Node", xx, "parentNode")
```

#### 8. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L647-L651` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L100-L101) · [Before (L647-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L647-L651)

```diff
-       Wt = {
-         BYTES: 8,
-         item: (ff, tf) => ff.getUint16(tf + 0, !0),
-         amount: (ff, tf) => ff.getUint16(tf + 2, !0),
-         attrVersion: (ff, tf) => ff.getUint32(tf + 4, !0)
+       parentElement: function(xx) {
+         return jx("Node", xx, "parentElement")
```

#### 9. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L653-L664` → after: `L103-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L103-L104) · [Before (L653-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L653-L664)

```diff
-       qt = {
-         BYTES: 76,
-         version: (ff, tf) => ff.getUint32(tf + 0, !0),
-         state: (ff, tf) => ff.getUint8(tf + 4),
-         cameraMode: (ff, tf) => ff.getUint8(tf + 5),
-         tD: (ff, tf) => ff.getUint32(tf + 8, !0),
-         totalTicks: (ff, tf) => ff.getUint32(tf + 12, !0),
-         speed: (ff, tf) => ff.getFloat32(tf + 16, !0),
-         markIn: (ff, tf) => ff.getUint32(tf + 20, !0),
-         markOut: (ff, tf) => ff.getUint32(tf + 24, !0),
-         editVersion: (ff, tf) => ff.getUint32(tf + 28, !0),
-         drops: (ff, tf, If) => ff.getUint32(tf + 32 + 4 * If, !0)
+       textContent: function(xx) {
+         return jx("Node", xx, "textContent")
```

#### 10. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L666-L671` → after: `L106-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L106-L107) · [Before (L666-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L666-L671)

```diff
-       gt = {
-         BYTES: 6,
-         flags: (ff, tf) => ff.getUint8(tf + 0),
-         harvestType: (ff, tf) => ff.getUint8(tf + 1),
-         harvestLevel: (ff, tf) => ff.getUint8(tf + 2),
-         attachedTop: (ff, tf) => ff.getUint16(tf + 4, !0)
+       firstChild: function(xx) {
+         return jx("Node", xx, "firstChild")
```

#### 11. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L673-L677` → after: `L109-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L109-L110) · [Before (L673-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L673-L677)

```diff
-       pt = {
-         BYTES: 3,
-         flags: (ff, tf) => ff.getUint8(tf + 0),
-         harvests: (ff, tf) => ff.getUint8(tf + 1),
-         level: (ff, tf) => ff.getUint8(tf + 2)
+       lastChild: function(xx) {
+         return jx("Node", xx, "lastChild")
```

#### 12. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L679-L682` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L112-L113) · [Before (L679-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L679-L682)

```diff
-       Ft = {
-         BYTES: 12,
-         item: (ff, tf) => ff.getUint32(tf + 0, !0),
-         amount: (ff, tf) => ff.getFloat64(tf + 4, !0)
+       nextSibling: function(xx) {
+         return jx("Node", xx, "nextSibling")
```

#### 13. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L684-L689` → after: `L115-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L115-L116) · [Before (L684-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L684-L689)

```diff
-       Ht = {
-         BYTES: 16,
-         recipes: (ff, tf) => ff.getUint32(tf + 0, !0),
-         ingredients: (ff, tf) => ff.getUint32(tf + 4, !0),
-         craftAllTimes: (ff, tf) => ff.getUint32(tf + 8, !0),
-         flags: (ff, tf) => ff.getUint32(tf + 12, !0)
+       previousSibling: function(xx) {
+         return jx("Node", xx, "previousSibling")
```

#### 14. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L691-L697` → after: `L118-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L118-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L118-L119) · [Before (L691-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L691-L697)

```diff
-       fI = {
-         BYTES: 10,
-         item: (ff, tf) => ff.getUint16(tf + 0, !0),
-         recipe: (ff, tf) => ff.getUint16(tf + 2, !0),
-         produces: (ff, tf) => ff.getUint16(tf + 4, !0),
-         requires: (ff, tf) => ff.getUint16(tf + 6, !0),
-         flags: (ff, tf) => ff.getUint8(tf + 8)
+       contains: function(xx, Ex) {
+         return Sx("Node", xx, "contains")(Ex)
```

#### 15. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L699-L702` → after: `L121-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L121-L122) · [Before (L699-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L699-L702)

```diff
-       tI = {
-         BYTES: 4,
-         amount: (ff, tf) => ff.getUint16(tf + 0, !0),
-         items: (ff, tf) => ff.getUint16(tf + 2, !0)
+       getRootNode: function(xx) {
+         return Sx("Node", xx, "getRootNode")()
```

#### 16. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L704-L708` → after: `L124-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L124-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L124-L125) · [Before (L704-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L704-L708)

```diff
-       II = {
-         BYTES: 8,
-         amount: (ff, tf) => ff.getUint32(tf + 0, !0),
-         item: (ff, tf) => ff.getUint16(tf + 4, !0),
-         from: (ff, tf) => ff.getUint16(tf + 6, !0)
+       host: function(xx) {
+         return xx && "host" in xx ? jx("ShadowRoot", xx, "host") : null
```

#### 17. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L710-L719` → after: `L127-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L127-L128) · [Before (L710-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L710-L719)

```diff
-       bI = {
-         BYTES: 16,
-         serverId: (ff, tf) => ff.getInt32(tf + 0, !0),
-         len: (ff, tf) => ff.getUint32(tf + 4, !0),
-         kind: (ff, tf) => ff.getUint16(tf + 8, !0),
-         variation: (ff, tf) => ff.getUint16(tf + 10, !0),
-         pose: (ff, tf) => ff.getUint8(tf + 12),
-         meta: (ff, tf) => ff.getUint8(tf + 13),
-         mesh: (ff, tf) => ff.getUint8(tf + 14),
-         flags: (ff, tf) => ff.getUint8(tf + 15)
+       styleSheets: function(xx) {
+         return xx.styleSheets
```

#### 18. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L721-L748` → after: `L130-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L130-L131) · [Before (L721-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L721-L748)

```diff
-       eI = {
-         BYTES: 104,
-         terrainOpaque: (ff, tf) => ff.getUint32(tf + 0, !0),
-         terrainTransparent: (ff, tf) => ff.getUint32(tf + 4, !0),
-         terrainPack: (ff, tf) => ff.getUint32(tf + 8, !0),
-         earthSky: (ff, tf) => ff.getUint32(tf + 12, !0),
-         skyMeshes: (ff, tf) => ff.getUint32(tf + 16, !0),
-         regular: (ff, tf) => ff.getUint32(tf + 20, !0),
-         thin: (ff, tf) => ff.getUint32(tf + 24, !0),
-         line: (ff, tf) => ff.getUint32(tf + 28, !0),
-         text: (ff, tf) => ff.getUint32(tf + 32, !0),
-         particles: (ff, tf) => ff.getUint32(tf + 36, !0),
-         terrainParts: (ff, tf) => ff.getUint32(tf + 40, !0),
-         terrainCompiling: (ff, tf) => ff.getUint32(tf + 44, !0),
-         ringCopiesMax: (ff, tf) => ff.getUint32(tf + 48, !0),
-         ringBusyWrites: (ff, tf) => ff.getUint32(tf + 52, !0),
- ... (12 more removed lines; see GitHub link above)
+       shadowRoot: function(xx) {
+         return xx && "shadowRoot" in xx ? jx("Element", xx, "shadowRoot") : null
```

#### 19. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L750-L755` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L133-L134) · [Before (L750-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L750-L755)

```diff
-       LI = {
-         BYTES: 16,
-         fov: (ff, tf) => ff.getFloat32(tf + 0, !0),
-         baseFov: (ff, tf) => ff.getFloat32(tf + 4, !0),
-         aspect: (ff, tf) => ff.getFloat32(tf + 8, !0),
-         bodyHeading: (ff, tf) => ff.getFloat32(tf + 12, !0)
+       querySelector: function(xx, Ex) {
+         return jx("Element", xx, "querySelector")(Ex)
```

#### 20. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L757-L761` → after: `L136-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L136-L137) · [Before (L757-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L757-L761)

```diff
-       nI = {
-         BYTES: 32,
-         eye: (ff, tf, If) => ff.getFloat64(tf + 0 + 8 * If, !0),
-         heading: (ff, tf) => ff.getFloat32(tf + 24, !0),
-         pitch: (ff, tf) => ff.getFloat32(tf + 28, !0)
+       querySelectorAll: function(xx, Ex) {
+         return jx("Element", xx, "querySelectorAll")(Ex)
```

#### 21. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L763-L771` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L139-L141) · [Before (L763-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L763-L771)

```diff
-       EI = {
-         BYTES: 48,
-         feet: (ff, tf, If) => ff.getFloat64(tf + 0 + 8 * If, !0),
-         eyeHeight: (ff, tf) => ff.getFloat32(tf + 24, !0),
-         heading: (ff, tf) => ff.getFloat32(tf + 28, !0),
-         headingIsDrawn: (ff, tf) => ff.getUint32(tf + 32, !0),
-         pitch: (ff, tf) => ff.getFloat32(tf + 36, !0),
-         lookHeading: (ff, tf) => ff.getFloat32(tf + 40, !0),
-         armourWorn: (ff, tf) => ff.getUint32(tf + 44, !0)
+       nowTimestamp: dx,
+       mutationObserverCtor: function() {
+         return [Px("MutationObserver").constructor, hx.MutationObserver ?? (() => {})]
```

#### 22. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L773-L857` → after: `L143-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L143-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L143-L158) · [Before (L773-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L773-L857)

```diff
-       aI = 32,
-       dI = 63,
-       cI = {
-         TickEnd: 32,
-         EntitySpawned: 33,
-         EntityDespawned: 34,
-         ChangeBlockFail: 39,
-         ChangeBlockFailEnd: 46,
-         InventoryEvent: 48,
-         HeldItemChanged: 49,
-         ShotDamage: 50,
-         EnchantOffer: 51,
-         UiEvent: 52,
-         EntityInfoChanged: 53,
-         ChunkSlot: 55,
-         PlaySound: 40,
- ... (69 more removed lines; see GitHub link above)
+       patch: function(xx, Ex, Hx) {
+         try {
+           if (!(Ex in xx)) return () => {};
+           const Kx = xx[Ex],
+             rx = Hx(Kx);
+           return "function" === typeof rx && (rx.prototype = rx.prototype || {}, Object.defineProperties(rx, {
+             __rrweb_original__: {
+               enumerable: !1,
+               value: Kx
+             }
+           })), xx[Ex] = rx, () => {
+             xx[Ex] = Kx
+           }
+         } catch {
+           return () => {}
+         }
```

#### 23. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L917` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L163) · [Before (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L917)

```diff
-       return zI.buffer !== ff.buffer && (zI = new Uint8Array(ff.buffer)), zI
+       return xx.nodeType === xx.ELEMENT_NODE
```

#### 24. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L920-L923` → after: `L166-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L166-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L166-L168) · [Before (L920-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L920-L923)

```diff
-     function XI(ff, tf, If) {
-       const bf = ff.xs(66, tf, 4);
-       if (bf < 0) return !1;
-       return ff.view.setUint8(bf + 0, If), !0
+     function ax(xx) {
+       const Ex = xx && "host" in xx && "mode" in xx && Gx.host(xx) || null;
+       return Boolean(Ex && "shadowRoot" in Ex && Gx.shadowRoot(Ex) === xx)
```

#### 25. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L926-L929` → after: `L171-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L171-L172) · [Before (L926-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L926-L929)

```diff
-     function oI(ff, tf, If) {
-       const bf = ff.xs(67, tf, 4);
-       if (bf < 0) return !1;
-       return ff.view.setUint32(bf + 0, If, !0), !0
+     function Rx(xx) {
+       return "[object ShadowRoot]" === Object.prototype.toString.call(xx)
```

#### 26. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L932-L935` → after: `L175-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L175-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L175-L186) · [Before (L932-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L932-L935)

```diff
-     function CI(ff, tf, If) {
-       const bf = ff.xs(68, tf, 4);
-       if (bf < 0) return !1;
-       return ff.view.setUint8(bf + 0, If), !0
+     function tx(xx) {
+       try {
+         const Hx = xx.rules || xx.cssRules;
+         if (!Hx) return null;
+         let Kx = xx.href;
+         !Kx && xx.ownerNode && (Kx = xx.ownerNode.baseURI);
+         const rx = Array.from(Hx, (xx => Ax(xx, Kx))).join("");
+         return (Ex = rx).includes(" background-clip: text;") && !Ex.includes(" -webkit-background-clip: text;") && (Ex = Ex.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), Ex
+       } catch (Hx) {
+         return null
+       }
+       var Ex
```

#### 27. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L938-L942` → after: `L189-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L189-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L189-L215) · [Before (L938-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L938-L942)

```diff
-     function wI(ff, tf, If, bf) {
-       const ef = ff.xs(69, tf, 4 + bf.length);
-       if (ef < 0) return !1;
-       const Lf = ff.view;
-       return Lf.setUint8(ef + 0, If), uI(Lf).set(bf, Lf.byteOffset + ef + 4), !0
+     function Ax(xx, Ex) {
+       if (function(xx) {
+           return "styleSheet" in xx
+         }(xx)) {
+         let Ex;
+         try {
+           Ex = tx(xx.styleSheet) || function(xx) {
+             const {
+               cssText: Ex
+             } = xx;
+             if (Ex.split('"').length < 3) return Ex;
+             const Hx = ["@import", `url(${JSON.stringify(xx.href)})`];
+             return "" === xx.layerName ? Hx.push("layer") : xx.layerName && Hx.push(`layer(${xx.layerName})`), xx.supportsText && Hx.push(`supports(${xx.supportsText})`), xx.media.length && Hx.push(xx.media.mediaText), Hx.join(" ") + ";"
+           }(xx)
+         } catch (Hx) {
+           Ex = xx.cssText
+ ... (11 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L944-L949` → after: `L217-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L217-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L217-L259) · [Before (L944-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L944-L949)

```diff
- 
-     function UI(ff, tf, If, bf, ef) {
-       const Lf = ff.xs(128, tf, 4 + ef.length);
-       if (Lf < 0) return !1;
-       const nf = ff.view;
-       return nf.setUint8(Lf + 0, If), nf.setUint16(Lf + 2, bf, !0), uI(nf).set(ef, nf.byteOffset + Lf + 4), !0
+     class bx {
+       constructor() {
+         ox(this, "idNodeMap", new Map), ox(this, "nodeMetaMap", new WeakMap)
+       }
+       getId(xx) {
+         var Ex;
+         if (!xx) return -1;
+         return (null == (Ex = this.getMeta(xx)) ? void 0 : Ex.id) ?? -1
+       }
+       HJ(xx) {
+         return this.idNodeMap.get(xx) || null
+       }
+       getIds() {
+         return Array.from(this.idNodeMap.keys())
+       }
+       getMeta(xx) {
+ ... (27 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L952-L955` → after: `L262-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L262-L263) · [Before (L952-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L952-L955)

```diff
-     function JI(ff, tf, If) {
-       const bf = ff.xs(131, tf, 4);
-       if (bf < 0) return !1;
-       return ff.view.setInt32(bf + 0, If, !0), !0
+     function Qx() {
+       return new bx
```

#### 30. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L958-L961` → after: `L266-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L266-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L266-L276) · [Before (L958-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L958-L961)

```diff
-     function rI(ff, tf, If) {
-       const bf = ff.xs(132, tf, 4);
-       if (bf < 0) return !1;
-       return ff.view.setUint32(bf + 0, If, !0), !0
+     function nx(xx) {
+       let {
+         element: Ex,
+         maskInputOptions: Hx,
+         tagName: Kx,
+         type: rx,
+         value: vx,
+         maskInputFn: Bx
+       } = xx, ox = vx || "";
+       const fx = rx && wx(rx);
+       return (Hx[Kx.toLowerCase()] || fx && Hx[fx]) && (ox = Bx ? Bx(ox, Ex) : "*".repeat(ox.length)), ox
```

#### 31. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L964-L967` → after: `L279-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L279-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L279-L280) · [Before (L964-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L964-L967)

```diff
-     function TI(ff, tf, If) {
-       const bf = ff.xs(133, tf, 4);
-       if (bf < 0) return !1;
-       return ff.view.setUint32(bf + 0, If, !0), !0
+     function wx(xx) {
+       return xx.toLowerCase()
```

#### 32. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L970-L973` → after: `L284-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L284-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L284-L286) · [Before (L970-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L970-L973)

```diff
-     function OI(ff, tf, If) {
-       const bf = ff.xs(144, tf, 4);
-       if (bf < 0) return !1;
-       return ff.view.setUint8(bf + 0, If), !0
+     function Fx(xx) {
+       const Ex = xx.type;
+       return xx.hasAttribute("data-rr-is-password") ? "password" : Ex ? wx(Ex) : null
```

#### 33. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L976-L980` → after: `L289-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L289-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L289-L297) · [Before (L976-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L976-L980)

```diff
-     function kI(ff, tf, If, bf, ef) {
-       const Lf = ff.xs(145, tf, 12);
-       if (Lf < 0) return !1;
-       const nf = ff.view;
-       return nf.setInt32(Lf + 0, If, !0), nf.setInt32(Lf + 4, bf, !0), nf.setInt32(Lf + 8, ef, !0), !0
+     function Xx(xx, Ex) {
+       let Hx;
+       try {
+         Hx = new URL(xx, Ex ?? window.location.href)
+       } catch (rx) {
+         return null
+       }
+       const Kx = Hx.pathname.match(/\.([0-9a-z]+)(?:$)/i);
+       return (null == Kx ? void 0 : Kx[1]) ?? null
```

#### 34. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L983-L987` → after: `L304-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L304-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L304-L319) · [Before (L983-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L983-L987)

```diff
-     function KI(ff, tf, If, bf) {
-       const ef = ff.xs(256, tf, 4 + bf.length);
-       if (ef < 0) return !1;
-       const Lf = ff.view;
-       return Lf.setUint16(ef + 0, If, !0), uI(Lf).set(bf, Lf.byteOffset + ef + 4), !0
+     function lx(xx, Ex) {
+       return (xx || "").replace(qx, ((xx, Hx, Kx, rx, vx, Bx) => {
+         const ox = Kx || vx || Bx,
+           fx = Hx || rx || "";
+         if (!ox) return xx;
+         if (gx.test(ox) || Vx.test(ox)) return `url(${fx}${ox}${fx})`;
+         if (Ix.test(ox)) return `url(${fx}${ox}${fx})`;
+         if ("/" === ox[0]) return `url(${fx}${function(xx){let Ex="";return Ex=xx.indexOf("//")>-1?xx.split("/").slice(0,3).join("/"):xx.split("/")[0],Ex=Ex.split("?")[0],Ex}(Ex)+ox}${fx})`;
+         const cx = ox.split("#")[0],
+           Tx = ox.substring(cx.length),
+           px = Ex.split("#")[0].split("/"),
+           hx = cx.split("/");
+         px.pop();
+         for (const Ex of hx) "." !== Ex && (".." === Ex ? px.pop() : px.push(Ex));
+         return `url(${fx}${px.join("/")}${Tx}${fx})`
+       }))
```

#### 35. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L990-L993` → after: `L325-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L325-L326) · [Before (L990-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L990-L993)

```diff
-     function lI(ff, tf, If) {
-       const bf = ff.xs(258, tf, 4);
-       if (bf < 0) return !1;
-       return ff.view.setUint8(bf + 0, If), !0
+     function Mx(xx) {
+       return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? xx.replace(kx, "") : xx.replace(Ux, "$1")
```

#### 36. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L996-L1003` → after: `L329-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L329-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L329-L378) · [Before (L996-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L996-L1003)

```diff
-     function BI(ff, tf, If, bf, ef, Lf, nf, Ef, af) {
-       const df = ff.xs(320, tf, 48 + af.length);
-       if (df < 0) return !1;
-       const sf = ff.view;
-       sf.setUint32(df + 0, If, !0), sf.setUint16(df + 4, bf, !0), sf.setUint16(df + 6, ef, !0), sf.setUint32(df + 8, Lf, !0);
-       for (let Df = 0; Df < 3; Df++) sf.setFloat64(df + 12 + 8 * Df, nf[Df], !0);
-       for (let Df = 0; Df < 3; Df++) sf.setFloat32(df + 36 + 4 * Df, Ef[Df], !0);
-       return uI(sf).set(af, sf.byteOffset + df + 48), !0
+     function Jx(xx, Ex) {
+       return function(xx, Ex) {
+         let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const Kx = Array.from(Ex.childNodes),
+           rx = [];
+         let vx = 0;
+         if (Kx.length > 1 && xx && "string" === typeof xx) {
+           let Ex = Mx(xx, Hx);
+           const Bx = Ex.length / xx.length;
+           for (let ox = 1; ox < Kx.length; ox++)
+             if (Kx[ox].textContent && "string" === typeof Kx[ox].textContent) {
+               const fx = Mx(Kx[ox].textContent, Hx),
+                 cx = 100;
+               let Tx = 3;
+               for (; Tx < fx.length && (fx[Tx].match(/[a-zA-Z0-9]/) || -1 !== fx.indexOf(fx.substring(0, Tx), 1)); Tx++);
+               for (; Tx < fx.length; Tx++) {
+ ... (34 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1006-L1013` → after: `L383-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L383-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L383-L384) · [Before (L1006-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1006-L1013)

```diff
-     function QI(ff, tf, If, bf, ef, Lf, nf, Ef, af) {
-       const df = ff.xs(321, tf, 48 + af.length);
-       if (df < 0) return !1;
-       const sf = ff.view;
-       sf.setUint32(df + 0, If, !0), sf.setInt32(df + 4, bf, !0), sf.setUint16(df + 8, ef, !0), sf.setUint16(df + 10, Lf, !0);
-       for (let Df = 0; Df < 3; Df++) sf.setFloat64(df + 12 + 8 * Df, nf[Df], !0);
-       for (let Df = 0; Df < 3; Df++) sf.setFloat32(df + 36 + 4 * Df, Ef[Df], !0);
-       return uI(sf).set(af, sf.byteOffset + df + 48), !0
+     function Lx() {
+       return ex++
```

#### 38. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1016-L1023` → after: `L391-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L391-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L391-L392) · [Before (L1016-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1016-L1023)

```diff
-     function YI(ff, tf, If, bf, ef, Lf, nf) {
-       const Ef = ff.xs(322, tf, 44 + nf.length);
-       if (Ef < 0) return !1;
-       const af = ff.view;
-       af.setUint32(Ef + 0, If, !0), af.setUint32(Ef + 4, bf, !0);
-       for (let df = 0; df < 3; df++) af.setFloat64(Ef + 8 + 8 * df, ef[df], !0);
-       for (let df = 0; df < 3; df++) af.setFloat32(Ef + 32 + 4 * df, Lf[df], !0);
-       return uI(af).set(nf, af.byteOffset + Ef + 44), !0
+     function Cx(xx, Ex) {
+       return Ex && "" !== Ex.trim() ? xE(xx, Ex) : Ex
```

#### 39. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1026-L1029` → after: `L395-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L395-L396) · [Before (L1026-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1026-L1029)

```diff
-     function AI(ff, tf, If) {
-       const bf = ff.xs(323, tf, 4);
-       if (bf < 0) return !1;
-       return ff.view.setUint32(bf + 0, If, !0), !0
+     function sx(xx) {
+       return Boolean("svg" === xx.tagName || xx.ownerSVGElement)
```

#### 40. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1032-L1038` → after: `L399-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L399-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L399-L404) · [Before (L1032-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1032-L1038)

```diff
-     function SI(ff, tf, If, bf, ef, Lf) {
-       const nf = ff.xs(324, tf, 32 + Lf.length);
-       if (nf < 0) return !1;
-       const Ef = ff.view;
-       Ef.setUint32(nf + 0, If, !0), Ef.setUint32(nf + 4, bf, !0);
-       for (let af = 0; af < 3; af++) Ef.setFloat64(nf + 8 + 8 * af, ef[af], !0);
-       return uI(Ef).set(Lf, Ef.byteOffset + nf + 32), !0
+     function xE(xx, Ex) {
+       let Hx = Nx.get(xx);
+       if (Hx || (Hx = xx.createElement("a"), Nx.set(xx, Hx)), Ex) {
+         if (Ex.startsWith("blob:") || Ex.startsWith("data:")) return Ex
+       } else Ex = "";
+       return Hx.setAttribute("href", Ex), Hx.href
```

#### 41. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1041-L1042` → after: `L407-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L407-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L407-L444) · [Before (L1041-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1041-L1042)

```diff
-     function VI(ff, tf) {
-       return !(ff.xs(325, tf, 0) < 0)
+     function EE(xx, Ex, Hx, Kx) {
+       return Kx ? "src" === Hx || "href" === Hx && ("use" !== Ex || "#" !== Kx[0]) || "xlink:href" === Hx && "#" !== Kx[0] || "background" === Hx && ["table", "td", "th"].includes(Ex) ? Cx(xx, Kx) : "srcset" === Hx ? function(xx, Ex) {
+         if ("" === Ex.trim()) return Ex;
+         let Hx = 0;
+ 
+         function Kx(xx) {
+           let Kx;
+           const rx = xx.exec(Ex.substring(Hx));
+           return rx ? (Kx = rx[0], Hx += Kx.length, Kx) : ""
+         }
+         const rx = [];
+         for (; Kx(zx), !(Hx >= Ex.length);) {
+           let vx = Kx(ix);
+           if ("," === vx.slice(-1)) vx = Cx(xx, vx.substring(0, vx.length - 1)), rx.push(vx);
+           else {
+             let Kx = "";
+ ... (22 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1045-L1080` → after: `L447-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L447-L448) · [Before (L1045-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1045-L1080)

```diff
-     function jI(ff, tf, If, bf, ef, Lf) {
-       const nf = ff.xs(384, tf, 16);
-       if (nf < 0) return !1;
-       const Ef = ff.view;
-       return Ef.setUint32(nf + 0, If, !0), Ef.setUint32(nf + 4, bf, !0), Ef.setFloat32(nf + 8, ef, !0), Ef.setFloat32(nf + 12, Lf, !0), !0
-     }
- 
-     function RI(ff, tf, If, bf, ef, Lf, nf) {
-       const Ef = ff.xs(385, tf, 36 + nf.length);
-       if (Ef < 0) return !1;
-       const af = ff.view;
-       af.setUint32(Ef + 0, If, !0), af.setUint32(Ef + 4, bf, !0);
-       for (let df = 0; df < 3; df++) af.setFloat64(Ef + 8 + 8 * df, ef[df], !0);
-       return af.setUint32(Ef + 32, Lf, !0), uI(af).set(nf, af.byteOffset + Ef + 36), !0
-     }
- 
- ... (20 more removed lines; see GitHub link above)
+     function HE(xx, Ex, Hx) {
+       return ["video", "audio"].includes(xx) && "autoplay" === wx(Ex)
```

#### 43. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1084-L1086` → after: `L452-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L452-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L452-L458) · [Before (L1084-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1084-L1086)

```diff
-       const bf = ff.xs(388, tf, 4);
-       if (bf < 0) return !1;
-       return ff.view.setUint32(bf + 0, If, !0), !0
+       if (!xx) return !1;
+       if (xx.nodeType !== xx.ELEMENT_NODE) return !!Hx && KE(Gx.parentNode(xx), Ex, Hx);
+       for (let Kx = xx.classList.length; Kx--;) {
+         const Hx = xx.classList[Kx];
+         if (Ex.test(Hx)) return !0
+       }
+       return !!Hx && KE(Gx.parentNode(xx), Ex, Hx)
```

#### 44. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1090-L1093` → after: `L462-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L462-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L462-L480) · [Before (L1090-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1090-L1093)

```diff
-       const ef = ff.xs(389, tf, 8);
-       if (ef < 0) return !1;
-       const Lf = ff.view;
-       return Lf.setInt32(ef + 0, If, !0), Lf.setFloat32(ef + 4, bf, !0), !0
+       let rx;
+       if (ux(xx)) {
+         if (rx = xx, !Gx.childNodes(rx).length) return !1
+       } else {
+         if (null === Gx.parentElement(xx)) return !1;
+         rx = Gx.parentElement(xx)
+       }
+       try {
+         if ("string" === typeof Ex) {
+           if (Kx) {
+             if (rx.closest(`.${Ex}`)) return !0
+           } else if (rx.classList.contains(Ex)) return !0
+         } else if (KE(rx, Ex, Kx)) return !0;
+         if (Hx)
+           if (Kx) {
+             if (rx.closest(Hx)) return !0
+ ... (3 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1096-L1100` → after: `L483-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L483-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L483-L695) · [Before (L1096-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1096-L1100)

```diff
-     function vI(ff, tf, If, bf) {
-       const ef = ff.xs(390, tf, 8);
-       if (ef < 0) return !1;
-       const Lf = ff.view;
-       return Lf.setInt32(ef + 0, If, !0), Lf.setFloat32(ef + 4, bf, !0), !0
+     function vE(xx, Ex) {
+       const {
+         doc: Hx,
+         mirror: Kx,
+         blockClass: rx,
+         blockSelector: vx,
+         needsMask: Bx,
+         inlineStylesheet: ox,
+         maskInputOptions: cx = {},
+         maskTextFn: Tx,
+         maskInputFn: px,
+         dataURLOptions: hx = {},
+         inlineImages: Px,
+         recordCanvas: Zx,
+         keepIframeSrcFn: jx,
+         newlyAddedElement: Yx = !1,
+ ... (197 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1103-L1107` → after: `L698-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L698-L699) · [Before (L1103-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1103-L1107)

```diff
-     function NI(ff, tf, If, bf, ef, Lf) {
-       const nf = ff.xs(391, tf, 12);
-       if (nf < 0) return !1;
-       const Ef = ff.view;
-       return Ef.setFloat32(nf + 0, If, !0), Ef.setFloat32(nf + 4, bf, !0), Ef.setUint8(nf + 8, ef), Ef.setUint8(nf + 9, Lf), !0
+     function BE(xx) {
+       return void 0 === xx || null === xx ? "" : xx.toLowerCase()
```

#### 47. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1110-L1113` → after: `L702-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L702-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L702-L715) · [Before (L1110-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1110-L1113)

```diff
-     function GI(ff, tf, If) {
-       const bf = ff.xs(392, tf, 4);
-       if (bf < 0) return !1;
-       return ff.view.setUint32(bf + 0, If, !0), !0
+     function oE(xx) {
+       return !0 === xx || "all" === xx ? {
+         script: !0,
+         comment: !0,
+         headFavicon: !0,
+         headWhitespace: !0,
+         headMetaSocial: !0,
+         headMetaRobots: !0,
+         headMetaHttpEquiv: !0,
+         headMetaVerification: !0,
+         headMetaAuthorship: "all" === xx,
+         headMetaDescKeywords: "all" === xx,
+         headTitleMutations: "all" === xx
+       } : xx || {}
```

#### 48. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1116-L1120` → after: `L718-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L718-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L718-L935) · [Before (L1116-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1116-L1120)

```diff
-     function ZI(ff, tf, If, bf, ef) {
-       const Lf = ff.xs(393, tf, 12);
-       if (Lf < 0) return !1;
-       const nf = ff.view;
-       return nf.setUint32(Lf + 0, If, !0), nf.setUint16(Lf + 4, bf, !0), nf.setFloat32(Lf + 8, ef, !0), !0
+     function fE(xx, Ex) {
+       const {
+         doc: Hx,
+         mirror: Kx,
+         blockClass: rx,
+         blockSelector: vx,
+         maskTextClass: Bx,
+         maskTextSelector: ox,
+         skipChild: cx = !1,
+         inlineStylesheet: Tx = !0,
+         maskInputOptions: px = {},
+         maskTextFn: hx,
+         maskInputFn: Px,
+         slimDOMOptions: Zx,
+         dataURLOptions: jx = {},
+         inlineImages: Yx = !1,
+ ... (202 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1123-L1131` → after: `L961-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L961-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L961-L962) · [Before (L1123-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1123-L1131)

```diff
-     function xI(ff, tf, If, bf, ef, Lf, nf, Ef, af, df, sf, Df) {
-       const zf = ff.xs(394, tf, 56 + Df.length);
-       if (zf < 0) return !1;
-       const uf = ff.view;
-       uf.setUint32(zf + 0, If, !0), uf.setUint16(zf + 4, bf, !0), uf.setUint8(zf + 6, ef), uf.setUint8(zf + 7, Lf);
-       for (let Xf = 0; Xf < 3; Xf++) uf.setFloat64(zf + 8 + 8 * Xf, nf[Xf], !0);
-       uf.setFloat32(zf + 32, Ef, !0), uf.setInt32(zf + 36, af, !0);
-       for (let Xf = 0; Xf < 3; Xf++) uf.setFloat32(zf + 40 + 4 * Xf, df[Xf], !0);
-       return uf.setFloat32(zf + 52, sf, !0), uI(uf).set(Df, uf.byteOffset + zf + 56), !0
+     function hE(xx) {
+       return xx && xx.__esModule && Object.prototype.hasOwnProperty.call(xx, "default") ? xx.default : xx
```

#### 50. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1134-L1137` → after: `L965-L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L965-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L965-L984) · [Before (L1134-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1134-L1137)

```diff
-     function iI(ff, tf, If) {
-       const bf = ff.xs(398, tf, 4);
-       if (bf < 0) return !1;
-       return ff.view.setUint32(bf + 0, If, !0), !0
+     function PE(xx) {
+       if (xx.__esModule) return xx;
+       var Ex = xx.default;
+       if ("function" == typeof Ex) {
+         var Hx = function xx() {
+           return this instanceof xx ? Reflect.construct(Ex, arguments, this.constructor) : Ex.apply(this, arguments)
+         };
+         Hx.prototype = Ex.prototype
+       } else Hx = {};
+       return Object.defineProperty(Hx, "__esModule", {
+         value: !0
+       }), Object.keys(xx).forEach((function(Ex) {
+         var Kx = Object.getOwnPropertyDescriptor(xx, Ex);
+         Object.defineProperty(Hx, Ex, Kx.get ? Kx : {
+           enumerable: !0,
+           get: function() {
+ ... (4 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1140-L1144` → after: `L990-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L990-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L990-L1024) · [Before (L1140-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1140-L1144)

```diff
-     function MI(ff, tf, If, bf, ef) {
-       const Lf = ff.xs(399, tf, 12);
-       if (Lf < 0) return !1;
-       const nf = ff.view;
-       return nf.setUint32(Lf + 0, If, !0), nf.setUint32(Lf + 4, bf, !0), nf.setFloat32(Lf + 8, ef, !0), !0
+     function YE() {
+       if (ZE) return jE.exports;
+       ZE = 1;
+       var xx = String,
+         Ex = function() {
+           return {
+             isColorSupported: !1,
+             reset: xx,
+             bold: xx,
+             dim: xx,
+             italic: xx,
+             underline: xx,
+             inverse: xx,
+             hidden: xx,
+             strikethrough: xx,
+             black: xx,
+ ... (19 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1147-L1150` → after: `L1034-L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1034-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L1034-L1077) · [Before (L1147-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1147-L1150)

```diff
-     function WI(ff, tf, If) {
-       const bf = ff.xs(448, tf, 4);
-       if (bf < 0) return !1;
-       return ff.view.setFloat32(bf + 0, If, !0), !0
+     function uE() {
+       if (GE) return dE;
+       GE = 1;
+       let xx = YE(),
+         Ex = SE;
+       class Hx extends Error {
+         constructor(xx, Ex, Kx, rx, vx, Bx) {
+           super(xx), this.name = "CssSyntaxError", this.reason = xx, vx && (this.file = vx), rx && (this.source = rx), Bx && (this.plugin = Bx), "undefined" !== typeof Ex && "undefined" !== typeof Kx && ("number" === typeof Ex ? (this.line = Ex, this.column = Kx) : (this.line = E … [truncated]
+         }
+         setMessage() {
+           this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
+         }
+         showSourceCode(Hx) {
+           if (!this.source) return "";
+           let Kx = this.source;
+           null == Hx && (Hx = xx.isColorSupported), Ex && Hx && (Kx = Ex(Kx));
+ ... (28 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1153-L1158` → after: `L1081-L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1081-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L1081-L1082) · [Before (L1153-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1153-L1158)

```diff
-     function qI(ff, tf, If, bf) {
-       const ef = ff.xs(450, tf, 12);
-       if (ef < 0) return !1;
-       const Lf = ff.view;
-       for (let nf = 0; nf < 2; nf++) Lf.setFloat32(ef + 0 + 4 * nf, If[nf], !0);
-       return Lf.setUint8(ef + 8, bf), !0
+     function tH() {
+       return aE || (aE = 1, RH.isClean = Symbol("isClean"), RH.my = Symbol("my")), RH
```

#### 54. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1161-L1165` → after: `L1085-L1251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1085-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L1085-L1251) · [Before (L1161-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1161-L1165)

```diff
-     function gI(ff, tf, If, bf) {
-       const ef = ff.xs(452, tf, 8);
-       if (ef < 0) return !1;
-       const Lf = ff.view;
-       return Lf.setFloat32(ef + 0, If, !0), Lf.setUint8(ef + 4, bf), !0
+     function AH() {
+       if (tE) return RE;
+       tE = 1;
+       const xx = {
+         after: "\n",
+         beforeClose: "\n",
+         beforeComment: "\n",
+         beforeDecl: "\n",
+         beforeOpen: " ",
+         beforeRule: "\n",
+         colon: ": ",
+         commentLeft: " ",
+         commentRight: " ",
+         emptyBody: "",
+         indent: "    ",
+         semicolon: !1
+ ... (151 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1168-L1172` → after: `L1254-L1262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1254-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L1254-L1262) · [Before (L1168-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1168-L1172)

```diff
-     function pI(ff, tf, If, bf, ef) {
-       const Lf = ff.xs(454, tf, 4);
-       if (Lf < 0) return !1;
-       const nf = ff.view;
-       return nf.setUint8(Lf + 0, If), nf.setUint8(Lf + 1, bf), nf.setUint8(Lf + 2, ef), !0
+     function bH() {
+       if (bE) return AE;
+       bE = 1;
+       let xx = AH();
+ 
+       function Ex(Ex, Hx) {
+         new xx(Hx).stringify(Ex)
+       }
+       return AE = Ex, Ex.default = Ex, AE
```

#### 56. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1175-L1180` → after: `L1265-L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1265-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L1265-L1484) · [Before (L1175-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1175-L1180)

```diff
-     function FI(ff, tf, If, bf) {
-       const ef = ff.xs(455, tf, 40);
-       if (ef < 0) return !1;
-       const Lf = ff.view;
-       for (let nf = 0; nf < 9; nf++) Lf.setInt32(ef + 0 + 4 * nf, If[nf], !0);
-       return Lf.setUint32(ef + 36, bf, !0), !0
+     function QH() {
+       if (nE) return QE;
+       nE = 1;
+       let {
+         isClean: xx,
+         my: Ex
+       } = tH(), Hx = uE(), Kx = AH(), rx = bH();
+ 
+       function vx(xx, Ex) {
+         let Hx = new xx.constructor;
+         for (let Kx in xx) {
+           if (!Object.prototype.hasOwnProperty.call(xx, Kx)) continue;
+           if ("proxyCache" === Kx) continue;
+           let rx = xx[Kx],
+             Bx = typeof rx;
+           "parent" === Kx && "object" === Bx ? Ex && (Hx[Kx] = Ex) : "source" === Kx ? Hx[Kx] = rx : Array.isArray(rx) ? Hx[Kx] = rx.map((xx => vx(xx, Hx))) : ("object" === Bx && null !== rx && (rx = vx(rx)), Hx[Kx] = rx)
+ ... (204 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1183-L1187` → after: `L1487-L1502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1487-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L1487-L1502) · [Before (L1183-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1183-L1187)

```diff
-     function HI(ff, tf, If, bf) {
-       const ef = ff.xs(456, tf, 8);
-       if (ef < 0) return !1;
-       const Lf = ff.view;
-       return Lf.setFloat32(ef + 0, If, !0), Lf.setUint8(ef + 4, bf), !0
+     function nH() {
+       if (DE) return wE;
+       DE = 1;
+       let xx = QH();
+       class Ex extends xx {
+         constructor(xx) {
+           xx && "undefined" !== typeof xx.value && "string" !== typeof xx.value && (xx = {
+             ...xx,
+             value: String(xx.value)
+           }), super(xx), this.type = "decl"
+         }
+         get variable() {
+           return this.prop.startsWith("--") || "$" === this.prop[0]
+         }
+       }
+       return wE = Ex, Ex.default = Ex, wE
```

#### 58. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1190-L1196` → after: `L1505-L1524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1505-L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L1505-L1524) · [Before (L1190-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1190-L1196)

```diff
-     function fb(ff, tf, If, bf, ef) {
-       const Lf = ff.xs(457, tf, 16);
-       if (Lf < 0) return !1;
-       const nf = ff.view;
-       for (let Ef = 0; Ef < 3; Ef++) nf.setInt32(Lf + 0 + 4 * Ef, If[Ef], !0);
-       for (let Ef = 0; Ef < 3; Ef++) nf.setInt8(Lf + 12 + 1 * Ef, bf[Ef]);
-       return nf.setUint8(Lf + 15, ef), !0
+     function wH() {
+       if (XE) return FE;
+       XE = 1;
+       return FE = {
+         nanoid: function() {
+           let xx = "",
+             Ex = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
+           for (; Ex--;) xx += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
+           return xx
+         },
+         customAlphabet: function(xx) {
+           let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
+           return function() {
+             let Hx = "",
+               Kx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ex;
+             for (; Kx--;) Hx += xx[Math.random() * xx.length | 0];
+ ... (4 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1199-L1204` → after: `L1527-L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1527-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L1527-L1606) · [Before (L1199-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1199-L1204)

```diff
-     function tb(ff, tf, If, bf) {
-       const ef = ff.xs(458, tf, 16);
-       if (ef < 0) return !1;
-       const Lf = ff.view;
-       for (let nf = 0; nf < 3; nf++) Lf.setFloat32(ef + 0 + 4 * nf, If[nf], !0);
-       return Lf.setFloat32(ef + 12, bf, !0), !0
+     function DH() {
+       if (gE) return qE;
+       gE = 1;
+       let {
+         SourceMapConsumer: xx,
+         SourceMapGenerator: Ex
+       } = SE, {
+         existsSync: Hx,
+         readFileSync: Kx
+       } = SE, {
+         dirname: rx,
+         join: vx
+       } = SE;
+       class Bx {
+         constructor(xx, Ex) {
+           if (!1 === Ex.map) return;
+ ... (64 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1207-L1211` → after: `L1609-L1746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1609-L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L1609-L1746) · [Before (L1207-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1207-L1211)

```diff
-     function Ib(ff, tf, If, bf) {
-       const ef = ff.xs(530, tf, 4 + bf.length);
-       if (ef < 0) return !1;
-       const Lf = ff.view;
-       return Lf.setUint8(ef + 0, If), uI(Lf).set(bf, Lf.byteOffset + ef + 4), !0
+     function FH() {
+       if (IE) return VE;
+       IE = 1;
+       let {
+         SourceMapConsumer: xx,
+         SourceMapGenerator: Ex
+       } = SE, {
+         fileURLToPath: Hx,
+         pathToFileURL: Kx
+       } = SE, {
+         isAbsolute: rx,
+         resolve: vx
+       } = SE, {
+         nanoid: Bx
+       } = wH(), ox = SE, fx = uE(), cx = DH(), Tx = Symbol("fromOffsetCache"), px = Boolean(xx && Ex), hx = Boolean(vx && rx);
+       class Px {
+ ... (122 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1214-L1218` → after: `L1749-L1927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1749-L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L1749-L1927) · [Before (L1214-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1214-L1218)

```diff
-     function bb(ff, tf, If, bf, ef, Lf) {
-       const nf = ff.xs(531, tf, 12 + Lf.length);
-       if (nf < 0) return !1;
-       const Ef = ff.view;
-       return Ef.setFloat32(nf + 0, If, !0), Ef.setFloat32(nf + 4, bf, !0), Ef.setUint32(nf + 8, ef, !0), uI(Ef).set(Lf, Ef.byteOffset + nf + 12), !0
+     function XH() {
+       if (yE) return lE;
+       yE = 1;
+       let {
+         SourceMapConsumer: xx,
+         SourceMapGenerator: Ex
+       } = SE, {
+         dirname: Hx,
+         relative: Kx,
+         resolve: rx,
+         sep: vx
+       } = SE, {
+         pathToFileURL: Bx
+       } = SE, ox = FH(), fx = Boolean(xx && Ex), cx = Boolean(Hx && rx && Kx && vx);
+       return lE = class {
+         constructor(xx, Ex, Hx, Kx) {
+ ... (163 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1221-L1225` → after: `L1930-L1939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1930-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L1930-L1939) · [Before (L1221-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1221-L1225)

```diff
-     function eb(ff, tf, If, bf, ef, Lf) {
-       const nf = ff.xs(532, tf, 12 + Lf.length);
-       if (nf < 0) return !1;
-       const Ef = ff.view;
-       return Ef.setInt32(nf + 0, If, !0), Ef.setInt32(nf + 4, bf, !0), Ef.setUint32(nf + 8, ef, !0), uI(Ef).set(Lf, Ef.byteOffset + nf + 12), !0
+     function qH() {
+       if (kE) return UE;
+       kE = 1;
+       let xx = QH();
+       class Ex extends xx {
+         constructor(xx) {
+           super(xx), this.type = "comment"
+         }
+       }
+       return UE = Ex, Ex.default = Ex, UE
```

#### 63. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1228-L1232` → after: `L1942-L2134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1942-L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L1942-L2134) · [Before (L1228-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1228-L1232)

```diff
-     function Lb(ff, tf, If, bf, ef) {
-       const Lf = ff.xs(533, tf, 8 + ef.length);
-       if (Lf < 0) return !1;
-       const nf = ff.view;
-       return nf.setInt32(Lf + 0, If, !0), nf.setInt32(Lf + 4, bf, !0), uI(nf).set(ef, nf.byteOffset + Lf + 8), !0
+     function gH() {
+       if (JE) return ME;
+       JE = 1;
+       let xx, Ex, Hx, Kx, {
+           isClean: rx,
+           my: vx
+         } = tH(),
+         Bx = nH(),
+         ox = qH(),
+         fx = QH();
+ 
+       function cx(xx) {
+         return xx.map((xx => (xx.nodes && (xx.nodes = cx(xx.nodes)), delete xx.source, xx)))
+       }
+ 
+       function Tx(xx) {
+ ... (177 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1235-L1236` → after: `L2137-L2157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR2137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L2137-L2157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L2137-L2157) · [Before (L1235-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1235-L1236)

```diff
-     function nb(ff, tf) {
-       return !(ff.xs(576, tf, 0) < 0)
+     function VH() {
+       if (mE) return eE;
+       mE = 1;
+       let xx, Ex, Hx = gH();
+       class Kx extends Hx {
+         constructor(xx) {
+           super({
+             type: "document",
+             ...xx
+           }), this.nodes || (this.nodes = [])
+         }
+         toResult() {
+           let Hx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+           return new xx(new Ex, this, Hx).stringify()
+         }
+       }
+ ... (5 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1239-L1246` → after: `L2160-L2166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR2160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L2160-L2166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L2160-L2166) · [Before (L1239-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1239-L1246)

```diff
-     function Eb(ff, tf, If, bf, ef, Lf) {
-       const nf = ff.xs(577, tf, 36 + Lf.length);
-       if (nf < 0) return !1;
-       const Ef = ff.view;
-       Ef.setUint8(nf + 0, If);
-       for (let af = 0; af < 16; af++) Ef.setUint8(nf + 4 + 1 * af, bf[af]);
-       for (let af = 0; af < 16; af++) Ef.setUint8(nf + 20 + 1 * af, ef[af]);
-       return uI(Ef).set(Lf, Ef.byteOffset + nf + 36), !0
+     function IH() {
+       if (OE) return LE;
+       OE = 1;
+       let xx = {};
+       return LE = function(Ex) {
+         xx[Ex] || (xx[Ex] = !0, "undefined" !== typeof console && console.warn && console.warn(Ex))
+       }
```

#### 66. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1249-L1253` → after: `L2169-L2189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR2169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L2169-L2189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L2169-L2189) · [Before (L1249-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1249-L1253)

```diff
-     function ab(ff, tf, If, bf) {
-       const ef = ff.xs(578, tf, 4 + bf.length);
-       if (ef < 0) return !1;
-       const Lf = ff.view;
-       return Lf.setUint8(ef + 0, If), uI(Lf).set(bf, Lf.byteOffset + ef + 4), !0
+     function lH() {
+       if (iE) return WE;
+       iE = 1;
+       class xx {
+         constructor(xx) {
+           let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+           if (this.type = "warning", this.text = xx, Ex.node && Ex.node.source) {
+             let xx = Ex.node.rangeBy(Ex);
+             this.line = xx.start.line, this.column = xx.start.column, this.endLine = xx.end.line, this.endColumn = xx.end.column
+           }
+           for (let Hx in Ex) this[Hx] = Ex[Hx]
+         }
+         toString() {
+           return this.node ? this.node.error(this.text, {
+             index: this.index,
+             plugin: this.plugin,
+ ... (5 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1256-L1260` → after: `L2192-L2216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR2192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L2192-L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L2192-L2216) · [Before (L1256-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1256-L1260)

```diff
-     function db(ff, tf, If, bf, ef, Lf, nf, Ef) {
-       const af = ff.xs(579, tf, 36);
-       if (af < 0) return !1;
-       const df = ff.view;
-       return df.setFloat64(af + 0, If, !0), df.setFloat64(af + 8, bf, !0), df.setFloat64(af + 16, ef, !0), df.setFloat64(af + 24, Lf, !0), df.setUint16(af + 32, nf, !0), df.setUint8(af + 34, Ef), !0
+     function yH() {
+       if (NE) return zE;
+       NE = 1;
+       let xx = lH();
+       class Ex {
+         constructor(xx, Ex, Hx) {
+           this.processor = xx, this.messages = [], this.root = Ex, this.opts = Hx, this.css = void 0, this.map = void 0
+         }
+         toString() {
+           return this.css
+         }
+         warn(Ex) {
+           let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+           Hx.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Hx.plugin = this.lastPlugin.postcssPlugin);
+           let Kx = new xx(Ex, Hx);
+           return this.messages.push(Kx), Kx
+ ... (9 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1262-L1264` → after: `L2218-L10472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR2218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L2218-L10472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L2218-L10472) · [Before (L1262-L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1262-L1264)

```diff
-     class cb {
-       constructor(ff, tf) {
-         this.core = ff, this.afterCall = tf
+ 
+     function UH() {
+       if (EH) return xH;
+       EH = 1;
+       let xx = gH();
+       class Ex extends xx {
+         constructor(xx) {
+           super(xx), this.type = "atrule"
+         }
+         append() {
+           return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
+         }
+         prepend() {
+           return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
+         }
+       }
+ ... (8239 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1266-L1268` → after: `L10474-L10476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR10474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L10474-L10476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L10474-L10476) · [Before (L1266-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1266-L1268)

```diff
-       canModify(ff, tf, If) {
-         const bf = this.core.nH(ff, tf, If);
-         return this.afterCall(), bf
+       resume() {
+         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(xx), this.emitter.emit(gB.Resume)
```

#### 70. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1270-L1272` → after: `L10478-L10479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR10478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L10478-L10479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L10478-L10479) · [Before (L1270-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1270-L1272)

```diff
-       terrainBlocked(ff, tf, If, bf, ef) {
-         const Lf = this.core.Eff(ff, tf, If, bf, ef);
-         return this.afterCall(), Lf
+       destroy() {
+         this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(gB.Destroy)
```

#### 71. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1274-L1276` → after: `L10481-L10487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR10481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L10481-L10487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L10481-L10487) · [Before (L1274-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1274-L1276)

```diff
-       CD(ff, tf, If, bf) {
-         const ef = this.core.sX(ff, tf, If, bf);
-         return this.afterCall(), ef
+       startLive(xx) {
+         this.service.send({
+           type: "TO_LIVE",
+           payload: {
+             baselineTime: xx
+           }
+         })
```

#### 72. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1278-L1280` → after: `L10489-L10496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR10489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L10489-L10496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L10489-L10496) · [Before (L1278-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1278-L1280)

```diff
-       blockData(ff, tf, If) {
-         const bf = this.core.IG(ff, tf, If);
-         return this.afterCall(), bf
+       addEvent(xx) {
+         const Ex = this.config.unpackFn ? this.config.unpackFn(xx) : xx;
+         ff(Ex) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
+           type: "ADD_EVENT",
+           payload: {
+             event: Ex
+           }
+         })))
```

#### 73. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1282-L1284` → after: `L10498-L10499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR10498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L10498-L10499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L10498-L10499) · [Before (L1282-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1282-L1284)

```diff
-       cameraSweep(ff, tf, If, bf, ef, Lf, nf) {
-         const Ef = this.core.IH(ff, tf, If, bf, ef, Lf, nf);
-         return this.afterCall(), Ef
+       enableInteract() {
+         this.iframe.setAttribute("scrolling", "auto"), this.iframe.style.pointerEvents = "auto"
```

#### 74. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1286-L1288` → after: `L10501-L10502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR10501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L10501-L10502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L10501-L10502) · [Before (L1286-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1286-L1288)

```diff
-       hasServerTarget(ff) {
-         const tf = this.core.J9(ff);
-         return this.afterCall(), tf
+       disableInteract() {
+         this.iframe.setAttribute("scrolling", "no"), this.iframe.style.pointerEvents = "none"
```

#### 75. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1290-L1292` → after: `L10504-L10505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR10504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L10504-L10505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L10504-L10505) · [Before (L1290-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1290-L1292)

```diff
-       entityInteractable(ff) {
-         const tf = this.core.i4(ff);
-         return this.afterCall(), tf
+       resetCache() {
+         this.cache = NH()
```

#### 76. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1294-L1296` → after: `L10507-L10519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR10507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L10507-L10519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L10507-L10519) · [Before (L1294-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1294-L1296)

```diff
-       entityCrouching(ff) {
-         const tf = this.core.o4(ff);
-         return this.afterCall(), tf
+       setupDom() {
+         this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== t … [truncated]
+           var Ex;
+           if (!xx.root.isConnected) throw new Error(CH);
+           const Hx = xx.root.ownerDocument.createElement("iframe");
+           for (const [rx, vx] of Object.entries(xx.iframeAttributes || {})) "sandbox" !== rx && Hx.setAttribute(rx, vx);
+           Hx.setAttribute("sandbox", "allow-same-origin"), xx.root.appendChild(Hx);
+           const Kx = Hx.contentDocument;
+           if (!Kx || !Hx.contentWindow) throw null == (Ex = Hx.parentNode) || Ex.removeChild(Hx), new Error(CH);
+           return sH.add(Kx), Hx
+         }({
+           root: this.wrapper
+         }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (Do(this.iframe.contentWindow, this.iframe.contentDocument), hB(this.iframe.contentWindow))
```

#### 77. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1298-L1300` → after: `L10521-L10555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR10521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L10521-L10555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L10521-L10555) · [Before (L1298-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1298-L1300)

```diff
-       entityDrawn(ff) {
-         const tf = this.core.O4(ff);
-         return this.afterCall(), tf
+       rebuildFullSnapshot(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
+         Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
+         const Hx = [],
+           Kx = new Set,
+           rx = (Ex, rx) => {
+             if ("DIALOG" === Ex.nodeName && Kx.add(Ex), this.collectIframeAndAttachDocument(Hx, Ex), this.mediaManager.isSupportedMediaElement(Ex)) {
+               const {
+                 events: Hx
+               } = this.service.state.context;
+               this.mediaManager.addMediaElements(Ex, xx.timestamp - Hx[0].timestamp, this.mirror)
+             }
+             for (const xx of this.config.plugins || []) xx.onBuild && xx.onBuild(Ex, {
+               id: rx,
+               replayer: this
+ ... (19 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1302-L1304` → after: `L10557-L10575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR10557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L10557-L10575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L10557-L10575) · [Before (L1302-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1302-L1304)

```diff
-       predictServerPosition(ff, tf, If, bf) {
-         const ef = this.core.B_(ff, tf, If, bf);
-         return this.afterCall(), ef
+       insertStyleRules(xx, Ex) {
+         var Hx;
+         const Kx = (rx = this.config.blockClass, [`.${rx} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
+         var rx;
+         if (this.config.pauseAnimation && Kx.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), Kx.length)
+           if (this.usingVirtualDom) {
+             const Hx = this.virtualDom.createElement("style");
+             this.virtualDom.mirror.add(Hx, lv(Hx, this.virtualDom.unserializedId)), xx.insertBefore(Hx, Ex), Hx.rules.push({
+               source: wB.StyleSheetRule,
+               adds: Kx.map(((xx, Ex) => ({
+                 rule: xx,
+                 index: Ex
+               })))
+             })
+           } else {
+             const rx = document.createElement("style");
+ ... (3 more added lines; see GitHub link above)
```

#### 79. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1306-L1308` → after: `L10577-L10610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR10577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L10577-L10610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L10577-L10610) · [Before (L1306-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1306-L1308)

```diff
-       setOtherEntitySetting(ff, tf, If) {
-         const bf = this.core.u6(ff, tf, If);
-         return this.afterCall(), bf
+       attachDocumentToIframe(xx, Ex) {
+         const Hx = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
+           Kx = [],
+           rx = new Set,
+           vx = (xx, vx) => {
+             "DIALOG" === xx.nodeName && rx.add(xx), this.collectIframeAndAttachDocument(Kx, xx);
+             const Bx = Hx.getMeta(xx);
+             if ((null == Bx ? void 0 : Bx.type) === VB.Element && "HTML" === (null == Bx ? void 0 : Bx.tagName.toUpperCase())) {
+               const {
+                 documentElement: xx,
+                 head: Hx
+               } = Ex.contentDocument;
+               this.insertStyleRules(xx, Hx)
+             }
+             if (!this.usingVirtualDom)
+               for (const Ex of this.config.plugins || []) Ex.onBuild && Ex.onBuild(xx, {
+ ... (18 more added lines; see GitHub link above)
```

#### 80. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1310-L1312` → after: `L10612-L10619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR10612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L10612-L10619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L10612-L10619) · [Before (L1310-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1310-L1312)

```diff
-       entityInfoBatch(ff) {
-         const tf = this.core.K4(ff);
-         return this.afterCall(), tf
+       collectIframeAndAttachDocument(xx, Ex) {
+         if (jB(Ex, this.mirror)) {
+           const Hx = this.newDocumentQueue.find((xx => xx.parentId === this.mirror.getId(Ex)));
+           Hx && xx.push({
+             mutationInQueue: Hx,
+             builtNode: Ex
+           })
+         }
```

#### 81. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1314-L1316` → after: `L10621-L10643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR10621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L10621-L10643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L10621-L10643) · [Before (L1314-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1314-L1316)

```diff
-       entityName(ff) {
-         const tf = this.core.hN(ff);
-         return this.afterCall(), tf
+       waitForStylesheetLoad() {
+         var xx;
+         const Ex = null == (xx = this.iframe.contentDocument) ? void 0 : xx.head;
+         if (Ex) {
+           const xx = new Set;
+           let Hx, Kx = this.service.state;
+           const rx = () => {
+             Kx = this.service.state
+           };
+           this.emitter.on(gB.Start, rx), this.emitter.on(gB.Pause, rx);
+           const vx = () => {
+             this.emitter.off(gB.Start, rx), this.emitter.off(gB.Pause, rx)
+           };
+           Ex.querySelectorAll('link[rel="stylesheet"]').forEach((Ex => {
+             Ex.sheet || (xx.add(Ex), Ex.addEventListener("load", (() => {
+               xx.delete(Ex), 0 === xx.size && -1 !== Hx && (Kx.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(gB.LoadStylesheetEnd), Hx && clearTimeout(Hx), vx())
+ ... (7 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1318-L1320` → after: `L10645-L10653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR10645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L10645-L10653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L10645-L10653) · [Before (L1318-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1318-L1320)

```diff
-       hasEffect(ff, tf) {
-         const If = this.core.iN(ff, tf);
-         return this.afterCall(), If
+       async preloadAllImages() {
+         const xx = [];
+         for (const Ex of this.service.state.context.events)
+           if (Ex.type === nB.IncrementalSnapshot && Ex.data.source === wB.CanvasMutation) {
+             xx.push(this.deserializeAndPreloadCanvasEvents(Ex.data, Ex));
+             ("commands" in Ex.data ? Ex.data.commands : [Ex.data]).forEach((xx => {
+               this.preloadImages(xx, Ex)
+             }))
+           } return Promise.all(xx)
```

#### 83. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1322-L1324` → after: `L10655-L10661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR10655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L10655-L10661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L10655-L10661) · [Before (L1322-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1322-L1324)

```diff
-       scratchPtr() {
-         const ff = this.core.x_();
-         return this.afterCall(), ff
+       preloadImages(xx, Ex) {
+         if ("drawImage" === xx.property && "string" === typeof xx.args[0] && !this.imageMap.has(Ex)) {
+           const xx = document.createElement("canvas"),
+             Ex = xx.getContext("2d"),
+             Hx = null == Ex ? void 0 : Ex.createImageData(xx.width, xx.height);
+           null == Ex || Ex.putImageData(Hx, 0, 0)
+         }
```

#### 84. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1326-L1328` → after: `L10663-L10687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR10663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L10663-L10687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L10663-L10687) · [Before (L1326-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1326-L1328)

```diff
-       invSwap(ff, tf) {
-         const If = this.core.e_(ff, tf);
-         return this.afterCall(), If
+       async deserializeAndPreloadCanvasEvents(xx, Ex) {
+         if (!this.canvasEventMap.has(Ex)) {
+           const Hx = {
+             isUnchanged: !0
+           };
+           if ("commands" in xx) {
+             const Kx = await Promise.all(xx.commands.map((async xx => {
+               const Ex = await Promise.all(xx.args.map(Co(this.imageMap, null, Hx)));
+               return {
+                 ...xx,
+                 args: Ex
+               }
+             })));
+             !1 === Hx.isUnchanged && this.canvasEventMap.set(Ex, {
+               ...xx,
+               commands: Kx
+ ... (9 more added lines; see GitHub link above)
```

#### 85. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1330-L1332` → after: `L10689-L10850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR10689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L10689-L10850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L10689-L10850) · [Before (L1330-L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1330-L1332)

```diff
-       invMove(ff, tf, If) {
-         const bf = this.core.Z2(ff, tf, If);
-         return this.afterCall(), bf
+       applyIncremental(xx, Ex) {
+         var Hx, Kx, rx;
+         const {
+           data: vx
+         } = xx;
+         switch (vx.source) {
+           case wB.Mutation:
+             try {
+               this.applyMutation(vx, Ex)
+             } catch (Bx) {
+               this.warn(`Exception in mutation ${Bx.message||Bx}`, vx)
+             }
+             break;
+           case wB.Drag:
+           case wB.TouchMove:
+           case wB.MouseMove:
+ ... (146 more added lines; see GitHub link above)
```

#### 86. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1334-L1336` → after: `L10852-L11020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR10852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L10852-L11020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L10852-L11020) · [Before (L1334-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1334-L1336)

```diff
-       invQuickMove(ff, tf, If, bf) {
-         const ef = this.core.N7(ff, tf, If, bf);
-         return this.afterCall(), ef
+       applyMutation(xx, Ex) {
+         if (this.config.useVirtualDom && !this.usingVirtualDom && Ex && (this.usingVirtualDom = !0, Vv(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
+           for (const fx in this.legacy_missingNodeRetryMap) try {
+             const xx = this.legacy_missingNodeRetryMap[fx],
+               Ex = gv(xx.node, this.virtualDom, this.mirror);
+             Ex && (xx.node = Ex)
+           } catch (ox) {
+             this.warn(ox)
+           }
+         const Hx = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
+         xx.removes = xx.removes.filter((Ex => !!Hx.HJ(Ex.id) || (this.warnNodeNotFound(xx, Ex.id), !1))), xx.removes.forEach((Ex => {
+           var Kx;
+           const rx = Hx.HJ(Ex.id);
+           if (!rx) return;
+           let vx = Hx.HJ(Ex.parentId);
+           if (!vx) return this.warnNodeNotFound(xx, Ex.parentId);
+ ... (153 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1338-L1340` → after: `L11022-L11043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR11022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L11022-L11043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L11022-L11043) · [Before (L1338-L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1338-L1340)

```diff
-       invRemove(ff, tf, If) {
-         const bf = this.core.b_(ff, tf, If);
-         return this.afterCall(), bf
+       applyScroll(xx, Ex) {
+         var Hx, Kx;
+         const rx = this.mirror.HJ(xx.id);
+         if (!rx) return this.debugNodeNotFound(xx, xx.id);
+         const vx = this.mirror.getMeta(rx);
+         if (rx === this.iframe.contentDocument) null == (Hx = this.iframe.contentWindow) || Hx.scrollTo({
+           top: xx.y,
+           left: xx.x,
+           behavior: Ex ? "auto" : "smooth"
+         });
+         else if ((null == vx ? void 0 : vx.type) === VB.Document) null == (Kx = rx.defaultView) || Kx.scrollTo({
+           top: xx.y,
+           left: xx.x,
+           behavior: Ex ? "auto" : "smooth"
+         });
+         else try {
+ ... (6 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1342-L1344` → after: `L11045-L11050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR11045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L11045-L11050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L11045-L11050) · [Before (L1342-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1342-L1344)

```diff
-       invEnchant(ff, tf, If, bf, ef) {
-         const Lf = this.core.G9(ff, tf, If, bf, ef);
-         return this.afterCall(), Lf
+       applyInput(xx) {
+         const Ex = this.mirror.HJ(xx.id);
+         if (!Ex) return this.debugNodeNotFound(xx, xx.id);
+         try {
+           Ex.checked = xx.isChecked, Ex.value = xx.text
+         } catch (Hx) {}
```

#### 89. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1346-L1348` → after: `L11052-L11078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR11052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L11052-L11078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L11052-L11078) · [Before (L1346-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1346-L1348)

```diff
-       craft(ff, tf, If) {
-         const bf = this.core.craft(ff, tf, If);
-         return this.afterCall(), bf
+       applySelection(xx) {
+         try {
+           const Ex = new Set,
+             Hx = xx.Ph.map((xx => {
+               let {
+                 start: Hx,
+                 startOffset: Kx,
+                 end: rx,
+                 endOffset: vx
+               } = xx;
+               const Bx = this.mirror.HJ(Hx),
+                 ox = this.mirror.HJ(rx);
+               if (!Bx || !ox) return;
+               const fx = new Range;
+               fx.setStart(Bx, Kx), fx.setEnd(ox, vx);
+               const cx = Bx.ownerDocument,
+ ... (11 more added lines; see GitHub link above)
```

#### 90. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1350-L1352` → after: `L11080-L11083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR11080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L11080-L11083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L11080-L11083) · [Before (L1350-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1350-L1352)

```diff
-       salvage(ff, tf, If) {
-         const bf = this.core.salvage(ff, tf, If);
-         return this.afterCall(), bf
+       applyStyleSheetMutation(xx) {
+         var Ex;
+         let Hx = null;
+         xx.styleId ? Hx = this.styleMirror.getStyle(xx.styleId) : xx.id && (Hx = (null == (Ex = this.mirror.HJ(xx.id)) ? void 0 : Ex.sheet) || null), Hx && (xx.source === wB.StyleSheetRule ? this.applyStyleSheetRule(xx, Hx) : xx.source === wB.StyleDeclaration && this.applyStyleDe … [truncated]
```

#### 91. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1354-L1356` → after: `L11085-L11122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR11085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L11085-L11122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L11085-L11122) · [Before (L1354-L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1354-L1356)

```diff
-       selectSlot(ff) {
-         const tf = this.core.i_(ff);
-         return this.afterCall(), tf
+       applyStyleSheetRule(xx, Ex) {
+         var Hx, Kx, rx, vx;
+         if (null == (Hx = xx.adds) || Hx.forEach((xx => {
+             let {
+               rule: Hx,
+               index: Kx
+             } = xx;
+             try {
+               if (Array.isArray(Kx)) {
+                 const {
+                   positions: xx,
+                   index: rx
+                 } = uB(Kx), vx = GB(Ex.cssRules, xx);
+                 null == vx || vx.insertRule(Hx, rx)
+               } else {
+                 const xx = void 0 === Kx ? void 0 : Math.min(Kx, Ex.cssRules.length);
+ ... (22 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1358-L1360` → after: `L11124-L11132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR11124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L11124-L11132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L11124-L11132) · [Before (L1358-L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1358-L1360)

```diff
-       closeChest() {
-         const ff = this.core.DH();
-         return this.afterCall(), ff
+       applyStyleDeclaration(xx, Ex) {
+         if (xx.set) {
+           const Hx = GB(Ex.rules, xx.index);
+           (null == Hx ? void 0 : Hx.style) && Hx.style.setProperty(xx.set.property, xx.set.value, xx.set.priority)
+         }
+         if (xx.remove) {
+           const Hx = GB(Ex.rules, xx.index);
+           (null == Hx ? void 0 : Hx.style) && Hx.style.removeProperty(xx.remove.property)
+         }
```

#### 93. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1362-L1364` → after: `L11134-L11154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR11134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L11134-L11154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L11134-L11154) · [Before (L1362-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1362-L1364)

```diff
-       itemAttributesBatch(ff) {
-         const tf = this.core.L_(ff);
-         return this.afterCall(), tf
+       applyAdoptedStyleSheet(xx) {
+         var Ex;
+         const Hx = this.mirror.HJ(xx.id);
+         if (!Hx) return;
+         null == (Ex = xx.styles) || Ex.forEach((xx => {
+           var Ex;
+           let Kx = null,
+             rx = null;
+           if (dB(Hx) ? rx = (null == (Ex = Hx.ownerDocument) ? void 0 : Ex.defaultView) || null : "#document" === Hx.nodeName && (rx = Hx.defaultView), rx) try {
+             Kx = new rx.CSSStyleSheet, this.styleMirror.add(Kx, xx.styleId), this.applyStyleSheetRule({
+               source: wB.StyleSheetRule,
+               adds: xx.rules
+             }, Kx)
+           } catch (vx) {}
+         }));
+         let Kx = 0;
+ ... (5 more added lines; see GitHub link above)
```

#### 94. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1366-L1368` → after: `L11156-L11174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR11156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L11156-L11174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L11156-L11174) · [Before (L1366-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1366-L1368)

```diff
-       itemNames() {
-         const ff = this.core.fS();
-         return this.afterCall(), ff
+       legacy_resolveMissingNode(xx, Ex, Hx, Kx) {
+         const {
+           previousId: rx,
+           nextId: vx
+         } = Kx, Bx = rx && xx[rx], ox = vx && xx[vx];
+         if (Bx) {
+           const {
+             node: Kx,
+             mutation: rx
+           } = Bx;
+           Ex.insertBefore(Kx, Hx), delete xx[rx.node.id], delete this.legacy_missingNodeRetryMap[rx.node.id], (rx.previousId || rx.nextId) && this.legacy_resolveMissingNode(xx, Ex, Kx, rx)
+         }
+         if (ox) {
+           const {
+             node: Kx,
+             mutation: rx
+ ... (3 more added lines; see GitHub link above)
```

#### 95. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1370-L1372` → after: `L11176-L11185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR11176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L11176-L11185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L11176-L11185) · [Before (L1370-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1370-L1372)

```diff
-       blockProps() {
-         const ff = this.core.mF();
-         return this.afterCall(), ff
+       moveAndHover(xx, Ex, Hx, Kx, rx) {
+         const vx = this.mirror.HJ(Hx);
+         if (!vx) return this.debugNodeNotFound(rx, Hx);
+         const Bx = SB(vx, this.iframe),
+           ox = xx * Bx.absoluteScale + Bx.x,
+           fx = Ex * Bx.absoluteScale + Bx.y;
+         this.mouse.style.left = `${ox}px`, this.mouse.style.top = `${fx}px`, Kx || this.drawMouseTail({
+           x: ox,
+           y: fx
+         }), this.hoverElements(vx)
```

#### 96. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1374-L1376` → after: `L11187-L11201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR11187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L11187-L11201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L11187-L11201) · [Before (L1374-L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1374-L1376)

```diff
-       itemProps() {
-         const ff = this.core.n_();
-         return this.afterCall(), ff
+       drawMouseTail(xx) {
+         if (!this.mouseTail) return;
+         const {
+           lineCap: Ex,
+           lineWidth: Hx,
+           strokeStyle: Kx,
+           duration: rx
+         } = !0 === this.config.mouseTail ? of : Object.assign({}, of, this.config.mouseTail), vx = () => {
+           if (!this.mouseTail) return;
+           const xx = this.mouseTail.getContext("2d");
+           xx && this.tailPositions.length && (xx.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), xx.beginPath(), xx.lineWidth = Hx, xx.lineCap = Ex, xx.strokeStyle = Kx, xx.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((Ex => x … [truncated]
+         };
+         this.tailPositions.push(xx), vx(), setTimeout((() => {
+           this.tailPositions = this.tailPositions.filter((Ex => Ex !== xx)), vx()
+         }), rx / this.speedService.state.context.timer.speed)
```

#### 97. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1378-L1380` → after: `L11203-L11209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR11203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L11203-L11209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L11203-L11209) · [Before (L1378-L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1378-L1380)

```diff
-       salvageRecipe(ff) {
-         const tf = this.core.N_(ff);
-         return this.afterCall(), tf
+       hoverElements(xx) {
+         var Ex;
+         null == (Ex = this.lastHoveredRootNode || this.iframe.contentDocument) || Ex.querySelectorAll(".\\:hover").forEach((xx => {
+           xx.classList.remove(":hover")
+         })), this.lastHoveredRootNode = xx.getRootNode();
+         let Hx = xx;
+         for (; Hx;) Hx.classList && Hx.classList.add(":hover"), Hx = Hx.parentElement
```

#### 98. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1382-L1384` → after: `L11211-L11212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR11211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L11211-L11212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L11211-L11212) · [Before (L1382-L1384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1382-L1384)

```diff
-       craftingView(ff, tf, If) {
-         const bf = this.core.RH(ff, tf, If);
-         return this.afterCall(), bf
+       isUserInteraction(xx) {
+         return xx.type === nB.IncrementalSnapshot && (xx.data.source > wB.Mutation && xx.data.source <= wB.Input)
```

#### 99. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1386-L1388` → after: `L11214-L11219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR11214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L11214-L11219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L11214-L11219) · [Before (L1386-L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1386-L1388)

```diff
-       directorView() {
-         const ff = this.core.pH();
-         return this.afterCall(), ff
+       backToNormal() {
+         this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
+           type: "BACK_TO_NORMAL"
+         }), this.emitter.emit(gB.SkipEnd, {
+           speed: this.speedService.state.context.normalSpeed
+         }))
```

#### 100. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1390-L1392` → after: `L11221-L11222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR11221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L11221-L11222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L11221-L11222) · [Before (L1390-L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1390-L1392)

```diff
-       directorDefaultPose() {
-         const ff = this.core.ZH();
-         return this.afterCall(), ff
+       warnNodeNotFound(xx, Ex) {
+         this.warn(`Node with id '${Ex}' not found. `, xx)
```

#### 101. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1394-L1396` → after: `L11224-L11225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR11224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L11224-L11225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L11224-L11225) · [Before (L1394-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1394-L1396)

```diff
-       directorEntity(ff) {
-         const tf = this.core.iH(ff);
-         return this.afterCall(), tf
+       warnCanvasMutationFailed(xx, Ex) {
+         this.warn("Has error on canvas update", Ex, "canvas mutation:", xx)
```

#### 102. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1398-L1400` → after: `L11227-L11228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR11227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L11227-L11228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L11227-L11228) · [Before (L1398-L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1398-L1400)

```diff
-       directorPose(ff, tf, If, bf, ef, Lf) {
-         const nf = this.core.WH(ff, tf, If, bf, ef, Lf);
-         return this.afterCall(), nf
+       debugNodeNotFound(xx, Ex) {
+         this.debug(`Node with id '${Ex}' not found. `, xx)
```

#### 103. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1402-L1404` → after: `L11230-L11234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR11230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L11230-L11234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L11230-L11234) · [Before (L1402-L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1402-L1404)

```diff
-       passTimings(ff) {
-         const tf = this.core.r_(ff);
-         return this.afterCall(), tf
+       warn() {
+         if (this.config.showWarning) {
+           for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
+           this.config.logger.warn(Bf, ...Ex)
+         }
```

#### 104. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1406-L1408` → after: `L11236-L11240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR11236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L11236-L11240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/308.js#L11236-L11240) · [Before (L1406-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/308.js#L1406-L1408)

```diff
-       drawCensus() {
-         const ff = this.core.f4();
-         return this.afterCall(), ff
+       debug() {
+         if (this.config.showDebug) {
+           for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
+           this.config.logger.log(Bf, ...Ex)
+         }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/309.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/309.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868)

#### 1. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L4-L8` → after: `L5-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L5-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/309.js#L5-L24) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/309.js#L4-L8)

```diff
-   41908: (ff, tf, If) => {
-     If.d(tf, {
-       c: () => af,
-       f: () => Ef,
-       h: () => nf
+   42013: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       FirebaseError: () => Kx.d,
+       SDK_VERSION: () => Kx.g,
+       _DEFAULT_ENTRY_NAME: () => Kx.j,
+       lL: () => Kx.l,
+       _addOrOverwriteComponent: () => Kx.m,
+       _apps: () => Kx.q,
+       _clearComponents: () => Kx.u,
+       _components: () => Kx.x,
+       _getProvider: () => Kx.A,
+       _registerComponent: () => Kx.D,
+       _removeServiceInstance: () => Kx.F,
+       deleteApp: () => Kx.G,
+       getApp: () => Kx.M,
+       getApps: () => Kx.K,
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L10-L1122` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/309.js#L26-L27) · [Before (L10-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/309.js#L10-L1122)

```diff
-     var bf = If(41911),
-       ef = If(6959),
-       Lf = If(41919);
- 
-     function nf(ff) {
-       return ff.payloadKind === ef.ic.Msgpack ? (0, bf.e)(ff.payload) : void 0
-     }
- 
-     function Ef(ff, tf) {
-       if (tf.payloadKind === ef.ic.Bytes || tf.payloadKind === ef.ic.MsgpackBin) return (0, Lf.b)(ff, tf.payload)
-     }
- 
-     function af(ff) {
-       return null !== ff && "object" === typeof ff
-     }
-   },
- ... (1097 more removed lines; see GitHub link above)
+     var Kx = Hx(42022);
+     (0, Kx.T)("firebase", "9.23.0", "app")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/310.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/310.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d)

#### 1. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/310.js#L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/310.js#L4)

```diff
-   42098: (ff, tf, If) => {
+   42031: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L7` → after: `L22-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L22-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/310.js#L22-L30) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/310.js#L7)

```diff
-       f: () => Lf
+       f: () => tx,
+       hb: () => ux,
+       j: () => Rx,
+       m: () => ax,
+       q: () => ox,
+       r: () => Bx,
+       t: () => Ux,
+       w: () => Xx,
+       y: () => Qx
```

#### 3. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L9` → after: `L32-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L32-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/310.js#L32-L196) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/310.js#L9)

```diff
-     let bf = Number.NEGATIVE_INFINITY;
+     const Kx = function(xx) {
+         const Ex = [];
+         let Hx = 0;
+         for (let Kx = 0; Kx < xx.length; Kx++) {
+           let rx = xx.charCodeAt(Kx);
+           rx < 128 ? Ex[Hx++] = rx : rx < 2048 ? (Ex[Hx++] = rx >> 6 | 192, Ex[Hx++] = 63 & rx | 128) : 55296 === (64512 & rx) && Kx + 1 < xx.length && 56320 === (64512 & xx.charCodeAt(Kx + 1)) ? (rx = 65536 + ((1023 & rx) << 10) + (1023 & xx.charCodeAt(++Kx)), Ex[Hx++] = rx >> 1 … [truncated]
+         }
+         return Ex
+       },
+       rx = {
+         byteToCharMap_: null,
+         charToByteMap_: null,
+         byteToCharMapWebSafe_: null,
+         charToByteMapWebSafe_: null,
+         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
+         get ENCODED_VALS() {
+ ... (149 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L12` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/310.js#L199) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/310.js#L12)

```diff
-       bf = performance.now()
+       return "undefined" !== typeof navigator && "string" === typeof navigator.userAgent ? navigator.userAgent : ""
```

#### 5. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L15-L16` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/310.js#L202-L203) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/310.js#L15-L16)

```diff
-     function Lf(ff, tf) {
-       return tf - bf <= ff
+     function jx() {
+       return "undefined" !== typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Zx())
```

#### 6. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L18-L32` → after: `L205-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L205-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/310.js#L205-L208) · [Before (L18-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/310.js#L18-L32)

```diff
-   },
-   42065: (ff, tf, If) => {
-     If.d(tf, {
-       e: () => bf
-     });
-     const bf = {
-       stop: () => bf,
-       fade: () => bf,
-       rate: () => bf,
-       getVolume: () => 0,
-       getRelativeVolume: () => 0,
-       setRelativeVolume: () => bf,
-       setPannerAttr: () => bf,
-       setPosition: () => bf,
-       setMuffle: () => bf
+ 
+     function Yx() {
+       const xx = "object" === typeof chrome ? chrome.runtime : "object" === typeof browser ? browser.runtime : void 0;
+       return "object" === typeof xx && void 0 !== xx.id
```

#### 7. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L47-L48` → after: `L211-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L211-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/310.js#L211-L220) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/310.js#L47-L48)

```diff
-     function af(ff) {
-       nf = !0;
+     function Sx() {
+       return "object" === typeof navigator && "ReactNative" === navigator.product
+     }
+ 
+     function dx() {
+       const xx = Zx();
+       return xx.indexOf("MSIE ") >= 0 || xx.indexOf("Trident/") >= 0
+     }
+ 
+     function Gx() {
```

#### 8. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L50-L52` → after: `L222-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L222-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/310.js#L222-L253) · [Before (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/310.js#L50-L52)

```diff
-         ff()
-       } finally {
-         nf = !1
+         return "object" === typeof indexedDB
+       } catch (xx) {
+         return !1
+       }
+     }
+ 
+     function ux() {
+       return new Promise(((xx, Ex) => {
+         try {
+           let Hx = !0;
+           const Kx = "validate-browser-context-for-indexeddb-analytics-module",
+             rx = self.indexedDB.open(Kx);
+           rx.onsuccess = () => {
+             rx.result.close(), Hx || self.indexedDB.deleteDatabase(Kx), xx(!0)
+           }, rx.onupgradeneeded = () => {
+             Hx = !1
+ ... (16 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L57-L69` → after: `L283-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L283-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/310.js#L283-L361) · [Before (L57-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/310.js#L57-L69)

```diff
-       if (nf) return !1;
-       switch (ff) {
-         case bf.N.MouseDown:
-         case bf.N.MouseUp:
-         case bf.N.TouchStart:
-         case bf.N.TouchEnd:
-         case bf.N.TouchCancel:
-         case bf.N.TouchButton:
-           return !0;
-         case bf.N.KeyDown:
-         case bf.N.KeyUp:
-           return 0 === (tf & ef.h.Repeat) && !(0, Lf.g)(document.activeElement);
-         default:
+       if (xx === Ex) return !0;
+       const Hx = Object.keys(xx),
+         Kx = Object.keys(Ex);
+       for (const rx of Hx) {
+         if (!Kx.includes(rx)) return !1;
+         const Hx = xx[rx],
+           vx = Ex[rx];
+         if (nx(Hx) && nx(vx)) {
+           if (!Qx(Hx, vx)) return !1
+         } else if (Hx !== vx) return !1
+       }
+       for (const rx of Kx)
+         if (!Hx.includes(rx)) return !1;
+       return !0
+     }
+ 
+ ... (63 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L75-L77` → after: `L405-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L405-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/310.js#L405-L412) · [Before (L75-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/310.js#L75-L77)

```diff
-       Ef || (Ef = !0, queueMicrotask((() => {
-         Ef = !1, ff()
-       })))
+       let Ex = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ix;
+       const Hx = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vx) * Math.pow(Ex, xx),
+         Kx = Math.round(yx * Hx * (Math.random() - .5) * 2);
+       return Math.min(lx, Hx + Kx)
+     }
+ 
+     function kx(xx) {
+       return xx && xx._delegate ? xx._delegate : xx
```

#### 11. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L80-L86` → after: `L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/310.js#L415) · [Before (L80-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/310.js#L80-L86)

```diff
-   42179: (ff, tf, If) => {
-     If.d(tf, {
-       c: () => bf
-     });
-     const bf = 2e3
-   },
-   42194: (ff, tf, If) => {
+   42022: (xx, Ex, Hx) => {
```

#### 12. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L88-L90` → after: `L417-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L417-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/310.js#L417-L434) · [Before (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/310.js#L88-L90)

```diff
-       e: () => nf,
-       i: () => Lf,
-       k: () => ef
+       d: () => vx.j,
+       g: () => pE,
+       j: () => Cx,
+       l: () => HE,
+       m: () => KE,
+       q: () => xE,
+       u: () => oE,
+       x: () => EE,
+       A: () => vE,
+       D: () => rE,
+       F: () => BE,
+       G: () => jE,
+       M: () => PE,
+       K: () => ZE,
+       O: () => hE,
+       Q: () => SE,
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L92` → after: `L436-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L436-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/310.js#L436-L456) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/310.js#L92)

```diff
-     let bf = null;
+     var Kx = Hx(42027),
+       rx = Hx(42040),
+       vx = Hx(42031);
+     let Bx, ox;
+     const fx = new WeakMap,
+       cx = new WeakMap,
+       Tx = new WeakMap,
+       px = new WeakMap,
+       hx = new WeakMap;
+     let Px = {
+       get(xx, Ex, Hx) {
+         if (xx instanceof IDBTransaction) {
+           if ("done" === Ex) return cx.get(xx);
+           if ("objectStoreNames" === Ex) return xx.objectStoreNames || Tx.get(xx);
+           if ("store" === Ex) return Hx.objectStoreNames[1] ? void 0 : Hx.objectStore(Hx.objectStoreNames[0])
+         }
+ ... (5 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L95` → after: `L459-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L459-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/310.js#L459-L469) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/310.js#L95)

```diff
-       bf = ff
+       return xx !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (ox || (ox = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(xx) ? function() {
+         for (var Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
+         return xx.apply(Sx(this), Hx), Yx(fx.get(this))
+       } : function() {
+         for (var Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
+         return Yx(xx.apply(Sx(this), Hx))
+       } : function(Ex) {
+         for (var Hx = arguments.length, Kx = new Array(Hx > 1 ? Hx - 1 : 0), rx = 1; rx < Hx; rx++) Kx[rx - 1] = arguments[rx];
+         const vx = xx.call(Sx(this), Ex, ...Kx);
+         return Tx.set(vx, Ex.sort ? Ex.sort() : [Ex]), Yx(vx)
+       }
```

#### 15. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L99` → after: `L473-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L473-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/310.js#L473-L644) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/310.js#L99)

```diff
-       bf === ff && (bf = null)
+       return "function" === typeof xx ? Zx(xx) : (xx instanceof IDBTransaction && function(xx) {
+         if (cx.has(xx)) return;
+         const Ex = new Promise(((Ex, Hx) => {
+           const Kx = () => {
+               xx.removeEventListener("complete", rx), xx.removeEventListener("error", vx), xx.removeEventListener("abort", vx)
+             },
+             rx = () => {
+               Ex(), Kx()
+             },
+             vx = () => {
+               Hx(xx.error || new DOMException("AbortError", "AbortError")), Kx()
+             };
+           xx.addEventListener("complete", rx), xx.addEventListener("error", vx), xx.addEventListener("abort", vx)
+         }));
+         cx.set(xx, Ex)
+       }(xx), Ex = xx, (Bx || (Bx = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((xx => Ex instanceof xx)) ? new Proxy(xx, Px) : xx);
+ ... (156 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L104` → after: `L750-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L750-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/310.js#L750-L761) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/310.js#L104)

```diff
-       null === (ff = bf) || void 0 === ff || ff()
+       let vx = null !== (rx = sx[xx]) && void 0 !== rx ? rx : xx;
+       Hx && (vx += `-${Hx}`);
+       const Bx = vx.match(/\s|\//),
+         ox = Ex.match(/\s|\//);
+       if (Bx || ox) {
+         const xx = [`Unable to register library "${vx}" with version "${Ex}":`];
+         return Bx && xx.push(`library name "${vx}" contains illegal characters (whitespace or "/")`), Bx && ox && xx.push("and"), ox && xx.push(`version name "${Ex}" contains illegal characters (whitespace or "/")`), void bx.warn(xx.join(" "))
+       }
+       rE(new Kx.f(`${vx}-version`, (() => ({
+         library: vx,
+         version: Ex
+       })), "VERSION"))
```

#### 17. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L106-L107` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/310.js#L763) · [Before (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/310.js#L106-L107)

```diff
-   },
-   42071: (ff, tf, If) => {
+ 
```

#### 18. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L109-L110` → after: `L765-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L765-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/310.js#L765-L934) · [Before (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/310.js#L109-L110)

```diff
-       if (!Object.prototype.hasOwnProperty.call(ff, tf)) throw new TypeError("attempted to use private field on non-instance");
-       return ff
+       if (null !== xx && "function" !== typeof xx) throw cE.create("invalid-log-argument");
+       (0, rx.n)(xx, Ex)
+     }
+ 
+     function dE(xx) {
+       (0, rx.k)(xx)
+     }
+     const GE = "firebase-heartbeat-store";
+     let uE = null;
+ 
+     function aE() {
+       return uE || (uE = function(xx, Ex) {
+         let {
+           blocked: Hx,
+           upgrade: Kx,
+           blocking: rx,
+ ... (154 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L113-L114` → after: `L941-L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L941-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/310.js#L941-L1116) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/310.js#L113-L114)

```diff
-       d: () => bf
-     })
+       c: () => ox,
+       f: () => rx
+     });
+     var Kx = Hx(42031);
+     class rx {
+       constructor(xx, Ex, Hx) {
+         this.name = xx, this.instanceFactory = Ex, this.type = Hx, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null
+       }
+       setInstantiationMode(xx) {
+         return this.instantiationMode = xx, this
+       }
+       setMultipleInstances(xx) {
+         return this.multipleInstances = xx, this
+       }
+       setServiceProps(xx) {
+         return this.serviceProps = xx, this
+ ... (160 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L116` → after: `L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/310.js#L1118) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/310.js#L116)

```diff
-   42078: (ff, tf, If) => {
+   42040: (xx, Ex, Hx) => {
```

#### 21. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L118` → after: `L1120-L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1120-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/310.js#L1120-L1123) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/310.js#L118)

```diff
-       e: () => ef
+       d: () => rx,
+       g: () => cx,
+       k: () => Tx,
+       n: () => px
```

#### 22. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L120` → after: `L1125-L1201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1125-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/310.js#L1125-L1201) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/310.js#L120)

```diff
-     var bf = 0;
+     const Kx = [];
+     var rx;
+     ! function(xx) {
+       xx[xx.DEBUG = 0] = "DEBUG", xx[xx.VERBOSE = 1] = "VERBOSE", xx[xx.INFO = 2] = "INFO", xx[xx.WARN = 3] = "WARN", xx[xx.ERROR = 4] = "ERROR", xx[xx.SILENT = 5] = "SILENT"
+     }(rx || (rx = {}));
+     const vx = {
+         debug: rx.DEBUG,
+         verbose: rx.VERBOSE,
+         info: rx.INFO,
+         warn: rx.WARN,
+         error: rx.ERROR,
+         silent: rx.SILENT
+       },
+       Bx = rx.INFO,
+       ox = {
+         [rx.DEBUG]: "log",
+ ... (61 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L123` → after: `L1204-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1204-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/310.js#L1204-L1232) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/310.js#L123)

```diff
-       return "__private_" + bf++ + "_" + ff
+       Kx.forEach((Ex => {
+         Ex.setLogLevel(xx)
+       }))
+     }
+ 
+     function px(xx, Ex) {
+       for (const Hx of Kx) {
+         let Kx = null;
+         Ex && Ex.level && (Kx = vx[Ex.level]), Hx.userLogHandler = null === xx ? null : function(Ex, Hx) {
+           for (var vx = arguments.length, Bx = new Array(vx > 2 ? vx - 2 : 0), ox = 2; ox < vx; ox++) Bx[ox - 2] = arguments[ox];
+           const fx = Bx.map((xx => {
+             if (null == xx) return null;
+             if ("string" === typeof xx) return xx;
+             if ("number" === typeof xx || "boolean" === typeof xx) return xx.toString();
+             if (xx instanceof Error) return xx.message;
+             try {
+ ... (13 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/311.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/311.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab)

#### 1. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L4-L8` → after: `L5-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/311.js#L5-L18) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/311.js#L4-L8)

```diff
-   42214: (ff, tf, If) => {
-     If.d(tf, {
-       b: () => zf,
-       e: () => af,
-       g: () => sf
+   42043: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       getAnalytics: () => OE,
+       getGoogleAnalyticsClientId: () => NE,
+       initializeAnalytics: () => WE,
+       isSupported: () => iE,
+       logEvent: () => HH,
+       setAnalyticsCollectionEnabled: () => xH,
+       setConsent: () => KH,
+       setCurrentScreen: () => zE,
+       setDefaultEventParameters: () => EH,
+       setUserId: () => CE,
+       setUserProperties: () => sE,
+       settings: () => mE
```

#### 2. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L10-L17` → after: `L20-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L20-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/311.js#L20-L53) · [Before (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/311.js#L10-L17)

```diff
-     var bf = If(2421),
-       ef = If(1487),
-       Lf = If(41904),
-       nf = If(41908),
-       Ef = If(41923);
-     const af = new class {
-       constructor() {
-         this.members = new Map
+     var Kx = Hx(42022),
+       rx = Hx(42040),
+       vx = Hx(42031),
+       Bx = Hx(42027);
+     let ox, fx;
+     const cx = new WeakMap,
+       Tx = new WeakMap,
+       px = new WeakMap,
+       hx = new WeakMap,
+       Px = new WeakMap;
+     let Zx = {
+       get(xx, Ex, Hx) {
+         if (xx instanceof IDBTransaction) {
+           if ("done" === Ex) return Tx.get(xx);
+           if ("objectStoreNames" === Ex) return xx.objectStoreNames || px.get(xx);
+           if ("store" === Ex) return Hx.objectStoreNames[1] ? void 0 : Hx.objectStore(Hx.objectStoreNames[0])
+ ... (18 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L19-L36` → after: `L55-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L55-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/311.js#L55-L476) · [Before (L19-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/311.js#L19-L36)

```diff
-       apply(ff) {
-         const tf = {
-           added: [],
-           removed: [],
-           settingChanges: []
-         };
-         for (const bf of ff.hL) {
-           let ff = this.members.get(bf.vL);
-           if (ff || (ff = {
-               name: null,
-               settings: {}
-             }, this.members.set(bf.vL, ff), tf.added.push(bf.vL)), null !== bf.NL && (ff.name = bf.NL), null !== bf.GL || bf.ZL.length > 0) {
-             const If = null === bf.GL ? {} : JSON.parse(bf.GL);
-             Object.assign(ff.settings, If);
-             for (const tf of bf.ZL) delete ff.settings[tf], If[tf] = void 0;
-             tf.settingChanges.push({
- ... (2 more removed lines; see GitHub link above)
+     }
+ 
+     function Yx(xx) {
+       return "function" === typeof xx ? jx(xx) : (xx instanceof IDBTransaction && function(xx) {
+         if (Tx.has(xx)) return;
+         const Ex = new Promise(((Ex, Hx) => {
+           const Kx = () => {
+               xx.removeEventListener("complete", rx), xx.removeEventListener("error", vx), xx.removeEventListener("abort", vx)
+             },
+             rx = () => {
+               Ex(), Kx()
+             },
+             vx = () => {
+               Hx(xx.error || new DOMException("AbortError", "AbortError")), Kx()
+             };
+           xx.addEventListener("complete", rx), xx.addEventListener("error", vx), xx.addEventListener("abort", vx)
+ ... (406 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L40-L46` → after: `L558-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L558-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/311.js#L558-L571) · [Before (L40-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/311.js#L40-L46)

```diff
-         for (const bf of ff.xL) {
-           const ff = this.members.get(bf);
-           var If;
-           if (ff) this.members.delete(bf), tf.removed.push({
-             playerId: bf,
-             name: null !== (If = ff.name) && void 0 !== If ? If : void 0
-           })
+       },
+       ZE = xx => {
+         const Ex = xx.getProvider("app").getImmediate(),
+           Hx = (0, Kx.A)(Ex, hE).getImmediate();
+         return {
+           getId: () => async function(xx) {
+             const Ex = xx,
+               {
+                 installationEntry: Hx,
+                 registrationPromise: Kx
+               } = await HE(Ex);
+             return Kx ? Kx.catch(console.error) : oE(Ex).catch(console.error), Hx.fid
+           }(Hx),
+           getToken: xx => TE(Hx, xx)
```

#### 5. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L48-L51` → after: `L573-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L573-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/311.js#L573-L599) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/311.js#L48-L51)

```diff
-         return tf
-       }
-       has(ff) {
-         return this.members.has(ff)
+       };
+     (0, Kx.D)(new Bx.f(hE, PE, "PUBLIC")), (0, Kx.D)(new Bx.f("installations-internal", ZE, "PRIVATE")), (0, Kx.T)(tx, Ax), (0, Kx.T)(tx, Ax, "esm2017");
+     const jE = "analytics",
+       YE = "https://www.googletagmanager.com/gtag/js",
+       SE = new rx.g("@firebase/analytics"),
+       dE = {
+         "already-exists": "A Firebase Analytics instance with the appId {$id}  already exists. Only one Firebase Analytics instance can be created for each appId.",
+         "already-initialized": "initializeAnalytics() cannot be called again with different options than those it was initially called with. It can be called again with the same options to return the existing instance, or getAnalytics() can be used to get a reference to the alrea … [truncated]
+         "already-initialized-settings": "Firebase Analytics has already been initialized.settings() must be called before initializing any Analytics instanceor it will have no effect.",
+         "interop-component-reg-failed": "Firebase Analytics Interop Component failed to instantiate: {$reason}",
+         "invalid-analytics-context": "Firebase Analytics is not supported in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}",
+         "indexeddb-unavailable": "IndexedDB unavailable or restricted in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}",
+         "fetch-throttle": "The config fetch request timed out while in an exponential backoff state. Unix timestamp in milliseconds when fetch request throttling ends: {$throttleEndTimeMillis}.",
+         "config-fetch-failed": "Dynamic config fetch failed: [{$httpStatus}] {$responseMessage}",
+         "no-api-key": 'The "apiKey" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid API key.',
+         "no-app-id": 'The "appId" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid app ID.',
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L53-L54` → after: `L601-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L601-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/311.js#L601-L675) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/311.js#L53-L54)

```diff
-       ids() {
-         return [...this.members.keys()]
+       return xx
+     }
+ 
+     function aE(xx) {
+       return Promise.all(xx.map((xx => xx.catch((xx => xx)))))
+     }
+ 
+     function RE(xx, Ex) {
+       const Hx = function(xx, Ex) {
+           let Hx;
+           return window.trustedTypes && (Hx = window.trustedTypes.createPolicy(xx, Ex)), Hx
+         }("firebase-js-sdk-policy", {
+           createScriptURL: uE
+         }),
+         Kx = document.createElement("script"),
+         rx = `${YE}?l=${xx}&id=${Ex}`;
+ ... (59 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L56-L58` → after: `L677-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L677-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/311.js#L677-L682) · [Before (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/311.js#L56-L58)

```diff
-       getName(ff) {
-         var tf, If;
-         return null !== (tf = null === (If = this.members.get(ff)) || void 0 === If ? void 0 : If.name) && void 0 !== tf ? tf : void 0
+     }
+     const AE = new class {
+       constructor() {
+         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+           Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
+         this.throttleMetadata = xx, this.intervalMillis = Ex
```

#### 8. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L60-L62` → after: `L684-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L684-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/311.js#L684-L685) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/311.js#L60-L62)

```diff
-       getSettings(ff) {
-         var tf;
-         return null === (tf = this.members.get(ff)) || void 0 === tf ? void 0 : tf.settings
+       getThrottleMetadata(xx) {
+         return this.throttleMetadata[xx]
```

#### 9. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L64-L66` → after: `L687-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/311.js#L687-L688) · [Before (L64-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/311.js#L64-L66)

```diff
-       getSetting(ff, tf) {
-         var If;
-         return null === (If = this.members.get(ff)) || void 0 === If ? void 0 : If.settings[tf]
+       setThrottleMetadata(xx, Ex) {
+         this.throttleMetadata[xx] = Ex
```

#### 10. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L68-L69` → after: `L690-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/311.js#L690-L691) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/311.js#L68-L69)

```diff
-       clear() {
-         this.members.clear()
+       deleteThrottleMetadata(xx) {
+         delete this.throttleMetadata[xx]
```

#### 11. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L75` → after: `L696-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L696-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/311.js#L696-L728) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/311.js#L75)

```diff
-       return df[ff]
+       return new Headers({
+         Accept: "application/json",
+         "x-goog-api-key": xx
+       })
+     }
+     async function QE(xx) {
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AE,
+         Hx = arguments.length > 2 ? arguments[2] : void 0;
+       const {
+         appId: Kx,
+         apiKey: rx,
+         measurementId: vx
+       } = xx.options;
+       if (!Kx) throw GE.create("no-app-id");
+       if (!rx) {
+         if (vx) return {
+ ... (17 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L77` → after: `L730-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L730-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/311.js#L730-L816) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/311.js#L77)

```diff
-     const Df = new ef.c;
+     async function nE(xx, Ex, Hx) {
+       let {
+         throttleEndTimeMillis: Kx,
+         backoffCount: rx
+       } = Ex, Bx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : AE;
+       var ox;
+       const {
+         appId: fx,
+         measurementId: cx
+       } = xx;
+       try {
+         await
+         function(xx, Ex) {
+           return new Promise(((Hx, Kx) => {
+             const rx = Math.max(Ex - Date.now(), 0),
+               vx = setTimeout(Hx, rx);
+ ... (71 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L80` → after: `L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/311.js#L819) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/311.js#L80)

```diff
-       return Df.add(ff)
+       FE = xx
```

#### 14. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L84-L109` → after: `L823-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L823-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/311.js#L823-L840) · [Before (L84-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/311.js#L84-L109)

```diff
-       Df.callEach(ff, "a roster listener")
-     }(0, Ef.g)(Lf.Z, (ff => {
-       const tf = (0, nf.f)(Lf.Z, ff);
-       if (void 0 === tf) return;
-       const If = tf.hL.some((ff => {
-           let {
-             vL: tf,
-             NL: If
-           } = ff;
-           return null !== If && af.has(tf) && af.getName(tf) !== If
-         })),
-         {
-           added: ef,
-           removed: Ef,
-           settingChanges: df
-         } = af.apply(tf),
- ... (10 more removed lines; see GitHub link above)
+       DE = xx
+     }
+     async function gE(xx, Ex, Hx, Kx, rx, Bx, ox) {
+       var fx;
+       const cx = QE(xx);
+       cx.then((Ex => {
+         Hx[Ex.measurementId] = Ex.appId, xx.options.measurementId && Ex.measurementId !== xx.options.measurementId && SE.warn(`The measurement ID in the local Firebase config (${xx.options.measurementId}) does not match the measurement ID fetched from the server (${Ex.measurement … [truncated]
+       })).catch((xx => SE.error(xx))), Ex.push(cx);
+       const Tx = async function() {
+         if (!(0, vx.W)()) return SE.warn(GE.create("indexeddb-unavailable", {
+           errorInfo: "IndexedDB is not available in this environment."
+         }).message), !1;
+         try {
+           await (0, vx.hb)()
+         } catch (xx) {
+           return SE.warn(GE.create("indexeddb-unavailable", {
+ ... (2 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L111-L132` → after: `L842-L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L842-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/311.js#L842-L855) · [Before (L111-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/311.js#L111-L132)

```diff
-         bf.c.replaceAll(ff)
-       }(), uf({
-         kind: "roster",
-         members: Df,
-         settings: sf
-       })
-     })), (0, Ef.g)(Lf.P, (ff => {
-       const tf = (0, nf.f)(Lf.P, ff);
-       if (void 0 !== tf) {
-         for (const {
-             UL: ff,
-             JL: If,
-             rL: bf
-           }
-           of tf) df[ff] = {
-           ...df[ff],
- ... (6 more removed lines; see GitHub link above)
+         return !0
+       }().then((xx => xx ? Kx.getId() : void 0)), [px, hx] = await Promise.all([cx, Tx]);
+       (function(xx) {
+         const Ex = window.document.getElementsByTagName("script");
+         for (const Hx of Object.values(Ex))
+           if (Hx.src && Hx.src.includes(YE) && Hx.src.includes(xx)) return Hx;
+         return null
+       })(Bx) || RE(Bx, px.measurementId), FE && (rx("consent", "default", FE), XE(void 0)), rx("js", new Date);
+       const Px = null !== (fx = null === ox || void 0 === ox ? void 0 : ox.config) && void 0 !== fx ? fx : {};
+       return Px.origin = "firebase", Px.update = !0, null != hx && (Px.firebase_id = hx), rx("config", px.measurementId, Px), DE && (rx("set", DE), qE(void 0)), px.measurementId
+     }
+     class VE {
+       constructor(xx) {
+         this.app = xx
```

#### 16. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L134-L156` → after: `L857-L866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L857-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/311.js#L857-L866) · [Before (L134-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/311.js#L134-L156)

```diff
-     })), (0, Ef.d)((() => {
-       af.clear(), df = {}, bf.c.clear(), uf({
-         kind: "reset",
-         resume: !1
-       })
-     })), (0, Ef.f)((() => {
-       af.clear(), uf({
-         kind: "reset",
-         resume: !0
-       })
-     }))
-   },
-   54244: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       packetTapSource: () => zf
-     });
- ... (7 more removed lines; see GitHub link above)
+       _delete() {
+         return delete IE[this.app.options.appId], Promise.resolve()
+       }
+     }
+     let IE = {},
+       lE = [];
+     const yE = {};
+     let UE, kE, ME = "dataLayer",
+       JE = "gtag",
+       eE = !1;
```

#### 17. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L159-L177` → after: `L869-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L869-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/311.js#L869-L888) · [Before (L159-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/311.js#L159-L177)

```diff
-       const tf = ff.host(),
-         If = [],
-         bf = [NaN, NaN, NaN];
-       let Lf = Number.MAX_SAFE_INTEGER,
-         nf = !1;
-       if (null !== tf && void 0 !== tf && tf.isCoreRunning)
-         if (tf.api.readPosition(tf.api.localId, bf)) {
-           nf = tf.chunks.isLoaded(bf[0], bf[1], bf[2]);
-           const ff = tf.api.apiView;
-           Lf = Math.max(Math.abs(ef.y.localVel(ff, 0, 0)), Math.abs(ef.y.localVel(ff, 0, 1)), Math.abs(ef.y.localVel(ff, 0, 2))), nf || If.push("the player's chunk isn't stored")
-         } else If.push("the local player hasn't spawned");
-       else If.push("no game session");
-       const Ef = ff.header();
-       let sf = !0;
-       if (ff.rendererBound()) {
-         var Df, zf;
- ... (3 more removed lines; see GitHub link above)
+       if (eE) throw GE.create("already-initialized");
+       xx.dataLayerName && (ME = xx.dataLayerName), xx.gtagName && (JE = xx.gtagName)
+     }
+ 
+     function LE(xx, Ex, Hx) {
+       ! function() {
+         const xx = [];
+         if ((0, vx.O)() && xx.push("This is a browser extension environment."), (0, vx.m)() || xx.push("Cookies are not available."), xx.length > 0) {
+           const Ex = xx.map(((xx, Ex) => `(${Ex+1}) ${xx}`)).join(" "),
+             Hx = GE.create("invalid-analytics-context", {
+               errorInfo: Ex
+             });
+           SE.warn(Hx.message)
+         }
+       }();
+       const Kx = xx.options.appId;
+ ... (4 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L179-L190` → after: `L890-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L890-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/311.js#L890-L911) · [Before (L179-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/311.js#L179-L190)

```diff
-       const uf = nf ? 0 : 1;
-       return {
-         gameState: af.c.get("gameState"),
-         playerChunkReady: nf,
-         pendingChunks: uf,
-         pendingByQueue: {
-           playerChunk: uf
-         },
-         sceneReady: sf,
-         notReady: If,
-         playerPosition: bf,
-         playerSpeed: Lf
+       if (null != IE[Kx]) throw GE.create("already-exists", {
+         id: Kx
+       });
+       if (!eE) {
+         ! function(xx) {
+           let Ex = [];
+           Array.isArray(window[xx]) ? Ex = window[xx] : window[xx] = Ex
+         }(ME);
+         const {
+           wrappedGtag: xx,
+           gtagCore: Ex
+         } = function(xx, Ex, Hx, Kx, rx) {
+           let vx = function() {
+             for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
+             window[Kx].push(arguments)
+           };
+ ... (6 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L204-L273` → after: `L925-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L925-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/311.js#L925-L943) · [Before (L204-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/311.js#L204-L273)

```diff
-       const tf = () => {
-           const ff = (0, Ef.i)();
-           return null !== ff && void 0 !== ff && ff.isCoreRunning ? ff : null
-         },
-         If = [0, 0, 0];
-       return {
-         loadState: () => {
-           const If = sf({
-               host: Ef.i,
-               ...ff
-             }),
-             bf = tf(),
-             [Lf, nf, af] = If.playerPosition;
-           let df = 0;
-           if (bf && Number.isFinite(Lf) && Number.isFinite(nf) && Number.isFinite(af))
-             for (const [ff, tf, Ef] of Df) bf.chunks.isLoaded(Lf + ff * ef.I, nf + tf * ef.I, af + Ef * ef.I) || df++;
- ... (54 more removed lines; see GitHub link above)
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const Hx = (0, Kx.A)(xx, jE);
+       if (Hx.isInitialized()) {
+         const xx = Hx.getImmediate();
+         if ((0, vx.y)(Ex, Hx.getOptions())) return xx;
+         throw GE.create("already-initialized")
+       }
+       return Hx.initialize({
+         options: Ex
+       })
+     }
+     async function iE() {
+       if ((0, vx.O)()) return !1;
+       if (!(0, vx.m)()) return !1;
+       if (!(0, vx.W)()) return !1;
+       try {
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/312.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/312.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986)

#### 1. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L4-L44` → after: `L5-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/312.js#L5-L258) · [Before (L4-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/312.js#L4-L44)

```diff
-   42274: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       AchievementsMenuBody: () => lf,
-       AchievementsTabLabel: () => Jf,
-       AchievementsTabShown: () => kf,
-       default: () => Tf
-     });
-     If(40001);
-     var bf = If(77),
-       ef = If(440),
-       Lf = If(22),
-       nf = If(1379),
-       Ef = If(1799),
-       af = If(42280),
-       df = If(42309),
-       sf = If(42312),
- ... (25 more removed lines; see GitHub link above)
+     42051: (xx, Ex, Hx) => {
+         Hx.r(Ex), Hx.d(Ex, {
+           ActionCodeOperation: () => hx,
+           ActionCodeURL: () => NE,
+           AuthCredential: () => yE,
+           AuthErrorCodes: () => Sx,
+           EmailAuthCredential: () => LE,
+           EmailAuthProvider: () => sE,
+           FacebookAuthProvider: () => KH,
+           FactorId: () => fx,
+           GithubAuthProvider: () => vH,
+           GoogleAuthProvider: () => rH,
+           OAuthCredential: () => WE,
+           OAuthProvider: () => HH,
+           OperationType: () => px,
+           PhoneAuthCredential: () => zE,
+ ... (238 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L46-L100` → after: `L260-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L260-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/312.js#L260-L562) · [Before (L46-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/312.js#L46-L100)

```diff
-           children: zf > Uf ? `${Uf.toLocaleString(uf)}+` : zf.toLocaleString(uf)
-         })]
-       })
-     }
-     const rf = {
-       claim: async ff => {
-         if (!af.achievementClientState.claim(ff)) throw new Error("The claim request wasn't sent");
-         (0, of.g)()
-       },
-       claimAll: async () => {
-         if (!af.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
-         (0, of.g)()
-       }
-     };
- 
-     function Tf() {
- ... (39 more removed lines; see GitHub link above)
+           Sx = {
+             ADMIN_ONLY_OPERATION: "auth/admin-restricted-operation",
+             ARGUMENT_ERROR: "auth/argument-error",
+             APP_NOT_AUTHORIZED: "auth/app-not-authorized",
+             APP_NOT_INSTALLED: "auth/app-not-installed",
+             CAPTCHA_CHECK_FAILED: "auth/captcha-check-failed",
+             CODE_EXPIRED: "auth/code-expired",
+             CORDOVA_NOT_READY: "auth/cordova-not-ready",
+             CORS_UNSUPPORTED: "auth/cors-unsupported",
+             CREDENTIAL_ALREADY_IN_USE: "auth/credential-already-in-use",
+             CREDENTIAL_MISMATCH: "auth/custom-token-mismatch",
+             CREDENTIAL_TOO_OLD_LOGIN_AGAIN: "auth/requires-recent-login",
+             DEPENDENT_SDK_INIT_BEFORE_AUTH: "auth/dependent-sdk-initialized-before-auth",
+             DYNAMIC_LINK_NOT_ACTIVATED: "auth/dynamic-link-not-activated",
+             EMAIL_CHANGE_NEEDS_VERIFICATION: "auth/email-change-needs-verification",
+             EMAIL_EXISTS: "auth/email-already-in-use",
+ ... (287 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L103-L201` → after: `L850-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L850-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/312.js#L850-L4026) · [Before (L103-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/312.js#L103-L201)

```diff
-         })
-       })
-     }
- 
-     function kf(ff) {
-       let {
-         children: tf
-       } = ff;
-       const {
-         hidden: If
-       } = (0, df.f)(), {
-         openEverythingMenuName: nf
-       } = (0, Lf.m)(["openEverythingMenuName"]), Ef = !0 === If && nf === ef.w;
-       return (0, bf.useEffect)((() => {
-         Ef && Lf.c.set({
-           openEverythingMenuName: ef.r.SETTINGS
- ... (83 more removed lines; see GitHub link above)
+         }
+         class KE {
+           constructor(xx) {
+             var {
+               uid: Ex,
+               auth: Hx,
+               stsTokenManager: Kx
+             } = xx, rx = vx(xx, ["uid", "auth", "stsTokenManager"]);
+             this.providerId = "firebase", this.proactiveRefresh = new Nx(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = Ex, this.auth = Hx, this.stsTokenManager = Kx, this.accessToken = Kx.accessToken, this.displayName = rx.displayName || null, this.ema … [truncated]
+           }
+           async getIdToken(xx) {
+             const Ex = await zx(this, this.stsTokenManager.getToken(this.auth, xx));
+             return bx(Ex, this.auth, "internal-error"), this.accessToken !== Ex && (this.accessToken = Ex, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), Ex
+           }
+           getIdTokenResult(xx) {
+             return Ox(this, xx)
+ ... (3161 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/313.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/313.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333)

#### 1. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/313.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/313.js#L4)

```diff
-   42282: (ff, tf, If) => {
+   42067: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L7-L8` → after: `L80-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L80-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/313.js#L80-L143) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/313.js#L7-L8)

```diff
-       h: () => nf,
-       k: () => ef
+       db: () => oK,
+       dc: () => Ox,
+       dd: () => jx,
+       dg: () => mH,
+       eb: () => sE,
+       ed: () => Zx,
+       f: () => Bx,
+       fc: () => Xx,
+       fd: () => vH,
+       fe: () => SH,
+       ff: () => DH,
+       gc: () => vE,
+       hb: () => ix,
+       hd: () => BH,
+       hg: () => hH,
+       i: () => tx,
+ ... (48 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L10` → after: `L145-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L145-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/313.js#L145-L801) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/313.js#L10)

```diff
-     var bf = If(40063);
+     const Kx = -2147483648,
+       rx = 12,
+       vx = 12,
+       Bx = 4095,
+       ox = {
+         Lifeform: 1,
+         Throwable: 2,
+         Mesh: 3,
+         Audio: 4,
+         Item: 5
+       },
+       fx = {
+         Alive: 1,
+         Crouching: 2,
+         OnGround: 4,
+         InFluid: 8,
+ ... (641 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L12-L16` → after: `L803-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L803-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/313.js#L803-L857) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/313.js#L12-L16)

```diff
-     function ef(ff) {
-       const tf = new Map;
-       for (const bf of ff) {
-         var If;
-         if (bf) tf.set(bf.currency, (null !== (If = tf.get(bf.currency)) && void 0 !== If ? If : 0) + bf.amount)
+     function fH(xx, Ex, Hx, Kx, rx) {
+       var vx, Bx, ox, fx, cx, Tx, px, hx, Px, Zx, jx, Yx, Sx, dx, Gx, ux, ax, Rx, tx, Ax, bx, Qx, nx, wx, Dx;
+       switch (xx) {
+         case 32:
+           return 4 === Kx && (null === (vx = rx.tickEnd) || void 0 === vx || vx.call(rx, SE.zp(Ex, Hx)), !0);
+         case 33:
+           return 12 === Kx && (null === (Bx = rx.entitySpawned) || void 0 === Bx || Bx.call(rx, dE.serverId(Ex, Hx), dE.index(Ex, Hx), dE.kind(Ex, Hx)), !0);
+         case 34:
+           return 12 === Kx && (null === (ox = rx.entityDespawned) || void 0 === ox || ox.call(rx, dE.serverId(Ex, Hx), dE.index(Ex, Hx), dE.kind(Ex, Hx)), !0);
+         case 39:
+           return !(Kx < 20) && (null === (fx = rx.changeBlockFail) || void 0 === fx || fx.call(rx, GE.pos(Ex, Hx, 0), GE.pos(Ex, Hx, 1), GE.pos(Ex, Hx, 2), GE.actual(Ex, Hx), GE.dataLen(Ex, Hx), Hx + 20, Kx - 20), !0);
+         case 46:
+           return 0 === Kx && (null === (cx = rx.changeBlockFailEnd) || void 0 === cx || cx.call(rx), !0);
+         case 48:
+           return 20 === Kx && (null === (Tx = rx.inventoryEvent) || void 0 === Tx || Tx.call(rx, uE.what(Ex, Hx), uE.value(Ex, Hx), uE.pos(Ex, Hx, 0), uE.pos(Ex, Hx, 1), uE.pos(Ex, Hx, 2), uE.block(Ex, Hx)), !0);
+         case 49:
+ ... (39 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L28-L48` → after: `L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/313.js#L917) · [Before (L28-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/313.js#L28-L48)

```diff
-       let tf = 0;
-       for (const If of ff.achClaims) tf += If.achXp;
-       return {
-         keys: ff.achClaims.map((ff => {
-           let {
-             achKey: tf
-           } = ff;
-           return tf
-         })),
-         xp: tf,
-         rewards: ef(ff.achClaims.map((ff => {
-           let {
-             achReward: tf
-           } = ff;
-           return tf && {
-             currency: tf.achCurrency,
- ... (5 more removed lines; see GitHub link above)
+       return TH.buffer !== xx.buffer && (TH = new Uint8Array(xx.buffer)), TH
```

#### 6. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L51-L58` → after: `L920-L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L920-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/313.js#L920-L923) · [Before (L51-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/313.js#L51-L58)

```diff
-     function nf(ff, tf) {
-       const If = [ff.newLevel, tf.newLevel].filter((ff => null !== ff));
-       return {
-         keys: [...ff.keys, ...tf.keys],
-         xp: ff.xp + tf.xp,
-         rewards: ef([...ff.rewards, ...tf.rewards]),
-         newLevel: 0 === If.length ? null : Math.max(...If)
-       }
+     function hH(xx, Ex, Hx) {
+       const Kx = xx.Up(66, Ex, 4);
+       if (Kx < 0) return !1;
+       return xx.view.setUint8(Kx + 0, Hx), !0
```

#### 7. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L268-L351` → after: `L926-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L926-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/313.js#L926-L929) · [Before (L268-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/313.js#L268-L351)

```diff
-     function Xf(ff) {
-       let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lf.g;
-       const If = {
-           ...(0, nf.i)(),
-           unlocks: {
-             ...ff.unlocks
-           },
-           claims: {
-             ...ff.claims
-           },
-           counters: {
-             ...ff.counters
-           }
-         },
-         bf = (0, Ef.d)(tf, ff.releasedScopes),
-         ef = new zf(If, tf, void 0, bf),
- ... (68 more removed lines; see GitHub link above)
+     function PH(xx, Ex, Hx) {
+       const Kx = xx.Up(67, Ex, 4);
+       if (Kx < 0) return !1;
+       return xx.view.setUint32(Kx + 0, Hx, !0), !0
```

#### 8. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L353-L593` → after: `L931-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L931-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/313.js#L931-L935) · [Before (L353-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/313.js#L353-L593)

```diff
-     class wf {
-       constructor(ff) {
-         let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lf.g;
-         this.sender = ff, this.Ps = tf, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new Cf, this.backfills = new Cf, this.claimed = new Cf, this.announced = new Set, this.snapshot = this.buildSnapshot(Uf())
-       }
-       getSnapshot() {
-         return this.snapshot
-       }
-       subscribe(ff) {
-         return this.listeners.add(ff), () => {
-           this.listeners.delete(ff)
-         }
-       }
-       onUnlock(ff) {
-         return this.unlocks.subscribe(ff)
-       }
- ... (225 more removed lines; see GitHub link above)
+ 
+     function ZH(xx, Ex, Hx) {
+       const Kx = xx.Up(68, Ex, 4);
+       if (Kx < 0) return !1;
+       return xx.view.setUint8(Kx + 0, Hx), !0
```

#### 9. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L596-L647` → after: `L938-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L938-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/313.js#L938-L943) · [Before (L596-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/313.js#L596-L647)

```diff
-     function Jf(ff) {
-       const tf = (0, bf.j)();
-       for (const If in ff) tf[If] = ff[If];
-       return tf
-     }
-     const rf = new wf(new class {
-       constructor() {
-         this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, of.e.subscribe("connectedGameChanged", (() => {
-           (0, Xf.c)().websocketUrl !== this.queuedFor && this.dropQueued()
-         }))
-       }
-       send(ff) {
-         if (null === (0, Xf.c)().websocketUrl) return !1;
-         0 === this.queued.length && (this.queuedFor = (0, Xf.c)().websocketUrl), this.queued.push(ff);
-         try {
-           this.flush()
- ... (36 more removed lines; see GitHub link above)
+     function jH(xx, Ex, Hx, Kx) {
+       const rx = xx.Up(69, Ex, 4 + Kx.length);
+       if (rx < 0) return !1;
+       const vx = xx.view;
+       return vx.setUint8(rx + 0, Hx), pH(vx).set(Kx, vx.byteOffset + rx + 4), !0
+     }
```

#### 10. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L649-L650` → after: `L945-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L945-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/313.js#L945-L949) · [Before (L649-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/313.js#L649-L650)

```diff
-     function Ef(ff) {
-       return (0, ef.g)() || bf.e.includes(ff)
+     function YH(xx, Ex, Hx, Kx, rx) {
+       const vx = xx.Up(128, Ex, 4 + rx.length);
+       if (vx < 0) return !1;
+       const Bx = xx.view;
+       return Bx.setUint8(vx + 0, Hx), Bx.setUint16(vx + 2, Kx, !0), pH(Bx).set(rx, Bx.byteOffset + vx + 4), !0
```

#### 11. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L653-L655` → after: `L952-L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L952-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/313.js#L952-L955) · [Before (L653-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/313.js#L653-L655)

```diff
-     function af(ff, tf) {
-       let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
-       return (0, ef.g)() || (0, bf.c)(ff, tf, If)
+     function SH(xx, Ex, Hx) {
+       const Kx = xx.Up(131, Ex, 4);
+       if (Kx < 0) return !1;
+       return xx.view.setInt32(Kx + 0, Hx, !0), !0
```

#### 12. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L658-L659` → after: `L958-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L958-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/313.js#L958-L961) · [Before (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/313.js#L658-L659)

```diff
-     function df(ff, tf) {
-       return tf === nf.bb || (0, Lf.m)(tf) || ("all" === ff || ff.includes(tf)) && Ef(tf)
+     function dH(xx, Ex, Hx) {
+       const Kx = xx.Up(132, Ex, 4);
+       if (Kx < 0) return !1;
+       return xx.view.setUint32(Kx + 0, Hx, !0), !0
```

#### 13. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L682-L683` → after: `L964-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L964-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/313.js#L964-L967) · [Before (L682-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/313.js#L682-L683)

```diff
-     function af(ff) {
-       return (0, Ef.ab)(ff, Number.POSITIVE_INFINITY)
+     function GH(xx, Ex, Hx) {
+       const Kx = xx.Up(133, Ex, 4);
+       if (Kx < 0) return !1;
+       return xx.view.setUint32(Kx + 0, Hx, !0), !0
```

#### 14. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L686-L687` → after: `L970-L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L970-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/313.js#L970-L987) · [Before (L686-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/313.js#L686-L687)

```diff
-     function df(ff) {
-       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : af(ff)).reduce(((tf, If) => tf + (0, Ef.$)(ff.achievements[If])), 0)
+     function uH(xx, Ex, Hx) {
+       const Kx = xx.Up(144, Ex, 4);
+       if (Kx < 0) return !1;
+       return xx.view.setUint8(Kx + 0, Hx), !0
+     }
+ 
+     function aH(xx, Ex, Hx, Kx, rx) {
+       const vx = xx.Up(145, Ex, 12);
+       if (vx < 0) return !1;
+       const Bx = xx.view;
+       return Bx.setInt32(vx + 0, Hx, !0), Bx.setInt32(vx + 4, Kx, !0), Bx.setInt32(vx + 8, rx, !0), !0
+     }
+ 
+     function RH(xx, Ex, Hx, Kx) {
+       const rx = xx.Up(256, Ex, 4 + Kx.length);
+       if (rx < 0) return !1;
+ ... (2 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L691-L694` → after: `L991-L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L991-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/313.js#L991-L993) · [Before (L691-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/313.js#L691-L694)

```diff
-       return af(ff).filter((bf => {
-         const ef = ff.achievements[bf].progress;
-         return (null === ef || void 0 === ef ? void 0 : ef.counter) === tf && ef.target > If
-       }))
+       const Kx = xx.Up(258, Ex, 4);
+       if (Kx < 0) return !1;
+       return xx.view.setUint8(Kx + 0, Hx), !0
```

#### 16. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L697-L704` → after: `L996-L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L996-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/313.js#L996-L1038) · [Before (L697-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/313.js#L697-L704)

```diff
-     function Df(ff) {
-       const tf = tf => (0, ef.f)(ff.scope, tf),
-         If = tf => (0, ef.f)(ff.scope, tf, "counter");
-       return Object.keys(ff.achievements).every(tf) && Object.keys(ff.counters).every(If) ? ff : {
-         ...ff,
-         achievements: (0, bf.n)(ff.achievements, tf),
-         counters: (0, bf.n)(ff.counters, If)
-       }
+     function AH(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx) {
+       const cx = xx.Up(320, Ex, 48 + fx.length);
+       if (cx < 0) return !1;
+       const Tx = xx.view;
+       Tx.setUint32(cx + 0, Hx, !0), Tx.setUint16(cx + 4, Kx, !0), Tx.setUint16(cx + 6, rx, !0), Tx.setUint32(cx + 8, vx, !0);
+       for (let px = 0; px < 3; px++) Tx.setFloat64(cx + 12 + 8 * px, Bx[px], !0);
+       for (let px = 0; px < 3; px++) Tx.setFloat32(cx + 36 + 4 * px, ox[px], !0);
+       return pH(Tx).set(fx, Tx.byteOffset + cx + 48), !0
+     }
+ 
+     function bH(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx) {
+       const cx = xx.Up(321, Ex, 48 + fx.length);
+       if (cx < 0) return !1;
+       const Tx = xx.view;
+       Tx.setUint32(cx + 0, Hx, !0), Tx.setInt32(cx + 4, Kx, !0), Tx.setUint16(cx + 8, rx, !0), Tx.setUint16(cx + 10, vx, !0);
+       for (let px = 0; px < 3; px++) Tx.setFloat64(cx + 12 + 8 * px, Bx[px], !0);
+ ... (27 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L774-L778` → after: `L1042-L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1042-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/313.js#L1042-L1080) · [Before (L774-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/313.js#L774-L778)

```diff
-       var If, Lf;
-       const nf = (0, bf.o)(tf),
-         Ef = nf && ff.getAchievementSet(nf.scope),
-         af = null === (If = ff.getDefinition(tf)) || void 0 === If || null === (Lf = If.progress) || void 0 === Lf ? void 0 : Lf.counter;
-       return Ef && void 0 !== af ? (0, ef.Y)(Ef, af).map((ff => (0, bf.i)(Ef.scope, ff))) : []
+       return !(xx.Up(325, Ex, 0) < 0)
+     }
+ 
+     function FH(xx, Ex, Hx, Kx, rx, vx) {
+       const Bx = xx.Up(384, Ex, 16);
+       if (Bx < 0) return !1;
+       const ox = xx.view;
+       return ox.setUint32(Bx + 0, Hx, !0), ox.setUint32(Bx + 4, Kx, !0), ox.setFloat32(Bx + 8, rx, !0), ox.setFloat32(Bx + 12, vx, !0), !0
+     }
+ 
+     function XH(xx, Ex, Hx, Kx, rx, vx, Bx) {
+       const ox = xx.Up(385, Ex, 36 + Bx.length);
+       if (ox < 0) return !1;
+       const fx = xx.view;
+       fx.setUint32(ox + 0, Hx, !0), fx.setUint32(ox + 4, Kx, !0);
+       for (let cx = 0; cx < 3; cx++) fx.setFloat64(ox + 8 + 8 * cx, rx[cx], !0);
+ ... (23 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L782-L783` → after: `L1084-L1107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1084-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/313.js#L1084-L1107) · [Before (L782-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/313.js#L782-L783)

```diff
-       const bf = ff.indexOf(tf);
-       return bf >= 0 && bf < ff.indexOf(If) ? If : tf
+       const Kx = xx.Up(388, Ex, 4);
+       if (Kx < 0) return !1;
+       return xx.view.setUint32(Kx + 0, Hx, !0), !0
+     }
+ 
+     function IH(xx, Ex, Hx, Kx) {
+       const rx = xx.Up(389, Ex, 8);
+       if (rx < 0) return !1;
+       const vx = xx.view;
+       return vx.setInt32(rx + 0, Hx, !0), vx.setFloat32(rx + 4, Kx, !0), !0
+     }
+ 
+     function lH(xx, Ex, Hx, Kx) {
+       const rx = xx.Up(390, Ex, 8);
+       if (rx < 0) return !1;
+       const vx = xx.view;
+ ... (8 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L787-L789` → after: `L1111-L1409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1111-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/313.js#L1111-L1409) · [Before (L787-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/313.js#L787-L789)

```diff
-       const bf = Lf(ff, tf),
-         ef = If.map((ff => nf(bf, ff, tf)));
-       return [...new Set(ef)]
+       const Kx = xx.Up(392, Ex, 4);
+       if (Kx < 0) return !1;
+       return xx.view.setUint32(Kx + 0, Hx, !0), !0
+     }
+ 
+     function kH(xx, Ex, Hx, Kx, rx) {
+       const vx = xx.Up(393, Ex, 12);
+       if (vx < 0) return !1;
+       const Bx = xx.view;
+       return Bx.setUint32(vx + 0, Hx, !0), Bx.setUint16(vx + 4, Kx, !0), Bx.setFloat32(vx + 8, rx, !0), !0
+     }
+ 
+     function MH(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx, cx, Tx, px) {
+       const hx = xx.Up(394, Ex, 56 + px.length);
+       if (hx < 0) return !1;
+       const Px = xx.view;
+ ... (283 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/314.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/314.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65)

#### 1. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/314.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/314.js#L4)

```diff
-   42312: (ff, tf, If) => {
+   42103: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/314.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/314.js#L6)

```diff
-       c: () => Kt
+       b: () => fx,
+       f: () => ox,
+       h: () => Bx
```

#### 3. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L8-L79` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/314.js#L10-L16) · [Before (L8-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/314.js#L8-L79)

```diff
-     var bf = If(77),
-       ef = If(1293),
-       Lf = If.n(ef),
-       nf = If(40044),
-       Ef = If(1379),
-       af = If(1686),
-       df = If(6326),
-       sf = If(42319),
-       Df = If(40014),
-       zf = If(40035),
-       uf = If(1474);
- 
-     function Xf(ff) {
-       let {
-         badge: tf,
-         rarities: If,
- ... (56 more removed lines; see GitHub link above)
+     var Kx = Hx(42108),
+       rx = Hx(7155),
+       vx = Hx(42110);
+ 
+     function Bx(xx) {
+       return xx.payloadKind === rx.tc.Msgpack ? (0, Kx.b)(xx.payload) : void 0
+     }
```

#### 4. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L82-L198` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/314.js#L19) · [Before (L82-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/314.js#L82-L198)

```diff
-       return null !== tf && ff.achName.toLowerCase() === tf.toLowerCase()
-     }
-     var kf = If(4994),
-       Kf = If(4475),
-       lf = If(1299),
-       Bf = If(1990),
-       Qf = If(42342);
- 
-     function Yf(ff) {
-       let {
-         friends: tf,
-         achievementKey: If,
-         companion: ef
-       } = ff;
-       const {
-         t: nf,
- ... (101 more removed lines; see GitHub link above)
+       if (Ex.payloadKind === rx.tc.Bytes || Ex.payloadKind === rx.tc.MsgpackBin) return (0, vx.d)(xx, Ex.payload)
```

#### 5. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L202-L212` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/314.js#L23) · [Before (L202-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/314.js#L202-L212)

```diff
-       return {
-         isError: !1,
-         name: ff.achName,
-         urlId: ff.achUrlId,
-         ranks: [],
-         cosmetics: {},
-         nameColour: Jf.d,
-         location: {
-           status: "offline"
-         }
-       }
+       return null !== xx && "object" === typeof xx
```

#### 6. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L214-L678` → after: `L25-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L25-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/314.js#L25-L40) · [Before (L214-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/314.js#L214-L678)

```diff
-     var jf = If(42346),
-       Rf = If(42352),
-       Pf = If(42354),
-       yf = If(42358);
- 
-     function mf(ff) {
-       let {
-         badge: tf,
-         snapshot: If,
-         context: ef,
-         shownKey: nf,
-         onShowTier: Xf,
-         onClose: Cf,
-         nowMs: Jf
-       } = ff;
-       const {
- ... (449 more removed lines; see GitHub link above)
+   },
+   42115: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => px,
+       d: () => hx,
+       f: () => Px,
+       g: () => Tx,
+       j: () => Yx
+     });
+     var Kx = Hx(7155),
+       rx = Hx(40052);
+     const vx = new Map,
+       Bx = new Set,
+       ox = new Set;
+     let fx = 0,
+       cx = 0;
```

#### 7. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L681-L683` → after: `L43-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/314.js#L43-L45) · [Before (L681-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/314.js#L681-L683)

```diff
-       return {
-         state: ff,
-         effect: tf
+       let Hx = vx.get(xx);
+       return Hx || (Hx = new Set, vx.set(xx, Hx)), Hx.add(Ex), () => {
+         Hx.delete(Ex)
```

#### 8. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L688-L692` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/314.js#L54-L56) · [Before (L688-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/314.js#L688-L692)

```diff
-       return ct(Et, "dragging" === ff.phase ? {
-         type: "cancel"
-       } : "pending" === ff.phase ? {
-         type: "release"
-       } : dt)
+       return Bx.add(xx), () => {
+         Bx.delete(xx)
+       }
```

#### 9. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L695-L696` → after: `L59-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L59-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/314.js#L59-L62) · [Before (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/314.js#L695-L696)

```diff
-     function Dt(ff, tf, If) {
-       return Math.hypot(tf - ff.startX, If - ff.startY) > tt
+     function Px(xx) {
+       return ox.add(xx), () => {
+         ox.delete(xx)
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L700` → after: `L67-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L67-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/314.js#L67-L91) · [Before (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/314.js#L700)

```diff
-       return String(ff)
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bx;
+       for (const Kx of Ex) try {
+         Kx()
+       } catch (Hx) {
+         xx ? (0, rx.k)(Hx, Zx) : console.error(Zx, Hx)
+       }
+     }
+     const Yx = {
+       fire: function(xx) {
+         if ("connection" === xx.type) {
+           const Ex = xx.phase === Kx.G.Activated && xx.conn !== fx && xx.conn > cx,
+             Hx = (xx.phase === Kx.G.Left || xx.phase === Kx.G.Closed) && xx.conn === fx;
+           return void(Ex || Hx ? (fx = Ex ? xx.conn : 0, jx(!0)) : xx.phase === Kx.G.Resumed && 0 !== fx && xx.conn > cx && (fx = xx.conn, jx(!0, ox)))
+         }
+         const Ex = vx.get(xx.TT);
+         if (Ex && xx.conn === fx && 0 !== fx)
+ ... (9 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L702-L704` → after: `L93-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L93-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/314.js#L93-L99) · [Before (L702-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/314.js#L702-L704)

```diff
-     var ut = If(11398);
-     const Xt = 600,
-       ot = 150;
+   },
+   42108: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => rx,
+       f: () => Tx
+     });
+     const Kx = new TextDecoder;
```

#### 12. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L706-L813` → after: `L101-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L101-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/314.js#L101-L256) · [Before (L706-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/314.js#L706-L813)

```diff
-     function Ct(ff, tf) {
-       var If, bf, ef;
-       return "off" === (ef = null === (If = document.elementFromPoint(ff, tf)) || void 0 === If || null === (bf = If.closest(`[${nt}]`)) || void 0 === bf ? void 0 : bf.getAttribute(nt)) || "row" === ef ? ef : null !== ef && void 0 !== ef && /^\d+$/.test(ef) ? Number(ef) : null
-     }
- 
-     function wt(ff) {
-       const tf = new AbortController;
-       window.addEventListener("click", (If => {
-         If.target instanceof Node && ff.contains(If.target) && (If.preventDefault(), If.stopPropagation()), tf.abort()
-       }), {
-         capture: !0,
-         signal: tf.signal
-       }), setTimeout((() => {
-         tf.abort()
-       }), Xt)
-     }
- ... (92 more removed lines; see GitHub link above)
+     function rx(xx) {
+       const Ex = new vx(xx),
+         Hx = Ex.value();
+       if (Ex.at !== xx.length) throw new Error(`msgpack: ${xx.length-Ex.at} bytes after the value`);
+       return Hx
+     }
+     class vx {
+       constructor(xx) {
+         this.bytes = xx, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(xx.buffer, xx.byteOffset, xx.byteLength)
+       }
+       value() {
+         const xx = this.u8();
+         if (xx <= 127) return xx;
+         if (xx >= 224) return xx - 256;
+         if (xx >= 128 && xx <= 143) return this.map(15 & xx);
+         if (xx >= 144 && xx <= 159) return this.array(15 & xx);
+ ... (140 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L820-L864` → after: `L259-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L259-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/314.js#L259-L304) · [Before (L820-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/314.js#L820-L864)

```diff
-         },
-         Of = ff => {
-           const tf = function(ff, tf) {
-             switch (tf.type) {
-               case "press": {
-                 if ("idle" !== ff.phase) return ct(ff, dt);
-                 const {
-                   pointerId: If,
-                   x: bf,
-                   y: ef
-                 } = tf;
-                 return ct({
-                   phase: "pending",
-                   pointerId: If,
-                   startX: bf,
-                   startY: ef,
- ... (29 more removed lines; see GitHub link above)
+           throw new Error(`msgpack: ext type ${Ex} of ${xx} bytes`)
+         }
+       }
+     }
+     const Bx = new TextEncoder,
+       ox = -(2n ** 63n),
+       fx = 2n ** 63n - 1n,
+       cx = 2n ** 64n - 1n;
+ 
+     function Tx(xx) {
+       const Ex = new px;
+       return Ex.value(xx, 0), Ex.bytes()
+     }
+     class px {
+       constructor() {
+         this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
+ ... (30 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L891-L997` → after: `L307-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L307-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/314.js#L307-L387) · [Before (L891-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/314.js#L891-L997)

```diff
-           }(af, ff);
-           af = tf.state, Tf(tf.effect)
-         },
-         {
-           signal: kf
-         } = of;
-       return window.addEventListener("pointerdown", (ff => {
-         Of({
-           type: "pointerDown",
-           pointerId: ff.pointerId
-         })
-       }), {
-         capture: !0,
-         signal: kf
-       }), window.addEventListener("pointermove", (ff => {
-         Of({
- ... (91 more removed lines; see GitHub link above)
+             return;
+           default:
+             throw new Error("msgpack: can't encode a " + typeof xx)
+         }
+       }
+       number(xx) {
+         Number.isInteger(xx) && xx >= -2147483648 && xx <= 4294967295 ? xx >= 0 ? xx < 128 ? this.u8(xx) : xx < 256 ? (this.u8(204), this.u8(xx)) : xx < 65536 ? (this.u8(205), this.u16(xx)) : (this.u8(206), this.u32(xx)) : xx >= -32 ? this.u8(xx + 256) : xx >= -128 ? (this.u8(208 … [truncated]
+       }
+       bigint(xx) {
+         const Ex = xx >= ox && xx <= fx;
+         if (!Ex && (xx < 0n || xx > cx)) throw new Error("msgpack: a BigInt past 64 bits");
+         this.u8(Ex ? 211 : 207), this.room(8), Ex ? this.view.setBigInt64(this.at, xx, !1) : this.view.setBigUint64(this.at, xx, !1), this.at += 8
+       }
+       string(xx) {
+         const Ex = Bx.encode(xx);
+         this.head(Ex.length, 217, 160, 218, 219), this.room(Ex.length), this.buf.set(Ex, this.at), this.at += Ex.length
+ ... (65 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L999-L1019` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/314.js#L389) · [Before (L999-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/314.js#L999-L1019)

```diff
-         }), [ff]);
-         const Ef = (0, bf.useCallback)((ff => {
-             var tf;
-             null !== (tf = ef.current) && void 0 !== tf && tf.dragging() && ff.cancelable && ff.preventDefault()
-           }), []),
-           af = (0, bf.useCallback)((ff => {
-             null === ff || void 0 === ff || ff.addEventListener("touchmove", Ef, {
-               passive: !1
-             })
-           }), [Ef]);
-         return {
-           press: (tf, bf, Lf) => {
-             if (!tf.isPrimary || null !== ef.current) return;
-             if (nf.current.swiped && performance.now() - nf.current.lastScrollAt < ot) return;
-             const af = Ut(tf, bf, Lf, ff.current, Ef, (() => If.current), (() => {
-               ef.current === af && (ef.current = null)
- ... (5 more removed lines; see GitHub link above)
+           return xx
```

#### 16. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1021-L1058` → after: `L391-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L391-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/314.js#L391-L409) · [Before (L1021-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/314.js#L1021-L1058)

```diff
-       }(If, {
-         pickUp: Lf,
-         over: (tf, If) => {
-           Ef(null !== If && null !== Hf(ff, tf, If) ? If : null)
-         },
-         drop: (If, bf) => {
-           const ef = null === bf ? null : Hf(ff, If, bf);
-           Df(), null !== ef && (null === tf || void 0 === tf || tf(ef))
-         },
-         cancel: Df
-       }), uf = ff.join("\n"), {
-         cancel: Xf
-       } = zf;
-       (0, bf.useEffect)((() => {
-         Xf(), clearTimeout(sf.current), Lf(null), Ef(null)
-       }), [uf, Xf]);
- ... (22 more removed lines; see GitHub link above)
+         return rx.decode(this.buf.subarray(Ex, Hx))
+       }
+       bytes() {
+         return this.fixed(this.size())
+       }
+       fixed(xx) {
+         const Ex = this.take(xx);
+         return this.buf.slice(Ex, Ex + xx)
+       }
+       index(xx) {
+         const Ex = this.long();
+         if (!(Ex >= 0 && Ex < xx)) throw new RangeError(`avro: index ${Ex} of ${xx}`);
+         return Ex
+       }
+       np(xx) {
+         const Ex = [];
+ ... (3 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1060-L1098` → after: `L411-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L411-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/314.js#L411-L418) · [Before (L1060-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/314.js#L1060-L1098)

```diff
-       }), wf = ff => ({
-         ref: zf.scrollBlocker,
-         draggable: af,
-         onPointerDown: tf => {
-           df("mouse" === tf.pointerType), "mouse" !== tf.pointerType && zf.press(tf.nativeEvent, tf.currentTarget, ff)
-         },
-         onDragStart: tf => {
-           ! function(ff) {
-             ff.dataTransfer.effectAllowed = "move", ff.dataTransfer.setData("text/plain", "")
-           }(tf), clearTimeout(sf.current), sf.current = setTimeout((() => {
-             Lf(ff)
-           }))
-         },
-         onDragEnd: Df
-       });
-       return {
- ... (23 more removed lines; see GitHub link above)
+         return Ex
+       }
+       map(xx) {
+         const Ex = {};
+         for (let Hx = this.long(); 0 !== Hx; Hx = this.long()) {
+           Hx = this.block(Hx);
+           for (let Kx = 0; Kx < Hx; Kx++) {
+             Ex[this.str()] = xx(this)
```

#### 18. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1100-L1101` → after: `L420-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L420-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/314.js#L420-L447) · [Before (L1100-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/314.js#L1100-L1101)

```diff
-         },
-         off: () => null === tf ? {} : Cf("off")
+         }
+         return Ex
+       }
+       end() {
+         if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
+       }
+       block(xx) {
+         let Ex = xx;
+         if (Ex < 0 && (Ex = -Ex, this.long()), Ex > this.buf.length - this.at) throw new RangeError(`avro: block of ${Ex} items in ${this.buf.length-this.at} bytes`);
+         return Ex
+       }
+       floats() {
+         return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
+       }
+       size() {
+         const xx = this.long();
+ ... (12 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1109-L1361` → after: `L452-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L452-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/314.js#L452-L454) · [Before (L1109-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/314.js#L1109-L1361)

```diff
-       return tf.offsetHeight + (parseFloat(getComputedStyle(ff).rowGap) || 0)
-     }
- 
-     function Kt(ff) {
-       let {
-         snapshot: tf,
-         context: If,
-         openOnKey: ef = null
-       } = ff;
-       const {
-         t: of,
-         selectedLanguage: Cf
-       } = (0, Ef.B)(), [wf, Uf] = (0, bf.useState)(null), Jf = (0, bf.useRef)(new Map), rf = (0, bf.useRef)(null), Tf = (0, bf.useRef)(null), Of = (0, bf.useRef)(null), kf = (0, bf.useRef)(null), Kf = (0, bf.useRef)(null), lf = (0, jf.s)(tf.shown.sets), Bf = (0, bf.useMemo)((() = … [truncated]
-         const [If, ef] = (0, bf.useState)(null), Lf = tf && !1 !== If, {
-           cabinet: nf,
-           column: Ef,
- ... (237 more removed lines; see GitHub link above)
+       const Hx = new vx(Ex),
+         rx = (0, Kx.jb)(xx, Hx);
+       return Hx.end(), rx
```

#### 20. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1364` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/314.js#L457) · [Before (L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/314.js#L1364)

```diff
-   42332: (ff, tf, If) => {
+   42100: (xx, Ex, Hx) => {
```

#### 21. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1368` → after: `L474-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L474-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/314.js#L474-L484) · [Before (L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/314.js#L1368)

```diff
-       g: () => df
+       fb: () => jx,
+       i: () => dx,
+       ib: () => fx,
+       jb: () => wx,
+       m: () => tx,
+       o: () => Kx,
+       r: () => vx,
+       s: () => ux,
+       u: () => hx,
+       x: () => cx,
+       z: () => Bx
```

#### 22. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1370-L1375` → after: `L486-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L486-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/314.js#L486-L682) · [Before (L1370-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/314.js#L1370-L1375)

```diff
-     var bf = If(77),
-       ef = If(1379),
-       Lf = If(1768),
-       nf = If(42319),
-       Ef = If(40035),
-       af = If(1474);
+     const Kx = 2,
+       rx = 12,
+       vx = 27,
+       Bx = 40,
+       ox = 52,
+       fx = 59,
+       cx = 63,
+       Tx = 83,
+       px = 84,
+       hx = 89,
+       Px = 91,
+       Zx = 93,
+       jx = 94,
+       Yx = 95,
+       Sx = 97,
+       dx = 101,
+ ... (181 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1380-L1388` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/314.js#L686) · [Before (L1380-L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/314.js#L1380-L1388)

```diff
-         claiming: tf === ff,
-         failed: ef === ff,
-         send: tf => {
-           If(ff), Lf(null), tf().catch((tf => {
-             console.warn("Couldn't claim achievements", tf), Lf(ff)
-           })).finally((() => {
-             If((tf => tf === ff ? null : tf))
-           }))
-         }
+         entityName: xx.str()
```

#### 24. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1393-L1453` → after: `L691-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/314.js#L691-L692) · [Before (L1393-L1453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/314.js#L1393-L1453)

```diff
-       let {
-         badge: tf,
-         claims: If,
-         className: bf,
-         failedClassName: sf
-       } = ff;
-       const {
-         t: Df,
-         selectedLanguage: zf
-       } = (0, ef.B)(), uf = df(tf.key), Xf = (0, nf.o)(tf);
-       return Xf ? Xf.here ? (0, af.jsxs)(af.Fragment, {
-         children: [(0, af.jsx)(Lf.q, {
-           className: bf,
-           disabled: uf.claiming,
-           onClick: () => {
-             uf.send((() => If.claim(Xf.keys)))
- ... (45 more removed lines; see GitHub link above)
+       const Ex = xx.index(4);
+       return 0 === Ex ? xx.str() : 1 === Ex ? xx.long() : 2 === Ex ? xx.bool() : Dx(xx)
```

#### 25. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1471-L1575` → after: `L695-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L695-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/314.js#L695-L698) · [Before (L1471-L1575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/314.js#L1471-L1575)

```diff
-     function Df() {
-       const {
-         t: ff
-       } = (0, Lf.B)();
-       return (0, sf.jsx)("span", {
-         className: "AchievementUnverifiedBadge",
-         title: ff("achievements:unverifiedHint"),
-         children: ff("achievements:unverified")
-       })
-     }
- 
-     function zf(ff) {
-       let {
-         snapshot: tf
-       } = ff;
-       const {
- ... (89 more removed lines; see GitHub link above)
+     function Xx(xx) {
+       return 0 === xx.index(2) ? null : function(xx) {
+         return xx.map(Fx)
+       }(xx)
```

#### 26. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1577-L1636` → after: `L700-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L700-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/314.js#L700-L705) · [Before (L1577-L1636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/314.js#L1577-L1636)

```diff
-   },
-   42387: (ff, tf, If) => {
-     If.d(tf, {
-       c: () => sf
-     });
-     var bf = If(1293),
-       ef = If.n(bf),
-       Lf = If(40063),
-       nf = If(1379),
-       Ef = If(1686),
-       af = If(40035),
-       df = If(1474);
- 
-     function sf(ff) {
-       let {
-         level: tf,
- ... (44 more removed lines; see GitHub link above)
+ 
+     function qx(xx) {
+       return {
+         translationKey: xx.str(),
+         params: Xx(xx)
+       }
```

#### 27. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1638-L1666` → after: `L707-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L707-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/314.js#L707-L717) · [Before (L1638-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/314.js#L1638-L1666)

```diff
-   },
-   42402: (ff, tf, If) => {
-     If.d(tf, {
-       e: () => af
-     });
-     const bf = 64;
-     var ef = If(1827),
-       Lf = If(1303),
-       nf = If(4820),
-       Ef = If(40050);
-     async function af(ff) {
-       const tf = await Lf.userContextManager.getCurrentUserContext(),
-         If = [];
-       try {
-         for (let Lf = 0; Lf < ff.length; Lf += bf) {
-           const Ef = {
- ... (13 more removed lines; see GitHub link above)
+ 
+     function gx(xx) {
+       return 0 === xx.index(2) ? null : xx.str()
+     }
+ 
+     function Vx(xx) {
+       return 0 === xx.index(2) ? null : function(xx) {
+         return {
+           color: gx(xx),
+           colour: gx(xx),
+           fontSize: gx(xx)
```

#### 28. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1668-L1669` → after: `L719-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L719-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/314.js#L719-L725) · [Before (L1668-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/314.js#L1668-L1669)

```diff
-       } finally {
-         (0, Ef.g)()
+       }(xx)
+     }
+ 
+     function Ix(xx) {
+       return {
+         icon: xx.str(),
+         style: Vx(xx)
```

#### 29. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1687-L1688` → after: `L730-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L730-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/314.js#L730-L737) · [Before (L1687-L1688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/314.js#L1687-L1688)

```diff
-       Ef = ff;
-       for (const tf of af) tf()
+       const Ex = xx.index(3);
+       return 0 === Ex ? {
+         string: xx.str()
+       } : 1 === Ex ? {
+         styledEntityName: Dx(xx)
+       } : {
+         styledTranslatedText: qx(xx)
+       }
```

#### 30. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1691-L1698` → after: `L740-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L740-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/314.js#L740-L757) · [Before (L1691-L1698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/314.js#L1691-L1698)

```diff
-     function sf() {
-       const [ff, tf] = (0, bf.useState)(Ef > 0);
-       return (0, bf.useEffect)((() => {
-         const ff = () => {
-           tf(Ef > 0)
-         };
-         return ff(), af.add(ff), () => {
-           af.delete(ff)
+     function yx(xx) {
+       const Ex = xx.index(3);
+       return 0 === Ex ? null : 1 === Ex ? xx.str() : xx.long()
+     }
+ 
+     function Ux(xx) {
+       return 0 === xx.index(2) ? null : xx.float()
+     }
+ 
+     function kx(xx) {
+       return 0 === xx.index(2) ? null : function(xx) {
+         return {
+           color: gx(xx),
+           colour: gx(xx),
+           fontWeight: yx(xx),
+           fontStyle: gx(xx),
+ ... (2 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1700-L1713` → after: `L759-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L759-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/314.js#L759-L766) · [Before (L1700-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/314.js#L1700-L1713)

```diff
-       }), []), ff
-     }
-     async function Df(ff) {
-       df(Ef + 1);
-       try {
-         const tf = {
-             achKeys: [...ff]
-           },
-           If = await ef.d.makeSocialApiRequest("/social/set-achievement-showcase", await Lf.userContextManager.getCurrentUserContext(), tf, {
-             retries: 0
-           });
-         return (0, nf.g)(), If.achShowcase
-       } finally {
-         df(Ef - 1)
+       }(xx)
+     }
+ 
+     function Mx(xx) {
+       return {
+         str: lx(xx),
+         style: kx(xx),
+         clickableUrl: gx(xx)
```

#### 32. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1724-L1728` → after: `L770-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L770-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/314.js#L770-L789) · [Before (L1724-L1728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/314.js#L1724-L1728)

```diff
-     function ef(ff, tf) {
-       let If = 0;
-       for (const Lf in ff.unlocks) {
-         var ef;
-         (null === (ef = (0, bf.o)(Lf)) || void 0 === ef ? void 0 : ef.scope) === tf && If++
+     function Jx(xx) {
+       return xx.str()
+     }
+ 
+     function ex(xx) {
+       return xx.np(Jx)
+     }
+ 
+     function mx(xx) {
+       return 0 === xx.index(2) ? null : ex(xx)
+     }
+ 
+     function Lx(xx) {
+       return {
+         type: xx.str(),
+         progress: xx.float(),
+ ... (4 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1734-L1775` → after: `L794-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L794-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/314.js#L794-L798) · [Before (L1734-L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/314.js#L1734-L1775)

```diff
-       const {
-         creatorSet: tf
-       } = ff, If = [];
-       if (tf) {
-         const {
-           scope: Lf,
-           name: nf
-         } = tf.game, Ef = tf.achievements.map((tf => {
-           const If = (0, bf.i)(Lf, tf.id),
-             ef = Object.hasOwn(ff.unlocks, If) ? ff.unlocks[If] : null,
-             nf = Object.hasOwn(ff.counters, If) ? ff.counters[If] : 0;
-           return {
-             key: If,
-             scope: Lf,
-             id: tf.id,
-             title: tf.title,
- ... (26 more removed lines; see GitHub link above)
+       return {
+         type: xx.str(),
+         action: xx.str(),
+         style: kx(xx)
+       }
```

#### 34. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1778-L1785` → after: `L801-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L801-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/314.js#L801-L817) · [Before (L1778-L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/314.js#L1778-L1785)

```diff
-     function nf(ff, tf) {
-       const If = (0, bf.o)(tf);
-       if (!If || !(0, bf.m)(If.scope)) return null;
-       const [ef] = Lf(ff), nf = null !== ef && void 0 !== ef && ef.current && ef.scope === If.scope ? ef.achievements.find((ff => ff.key === tf)) : void 0;
-       return nf ? {
-         ...nf,
-         gameName: ef.name
-       } : null
+     function Wx(xx) {
+       const Ex = xx.index(7);
+       return 0 === Ex ? {
+         string: xx.str()
+       } : 1 === Ex ? {
+         entityName: Dx(xx)
+       } : 2 === Ex ? {
+         translatedText: qx(xx)
+       } : 3 === Ex ? {
+         styledIcon: Ix(xx)
+       } : 4 === Ex ? {
+         Rx: Mx(xx)
+       } : 5 === Ex ? {
+         styledProgressBar: Lx(xx)
+       } : {
+         styledKeyBinding: Ox(xx)
+ ... (1 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1799-L1827` → after: `L820-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L820-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/314.js#L820-L821) · [Before (L1799-L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/314.js#L1799-L1827)

```diff
-     function af() {
-       const {
-         userContext: ff,
-         isUserContextUpdating: tf
-       } = (0, Lf.c)(), [If, af] = (0, bf.useState)(null);
-       return (0, bf.useEffect)((() => {
-         if (tf) return;
-         let If = !0;
-         return af(null),
-           function(ff, tf) {
-             var If;
-             if ((null === (If = Ef) || void 0 === If ? void 0 : If.userContext) === ff && tf - Ef.requestedAtMs < nf) return Ef.response;
-             const bf = ef.d.makeSocialApiRequest("/social/get-friends-achievements", ff, {}),
-               Lf = {
-                 userContext: ff,
-                 response: bf,
- ... (13 more removed lines; see GitHub link above)
+     function ix(xx) {
+       return xx.np(Wx)
```

#### 36. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1829` → after: `L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/314.js#L823) · [Before (L1829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/314.js#L1829)

```diff
-     let df = null;
+     const zx = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];
```

#### 37. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1831-L1836` → after: `L825-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L825-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/314.js#L825-L826) · [Before (L1831-L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/314.js#L1831-L1836)

```diff
-     function sf(ff, tf) {
-       if (df) return df(tf);
-       const If = {
-         achKey: tf
-       };
-       return ef.d.makeSocialApiRequest("/social/get-achievement-friends", ff, If).then((ff => ff.achFriends))
+     function Nx(xx) {
+       return zx[xx.index(5)]
```

#### 38. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1859-L1905` → after: `L829-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L829-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/314.js#L829-L843) · [Before (L1859-L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/314.js#L1859-L1905)

```diff
-     function Df(ff, tf) {
-       const [If, nf] = (0, bf.useState)(null), Ef = (0, bf.useRef)(ff);
-       (0, bf.useEffect)((() => {
-         Ef.current = ff
-       }), [ff]);
-       const df = (0, bf.useMemo)((() => {
-         var tf;
-         if (null === ff || void 0 === ff || !ff.achView || !ff.achAll) return null;
-         const bf = (null === If || void 0 === If ? void 0 : If.over) === ff ? If : null,
-           nf = null === (tf = ff.achOwnClaimable) || void 0 === tf ? void 0 : tf.filter((ff => !(null !== bf && void 0 !== bf && bf.claimed.includes(ff))));
-         let Ef;
-         if (nf && ff.achOwnAll) Ef = function(ff, tf, If) {
-           var bf;
-           const ef = {
-             ...tf.achClaims
-           };
- ... (31 more removed lines; see GitHub link above)
+     function Cx(xx) {
+       return 0 === xx.index(2) ? null : xx.double()
+     }
+ 
+     function sx(xx) {
+       return 0 === xx.index(2) ? null : function(xx) {
+         return {
+           xv: Cx(xx),
+           Ev: xx.double(),
+           Hv: xx.double(),
+           Kv: xx.bool(),
+           description: ix(xx),
+           rv: xx.str(),
+           scale: Cx(xx),
+           rotation: Cx(xx)
```

#### 39. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1907-L1933` → after: `L845-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L845-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/314.js#L845-L914) · [Before (L1907-L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/314.js#L1907-L1933)

```diff
-         return null !== bf && void 0 !== bf && bf.showcase ? {
-           ...Ef,
-           showcase: bf.showcase
-         } : Ef
-       }), [ff, If]);
-       if (!tf) return {
-         snapshot: df,
-         saveShowcase: null,
-         claims: null
-       };
-       const sf = ff => {
-           const tf = Ef.current;
-           tf && nf((If => ff((null === If || void 0 === If ? void 0 : If.over) === tf ? If : {
-             over: tf,
-             showcase: null,
-             claimed: []
- ... (11 more removed lines; see GitHub link above)
+       }(xx)
+     }
+ 
+     function xE(xx) {
+       return 0 === xx.index(2) ? null : xx.bool()
+     }
+ 
+     function EE(xx) {
+       return 0 === xx.index(2) ? null : function(xx) {
+         return {
+           Bv: xx.double(),
+           icon: xx.str(),
+           label: ix(xx),
+           ov: xx.bool(),
+           scale: Cx(xx),
+           rotation: Cx(xx),
+ ... (54 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1935-L1948` → after: `L916-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L916-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/314.js#L916-L962) · [Before (L1935-L1948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/314.js#L1935-L1948)

```diff
-         snapshot: df,
-         saveShowcase: async ff => {
-           const If = await tf.saveShowcase(ff);
-           sf((ff => ({
-             ...ff,
-             showcase: If
-           })))
-         },
-         claims: {
-           claim: Df,
-           claimAll: () => {
-             var ff;
-             return Df(null !== (ff = null === df || void 0 === df ? void 0 : df.claimable) && void 0 !== ff ? ff : [])
-           }
+         type: Nx(xx),
+         progressBar: sx(xx),
+         timedClick: EE(xx),
+         gravityBar: HE(xx),
+         precisionBar: KE(xx),
+         rhythmClick: vE(xx)
+       }
+     }
+     const oE = ["playerGone", "rateLimited"];
+ 
+     function fE(xx) {
+       return 0 === xx.index(2) ? null : function(xx) {
+         return oE[xx.index(2)]
+       }(xx)
+     }
+ 
+ ... (31 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/315.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/315.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b)

#### 1. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/315.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/315.js#L4-L6)

```diff
-   42415: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       BloxdInformation: () => uf
+   42286: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => rx,
+       f: () => vx
```

#### 2. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L8-L16` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/315.js#L9) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/315.js#L8-L16)

```diff
-     var bf = If(1379),
-       ef = If(77),
-       Lf = If(99),
-       nf = If(1768),
-       Ef = If(799),
-       af = If(1686),
-       df = If(1474);
-     const sf = (0, ef.lazy)((() => Promise.all([If.e(158), If.e(681)]).then((() => If(8646))))),
-       Df = (0, ef.lazy)((() => If.e(161).then((() => If(8664)))));
+     let Kx = Number.NEGATIVE_INFINITY;
```

#### 3. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L19-L80` → after: `L12-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L12-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/315.js#L12-L99) · [Before (L19-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/315.js#L19-L80)

```diff
-       return (0, df.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, df.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: "Security Exploit Bounty Program"
-         }), (0, df.jsx)("p", {
-           children: "We have a program for reporting security exploits. Find an important security flaw in Bloxd? Report it through the process below. Please include steps to reproduce the exploit, including any relevant code if the exploit requires it. You will receive the rewar … [truncated]
-         }), (0, df.jsx)("h3", {
-           children: "1. How to Report"
-         }), (0, df.jsxs)("p", {
-           children: ["Please follow the instructions on", " ", (0, df.jsx)("a", {
-             href: "https://forms.gle/wUL8WiH3LbGiJBzF7",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "this form"
-           }), " ", "to report the exploit."]
- ... (46 more removed lines; see GitHub link above)
+       Kx = performance.now()
+     }
+ 
+     function vx(xx, Ex) {
+       return Ex - Kx <= xx
+     }
+   },
+   42256: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => Kx
+     });
+     const Kx = {
+       stop: () => Kx,
+       fade: () => Kx,
+       rate: () => Kx,
+       getVolume: () => 0,
+ ... (72 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L84-L151` → after: `L103-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L103-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/315.js#L103-L123) · [Before (L84-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/315.js#L84-L151)

```diff
-       const {
-         t: ff
-       } = (0, bf.B)(), [tf, If] = (0, ef.useState)("partnersAndCredits"), uf = {
-         partnersAndCredits: {
-           title: Lf.featureFlags.usePartnerLinks ? ff("homePage:partnersAndCredits") : ff("homePage:credits"),
-           content: (0, df.jsxs)(df.Fragment, {
-             children: [(0, df.jsx)("div", {
-               className: "BloxdInformationHeader FullyFancyText",
-               children: Lf.featureFlags.usePartnerLinks ? ff("homePage:partnersAndCredits") : ff("homePage:credits")
-             }), Lf.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
-           })
-         },
-         bloxdIngameRules: {
-           title: ff("homePage:bloxdIngameRules"),
-           content: (0, df.jsxs)(df.Fragment, {
-             children: [(0, df.jsx)("div", {
- ... (52 more removed lines; see GitHub link above)
+       var xx;
+       null === (xx = Kx) || void 0 === xx || xx()
+     }
+   },
+   42263: (xx, Ex, Hx) => {
+     function Kx(xx, Ex) {
+       if (!Object.prototype.hasOwnProperty.call(xx, Ex)) throw new TypeError("attempted to use private field on non-instance");
+       return xx
+     }
+     Hx.d(Ex, {
+       c: () => Kx
+     })
+   },
+   42265: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => rx
+ ... (5 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/316.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/316.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064)

#### 1. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L4` → after: `L4-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L4-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/316.js#L4-L146) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/316.js#L4)

```diff
-   42419: (ff, tf, If) => {
+   42407: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => hx,
+       f: () => fx,
+       g: () => Tx
+     });
+     var Kx = Hx(2440),
+       rx = Hx(1518),
+       vx = Hx(42100),
+       Bx = Hx(42103),
+       ox = Hx(42115);
+     const fx = new class {
+       constructor() {
+         this.members = new Map
+       }
+       apply(xx) {
+ ... (127 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L6-L7` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/316.js#L148) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/316.js#L6-L7)

```diff
-       blankPhotoCode: () => af,
-       reportBlankPhoto: () => df
+       packetTapSource: () => hx
```

#### 3. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L9-L24` → after: `L150-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L150-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/316.js#L150-L274) · [Before (L9-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/316.js#L9-L24)

```diff
-     var bf = If(2200),
-       ef = If(1490),
-       Lf = If(99),
-       nf = If(963),
-       Ef = If(6181);
- 
-     function af(ff, tf, If, bf, ef) {
-       return `${ff}-${tf}-${null===If?"noloss":If>=bf?"loss_photo":`loss_${(0,Ef.g)(bf-If)}`}-${ef}`
-     }
- 
-     function df(ff, tf, If, Ef) {
-       var df, sf;
-       const Df = (0, Lf.getOperatingSystem)(),
-         zf = "ios" === Df ? `ios_${(0,nf.d)()}` : Df,
-         uf = af(null !== (df = null === (sf = (0, ef.R)().gameRender()) || void 0 === sf ? void 0 : sf.renderer) && void 0 !== df ? df : "unknown", zf, Ef, If, tf);
-       (0, bf.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${ff} times on ${(0,Lf.getBrowserName)()}, then ${tf}`), uf)
+     var Kx = Hx(2460),
+       rx = Hx(42067),
+       vx = Hx(7143),
+       Bx = Hx(42407),
+       ox = Hx(40091),
+       fx = Hx(25),
+       cx = (Hx(1646), Hx(40679), Hx(7155));
+ 
+     function Tx(xx) {
+       const Ex = xx.host(),
+         Hx = [],
+         Kx = [NaN, NaN, NaN];
+       let vx = Number.MAX_SAFE_INTEGER,
+         Bx = !1;
+       if (null !== Ex && void 0 !== Ex && Ex.isCoreRunning)
+         if (Ex.api.readPosition(Ex.api.localId, Kx)) {
+ ... (109 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/317.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/317.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9)

#### 1. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/317.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/317.js#L4)

```diff
-   42432: (ff, tf, If) => {
+   42464: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/317.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/317.js#L6)

```diff
-       LobbyManageView: () => Tt
+       AchievementsMenuBody: () => bx,
+       AchievementsTabLabel: () => Gx,
+       AchievementsTabShown: () => tx,
+       default: () => ax
```

#### 3. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L8-L14` → after: `L11-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L11-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/317.js#L11-L27) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/317.js#L8-L14)

```diff
-     var bf = If(77),
-       ef = If(1799),
-       Lf = If(40800),
-       nf = If(3977),
-       Ef = If(3979),
-       af = If(3952),
-       df = If(40347);
+     Hx(40204);
+     var Kx = Hx(76),
+       rx = Hx(452),
+       vx = Hx(25),
+       Bx = Hx(1391),
+       ox = Hx(1811),
+       fx = Hx(42469),
+       cx = Hx(42499),
+       Tx = Hx(42505),
+       px = Hx(42520),
+       hx = Hx(42581),
+       Px = Hx(42537),
+       Zx = Hx(42587),
+       jx = Hx(40234),
+       Yx = Hx(42605),
+       Sx = Hx(1482);
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L541-L634` → after: `L34-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L34-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/317.js#L34-L44) · [Before (L541-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/317.js#L541-L634)

```diff
-       } = (0, uf.B)(), Xf = (0, Gf.i)(), of = (0, Jf.i)("players"), wf = null === of.localId ? null : null !== (tf = null === (If = of.byId[of.localId]) || void 0 === If ? void 0 : If.name) && void 0 !== tf ? tf : null, Uf = (0, bf.useMemo)((() => (0, Wf.j)(Xf.friends, Lf, ef.her … [truncated]
-         let {
-           refused: tf,
-           listed: If,
-           here: bf,
-           friends: ef,
-           excluded: Lf
-         } = ff;
-         const nf = Ff(Lf),
-           Ef = ff => ff.filter((ff => {
-             const tf = ff.toLowerCase();
-             return !nf.has(tf) && (nf.add(tf), !0)
-           }));
-         return {
-           added: [],
-           refused: Ef(tf),
- ... (78 more removed lines; see GitHub link above)
+       } = (0, Bx.J)(), {
+         claimable: rx
+       } = (0, cx.f)(), ox = (0, cx.j)(), {
+         openEverythingMenuName: fx
+       } = (0, vx.j)(["openEverythingMenuName"]), Tx = (0, jx.h)(ox || null === fx ? null : Zx.h), px = (0, Zx.j)("loaded" === Tx.status ? Tx.response : null, null), hx = ox ? rx.length : null !== (xx = null === (Ex = px.snapshot) || void 0 === Ex ? void 0 : Ex.claimable.length) & … [truncated]
+       return (0, Sx.jsxs)(Sx.Fragment, {
+         children: [Hx("achievements:tab"), hx > 0 && (0, Sx.jsx)("span", {
+           className: "AchievementsTabCount",
+           role: "img",
+           "aria-label": Hx("achievements:toClaim", {
+             count: hx.toLocaleString(Px)
```

#### 5. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L636` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/317.js#L46) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/317.js#L636)

```diff
-           renderRow: Af
+           children: hx > dx ? `${dx.toLocaleString(Px)}+` : hx.toLocaleString(Px)
```

#### 6. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L641-L792` → after: `L61-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L61-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/317.js#L61-L65) · [Before (L641-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/317.js#L641-L792)

```diff
-     function ft(ff) {
-       let {
-         manage: tf,
-         listing: If
-       } = ff;
-       const {
-         t: bf
-       } = (0, uf.B)(), Lf = (ff, If) => ((0, ef.reportAnalyticsClick)({
-         id: "lobby_manage.set_listing",
-         value: ff
-       }), tf.send({
-         type: "setListing",
-         field: ff,
-         value: If
-       }, `listing:${ff}`)), nf = ff => {
-         const If = tf.statusOf(`listing:${ff}`);
- ... (136 more removed lines; see GitHub link above)
+     function ax() {
+       const xx = (0, cx.f)(),
+         Ex = (0, cx.j)(),
+         Hx = (0, Px.f)(),
+         [rx] = (0, Kx.useState)(Yx.g);
```

#### 7. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L813-L910` → after: `L68-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L68-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/317.js#L68-L81) · [Before (L813-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/317.js#L813-L910)

```diff
-           id: "lobby_manage.set_mode",
-           value: ff
-         });
-         const tf = "whitelist" === ff ? (0, Wf.h)((0, Wf.j)(Xf.friends, Lf, wf.here.map((ff => ff.name))), qf.f.getRecentlyInvited(Lf), af.whitelist) : [],
-           If = await Of({
-             setVisibility: ff
-           }, (tf => ({
-             ...tf,
-             visibility: ff
-           })));
-         kf("mode", If), null === If || "error" in If || await (async ff => {
-           for (const tf of (0, Wf.q)(ff, Nf.A))
-             if (!await sf({
-                 whitelistAdd: tf
-               }, (ff => (0, Wf.v)(ff, tf, !0)))) return !1;
-           return !0
- ... (82 more removed lines; see GitHub link above)
+           id: "achievements.open_menu"
+         }), (0, Yx.c)()
+       }), []);
+       const vx = (0, jx.h)(Ex ? null : Zx.h),
+         Bx = (0, Zx.j)("loaded" === vx.status ? vx.response : null, Zx.e);
+       return Ex || null !== Bx.snapshot ? (0, Sx.jsx)(bx, {
+         snapshot: Ex ? xx : Bx.snapshot,
+         canChange: Ex,
+         saveShowcase: Ex ? Ax : Bx.saveShowcase,
+         claims: Ex ? ux : Bx.claims,
+         friends: Hx,
+         openOnKey: rx
+       }) : (0, Sx.jsx)(Rx, {
+         failed: "loading" !== vx.status
```

#### 8. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L990-L996` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/317.js#L87) · [Before (L990-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/317.js#L990-L996)

```diff
-         rule: If,
-         value: bf,
-         status: ef,
-         pending: Lf,
-         hiddenNames: nf,
-         VZ: Ef,
-         onAction: af
+         failed: Ex
```

#### 9. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1000-L1051` → after: `L91-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L91-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/317.js#L91-L101) · [Before (L1000-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/317.js#L1000-L1051)

```diff
-       } = (0, uf.B)(), sf = ff => Ef(If, ff), Df = (ff, tf) => {
-         af(If, ff, tf)
-       }, zf = Qf(df, If.label, nf), Xf = If.info ? Qf(df, If.info, nf) : void 0, of = If.placeholder ? Qf(df, If.placeholder, nf) : void 0, Cf = (null !== (tf = If.options) && void 0 !== tf ? tf : []).map((ff => ({
-         value: ff.value,
-         label: Qf(df, ff.label, nf)
-       }))), wf = Math.max(0, ...Cf.map((ff => function(ff) {
-         let tf = 0;
-         for (const If of ff) tf += dt.test(If) ? 2 : 1;
-         return tf
-       }(ff.label)))), Uf = ef && (0, Vf.jsx)("div", {
-         className: "LobbyManageRuleStatus",
-         children: (0, Vf.jsx)(jf, {
-           status: ef
-         })
-       }), Jf = (0, Vf.jsxs)("div", {
-         className: "SliderText",
- ... (36 more removed lines; see GitHub link above)
+       } = (0, Bx.J)();
+       return (0, Sx.jsx)("div", {
+         className: "AchievementsMenu",
+         children: (0, Sx.jsx)("div", {
+           className: "AchievementsMenuInner",
+           children: (0, Sx.jsx)("div", {
+             className: "AchievementsMenuHeader",
+             children: Ex && (0, Sx.jsx)("span", {
+               className: "AchievementsMenuNotice",
+               children: Hx("achievements:loadFailed")
+             })
```

#### 10. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1053-L1094` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/317.js#L103) · [Before (L1053-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/317.js#L1053-L1094)

```diff
-         }), ("number" === If.kind || "text" === If.kind) && (0, Vf.jsx)(Pf, {
-           value: null === bf ? "" : String(bf),
-           placeholder: of,
-           ariaLabel: zf,
-           onSave: ff => {
-             const tf = ff.trim(),
-               bf = Number(tf);
-             return sf("number" === If.kind && "" !== tf && Number.isFinite(bf) ? bf : tf)
-           }
-         }), "action" === If.kind && (0, Vf.jsxs)("div", {
-           className: "LobbyManageRuleInput",
-           children: [Cf.length > 3 && (0, Vf.jsx)(lf.d, {
-             options: Cf,
-             value: {
-               value: "",
-               label: null !== of && void 0 !== of ? of : zf
- ... (26 more removed lines; see GitHub link above)
+         })
```

#### 11. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1096` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/317.js#L105) · [Before (L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/317.js#L1096)

```diff
-     }));
+     }
```

#### 12. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1100-L1102` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/317.js#L109) · [Before (L1100-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/317.js#L1100-L1102)

```diff
-         names: tf,
-         pending: If,
-         onAction: ef
+         children: Ex
```

#### 13. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1105-L1147` → after: `L112-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L112-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/317.js#L112-L121) · [Before (L1105-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/317.js#L1105-L1147)

```diff
-         t: Lf
-       } = (0, uf.B)(), nf = (0, bf.useRef)(null), [Ef, af] = (0, bf.useState)(""), df = () => {
-         const ff = Ef.trim();
-         "" !== ff && (ef(ff, "add"), nf.current && (nf.current.value = ""), af(""))
-       };
-       return (0, Vf.jsxs)("div", {
-         className: "LobbyManageNames",
-         children: [tf.map((ff => (0, Vf.jsxs)("div", {
-           className: "LobbyManageName",
-           children: [(0, Vf.jsx)("span", {
-             className: "LobbyManageNameText",
-             children: ff
-           }), (0, Vf.jsx)(rf.k, {
-             className: "LobbyManageIconButton SmallTextLight",
-             ariaLabel: Lf("lobbyManage:removeName", {
-               name: ff
- ... (27 more removed lines; see GitHub link above)
+         hidden: Hx
+       } = (0, cx.f)(), {
+         openEverythingMenuName: Bx
+       } = (0, vx.j)(["openEverythingMenuName"]), ox = !0 === Hx && Bx === rx.t;
+       return (0, Kx.useEffect)((() => {
+         ox && vx.d.set({
+           openEverythingMenuName: rx.l.SETTINGS
+         })
+       }), [ox]), !0 === Hx ? null : (0, Sx.jsx)(Sx.Fragment, {
+         children: Ex
```

#### 14. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1150-L1191` → after: `L124-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L124-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/317.js#L124-L125) · [Before (L1150-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/317.js#L1150-L1191)

```diff
-     const Dt = [{
-       group: "gameplay",
-       title: "lobbyManage:gameplay"
-     }, {
-       group: "world",
-       title: "lobbyManage:world"
-     }];
- 
-     function zt(ff, tf) {
-       return Dt.map((If => {
-         let {
-           group: bf,
-           title: ef
-         } = If;
-         const Lf = ff.filter((ff => ff.group === bf && void 0 === ff.parent)).map((If => {
-           const bf = !0 === tf(If) ? ff.filter((ff => ff.parent === If.key)) : [];
- ... (26 more removed lines; see GitHub link above)
+     async function Ax(xx) {
+       if (!fx.achievementClientState.setShowcase(xx)) throw new Error("The showcase request wasn't sent")
```

#### 15. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1196-L1197` → after: `L130-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L130-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/317.js#L130-L135) · [Before (L1196-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/317.js#L1196-L1197)

```diff
-         manage: tf,
-         rowsShown: If
+         snapshot: Ex,
+         canChange: Hx,
+         saveShowcase: Kx = (Hx ? Ax : null),
+         claims: rx = (Hx ? ux : null),
+         friends: vx,
+         openOnKey: ox = null
```

#### 16. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1201-L1243` → after: `L139-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L139-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/317.js#L139-L143) · [Before (L1201-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/317.js#L1201-L1243)

```diff
-       } = (0, uf.B)(), nf = (0, Jf.i)("hiddenPlayerNames"), {
-         rules: Ef
-       } = tf.state, af = sf(), df = ff => {
-         const tf = af.get(ff.key);
-         return void 0 === tf ? ff.value : tf
-       }, Df = zt(Ef, df), [zf] = (0, bf.useState)((() => ut(Df).map((ff => ff.key)))), Xf = If === 1 / 0 ? null : new Set(zf.slice(0, If)), of = ff => null === Xf || Xf.has(ff.key), {
-         hold: wf
-       } = af, Uf = (0, bf.useCallback)(((ff, If) => {
-         (0, ef.reportAnalyticsClick)({
-           id: "lobby_manage.set_rule",
-           value: ff.key
-         });
-         const bf = tf.send({
-           type: "setRule",
-           key: ff.key,
-           value: If
- ... (27 more removed lines; see GitHub link above)
+       } = (0, Bx.J)(), Px = {
+         claims: rx,
+         saveShowcase: Kx,
+         rarities: (0, cx.d)(),
+         friends: vx
```

#### 17. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1246-L1318` → after: `L146-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L146-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/317.js#L146-L170) · [Before (L1246-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/317.js#L1246-L1318)

```diff
-         className: "LobbyManagePage LobbyManageRules",
-         children: Df.map((ff => {
-           let {
-             group: tf,
-             title: If,
-             items: ef
-           } = ff;
-           const nf = ef.filter((ff => {
-             let {
-               rule: tf
-             } = ff;
-             return of(tf)
-           }));
-           return 0 === nf.length ? null : (0, Vf.jsxs)(bf.Fragment, {
-             children: [(0, Vf.jsx)(Cf.b, {
-               label: Lf(If)
- ... (57 more removed lines; see GitHub link above)
+         className: "AchievementsMenu",
+         children: (0, Sx.jsxs)("div", {
+           className: "AchievementsMenuInner",
+           children: [(0, Sx.jsxs)("div", {
+             className: "AchievementsMenuHeader",
+             children: [(0, Sx.jsx)(hx.c, {
+               level: Ex.level,
+               wide: !0
+             }), rx && (0, Sx.jsx)(px.e, {
+               snapshot: Ex,
+               claims: rx,
+               className: "AchievementsMenuClaimAll",
+               failedClassName: "AchievementsMenuNotice"
+             }), !Ex.hasRecord && (0, Sx.jsx)("span", {
+               className: "AchievementsMenuNotice",
+               children: fx("achievements:noRecordYet")
+ ... (9 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1340-L1492` → after: `L185-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L185-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/317.js#L185-L188) · [Before (L1340-L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/317.js#L1340-L1492)

```diff
-       var tf;
-       const {
-         t: If
-       } = (0, uf.B)(), {
-         pages: Lf,
-         landing: nf
-       } = ff, af = (0, bf.useRef)(null), df = (0, bf.useRef)(null), sf = (0, bf.useRef)(null), Df = (0, bf.useRef)(new Map), [Xf, of] = (0, bf.useState)(null), Jf = (0, bf.useRef)(Xf), rf = (0, bf.useRef)(0), [Tf, Of] = (0, bf.useState)(Lf[0]), kf = null !== Xf && void 0 !== Xf ? … [truncated]
-         const tf = ut(zt(ff.manage.state.rules, (ff => ff.value)));
-         return Math.max(1, Math.ceil(tf.length / Ct))
-       })), Qf = lf.flatMap((ff => "rules" === ff ? Array(Bf).fill(ff) : [ff])), Yf = function(ff, tf) {
-         const [If, ef] = (0, bf.useState)(ff), Lf = If >= tf;
-         return Lf && If !== 1 / 0 && ef(1 / 0), (0, bf.useLayoutEffect)((() => {
-           if (Lf) return;
-           let ff = !0;
-           return (0, Uf.f)().then((() => {
-             ff && ef((ff => ff + 1))
- ... (137 more removed lines; see GitHub link above)
+       rx = {
+         key: xx,
+         atMs: performance.now()
+       }
```

#### 19. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1495-L1499` → after: `L191-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/317.js#L191-L192) · [Before (L1495-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/317.js#L1495-L1499)

```diff
-     function rt(ff) {
-       return void 0 === (null === ff || void 0 === ff ? void 0 : ff.page) ? null : {
-         page: ff.page,
-         seq: ff.seq
-       }
+     function Bx() {
+       return rx && performance.now() - rx.atMs < Kx ? rx.key : null
```

#### 20. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1502-L1556` → after: `L195-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/317.js#L195-L196) · [Before (L1502-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/317.js#L1502-L1556)

```diff
-     function Tt(ff) {
-       let {
-         leaderboard: tf
-       } = ff;
-       const If = function() {
-           const ff = (0, af.j)("lobbyManage"),
-             [tf, If] = (0, bf.useReducer)((ff => ff + 1), 0),
-             [ef] = (0, bf.useState)((() => new df.d(If)));
-           return (0, bf.useEffect)((() => {
-             const ff = ef.nextDeadline();
-             if (null === ff) return;
-             const tf = setTimeout((() => {
-               ef.expire(Date.now()), If()
-             }), Math.max(0, ff - Date.now()));
-             return () => {
-               clearTimeout(tf)
- ... (39 more removed lines; see GitHub link above)
+     function ox() {
+       rx = null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/318.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/318.js` (59 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c)

#### 1. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L4)

```diff
-   43275: (ff, tf, If) => {
+   42471: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L9-L12` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L8) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L9-L12)

```diff
-       j: () => ef,
-       m: () => nf,
-       q: () => Ef,
-       s: () => af
+       h: () => rx
```

#### 3. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L14-L71` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L10) · [Before (L14-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L14-L71)

```diff
-     const bf = 1.001,
-       ef = .501,
-       Lf = .025,
-       nf = .75,
-       Ef = .375,
-       af = 1 - (1 - nf) / (1 - Ef);
-     const df = .08,
-       sf = 4;
- 
-     function Df() {
-       const ff = ef,
-         tf = Lf,
-         If = ff - tf / 2,
-         bf = (2 * ff - 2 * tf) / (2 * sf - 1),
-         nf = [];
-       for (const ef of [-If, If])
- ... (42 more removed lines; see GitHub link above)
+     var Kx = Hx(40244);
```

#### 4. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L74-L104` → after: `L13-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L13-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L13-L16) · [Before (L74-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L74-L104)

```diff
-       const tf = ff.split("|")[0];
-       return (0, bf.n)(tf) ? tf === bf.e ? "cryo" : "water" : null
-     }
-     const uf = [
-         [1, 0, 0],
-         [-1, 0, 0],
-         [0, 1, 0],
-         [0, -1, 0],
-         [0, 0, 1],
-         [0, 0, -1]
-       ],
-       Xf = 63;
- 
-     function of(ff) {
-       let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       const If = tf ? function(ff, tf, If) {
- ... (15 more removed lines; see GitHub link above)
+       const Ex = new Map;
+       for (const Kx of xx) {
+         var Hx;
+         if (Kx) Ex.set(Kx.currency, (null !== (Hx = Ex.get(Kx.currency)) && void 0 !== Hx ? Hx : 0) + Kx.amount)
```

#### 5. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L109-L113` → after: `L28-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L28-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L28-L48) · [Before (L109-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L109-L113)

```diff
-       return "pipe" === ff || "tank" === ff || "maker" === ff
-     }
- 
-     function wf(ff, tf, If) {
-       return 0 !== (ff.faces & 1 << If) && 0 !== (tf.faces & 1 << (1 ^ If)) && (Cf(ff.kind) || Cf(tf.kind))
+       let Ex = 0;
+       for (const Hx of xx.achClaims) Ex += Hx.achXp;
+       return {
+         keys: xx.achClaims.map((xx => {
+           let {
+             achKey: Ex
+           } = xx;
+           return Ex
+         })),
+         xp: Ex,
+         rewards: rx(xx.achClaims.map((xx => {
+           let {
+             achReward: Ex
+           } = xx;
+           return Ex && {
+             currency: Ex.achCurrency,
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L171-L177` → after: `L52-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L52-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L52-L58) · [Before (L171-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L171-L177)

```diff
-       return 1e3 * (null !== tf && void 0 !== tf ? tf : 0) / ff.opMs
-     }
- 
-     function Tf(ff) {
-       let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-       const If = rf(Jf["Coolant Mixer"], Df) * tf;
-       return ff <= 0 ? 0 : Math.ceil(ff / If - 1e-9)
+       const Hx = [xx.newLevel, Ex.newLevel].filter((xx => null !== xx));
+       return {
+         keys: [...xx.keys, ...Ex.keys],
+         xp: xx.xp + Ex.xp,
+         rewards: rx([...xx.rewards, ...Ex.rewards]),
+         newLevel: 0 === Hx.length ? null : Math.max(...Hx)
+       }
```

#### 7. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L182` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L61) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L182)

```diff
-   43316: (ff, tf, If) => {
+   42474: (xx, Ex, Hx) => {
```

#### 8. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L184-L185` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L63) · [Before (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L184-L185)

```diff
-       b: () => Pf,
-       d: () => yf
+       b: () => Zx
```

#### 9. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L187-L266` → after: `L65-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L65-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L65-L78) · [Before (L187-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L187-L266)

```diff
-     var bf = If(11847),
-       ef = If(11869);
-     const Lf = [
-       [1, 0, 0],
-       [-1, 0, 0],
-       [0, 0, 1],
-       [0, 0, -1],
-       [0, 1, 0],
-       [0, -1, 0]
-     ];
-     var nf = If(11888),
-       Ef = If(43147),
-       af = If(11880);
-     const df = {
-       1: [0, -1],
-       2: [-1, 0],
- ... (64 more removed lines; see GitHub link above)
+     var Kx = Hx(4199),
+       rx = Hx(4202),
+       vx = Hx(40217),
+       Bx = Hx(40228),
+       ox = Hx(42480),
+       fx = Hx(37593),
+       cx = Hx(40244),
+       Tx = Hx(42492),
+       px = Hx(4196);
+     class hx {
+       constructor(xx, Ex) {
+         let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
+           Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, ox.e)(Ex, "all");
+         this.record = xx, this.Xp = Ex, this.isScopeUnlockable = Hx, this.releaseNow = Kx
```

#### 10. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L268-L290` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L80-L81) · [Before (L268-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L268-L290)

```diff
-     }
- 
-     function Yf(ff, tf, If, bf) {
-       return Qf(ff(tf, If, bf))
-     }
- 
-     function Af(ff, tf) {
-       return null !== tf ? (0, lf.c)(lf.l, ff, tf) : 1 === ff ? lf.l : `${lf.l}|meta|rot${ff}`
-     }
- 
-     function Sf(ff, tf, If, bf, ef) {
-       let {
-         rot: Lf,
-         half: nf
-       } = ef;
-       const [Ef, af] = (0, lf.k)(Lf, nf), df = Yf(ff, tf + Ef, If, bf + af);
- ... (7 more removed lines; see GitHub link above)
+       get release() {
+         return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
```

#### 11. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L292-L294` → after: `L83-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L83-L84) · [Before (L292-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L292-L294)

```diff
-       handles(ff) {
-         var tf;
-         return "Stairs" === (null === (tf = bf.i[ff]) || void 0 === tf ? void 0 : tf.model)
+       isUnlocked(xx) {
+         return Object.hasOwn(this.record.unlocks, xx)
```

#### 12. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L296-L297` → after: `L86-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L86-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L86-L87) · [Before (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L296-L297)

```diff
-       affects(ff) {
-         return this.handles(ff)
+       isClaimed(xx) {
+         return Object.hasOwn(this.record.claims, xx)
```

#### 13. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L299-L303` → after: `L89-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L89-L90) · [Before (L299-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L299-L303)

```diff
-       shape(ff, tf, If, ef, Lf) {
-         const nf = this.stairsOf(Lf),
-           Ef = this.cornerAt(ff, tf, If, ef, nf),
-           df = nf.half === af.b.top ? "top" : "bot";
-         return (0, bf.l)(`${bf.i[Lf].meta.rootName}|meta|rot${nf.rot}|${df}${null===Ef?"":`|${Ef}`}`)
+       isClaimable(xx) {
+         return this.isUnlocked(xx) && !this.isClaimed(xx) && null !== this.Xp.getDefinition(xx) && this.release.isKeyShown(xx)
```

#### 14. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L305` → after: `L92-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L92-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L92-L103) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L305)

```diff
-       stairsOf(ff) {
+       getClaimableKeys() {
+         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         return Object.keys(this.record.unlocks).filter((Ex => {
+           var Hx;
+           return this.isClaimable(Ex) && (null === xx || (null === (Hx = (0, Kx.i)(Ex)) || void 0 === Hx ? void 0 : Hx.scope) === xx)
+         })).sort(((xx, Ex) => this.record.unlocks[xx] - this.record.unlocks[Ex]))
+       }
+       getCounter(xx, Ex) {
+         var Hx;
+         return xx === rx.eb && rx.z.includes(Ex) ? this.getDerivedCounters()[Ex] : null !== (Hx = this.record.counters[(0, Kx.f)(xx, Ex)]) && void 0 !== Hx ? Hx : 0
+       }
+       getDerivedCounters() {
```

#### 15. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L307-L309` → after: `L105-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L105-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L105-L109) · [Before (L307-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L307-L309)

```diff
-           rot: tf,
-           halfblockPlacement: If
-         } = bf.i[ff].meta;
+           shown: xx
+         } = this.release;
+         let Ex = 0;
+         for (const Kx in this.record.unlocks) !Kx.startsWith(`${rx.eb}/`) && xx.getDefinition(Kx) && Ex++;
+         const Hx = xx.sets.filter((Ex => Ex !== xx.globalSet && this.isSetMastered(Ex))).length;
```

#### 16. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L311-L312` → after: `L111-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L111-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L111-L114) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L311-L312)

```diff
-           rot: tf,
-           half: If
+           modes_played: this.record.modesPlayed.length,
+           achievements_unlocked: Ex,
+           achievement_xp: this.getAchievementXp(),
+           games_mastered: Hx
```

#### 17. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L315-L333` → after: `L117-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L117-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L117-L122) · [Before (L315-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L315-L333)

```diff
-       stairsAt(ff, tf, If, bf) {
-         const ef = ff(tf, If, bf);
-         return this.handles(ef) ? this.stairsOf(ef) : null
-       }
-       cornerAt(ff, tf, If, bf, ef) {
-         let {
-           rot: Lf,
-           half: nf
-         } = ef;
-         const Ef = df[Lf],
-           af = ef => {
-             let [Ef, af] = ef;
-             const df = this.stairsAt(ff, tf + Ef, If, bf + af);
-             return null !== df && df.rot === Lf && df.half === nf
-           },
-           uf = this.stairsAt(ff, tf + Ef[0], If, bf + Ef[1]);
- ... (3 more removed lines; see GitHub link above)
+       getShownDerivedCounters() {
+         const xx = this.getDerivedCounters(),
+           Ex = {};
+         for (const Hx of rx.z) {
+           const vx = (0, Kx.f)(rx.eb, Hx);
+           this.release.isCounterShown(vx) && (Ex[vx] = xx[Hx])
```

#### 18. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L335-L340` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L124) · [Before (L335-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L335-L340)

```diff
-         const Xf = this.stairsAt(ff, tf - Ef[0], If, bf - Ef[1]);
-         if (null !== Xf && Xf.half === nf) {
-           const ff = df[Xf.rot];
-           if (zf(Ef, ff) && !af(ff)) return Df(ff, sf(Ef)) ? "innerLeft" : "innerRight"
-         }
-         return null
+         return Ex
```

#### 19. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L342-L344` → after: `L126-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L126-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L126-L132) · [Before (L342-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L342-L344)

```diff
-     }, new class {
-       constructor() {
-         this.reshapeOffsets = Lf, this.rootIds = new Set(ef.h.map((ff => (0, bf.l)(ff))))
+       getAchievementXp() {
+         let xx = 0;
+         for (const Ex in this.record.claims) {
+           const Hx = this.Xp.getDefinition(Ex);
+           Hx && this.isUnlocked(Ex) && (xx += (0, rx._)(Hx))
+         }
+         return xx
```

#### 20. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L346` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L134) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L346)

```diff
-       handles(ff) {
+       getPlayXp() {
```

#### 21. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L348-L349` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L136) · [Before (L348-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L348-L349)

```diff
-         const If = null === (tf = bf.i[ff]) || void 0 === tf ? void 0 : tf.meta;
-         return void 0 !== If && this.rootIds.has(If.rootId)
+         return Math.floor(null !== (xx = this.record.counters[Kx.c]) && void 0 !== xx ? xx : 0) * fx.c
```

#### 22. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L351-L352` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L138-L139) · [Before (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L351-L352)

```diff
-       affects(ff) {
-         return this.handles(ff)
+       getXp() {
+         return this.getPlayXp() + this.getAchievementXp()
```

#### 23. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L354-L355` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L141-L142) · [Before (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L354-L355)

```diff
-       placedBy(ff) {
-         return bf.i[ff].meta.rootName === ef.l ? null : ef.l
+       getLevel() {
+         return (0, cx.i)(this.getXp())
```

#### 24. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L357-L369` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L144-L146) · [Before (L357-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L357-L369)

```diff
-       shape(ff, tf, If, Lf, nf) {
-         const {
-           rootId: Ef,
-           rootName: af,
-           rot: df
-         } = bf.i[nf].meta;
-         let sf = 0;
-         return ef.s[df].forEach(((ef, nf) => {
-           var af;
-           let [Df, zf, uf] = ef;
-           const Xf = null === (af = bf.i[ff(tf + Df, If + zf, Lf + uf)]) || void 0 === af ? void 0 : af.meta;
-           (null === Xf || void 0 === Xf ? void 0 : Xf.rootId) === Ef && Xf.rot === df && (sf |= 1 << nf)
-         })), (0, bf.l)((0, ef.e)(af, df, sf))
+       isSetMastered(xx) {
+         const Ex = (0, rx.bb)(xx);
+         return (0, rx.bb)(xx, Number.POSITIVE_INFINITY).length > 0 && Ex.length > 0 && Ex.every((Ex => this.isUnlocked((0, Kx.f)(xx.scope, Ex))))
```

#### 25. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L371-L373` → after: `L148-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L148-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L148-L150) · [Before (L371-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L371-L373)

```diff
-     }, ...nf.b.map((ff => new Ef.c(ff))), new class {
-       constructor() {
-         this.reshapeOffsets = Tf
+       applyIncrement(xx, Ex, Hx, Kx) {
+         const rx = this.addToSum(xx, Ex, Hx);
+         return rx ? this.unlockReachedTargets(rx, Ex, Kx) : []
```

#### 26. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L375-L377` → after: `L152-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L152-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L152-L154) · [Before (L375-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L375-L377)

```diff
-       handles(ff) {
-         const tf = Of(ff);
-         return Uf.has(tf) || tf === Xf.j
+       unlockCounterTargets(xx, Ex, Hx) {
+         const Kx = this.getStoredCounterSet(xx, Ex, "sum");
+         return Kx ? this.unlockReachedTargets(Kx, Ex, Hx) : []
```

#### 27. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L379-L381` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L156-L157) · [Before (L379-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L379-L381)

```diff
-       affects(ff) {
-         const tf = Of(ff);
-         return Jf.has(tf) || rf.has(tf) || tf === Cf || tf === Xf.j || void 0 !== Xf.d[tf]
+       applyMax(xx, Ex, Hx, Kx) {
+         return this.raiseCounter(this.getStoredCounterSet(xx, Ex, "max"), xx, Ex, Hx, Kx)
```

#### 28. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L383` → after: `L159-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L159-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L159-L177) · [Before (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L383)

```diff
-       shape(ff, tf, If, ef, Lf, nf) {
+       seedCounter(xx, Ex, Hx, Kx) {
+         var rx;
+         return this.raiseCounter(null !== (rx = this.getStoredCounterSet(xx, Ex, "sum")) && void 0 !== rx ? rx : this.getStoredCounterSet(xx, Ex, "max"), xx, Ex, Hx, Kx)
+       }
+       raiseCounter(xx, Ex, Hx, rx, vx) {
+         var Bx;
+         if (!xx || !(Number.isSafeInteger(rx) && rx >= 0)) return console.warn(`Ignored achievement counter ${Ex}/${Hx} raised to ${rx}`), [];
+         const ox = (0, Kx.f)(Ex, Hx);
+         return rx <= (null !== (Bx = this.record.counters[ox]) && void 0 !== Bx ? Bx : 0) ? [] : (this.record.counters[ox] = rx, this.unlockReachedTargets(xx, Hx, vx))
+       }
+       unlock(xx, Ex, Hx) {
+         return this.unlockWithoutMeta(xx, Ex, Hx) ? [(0, Kx.f)(xx, Ex), ...this.evaluateDerivedUnlocks(Hx)] : []
+       }
+       unlockWithoutMeta(xx, Ex, Hx) {
+         const vx = (0, Kx.f)(xx, Ex),
+           Bx = this.Xp.getDefinition(vx);
+ ... (3 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L385-L392` → after: `L179-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L179-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L179-L204) · [Before (L385-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L385-L392)

```diff
-           rootName: Ef,
-           rot: af
-         } = bf.i[Lf].meta;
-         return Ef === Xf.j ? nf ? Lf : function(ff, tf, If, ef, Lf) {
-           const [nf, Ef] = Xf.f[Lf - 1];
-           for (let af = 1; af <= Xf.G; af++) {
-             const [df, sf] = [tf - nf * af, ef - Ef * af], Df = ff(df, If, sf);
-             if (Of(Df) === Xf.j && bf.i[Df].meta.rot === Lf && of(tf, If, ef, df, sf)) return (0, bf.l)((0, Xf.Z)(Lf, !kf(Df)))
+           announcedOutOfGame: xx
+         } = this.record, Ex = px.c.filter((Ex => this.isUnlocked(Ex) && !xx.includes(Ex)));
+         return this.record.announcedOutOfGame = (0, Bx.p)([...xx, ...Ex]), Ex
+       }
+       markModePlayed(xx, Ex) {
+         const Hx = this.Xp.getModeKey(xx);
+         return !this.record.modesPlayed.includes(Hx) && this.record.modesPlayed.length < Bx.e && this.record.modesPlayed.push(Hx), this.evaluateDerivedUnlocks(Ex)
+       }
+       evaluateDerivedUnlocks(xx) {
+         const Ex = this.release.shown.globalSet,
+           Hx = [];
+         let Kx;
+         do {
+           Kx = Hx.length;
+           const vx = this.getDerivedCounters();
+           for (const Kx of rx.z) Object.hasOwn(Ex.counters, Kx) && Hx.push(...this.unlockTargetsAt(Ex, Kx, vx[Kx], xx))
+ ... (10 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L394-L421` → after: `L206-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L206-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L206-L238) · [Before (L394-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L394-L421)

```diff
-           return (0, bf.l)((0, Xf.Z)(Lf, !1))
-         }(ff, tf, If, ef, af) : (0, bf.l)((0, Xf.J)(Ef, af, function(ff, tf, If, ef, Lf) {
-           const [nf, Ef] = Xf.f[Lf - 1], af = (Lf, nf) => function(ff, tf, If) {
-             var ef;
-             const Lf = null === (ef = bf.i[ff]) || void 0 === ef ? void 0 : ef.meta;
-             if (!Lf) return !1;
-             const nf = Lf.rootName,
-               Ef = Jf.has(nf) || kf(ff);
-             if (!Ef && !rf.has(nf) && nf !== Cf) return !1;
-             const [af, df] = Xf.f[Lf.rot - 1];
-             if (Ef && af === -tf && df === -If) return !0;
-             if (rf.has(nf)) return af === tf && df === If;
-             const sf = bf.i[ff].name;
-             return (nf === Cf ? (0, Xf.X)(sf, af, df) : nf === wf ? [(0, Xf.N)(sf, af, df)] : []).some((ff => {
-               let [bf, ef] = ff;
-               return bf === -tf && ef === -If
- ... (12 more removed lines; see GitHub link above)
+         }))
+       }
+       claimWithoutMeta(xx, Ex) {
+         const Hx = (0, Kx.i)(xx);
+         return !!(Hx && this.isClaimable(xx) && this.isScopeUnlockable(Hx.scope)) && (this.record.claims[xx] = Ex, !0)
+       }
+       getClaimSteps(xx) {
+         const Ex = xx.map((xx => {
+           const Ex = this.Xp.getDefinition(xx);
+           return Ex ? (0, rx._)(Ex) : 0
+         }));
+         let Hx = this.getXp();
+         for (const rx of Ex) Hx -= rx;
+         let Kx = (0, cx.i)(Hx).level;
+         return xx.map(((xx, rx) => {
+           Hx += Ex[rx];
+ ... (17 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L423` → after: `L240-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L240-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L240-L244) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L423)

```diff
-       handles(ff) {
+       getStoredCounterSet(xx, Ex, Hx) {
+         const Kx = this.Xp.getAchievementSet(xx);
+         return Kx && Object.hasOwn(Kx.counters, Ex) && (0, rx.D)(Kx, Ex) === Hx ? Kx : null
+       }
+       addToSum(xx, Ex, Hx) {
```

#### 32. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L425-L443` → after: `L246-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L246-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L246-L261) · [Before (L425-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L425-L443)

```diff
-         return (null === (tf = bf.i[ff]) || void 0 === tf ? void 0 : tf.meta.rootId) === this.rootId
-       }
-       affects(ff) {
-         return this.handles(ff)
-       }
-       shape(ff, tf, If, ef, Lf, nf, Ef) {
-         const af = Qf(Lf);
-         return nf ? (0, bf.l)(Af(af.rot, this.reshapedHalf(ff, tf, If, ef, af))) : (0, bf.l)(Af(af.rot, Ef ? null : this.placedHalf(ff, tf, If, ef, af.rot)))
-       }
-       placedHalf(ff, tf, If, bf, ef) {
-         const [Lf, nf] = Kf.e[ef];
-         for (const [Ef, af] of [
-             ["right", 1],
-             ["left", -1]
-           ]) {
-           const df = tf + af * Lf,
- ... (3 more removed lines; see GitHub link above)
+         const vx = this.getStoredCounterSet(xx, Ex, "sum");
+         if (!vx || !(Number.isSafeInteger(Hx) && Hx > 0)) return console.warn(`Ignored achievement increment of ${xx}/${Ex} by ${Hx}`), null;
+         const Bx = (0, Kx.f)(xx, Ex);
+         return this.record.counters[Bx] = (null !== (rx = this.record.counters[Bx]) && void 0 !== rx ? rx : 0) + Hx, vx
+       }
+       unlockReachedTargets(xx, Ex, Hx) {
+         const rx = this.unlockTargetsAt(xx, Ex, this.record.counters[(0, Kx.f)(xx.scope, Ex)], Hx);
+         return rx.length > 0 ? [...rx, ...this.evaluateDerivedUnlocks(Hx)] : []
+       }
+       unlockTargetsAt(xx, Ex, Hx, vx) {
+         const Bx = [];
+         if (!this.isScopeUnlockable(xx.scope)) return Bx;
+         for (const ox of (0, rx.M)(xx, Ex)) {
+           const Ex = (0, Kx.f)(xx.scope, ox),
+             fx = xx.achievements[ox];
+           !(0, rx.gb)(fx, 1e3 * vx) && !this.isUnlocked(Ex) && Hx >= fx.progress.target && (this.record.unlocks[Ex] = vx, this.record.showcase = (0, Tx.b)(this.Xp, Ex, this.record.showcase), Bx.push(Ex))
```

#### 33. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L445` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L263) · [Before (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L445)

```diff
-         return null
+         return Bx
```

#### 34. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L447-L451` → after: `L265-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L265-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L265-L307) · [Before (L447-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L447-L451)

```diff
-       reshapedHalf(ff, tf, If, bf, ef) {
-         if (null !== ef.half && Sf(ff, tf, If, bf, ef)) return ef.half;
-         for (const Lf of ["right", "left"]) {
-           const [nf, Ef] = (0, lf.k)(ef.rot, Lf), af = Yf(ff, tf + nf, If, bf + Ef);
-           if (null !== af && af.rot === ef.rot && af.half === lf.m[Lf]) return Lf
+     }
+     const Px = (0, Kx.f)(rx.eb, "modes_played");
+ 
+     function Zx(xx) {
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vx.c;
+       const Hx = {
+           ...(0, Bx.h)(),
+           unlocks: {
+             ...xx.unlocks
+           },
+           claims: {
+             ...xx.claims
+           },
+           counters: {
+             ...xx.counters
+           }
+ ... (27 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L455` → after: `L310-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L310-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L310-L330) · [Before (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L455)

```diff
-     }, new class {
+     }
+   },
+   42469: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       AchievementClientState: () => Sx,
+       achievementClientState: () => ux
+     });
+     var Kx = Hx(142),
+       rx = Hx(30),
+       vx = Hx(40217),
+       Bx = Hx(40840),
+       ox = Hx(40228),
+       fx = Hx(4199),
+       cx = Hx(42492),
+       Tx = Hx(42484),
+       px = Hx(42471),
+ ... (5 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L457` → after: `L332-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L332-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L332-L341) · [Before (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L457)

```diff
-         this.reshapeOffsets = []
+         this.listeners = new Set, this.held = []
+       }
+       subscribe(xx) {
+         return this.listeners.add(xx), this.held.length > 0 && queueMicrotask((() => {
+           const xx = this.held;
+           this.held = [];
+           for (const Ex of xx) this.tell(Ex)
+         })), () => {
+           this.listeners.delete(xx)
+         }
```

#### 37. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L459-L462` → after: `L343-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L343-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L343-L356) · [Before (L459-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L459-L462)

```diff
-       handles(ff) {
-         var tf;
-         const If = null === (tf = bf.i[ff]) || void 0 === tf ? void 0 : tf.meta.rootId;
-         return void 0 !== If && !0 === bf.i[If].connectedTexture
+       emit(xx) {
+         0 === this.listeners.size ? this.held.push(xx) : this.tell(xx)
+       }
+       dropHeld() {
+         this.held = []
+       }
+       tell(xx) {
+         for (const Ex of this.listeners) Ex(xx)
+       }
+     }
+     class Sx {
+       constructor(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vx.c;
+         this.sender = xx, this.Xp = Ex, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new Yx, this.backfills = new Yx, this.claimed = new Yx, this.announced = new Set, this.snapshot = this.buildSnapshot(dx())
```

#### 38. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L464-L465` → after: `L358-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L358-L359) · [Before (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L464-L465)

```diff
-       affects() {
-         return !1
+       getSnapshot() {
+         return this.snapshot
```

#### 39. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L467-L468` → after: `L361-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L361-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L361-L559) · [Before (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L467-L468)

```diff
-       shape(ff, tf, If, ef, Lf, nf, Ef) {
-         if (nf) return Lf;
+       subscribe(xx) {
+         return this.listeners.add(xx), () => {
+           this.listeners.delete(xx)
+         }
+       }
+       onUnlock(xx) {
+         return this.unlocks.subscribe(xx)
+       }
+       onBackfill(xx) {
+         return this.backfills.subscribe(xx)
+       }
+       onClaimed(xx) {
+         return this.claimed.subscribe(xx)
+       }
+       setRequestSender(xx) {
+         const Ex = this.sender;
+ ... (183 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L470-L473` → after: `L561-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L561-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L561-L576) · [Before (L470-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L470-L473)

```diff
-           rootId: af,
-           rootName: df
-         } = bf.i[Lf].meta;
-         return Ef ? (0, bf.l)((0, Vf.g)(df)) : af
+           creatorGames: Kx,
+           creatorSet: rx
+         } = this.snapshot, vx = null === (Hx = (0, fx.i)(xx)) || void 0 === Hx ? void 0 : Hx.scope;
+         if (!rx || vx !== rx.game.scope) return Kx;
+         const Bx = Kx.filter((xx => xx.scope !== vx));
+         return [{
+           scope: vx,
+           name: rx.game.name,
+           playedAt: Ex
+         }, ...Bx].slice(0, ox.l)
+       }
+       buildSnapshot(xx) {
+         return (0, hx.b)(xx, this.Xp)
+       }
+       notify() {
+         for (const xx of this.listeners) xx()
```

#### 41. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L475` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L578) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L475)

```diff
-     }, new jf.d];
+     }
```

#### 42. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L477-L482` → after: `L580-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L580-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L580-L593) · [Before (L477-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L477-L482)

```diff
-     function Pf(ff, tf, If, bf, ef) {
-       let Lf = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         nf = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-       for (const Ef of Rf)
-         if (Ef.handles(ef)) return Ef.shape(ff, tf, If, bf, ef, Lf, nf);
-       return ef
+     function dx() {
+       return {
+         hasRecord: !1,
+         releasedScopes: Tx.c.releasedSets,
+         scopes: [],
+         rewardScopes: [],
+         unlocks: (0, Kx.f)(),
+         claims: (0, Kx.f)(),
+         counters: (0, Kx.f)(),
+         showcase: [],
+         creatorGames: [],
+         creatorSet: null,
+         companions: (0, Kx.f)()
+       }
```

#### 43. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L486-L490` → after: `L597-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L597-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L597-L599) · [Before (L486-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L486-L490)

```diff
-       for (const bf of Rf) {
-         var tf, If;
-         if (bf.handles(ff)) return null !== (tf = null === (If = bf.placedBy) || void 0 === If ? void 0 : If.call(bf, ff)) && void 0 !== tf ? tf : null
-       }
-       return null
+       const Ex = (0, Kx.f)();
+       for (const Hx in xx) Ex[Hx] = xx[Hx];
+       return Ex
```

#### 44. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L493` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L638) · [Before (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L493)

```diff
-   43320: (ff, tf, If) => {
+   42484: (xx, Ex, Hx) => {
```

#### 45. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L495-L497` → after: `L640-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L640-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L640-L642) · [Before (L495-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L495-L497)

```diff
-       d: () => lf,
-       h: () => rf,
-       k: () => Jf
+       c: () => Tx,
+       g: () => fx,
+       j: () => cx
```

#### 46. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L499-L507` → after: `L644-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L644-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L644-L647) · [Before (L499-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L499-L507)

```diff
-     var bf = If(11847),
-       ef = If(11860),
-       Lf = If(11925),
-       nf = If(43324),
-       Ef = If(11918);
-     const af = (0, nf.C)("pipe"),
-       df = (0, nf.C)("tank"),
-       sf = (0, nf.C)("port"),
-       Df = "Reactor Port";
+     var Kx = Hx(40221),
+       rx = Hx(4211),
+       vx = Hx(4199),
+       Bx = Hx(4202);
```

#### 47. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L509-L514` → after: `L649-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L649-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L649-L650) · [Before (L509-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L509-L514)

```diff
-     function zf(ff, tf, If) {
-       const bf = new Set([Lf.h, Lf.e, Df, ...tf, ...If, ...ff ? [nf.j] : []]);
-       return {
-         makers: new Set(tf),
-         roots: bf
-       }
+     function ox(xx) {
+       return (0, rx.f)() || Kx.g.includes(xx)
```

#### 48. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L538-L548` → after: `L653-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L653-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L653-L655) · [Before (L538-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L538-L548)

```diff
-     function Uf(ff) {
-       let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
-       const If = bf.i[ff],
-         ef = null === If || void 0 === If ? void 0 : If.meta.rootName,
-         zf = uf[tf];
-       if (!ef || !zf.roots.has(ef)) return null;
-       if ((0, Lf.n)(ef)) return (0, nf.A)(If.name) === tf ? af : null;
-       if (ef === nf.j) return df;
-       if (ef === Df) return If.name.endsWith("|Water") ? sf : null;
-       const [Xf, of] = Ef.f[(If.meta.rot || 1) - 1];
-       return (0, nf.C)(zf.makers.has(ef) ? "maker" : "user", [-Xf, 0, -of])
+     function fx(xx, Ex) {
+       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
+       return (0, rx.f)() || (0, Kx.e)(xx, Ex, Hx)
```

#### 49. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L551-L562` → after: `L658-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L658-L659) · [Before (L551-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L551-L562)

```diff
-     function Jf(ff, tf, If, ef) {
-       let Lf = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
-       const {
-         makers: Ef
-       } = uf[Lf];
-       return Cf.some(((df, sf) => {
-         var Df, zf;
-         let [uf, Xf, of] = df;
-         const Cf = ff(tf + uf, If + Xf, ef + of),
-           Jf = Uf(Cf, Lf);
-         return null !== Jf && Ef.has(null !== (Df = null === (zf = bf.i[Cf]) || void 0 === zf ? void 0 : zf.meta.rootName) && void 0 !== Df ? Df : "") && !(0, nf.D)(af, Jf, wf[sf])
-       }))
+     function cx(xx, Ex) {
+       return Ex === Bx.eb || (0, vx.g)(Ex) || ("all" === xx || xx.includes(Ex)) && ox(Ex)
```

#### 50. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L566-L567` → after: `L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L683) · [Before (L566-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L566-L567)

```diff
-       const tf = bf.i[ff];
-       return tf ? (0, nf.A)(tf.name) : null
+       return (0, ox.bb)(xx, Number.POSITIVE_INFINITY)
```

#### 51. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L572-L582` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L687) · [Before (L572-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L572-L582)

```diff
-       if (!Tf) {
-         Tf = new Map;
-         for (const ff of ["water", "cryo"])
-           for (let tf = 0; tf < 64; tf++)
-             for (const If of [!1, !0]) Tf.set((0, Lf.p)(ff, tf, If), {
-               sD: ff,
-               mask: tf,
-               full: If
-             })
-       }
-       return Tf.get(ff)
+       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fx(xx)).reduce(((Ex, Hx) => Ex + (0, ox._)(xx.achievements[Hx])), 0)
```

#### 52. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L588-L597` → after: `L690-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L690-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L690-L693) · [Before (L588-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L588-L597)

```diff
-     function Kf(ff, tf, If, ef, Lf, nf) {
-       return Cf.some(((Ef, af) => {
-         var df, sf, Df;
-         let [zf, uf, Xf] = Ef;
-         if (0 === (nf >> af & 1)) return !1;
-         const of = null !== (df = null === (sf = bf.i[ff(tf + zf, If + uf, ef + Xf)]) || void 0 === sf ? void 0 : sf.name) && void 0 !== df ? df : "", Cf = Of(of);
-         return Cf ? Cf.sD === Lf && Cf.full : (null !== (Df = function(ff) {
-           var tf;
-           return null !== (tf = kf.get(ff)) && void 0 !== tf ? tf : null
-         }(of)) && void 0 !== Df ? Df : 0) > 0
+     function Tx(xx, Ex, Hx) {
+       return fx(xx).filter((Kx => {
+         const rx = xx.achievements[Kx].progress;
+         return (null === rx || void 0 === rx ? void 0 : rx.counter) === Ex && rx.target > Hx
```

#### 53. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L600-L609` → after: `L696-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L696-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L696-L703) · [Before (L600-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L600-L609)

```diff
-     class lf {
-       constructor() {
-         this.reshapeOffsets = Cf
-       }
-       handles(ff) {
-         return null !== rf(ff)
-       }
-       affects(ff) {
-         var tf, If;
-         return Xf.has(null !== (tf = null === (If = bf.i[ff]) || void 0 === If ? void 0 : If.meta.rootName) && void 0 !== tf ? tf : "")
+ 
+     function px(xx) {
+       const Ex = Ex => (0, rx.g)(xx.scope, Ex),
+         Hx = Ex => (0, rx.g)(xx.scope, Ex, "counter");
+       return Object.keys(xx.achievements).every(Ex) && Object.keys(xx.counters).every(Hx) ? xx : {
+         ...xx,
+         achievements: (0, Kx.h)(xx.achievements, Ex),
+         counters: (0, Kx.h)(xx.counters, Hx)
```
