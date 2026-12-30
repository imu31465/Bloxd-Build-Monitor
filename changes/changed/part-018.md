# Changed — Bundle Modifications Report (Part 018 / 085)

- **Updated at**: `2026-12-31T00:30 JST`
- **Part**: `18 / 85` (**297** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 017](part-017.md) · [Part 019 →](part-019.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/278.js` (sc9uua.5741bbec → f61kqq.249dffbe · continued)

- **File**: `bundles/bloxd.io/chunks/js/278.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0)

#### 10. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L133-L210` → after: `L61-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L61-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/278.js#L61-L74) · [Before (L133-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/278.js#L133-L210)

```diff
-     function Jm(mm) {
-       let {
-         moreOptions: Hm,
-         onToggleMoreOptions: Um,
-         moreOptionsBelowPresets: xm
-       } = mm;
-       const {
-         t: Bm
-       } = (0, Dm.I)(), {
-         userContext: Pm,
-         isUserContextUpdating: Lm
-       } = (0, Km.e)(), [, Fm] = (0, dm.useReducer)((mm => mm + 1), 0), hm = (0, dm.useRef)({}), bm = (0, dm.useRef)(null), km = (0, dm.useRef)({}), lm = (0, Mm.b)(), Im = {
-         ...Pm.getPlayerCosmetics(),
-         ...bm.current
-       }, Qm = (0, dm.useRef)(null);
-       (0, dm.useEffect)((() => {
- ... (62 more removed lines; see GitHub link above)
+     function bm() {
+       const [mm, xm] = (0, am.useState)((() => {
+         if ((0, ym.l)(window.location.hostname, (0, Km.o)())) return window.location.href;
+         const mm = (0, Km.v)();
+         return null !== mm ? (0, ym.t)(window.location.href, mm) : void 0
+       }));
+       return (0, am.useEffect)((() => {
+         if (void 0 !== mm) return;
+         let Qm = !0;
+         return async function() {
+           if ((0, Om.j)(nm.d.localDomain)) return nm.d.localDomain;
+           try {
+             const mm = await fetch(Om.b, {
+                 cache: "no-store"
```

#### 11. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L212-L273` → after: `L76-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L76-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/278.js#L76-L88) · [Before (L212-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/278.js#L212-L273)

```diff
-               "aria-pressed": xm,
-               onClick: () => {
-                 (0, am.k)(`preset.${Um}`);
-                 const {
-                   eyes: mm,
-                   skin: Hm
-                 } = hm.current;
-                 Jm({
-                   ...dm,
-                   ...void 0 !== mm && {
-                     eyes: om("eyes", nm("eyes", dm.eyes)[0], mm)
-                   },
-                   ...void 0 !== Hm && {
-                     skin: om("skin", "0", Hm)
-                   }
-                 })
- ... (46 more removed lines; see GitHub link above)
+               {
+                 addresses: xm
+               } = await mm.json();
+             return Array.isArray(xm) && "string" === typeof xm[0] ? xm[0] : null
+           } catch (mm) {
+             return console.warn("The dev server gave no LAN address for the phone link", mm), null
+           }
+         }().then((mm => {
+           Qm && xm((0, ym.o)(window.location.href, mm, (0, Km.o)()))
+         })), () => {
+           Qm = !1
+         }
+       }), [mm]), mm
```

#### 12. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L280-L283` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/278.js#L93) · [Before (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/278.js#L280-L283)

```diff
-         disabled: Hm,
-         loading: Um,
-         onPress: dm,
-         held: xm
+         text: xm
```

#### 13. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L286-L304` → after: `L96-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L96-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/278.js#L96-L114) · [Before (L286-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/278.js#L286-L304)

```diff
-         t: Bm
-       } = (0, Dm.I)();
-       return (0, qm.jsxs)("div", {
-         className: Am()("OnboardingSignIn", {
-           OnboardingSignInHeld: xm
-         }),
-         "aria-hidden": xm || void 0,
-         children: [(0, qm.jsx)(Qm.d, {
-           className: "OnboardingSignInIcon",
-           name: "user"
-         }), (0, qm.jsx)("div", {
-           className: "OnboardingSignInText",
-           children: Bm("appPrompts:signInTitleOptional")
-         }), (0, qm.jsx)(Fm.d, {
-           className: "OnboardingSignInButton",
-           disabled: Hm || xm,
- ... (3 more removed lines; see GitHub link above)
+         data: Qm,
+         size: Om
+       } = (0, am.useMemo)((() => (0, Xm.encode)(xm, {
+         ecc: "M",
+         border: 4
+       })), [xm]), nm = Qm.flatMap(((mm, xm) => mm.map(((mm, Qm) => mm ? `M${Qm} ${xm}h1v1h-1z` : "")))).join("");
+       return (0, em.jsxs)("svg", {
+         className: "DevPhoneTestQr",
+         viewBox: `0 0 ${Om} ${Om}`,
+         shapeRendering: "crispEdges",
+         role: "img",
+         "aria-label": xm,
+         children: [(0, em.jsx)("rect", {
+           width: Om,
+           height: Om,
+           fill: "white"
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L513-L514` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/278.js#L121) · [Before (L513-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/278.js#L513-L514)

```diff
-         onFinish: Hm,
-         doneRef: Um
+         onDismiss: xm
```

#### 15. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L516-L609` → after: `L123-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L123-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/278.js#L123-L138) · [Before (L516-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/278.js#L516-L609)

```diff
-       const {
-         t: xm
-       } = (0, Dm.I)(), [Pm, Lm] = (0, dm.useState)(!1), km = (0, dm.useRef)(!1), Rm = Vm((() => {
-         Hm(km.current)
-       })), lm = mm => {
-         km.current = mm, Lm(mm), Rm.submit()
-       };
-       (0, dm.useEffect)((() => {
-         !Rm.busy && Pm && Lm(!1)
-       }), [Rm.busy, Pm]);
-       const Im = Rm.busy ? Pm ? "signIn" : "done" : null,
-         Nm = mm => ({
-           loading: Im === mm,
-           disabled: !Rm.ready || null !== Im && Im !== mm
-         }),
-         sm = Rm.ready && !Rm.busy ? () => {
- ... (78 more removed lines; see GitHub link above)
+       const Qm = bm(),
+         Xm = (0, am.useRef)({
+           run: 0,
+           at: -1 / 0
+         });
+       (0, Ym.e)("skipped"), (0, am.useEffect)((() => ((0, cm.D)(Fm, {
+         overridesPause: !0
+       }), () => {
+         (0, cm.B)(Fm)
+       })), []);
+       return (0, em.jsxs)("div", {
+         className: "DevPhoneTestOverlay",
+         children: [(0, em.jsxs)("h1", {
+           className: "DevPhoneTestTitle",
+           children: ["Test on your", " ", (0, em.jsx)("span", {
+             "data-click-sound": "off",
```

#### 16. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L611` → after: `L140-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L140-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/278.js#L140-L144) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/278.js#L611)

```diff
-               lm(!1)
+               const mm = performance.now();
+               Xm.current = {
+                 run: (0, ym.k)(Xm.current.run, Xm.current.at, mm),
+                 at: mm
+               }, Xm.current.run >= ym.e && ((0, Km.e)(), xm())
```

#### 17. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L613` → after: `L146-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L146-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/278.js#L146-L159) · [Before (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/278.js#L613)

```diff
-             children: xm("homePage:onboardingDone")
+             children: "p"
+           }), "hone"]
+         }), null === Qm && (0, em.jsx)("p", {
+           className: "DevPhoneTestBody",
+           children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100), or for a build reached through a tunnel, open the link npm run dev:phone-forward prints."
+         }), null !== Qm && void 0 !== Qm && (0, em.jsxs)(em.Fragment, {
+           children: [(0, em.jsx)("p", {
+             className: "DevPhoneTestBody",
+             children: "Scan to open this page."
+           }), (0, em.jsx)(Vm, {
+             text: Qm
+           }), (0, em.jsx)(gm.e, {
+             text: Qm,
+             shareLabel: "Send to phone"
```

#### 18. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L619` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/278.js#L165) · [Before (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/278.js#L619)

```diff
-   39739: (mm, Hm, Um) => {
+   39414: (mm, xm, Qm) => {
```

#### 19. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L621-L622` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/278.js#L167) · [Before (L621-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/278.js#L621-L622)

```diff
-       b: () => Bm,
-       e: () => Dm
+       encode: () => Nm
```

#### 20. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L624-L628` → after: `L169-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L169-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/278.js#L169-L222) · [Before (L624-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/278.js#L624-L628)

```diff
-     var dm = Um(2704),
-       xm = Um(1988);
-     const Am = new class {
-       constructor() {
-         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Ma … [truncated]
+     var am = (mm => (mm[mm.Border = -1] = "Border", mm[mm.Data = 0] = "Data", mm[mm.Function = 1] = "Function", mm[mm.Position = 2] = "Position", mm[mm.Timing = 3] = "Timing", mm[mm.Alignment = 4] = "Alignment", mm))(am || {});
+     const Xm = [1, 0],
+       Om = [2, 3],
+       nm = [3, 2],
+       gm = {
+         L: [0, 1],
+         M: Xm,
+         Q: Om,
+         H: nm
+       },
+       Ym = /^\d*$/,
+       cm = /^[A-Z0-9 $%*+./:-]*$/,
+       Km = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
+       ym = 1,
+       em = 40,
+       Fm = [
+ ... (38 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L630-L639` → after: `L224-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L224-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/278.js#L224-L231) · [Before (L630-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/278.js#L630-L639)

```diff
-       save(mm, Hm) {
-         mm !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = mm;
-         for (const [dm, xm] of Hm) this.pending.set(dm, xm);
-         if (null !== this.timer) return;
-         const Um = this.lastSentAt + 1100 - Date.now();
-         Um <= 0 ? this.send(mm) : (this.timer = setTimeout((() => {
-           this.sendHeld()
-         }), Um), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
-           "hidden" === document.visibilityState && this.sendHeld()
-         }))))
+       drawFunctionPatterns() {
+         for (let Qm = 0; Qm < this.size; Qm++) this.setFunctionModule(6, Qm, Qm % 2 === 0, am.Timing), this.setFunctionModule(Qm, 6, Qm % 2 === 0, am.Timing);
+         this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
+         const mm = this.getAlignmentPatternPositions(),
+           xm = mm.length;
+         for (let Qm = 0; Qm < xm; Qm++)
+           for (let am = 0; am < xm; am++) 0 === Qm && 0 === am || 0 === Qm && am === xm - 1 || Qm === xm - 1 && 0 === am || this.drawAlignmentPattern(mm[Qm], mm[am]);
+         this.drawFormatBits(0), this.drawVersion()
```

#### 22. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L641-L642` → after: `L233-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L233-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/278.js#L233-L243) · [Before (L641-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/278.js#L641-L642)

```diff
-       sendHeld() {
-         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
+       drawFormatBits(mm) {
+         const xm = this.ecc[1] << 3 | mm;
+         let Qm = xm;
+         for (let Xm = 0; Xm < 10; Xm++) Qm = Qm << 1 ^ 1335 * (Qm >>> 9);
+         const am = 21522 ^ (xm << 10 | Qm);
+         for (let Xm = 0; Xm <= 5; Xm++) this.setFunctionModule(8, Xm, um(am, Xm));
+         this.setFunctionModule(8, 7, um(am, 6)), this.setFunctionModule(8, 8, um(am, 7)), this.setFunctionModule(7, 8, um(am, 8));
+         for (let Xm = 9; Xm < 15; Xm++) this.setFunctionModule(14 - Xm, 8, um(am, Xm));
+         for (let Xm = 0; Xm < 8; Xm++) this.setFunctionModule(this.size - 1 - Xm, 8, um(am, Xm));
+         for (let Xm = 8; Xm < 15; Xm++) this.setFunctionModule(8, this.size - 15 + Xm, um(am, Xm));
+         this.setFunctionModule(8, this.size - 8, !0)
```

#### 23. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L644-L649` → after: `L245-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L245-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/278.js#L245-L263) · [Before (L644-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/278.js#L644-L649)

```diff
-       send(mm) {
-         const Hm = Array.from(this.pending, (mm => {
-           let [Hm, Um] = mm;
-           return {
-             Hx: Hm,
-             Ux: Um
+       drawVersion() {
+         if (this.version < 7) return;
+         let mm = this.version;
+         for (let Qm = 0; Qm < 12; Qm++) mm = mm << 1 ^ 7973 * (mm >>> 11);
+         const xm = this.version << 12 | mm;
+         for (let Qm = 0; Qm < 18; Qm++) {
+           const mm = um(xm, Qm),
+             am = this.size - 11 + Qm % 3,
+             Xm = Math.floor(Qm / 3);
+           this.setFunctionModule(am, Xm, mm), this.setFunctionModule(Xm, am, mm)
+         }
+       }
+       drawFinderPattern(mm, xm) {
+         for (let Qm = -4; Qm <= 4; Qm++)
+           for (let Xm = -4; Xm <= 4; Xm++) {
+             const Om = Math.max(Math.abs(Xm), Math.abs(Qm)),
+ ... (3 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L652-L655` → after: `L306-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L306-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/278.js#L306-L353) · [Before (L652-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/278.js#L652-L655)

```diff
-         this.pending.clear(), this.lastSentAt = Date.now();
-         const Um = ++this.sends;
-         for (const {
-             Hx: xm
+         return Km
+       }
+       drawCodewords(mm) {
+         if (mm.length !== Math.floor(Gm(this.version) / 8)) throw new RangeError("Invalid argument");
+         let xm = 0;
+         for (let Qm = this.size - 1; Qm >= 1; Qm -= 2) {
+           6 === Qm && (Qm = 5);
+           for (let am = 0; am < this.size; am++)
+             for (let Xm = 0; Xm < 2; Xm++) {
+               const Om = Qm - Xm,
+                 nm = 0 === (Qm + 1 & 2) ? this.size - 1 - am : am;
+               !this.types[nm][Om] && xm < 8 * mm.length && (this.modules[nm][Om] = um(mm[xm >>> 3], 7 - (7 & xm)), xm++)
+             }
+         }
+       }
+       applyMask(mm) {
+ ... (32 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L675-L676` → after: `L356-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L356-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/278.js#L356-L395) · [Before (L675-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/278.js#L675-L676)

```diff
-       get sendCount() {
-         return this.sends
+       getPenaltyScore() {
+         let mm = 0;
+         for (let am = 0; am < this.size; am++) {
+           let xm = !1,
+             Qm = 0;
+           const Xm = [0, 0, 0, 0, 0, 0, 0];
+           for (let Om = 0; Om < this.size; Om++) this.modules[am][Om] === xm ? (Qm++, 5 === Qm ? mm += 3 : Qm > 5 && mm++) : (this.finderPenaltyAddHistory(Qm, Xm), xm || (mm += 40 * this.finderPenaltyCountPatterns(Xm)), xm = this.modules[am][Om], Qm = 1);
+           mm += 40 * this.finderPenaltyTerminateAndCount(xm, Qm, Xm)
+         }
+         for (let am = 0; am < this.size; am++) {
+           let xm = !1,
+             Qm = 0;
+           const Xm = [0, 0, 0, 0, 0, 0, 0];
+           for (let Om = 0; Om < this.size; Om++) this.modules[Om][am] === xm ? (Qm++, 5 === Qm ? mm += 3 : Qm > 5 && mm++) : (this.finderPenaltyAddHistory(Qm, Xm), xm || (mm += 40 * this.finderPenaltyCountPatterns(Xm)), xm = this.modules[Om][am], Qm = 1);
+           mm += 40 * this.finderPenaltyTerminateAndCount(xm, Qm, Xm)
+         }
+ ... (24 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L678-L679` → after: `L397-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/278.js#L397-L398) · [Before (L678-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/278.js#L678-L679)

```diff
-       failedSince(mm) {
-         return [...this.unsaved.values()].some((Hm => Hm > mm))
+       finderPenaltyTerminateAndCount(mm, xm, Qm) {
+         return mm && (this.finderPenaltyAddHistory(xm, Qm), xm = 0), xm += this.size, this.finderPenaltyAddHistory(xm, Qm), this.finderPenaltyCountPatterns(Qm)
```

#### 27. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L681-L684` → after: `L400-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L400-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/278.js#L400-L401) · [Before (L681-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/278.js#L681-L684)

```diff
-       whenSaved() {
-         return null === this.timer ? this.inFlight : new Promise((mm => {
-           this.heldWaiters.push(mm)
-         }))
+       finderPenaltyAddHistory(mm, xm) {
+         0 === xm[0] && (mm += this.size), xm.pop(), xm.unshift(mm)
```

#### 28. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L686` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/278.js#L403) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/278.js#L686)

```diff
-     };
+     }
```

#### 29. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L688-L694` → after: `L405-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L405-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/278.js#L405-L419) · [Before (L688-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/278.js#L688-L694)

```diff
-     function Dm() {
-       const mm = Am.sendCount;
-       return {
-         whenSaved: async () => {
-           const Hm = await Am.whenSaved();
-           return Am.failedSince(mm) ? "failed" : Hm ? "saved" : "unsaved"
-         }
+     function Dm(mm, xm, Qm) {
+       if (xm < 0 || xm > 31 || mm >>> xm !== 0) throw new RangeError("Value out of range");
+       for (let am = xm - 1; am >= 0; am--) Qm.push(mm >>> am & 1)
+     }
+ 
+     function um(mm, xm) {
+       return 0 !== (mm >>> xm & 1)
+     }
+     class Pm {
+       constructor(mm, xm, Qm) {
+         if (this.mode = mm, this.numChars = xm, this.bitData = Qm, xm < 0) throw new RangeError("Invalid argument");
+         this.bitData = Qm.slice()
+       }
+       getData() {
+         return this.bitData.slice()
```

#### 30. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L699-L705` → after: `L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/278.js#L427) · [Before (L699-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/278.js#L699-L705)

```diff
-       for (const [Um, dm] of Hm) mm.setPlayerCosmetics(Um, dm);
-       if (null === dm.gameBridge.latest("connectedGame").websocketUrl) Am.save(mm, Hm);
-       else
-         for (const [Um, xm] of Hm) dm.gameBridge.send("updateMyCosmetic", {
-           Hx: Um,
-           Ux: xm
-         })
+       return mm[Math.floor((xm + 7) / 17) + 1]
```

#### 31. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L728` → after: `L431-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L431-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/278.js#L431-L433) · [Before (L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/278.js#L728)

```diff
-       return Pm[mm]
+       const xm = [];
+       for (const Qm of mm) Dm(Qm, 8, xm);
+       return new Pm(Am, mm.length, xm)
```

#### 32. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L732` → after: `L437-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L437-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/278.js#L437-L443) · [Before (L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/278.js#L732)

```diff
-       return (0, Bm.b)(mm) ? "outdated" : mm instanceof dm.b ? 429 === mm.httpCode ? "busy" : "server" : "offline"
+       if (!Tm(mm)) throw new RangeError("String contains non-numeric characters");
+       const xm = [];
+       for (let Qm = 0; Qm < mm.length;) {
+         const am = Math.min(mm.length - Qm, 3);
+         Dm(Number.parseInt(mm.substring(Qm, Qm + am), 10), 3 * am + 1, xm), Qm += am
+       }
+       return new Pm(tm, mm.length, xm)
```

#### 33. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L735-L741` → after: `L446-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L446-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/278.js#L446-L454) · [Before (L735-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/278.js#L735-L741)

```diff
-     function hm(mm, Hm, Um) {
-       return (0, Dm.postJsonWithMetricsCookiesAndJsonResponse)(`${Am.clientSideServerUrls.indexUrl}${Hm}`, Um, {
-         retries: 3
-       }, mm.getMetricsCookies()).catch((mm => (console.error("Bad response from the server when trying to change name:", Hm, mm), {
-         outcome: "failed",
-         failure: Fm(mm)
-       })))
+     function Sm(mm) {
+       if (!rm(mm)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
+       const xm = [];
+       let Qm;
+       for (Qm = 0; Qm + 2 <= mm.length; Qm += 2) {
+         let am = 45 * Km.indexOf(mm.charAt(Qm));
+         am += Km.indexOf(mm.charAt(Qm + 1)), Dm(am, 11, xm)
+       }
+       return Qm < mm.length && Dm(Km.indexOf(mm.charAt(Qm)), 6, xm), new Pm(Jm, mm.length, xm)
```

#### 34. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L745` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/278.js#L458) · [Before (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/278.js#L745)

```diff
-       return "outcome" in mm && "failed" === mm.outcome
+       return Ym.test(mm)
```

#### 35. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L749-L751` → after: `L462-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L462-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/278.js#L462-L470) · [Before (L749-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/278.js#L749-L751)

```diff
-       return console.error("Error when trying to get with new name from DB", mm), {
-         outcome: "refused",
-         message: mm
+       return cm.test(mm)
+     }
+ 
+     function dm(mm, xm) {
+       let Qm = 0;
+       for (const am of mm) {
+         const mm = Zm(am.mode, xm);
+         if (am.numChars >= 1 << mm) return Number.POSITIVE_INFINITY;
+         Qm += 4 + mm + am.bitData.length
```

#### 36. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L754-L759` → after: `L474-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L474-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/278.js#L474-L479) · [Before (L754-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/278.js#L754-L759)

```diff
-     async function km(mm) {
-       const Hm = await hm(mm, "/index/name/random", {});
-       return bm(Hm) ? Hm : "err" in Hm ? am(Hm.err) : (mm.setPlayerName(Hm.name), {
-         outcome: "changed",
-         name: Hm.name
-       })
+ 
+     function sm(mm) {
+       mm = encodeURI(mm);
+       const xm = [];
+       for (let Qm = 0; Qm < mm.length; Qm++) "%" !== mm.charAt(Qm) ? xm.push(mm.charCodeAt(Qm)) : (xm.push(Number.parseInt(mm.substring(Qm + 1, Qm + 3), 16)), Qm += 2);
+       return xm
```

#### 37. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L761-L770` → after: `L481-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L481-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/278.js#L481-L489) · [Before (L761-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/278.js#L761-L770)

```diff
-     async function Rm(mm, Hm) {
-       const Um = await hm(mm, "/index/name/update", {
-         name: Hm
-       });
-       return bm(Um) ? Um : "err" in Um ? am(Um.err) : Um.nameExists ? {
-         outcome: "taken"
-       } : (mm.setPlayerName(Hm), {
-         outcome: "changed",
-         name: Hm
-       })
+ 
+     function Gm(mm) {
+       if (mm < ym || mm > em) throw new RangeError("Version number out of range");
+       let xm = (16 * mm + 128) * mm + 64;
+       if (mm >= 2) {
+         const Qm = Math.floor(mm / 7) + 2;
+         xm -= (25 * Qm - 10) * Qm - 55, mm >= 7 && (xm -= 36)
+       }
+       return xm
```

#### 38. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L774-L777` → after: `L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/278.js#L493) · [Before (L774-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/278.js#L774-L777)

```diff
-       let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
-       const dm = 1 === Hm ? 1 : 10 ** (Hm - 1),
-         Am = String(dm + Math.floor(Um() * (10 ** Hm - dm)));
-       return `${mm.slice(0,xm.h-Hm)}${Am}`
+       return Math.floor(Gm(mm) / 8) - Fm[xm[0]][mm] * bm[xm[0]][mm]
```

#### 39. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L779-L782` → after: `L495-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L495-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/278.js#L495-L497) · [Before (L779-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/278.js#L779-L782)

```diff
-     const Im = [1, 2, 3, 4];
-     async function Nm(mm, Hm) {
-       const Um = await Rm(mm, Hm);
-       if ("taken" !== Um.outcome) return Um;
+ 
+     function hm(mm, xm) {
+       const Qm = xm.map((mm => 0));
```

#### 40. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L784-L789` → after: `L499-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L499-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/278.js#L499-L500) · [Before (L784-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/278.js#L784-L789)

```diff
-         const Um = lm(Hm, dm),
-           xm = await Rm(mm, Um);
-         if ("taken" !== xm.outcome) return xm
-       }
-       return {
-         outcome: "taken"
+         const mm = am ^ Qm.shift();
+         Qm.push(0), xm.forEach(((xm, am) => Qm[am] ^= Um(xm, mm)))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/279.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/279.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae)

#### 1. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L4-L90` → after: `L4-L5412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L4-L5412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/279.js#L4-L5412) · [Before (L4-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/279.js#L4-L90)

```diff
-   55284: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       CharacterCustomisationUI: () => pH
-     });
-     var dm = Um(50),
-       xm = Um(4741),
-       Am = Um(1376),
-       Dm = Um(1385),
-       Bm = Um(1319),
-       Pm = Um.n(Bm),
-       Lm = Um(793),
-       Fm = Um(451),
-       hm = Um(436),
-       bm = Um(483),
-       am = Um(1471),
-       km = Um(3741),
- ... (71 more removed lines; see GitHub link above)
+   39422: function(module, __unused_webpack_exports, __webpack_require__) {
+     var n;
+     this || self, n = function() {
+       return function() {
+         var __webpack_modules__ = {
+             4264: function(mm, xm, Qm) {
+               mm.exports = Qm(7588)
+             },
+             5036: function(mm, xm, Qm) {
+               Qm(1719), Qm(5677), Qm(6394), Qm(5334), Qm(6969), Qm(2021), Qm(8328), Qm(2129);
+               var am = Qm(1287);
+               mm.exports = am.Promise
+             },
+             2582: function(mm, xm, Qm) {
+               Qm(1646), Qm(6394), Qm(2004), Qm(462), Qm(8407), Qm(2429), Qm(1172), Qm(8288), Qm(1274), Qm(8201), Qm(6626), Qm(3211), Qm(9952), Qm(15), Qm(9831), Qm(7521), Qm(2972), Qm(6956), Qm(5222), Qm(2257);
+               var am = Qm(1287);
+ ... (5393 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L92-L105` → after: `L5414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR5414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L5414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/279.js#L5414) · [Before (L92-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/279.js#L92-L105)

```diff
-             const mm = await Dm.userContextManager.getCurrentUserContext();
-             if (dm = mm.whamm, this.unsaved.moveTo(mm.whamm), 0 === this.unsaved.slots.size) {
-               this.refresh();
-               break
-             }
-             const {
-               accountId: Hm,
-               data: xm
-             } = this.getState();
-             let Am = xm;
-             Hm === mm.whamm && null !== Am || (Am = this.unsaved.overlay(await zm.d.getSavedOutfits(mm)), this.refresh()), await zm.d.setSavedOutfits(mm, Am), this.unsaved.isFor(mm.whamm) && Am.forEach(((mm, Hm) => {
-               const dm = this.unsaved.slots.get(Hm);
-               void 0 === dm || dm === Um.get(Hm) ? this.unsaved.before.delete(Hm) : this.unsaved.before.set(Hm, mm)
-             }))
+             return this || new Function("return this")()
```

#### 3. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L107-L116` → after: `L5416-L10686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR5416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L5416-L10686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/279.js#L5416-L10686) · [Before (L107-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/279.js#L107-L116)

```diff
-             if (console.error("Failed to save outfits", Hm), this.getState().accountId === dm && [...this.unsaved.slots].every((mm => {
-                 let [Hm, dm] = mm;
-                 return Um.get(Hm) === dm
-               }))) {
-               const Hm = [...Um.values()].every(Im.g);
-               Jm.h.showMessage({
-                 translationKey: Hm ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
-               });
-               const dm = new Map(this.unsaved.before);
-               this.unsaved.before.clear(), this.update((mm => mm.map(((mm, Hm) => {
+             if ("object" == typeof window) return window
+           }
+         }(), __nested_webpack_require_223763__.o = function(mm, xm) {
+           return Object.prototype.hasOwnProperty.call(mm, xm)
+         };
+         var __nested_webpack_exports__ = {};
+         return function() {
+           __nested_webpack_require_223763__.d(__nested_webpack_exports__, {
+             default: function() {
+               return iO
+             }
+           }), __nested_webpack_require_223763__(5441), __nested_webpack_require_223763__(8765);
+           var mm = __nested_webpack_require_223763__(4296),
+             xm = __nested_webpack_require_223763__(5103),
+             Qm = {
+               one: function(mm, xm) {
+ ... (5255 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L118-L119` → after: `L10688-L10731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR10688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L10688-L10731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/279.js#L10688-L10731) · [Before (L118-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/279.js#L118-L119)

```diff
-                 return null !== (Um = dm.get(Hm)) && void 0 !== Um ? Um : mm
-               })))), mm = !0
+                 return Qm = xm.call(this) || this, (0, nm.S1n)((0, Xm.Z)(Qm), mm, cO, vO, nm.N8, {
+                   node: 0
+                 }), Qm
+               }
+               return (0, Om.Z)(Qm, xm), (0, mm.Z)(Qm, [{
+                 key: "node",
+                 get: function() {
+                   return this.$$.ctx[0]
+                 },
+                 set: function(mm) {
+                   this.$$set({
+                     node: mm
+                   }), (0, nm.yl1)()
+                 }
+               }]), Qm
+             }(nm.f_C),
+ ... (28 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L122-L218` → after: `L10734-L10791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR10734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L10734-L10791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/279.js#L10734-L10791) · [Before (L122-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/279.js#L122-L218)

```diff
-           for (const [mm, Hm] of Um) this.unsaved.slots.get(mm) === Hm && this.unsaved.slots.delete(mm)
-         }
-         this.sending = !1, mm && this.refresh()
-       }
-     }
-     const em = new Tm;
-     var Sm = Um(1814),
-       rm = Um(1361);
- 
-     function gm(mm) {
-       let {
-         wornOutfit: Hm,
-         onApply: Um
-       } = mm;
-       const {
-         t: xm
- ... (81 more removed lines; see GitHub link above)
+ 
+           function FO(mm, xm, Qm) {
+             var am;
+             return (0, nm.FIv)(mm, EX, (function(mm) {
+               return Qm(0, am = mm)
+             })), [am, function(xm) {
+               nm.cKT.call(this, mm, xm)
+             }]
+           }
+           var bO = function(mm) {
+               function xm(xm) {
+                 var Qm;
+                 return Qm = mm.call(this) || this, (0, nm.S1n)((0, Xm.Z)(Qm), xm, FO, eO, nm.N8, {}), Qm
+               }
+               return (0, Om.Z)(xm, mm), xm
+             }(nm.f_C),
+ ... (42 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L220-L265` → after: `L10793-L10912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR10793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L10793-L10912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/279.js#L10793-L10912) · [Before (L220-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/279.js#L220-L265)

```diff
-               })]
-             }, dm)
-           }))
-         })]
-       })
-     }
-     var ym = Um(151),
-       Em = Um(1820),
-       Vm = Um(4052);
- 
-     function Wm() {
-       (0, Vm.r)({
-         mode: "self",
-         source: "characterCustomisation",
-         openItem: "superRank"
-       })
- ... (30 more removed lines; see GitHub link above)
+               }, Qm._handleMutation = function(mm) {
+                 switch (mm.type) {
+                   case "childList":
+                     mm.removedNodes.length > 0 && this._onChildRemove(mm), mm.addedNodes.length > 0 && this._onChildAdd(mm);
+                     break;
+                   case "attributes":
+                     this._onAttributesChange(mm);
+                     break;
+                   case "characterData":
+                     this._onCharacterDataChange(mm)
+                 }
+               }, Qm._onChildRemove = function(mm) {
+                 var xm = this.nodeMap.get(mm.target);
+                 if (xm) {
+                   for (var Qm = 0; Qm < mm.removedNodes.length; Qm++) {
+                     var am = this.nodeMap.get(mm.removedNodes[Qm]);
+ ... (104 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L267-L280` → after: `L10914-L10932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR10914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L10914-L10932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/279.js#L10914-L10932) · [Before (L267-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/279.js#L267-L280)

```diff
-           },
-           soldRankUnlocks: !1
-         };
-         const Am = {
-           rank: Fm.k[xm].chatTag[0].str
-         };
-         return {
-           title: "homePage:creatorCape",
-           subtitle: Hm.some(Fm.p) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
-           textOpts: {
-             title: Am,
-             subtitle: {
-               ...Am,
-               tierRank: dm
+             gm.done ? xm(Ym) : Promise.resolve(Ym).then(am, Xm)
+           }
+ 
+           function PO(mm) {
+             return function() {
+               var xm = this,
+                 Qm = arguments;
+               return new Promise((function(am, Xm) {
+                 var Om = mm.apply(xm, Qm);
+ 
+                 function nm(mm) {
+                   uO(Om, am, Xm, nm, gm, "next", mm)
+                 }
+ 
+                 function gm(mm) {
+                   uO(Om, am, Xm, nm, gm, "throw", mm)
+ ... (3 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L282-L458` → after: `L10934-L11071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR10934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L10934-L11071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/279.js#L10934-L11071) · [Before (L282-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/279.js#L282-L458)

```diff
-           },
-           soldRankUnlocks: !1
-         }
-       }(dm, xm, Pm, bm), Nm = Am && Im;
-       return (0, rm.jsx)(Em.m, {
-         className: "RankLockedCosmeticPopup",
-         title: km,
-         subtitle: Rm,
-         textOpts: lm,
-         confirm: Nm ? {
-           text: "general:getItNow",
-           onClick: () => {
-             Dm(), Wm()
-           }
-         } : {
-           text: "general:ok",
- ... (161 more removed lines; see GitHub link above)
+           }
+           var tO = __nested_webpack_require_223763__(8270);
+ 
+           function JO(mm, xm) {
+             var Qm = Object.keys(mm);
+             if (Object.getOwnPropertySymbols) {
+               var am = Object.getOwnPropertySymbols(mm);
+               xm && (am = am.filter((function(xm) {
+                 return Object.getOwnPropertyDescriptor(mm, xm).enumerable
+               }))), Qm.push.apply(Qm, am)
+             }
+             return Qm
+           }
+ 
+           function AO(mm) {
+             for (var xm = 1; xm < arguments.length; xm++) {
+ ... (122 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L460-L463` → after: `L11073-L11075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR11073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L11073-L11075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/279.js#L11073-L11075) · [Before (L460-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/279.js#L460-L463)

```diff
-                     children: (0, rm.jsx)(jm.d, {
-                       name: km ? "minus" : "plus",
-                       "aria-hidden": !0
-                     })
+                     fail: function(mm) {
+                       am(mm)
+                     }
```

#### 10. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L465-L513` → after: `L11077-L11306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR11077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L11077-L11306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/279.js#L11077-L11306) · [Before (L465-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/279.js#L465-L513)

```diff
-                 })]
-               })]
-             }, bm)
-           }))
-         })]
-       })
-     }
-     var BH = Um(1544);
- 
-     function PH(mm) {
-       var Hm;
-       let {
-         Hx: Um,
-         Ux: dm,
-         colourGroup: xm,
-         onPickColour: Am
- ... (33 more removed lines; see GitHub link above)
+                 }))
+               }, am.setItem = function(mm, Qm) {
+                 return new Promise((function(am, Xm) {
+                   (0, xm.qt)("setStorage", {
+                     key: mm,
+                     data: Qm,
+                     success: function(mm) {
+                       am(mm)
+                     },
+                     fail: function(mm) {
+                       Xm(mm)
+                     }
+                   })
+                 }))
+               }, am.removeItem = function(mm) {
+                 return new Promise((function(Qm, am) {
+ ... (214 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L515-L656` → after: `L11308-L11309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR11308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L11308-L11309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/279.js#L11308-L11309) · [Before (L515-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/279.js#L515-L656)

```diff
-             }, Hm.rbg.join())
-           }))
-         })]
-       })
-     }
-     var LH = Um(46127),
-       FH = Um(7428);
- 
-     function hH(mm) {
-       let {
-         name: Hm
-       } = mm;
-       const {
-         t: Um
-       } = (0, am.I)(), {
-         clientEscMenuOptions: dm
- ... (126 more removed lines; see GitHub link above)
+             }
+           }
```

#### 12. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L658-L670` → after: `L11311-L11328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR11311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L11311-L11328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/279.js#L11311-L11328) · [Before (L658-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/279.js#L658-L670)

```diff
-         function km(mm, Hm, Um) {
-           let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-             xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 30;
-           const Bm = Am.current,
-             Pm = Bm.scrollTop,
-             Lm = mm();
-           Bm.scrollTop = Lm, Dm.current = Hm ? Lm : Bm.scrollTop;
-           const hm = Bm.scrollTop === Pm ? dm + 1 : 0;
-           if (xm <= 1 || hm > 2 && (!Hm || Math.abs(Bm.scrollTop - Lm) < 1)) return Fm.current = null, void Um();
-           Fm.current = requestAnimationFrame((() => {
-             km(mm, Hm, Um, hm, xm - 1)
-           }))
-         }
+           function fO(mm) {
+             var xm, Qm, am, Xm, Om, gm = mm[20] + "",
+               Ym = mm[5](mm[21]) + "";
+             return {
+               c: function() {
+                 xm = (0, nm.bGB)("div"), Qm = (0, nm.fLW)(gm), am = (0, nm.DhX)(), Xm = (0, nm.bGB)("div"), Om = (0, nm.fLW)(Ym), (0, nm.Ljt)(xm, "class", "vc-table-col"), (0, nm.Ljt)(Xm, "class", "vc-table-col vc-table-col-2")
+               },
+               m: function(mm, gm) {
+                 (0, nm.$Tr)(mm, xm, gm), (0, nm.R3I)(xm, Qm), (0, nm.$Tr)(mm, am, gm), (0, nm.$Tr)(mm, Xm, gm), (0, nm.R3I)(Xm, Om)
+               },
+               p: function(mm, xm) {
+                 1 & xm && gm !== (gm = mm[20] + "") && (0, nm.rTO)(Qm, gm), 1 & xm && Ym !== (Ym = mm[5](mm[21]) + "") && (0, nm.rTO)(Om, Ym)
+               },
+               d: function(mm) {
+                 mm && (0, nm.ogt)(xm), mm && (0, nm.ogt)(am), mm && (0, nm.ogt)(Xm)
+               }
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L672-L728` → after: `L11330-L11345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR11330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L11330-L11345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/279.js#L11330-L11345) · [Before (L672-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/279.js#L672-L728)

```diff
-         function Rm() {
-           if (null !== Fm.current) return;
-           const Hm = Am.current;
-           Dm.current = Hm.scrollTop;
-           const dm = Hm.getBoundingClientRect().top,
-             xm = Hm.scrollTop + Hm.clientHeight >= Hm.scrollHeight - 2;
-           let Bm = mm[0];
-           for (const Um of mm) {
-             const mm = Pm.current.get(Um);
-             mm && (xm || mm.getBoundingClientRect().top <= dm + 48) && (Bm = Um)
-           }
-           Bm !== Lm.current && (Lm.current = Bm, Um(Bm))
-         }
-         return (0, dm.useEffect)((() => {
-           if (UH) return;
-           const mm = new Map;
- ... (41 more removed lines; see GitHub link above)
+           function hO(mm) {
+             var xm, Qm, am, Xm, Om, gm, Ym;
+             return {
+               c: function() {
+                 xm = (0, nm.bGB)("div"), Qm = (0, nm.bGB)("textarea"), am = (0, nm.DhX)(), Xm = (0, nm.bGB)("div"), Om = (0, nm.bGB)("textarea"), (0, nm.Ljt)(Qm, "class", "vc-table-input"), (0, nm.Ljt)(xm, "class", "vc-table-col"), (0, nm.Ljt)(Om, "class", "vc-table-input"), (0,  … [truncated]
+               },
+               m: function(cm, Km) {
+                 (0, nm.$Tr)(cm, xm, Km), (0, nm.R3I)(xm, Qm), (0, nm.BmG)(Qm, mm[2]), (0, nm.$Tr)(cm, am, Km), (0, nm.$Tr)(cm, Xm, Km), (0, nm.R3I)(Xm, Om), (0, nm.BmG)(Om, mm[3]), gm || (Ym = [(0, nm.oLt)(Qm, "input", mm[11]), (0, nm.oLt)(Om, "input", mm[12])], gm = !0)
+               },
+               p: function(mm, xm) {
+                 4 & xm && (0, nm.BmG)(Qm, mm[2]), 8 & xm && (0, nm.BmG)(Om, mm[3])
+               },
+               d: function(mm) {
+                 mm && (0, nm.ogt)(xm), mm && (0, nm.ogt)(am), mm && (0, nm.ogt)(Xm), gm = !1, (0, nm.j7q)(Ym)
+               }
+             }
```

#### 14. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L730-L901` → after: `L11347-L11492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR11347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L11347-L11492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/279.js#L11347-L11492) · [Before (L730-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/279.js#L730-L901)

```diff
-         }
-       }(um, Tm, em, null !== (om = null === AH || void 0 === AH ? void 0 : AH.scrollTop) && void 0 !== om ? om : null);
-       (0, sH.f)(Vm, {
-         triedOn: BH,
-         clicked: kH,
-         colourIdx: bH
-       }, jH);
-       const [ZH, CH] = (0, dm.useState)(!1), nH = (0, dm.useRef)(null), oH = (0, dm.useRef)(null);
- 
-       function zH() {
-         null !== nH.current && (clearTimeout(nH.current), nH.current = null);
-         const mm = oH.current;
-         null !== mm && (oH.current = null, (0, fm.b)(Vm, [
-           ["emote", mm]
-         ]))
-       }
- ... (156 more removed lines; see GitHub link above)
+ 
+           function UO(mm) {
+             var xm, Qm, am, Xm, Om, gm;
+             return (xm = new Kx.Z({
+               props: {
+                 name: "delete"
+               }
+             })).$on("click", (function() {
+               return mm[14](mm[20])
+             })), am = new bx({
+               props: {
+                 content: [mm[20], mm[21]].join("=")
+               }
+             }), (Om = new Kx.Z({
+               props: {
+                 name: "edit"
+ ... (130 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L903-L905` → after: `L11494-L11498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR11494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L11494-L11498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/279.js#L11494-L11498) · [Before (L903-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/279.js#L903-L905)

```diff
-                 return {
-                   ...Um,
-                   [mm]: Hm
+               },
+               i: function(mm) {
+                 if (!Xm) {
+                   for (var xm = 0; xm < Om.length; xm += 1)(0, nm.Ui)(gm[xm]);
+                   Xm = !0
```

#### 16. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L907-L948` → after: `L11500-L11537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR11500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L11500-L11537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/279.js#L11500-L11537) · [Before (L907-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/279.js#L907-L948)

```diff
-               }));
-               else {
-                 var dm;
-                 if (BH[mm] && uH(mm), Hm === KH.current[mm]) return;
-                 (ZH || null !== (dm = qH.current) && void 0 !== dm && dm.isReady()) && JH(mm, Hm, !0)
-               }
-             },
-             children: ["profileEffect" === mm && (0, rm.jsx)(Xm.e, {
-               profileEffect: Hm,
-               name: Vm.getPlayerName(),
-               cosmetics: Vm.getPlayerCosmetics()
-             }), "profileEffect" !== mm && (0, rm.jsx)(Cm.e, {
-               Hx: mm,
-               Ux: Hm
-             }), Bm && (0, rm.jsx)(jm.d, {
-               name: "lock",
- ... (26 more removed lines; see GitHub link above)
+               },
+               o: function(mm) {
+                 gm = gm.filter(Boolean);
+                 for (var xm = 0; xm < gm.length; xm += 1)(0, nm.etI)(gm[xm]);
+                 Xm = !1
+               },
+               d: function(mm) {
+                 mm && (0, nm.ogt)(xm), (0, nm.RMB)(gm, mm), Km && Km.d()
+               }
+             }
+           }
+ 
+           function EO(mm, Qm, am) {
+             var Xm, Om = this && this.__awaiter || function(mm, xm, Qm, am) {
+                 return new(Qm || (Qm = Promise))((function(Xm, Om) {
+                   function nm(mm) {
+ ... (22 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L950-L965` → after: `L11539-L11805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR11539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L11539-L11805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/279.js#L11539-L11805) · [Before (L950-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/279.js#L950-L965)

```diff
-               }(SH, dm), Bm = Am || Dm, Lm = (0, Im.d)(xm, BH), Fm = !Lm && (0, Im.d)(dm, KH.current);
-               return (0, rm.jsx)(IH, {
-                 locked: Dm,
-                 children: (0, rm.jsxs)("div", {
-                   "data-pad-focusable": !0,
-                   className: Pm()("CharacterPresetCard", {
-                     CharacterPresetCardActive: Fm,
-                     CharacterPresetCardTryingOn: Lm
-                   }),
-                   onClick: () => {
-                     NH({
-                       kind: "characters",
-                       setName: Hm
-                     }), Bm && !(0, Gm.J)(dm, eH) ? function(mm) {
-                       (0, Im.d)(mm, BH) ? FH({}): FH({
-                         ...mm
+               },
+               gm = dO.getSingleton(dO, "VConsoleStorageModel"),
+               Ym = rO.updateTime;
+             (0, nm.FIv)(mm, Ym, (function(mm) {
+               return am(10, Xm = mm)
+             }));
+             var cm = [],
+               Km = -1,
+               ym = "",
+               em = "",
+               Fm = function() {
+                 am(1, Km = -1), am(2, ym = ""), am(3, em = "")
+               },
+               bm = function(mm) {
+                 return Om(void 0, void 0, void 0, SQ().mark((function xm() {
+                   return SQ().wrap((function(xm) {
+ ... (251 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L974-L1059` → after: `L11808-L11848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR11808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L11808-L11848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/279.js#L11808-L11848) · [Before (L974-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/279.js#L974-L1059)

```diff
-                   }), Bm && (0, rm.jsx)(jm.d, {
-                     name: "lock",
-                     className: "LockedCosmeticIcon"
-                   })]
-                 })
-               }, Hm)
-             }))
-           }), fH.map((mm => {
-             let [Hm, {
-               cosmetics: Um
-             }] = mm;
-             return (0, Gm.J)(Um, eH) && (0, rm.jsx)("div", {
-               className: "CharCustomisationSectionItems",
-               children: (0, Gm.e)(Um).map((mm => {
-                 let [Hm, Um] = mm;
-                 return dU(Hm, Um)
- ... (70 more removed lines; see GitHub link above)
+                     xm.compInstance.pluginList[mm.id].topbarList = am, xm.compInstance.pluginList = xm.compInstance.pluginList
+                   }
+                 })), mm.trigger("addTool", (function(Qm) {
+                   if (Qm) {
+                     for (var am = [], Xm = 0; Xm < Qm.length; Xm++) {
+                       var Om = Qm[Xm];
+                       am.push({
+                         name: Om.name || "Undefined",
+                         global: !!Om.global,
+                         data: Om.data,
+                         onClick: Om.onClick
+                       })
+                     }
+                     xm.compInstance.pluginList[mm.id].toolbarList = am, xm.compInstance.pluginList = xm.compInstance.pluginList
+                   }
+                 })), mm.isReady = !0, mm.trigger("ready")
+ ... (25 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1061-L1353` → after: `L11850-L11892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR11850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L11850-L11892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/279.js#L11850-L11892) · [Before (L1061-L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/279.js#L1061-L1353)

```diff
-               })
-             }), !ZH && (0, rm.jsx)(Qm.CharacterPreview, {
-               ref: qH,
-               forcedCosmetics: BH,
-               dL: pH.id,
-               emotePlaySeq: pH.seq,
-               nametag: OH,
-               xx: !0,
-               loadingOutfit: Vm.getPlayerCosmetics(),
-               onReady: () => {
-                 for (const mm of Lm.q) JH(mm, KH.current[mm], !1)
-               },
-               onDrawn: () => {},
-               onSetupFailed: () => {
-                 CH(!0)
-               }
- ... (277 more removed lines; see GitHub link above)
+                 return this.compInstance.pluginList = this.compInstance.pluginList, this.compInstance.activedPluginId == mm && (this.compInstance.activedPluginId = "", this._showFirstPluginWhenEmpty()), !0
+               }, Xm.show = function() {
+                 this.isInited && (this.compInstance.show = !0, this._triggerPluginsEvent("showConsole"))
+               }, Xm.hide = function() {
+                 this.isInited && (this.compInstance.show = !1, this._triggerPluginsEvent("hideConsole"))
+               }, Xm.showSwitch = function() {
+                 this.isInited && (this.compInstance.showSwitchButton = !0)
+               }, Xm.hideSwitch = function() {
+                 this.isInited && (this.compInstance.showSwitchButton = !1)
+               }, Xm.showPlugin = function(mm) {
+                 this.isInited && (this.pluginList[mm] || console.debug("[vConsole] Plugin `" + mm + "` does not exist."), this.compInstance.activedPluginId && this._triggerPluginEvent(this.compInstance.activedPluginId, "hide"), this.compInstance.activedPluginId = mm, this._trigge … [truncated]
+               }, Xm.setOption = function(mm, Qm) {
+                 if ("string" == typeof mm) {
+                   for (var am = mm.split("."), Xm = this.option, Om = 0; Om < am.length; Om++) {
+                     if ("__proto__" === am[Om] || "constructor" === am[Om] || "prototype" === am[Om]) return void console.debug("[vConsole] Cannot set `" + am[Om] + "` in `vConsole.setOption()`.");
+                     void 0 === Xm[am[Om]] && (Xm[am[Om]] = {}), Om === am.length - 1 && (Xm[am[Om]] = Qm), Xm = Xm[am[Om]]
+ ... (27 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/280.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/280.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db)

#### 1. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L4-L8` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L4-L8) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L4-L8)

```diff
-   40217: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => pm,
-       f: () => Mm,
-       h: () => sm
+   42496: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       isMoreOptionsInFooter: () => lm,
+       isOnboardingShort: () => Mm,
+       showOnboardingPopup: () => im
```

#### 2. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L10` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L10-L11) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L10)

```diff
-     var dm = Um(1319),
+     var am = Qm(54),
+       Xm = Qm(1349),
```

#### 3. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L12-L31` → after: `L13-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L13-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L13-L31) · [Before (L12-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L12-L31)

```diff
-       Am = Um(2068),
-       Dm = Um(436),
-       Bm = Um(4859),
-       Pm = Um(1471),
-       Lm = Um(2803),
-       Fm = Um(1946),
-       hm = Um(2923),
-       bm = Um(4052),
-       am = Um(4119),
-       km = Um(5383),
-       Rm = Um(4771),
-       lm = Um(5610),
-       Im = Um(6038),
-       Nm = Um(1361);
- 
-     function sm(mm, Hm) {
- ... (4 more removed lines; see GitHub link above)
+       nm = Qm(1469),
+       gm = Qm(1546),
+       Ym = Qm(1805),
+       cm = Qm(1934),
+       Km = Qm(1577),
+       ym = Qm(1136),
+       em = Qm(7385),
+       Fm = Qm(2059),
+       bm = Qm(135),
+       Vm = Qm(2052),
+       Dm = Qm(3765),
+       um = Qm(1397),
+       Pm = Qm(39441),
+       tm = Qm(3758),
+       Jm = Qm(3112),
+       Am = Qm(1394),
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L35-L37` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L35-L36) · [Before (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L35-L37)

```diff
-         waitingCount: Hm,
-         hasHyperRank: Um,
-         accruing: dm
+         open: xm,
+         onToggle: Qm
```

#### 5. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L41-L48` → after: `L40-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L40-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L40-L47) · [Before (L41-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L41-L48)

```diff
-       } = (0, Pm.I)(), bm = sm(Um, dm), Rm = dm && (0, Am.h)(Dm.d.id, Date.now()), lm = (0, Im.d)(bm && Rm);
-       if (!bm) return null;
-       const pm = () => {
-           (0, km.b)({
-             productId: Bm.f.id,
-             start: "ask",
-             source: "seasonPassGift"
-           })
+       } = (0, nm.A)();
+       return (0, km.jsxs)("button", {
+         type: "button",
+         className: "OnboardingMoreOptions",
+         "aria-expanded": xm,
+         "aria-controls": xm ? om : void 0,
+         onClick: () => {
+           xm || (0, em.e)("more"), Qm()
```

#### 6. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L50-L103` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L49-L50) · [Before (L50-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L50-L103)

```diff
-         Km = xm()("SeasonPassHyperUpsell", {
-           SeasonPassHyperUpsellWithTierGift: lm
-         });
-       return Um ? (0, Nm.jsxs)("div", {
-         className: Km,
-         children: [(0, Nm.jsxs)(Fm.o, {
-           className: "SeasonPassHyperUpsellButton",
-           onClick: pm,
-           children: [am.e, " ", Lm("homePage:giftHyperRank")]
-         }), lm && (0, Nm.jsx)(Im.c, {
-           className: "SeasonPassHyperUpsellButtonTierGift",
-           source: "seasonPassTierGift"
-         })]
-       }) : (0, Nm.jsxs)("div", {
-         className: Km,
-         children: [Hm > 0 && (0, Nm.jsx)("span", {
- ... (38 more removed lines; see GitHub link above)
+         children: [am("homePage:onboardingMoreOptions"), (0, km.jsx)(Zm.d, {
+           name: xm ? "caret-up" : "caret-down"
```

#### 7. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L109-L117` → after: `L60-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L60-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L60-L70) · [Before (L109-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L109-L117)

```diff
-       (0, Am.h)(Dm.d.id, Date.now()) ? (0, km.b)({
-         productId: Bm.f.id,
-         start: "me",
-         source: mm
-       }) : (0, bm.r)({
-         mode: "self",
-         source: mm,
-         openItem: "superRank"
-       })
+       return Vm.e.default.colourGroups[mm].colours.map(((mm, xm) => {
+         let {
+           rbg: Qm,
+           order: am
+         } = mm;
+         return {
+           rbg: Qm,
+           order: am,
+           index: xm
+         }
+       })).sort(((mm, xm) => mm.order - xm.order))
```

#### 8. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L119-L729` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L72-L73) · [Before (L119-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L119-L729)

```diff
-   },
-   40207: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => RH,
-       f: () => FH,
-       i: () => LH,
-       k: () => PH
-     });
-     var dm = Um(50),
-       xm = Um(1319),
-       Am = Um.n(xm),
-       Dm = Um(5261),
-       Bm = Um(3784),
-       Pm = Um(451);
-     var Lm = Um(1471),
-       Fm = Um(1814),
- ... (595 more removed lines; see GitHub link above)
+     const dm = rm("eyes"),
+       sm = rm("skin");
```

#### 9. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L731-L736` → after: `L75-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L75-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L75-L79) · [Before (L731-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L731-L736)

```diff
-     function Cm(mm) {
-       const Hm = Zm[mm];
-       return Hm.map((mm => ({
-         loot: mm,
-         probability: 1 / Hm.length
-       })))
+     function Gm(mm, xm) {
+       var Qm;
+       if (void 0 === xm || "default" !== (null === (Qm = (0, Dm.f)(mm, xm)) || void 0 === Qm ? void 0 : Qm.cosmeticPack)) return null;
+       const am = (0, Dm.d)(xm);
+       return am && [am[0], Number(am[1])]
```

#### 10. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L748-L749` → after: `L82-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L82-L83) · [Before (L748-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L748-L749)

```diff
-     function em(mm) {
-       return mm > 0 && mm < .001 ? `<${Tm.format(.001)}` : Tm.format(mm)
+     function fm(mm, xm, Qm) {
+       return `${mm}_${xm}_${Qm}`
```

#### 11. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L754-L769` → after: `L88-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L88-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L88-L91) · [Before (L754-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L754-L769)

```diff
-         open: Hm,
-         onToggle: Um
-       } = mm;
-       const {
-         t: dm
-       } = (0, Lm.I)();
-       return (0, um.jsx)(Jm.b, {
-         className: "ItemOddsToggle",
-         onClick: Um,
-         children: dm(Hm ? "itemOdds:hideOdds" : "itemOdds:seeOdds")
-       })
-     }
-     const rm = (0, dm.memo)((function(mm) {
-       let {
-         note: Hm,
-         groups: Um
+         label: xm,
+         colours: Qm,
+         picked: am,
+         onPick: Xm
```

#### 12. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L773` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L95) · [Before (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L773)

```diff
-       } = (0, Lm.I)(), xm = (0, zm.e)();
+       } = (0, nm.A)();
```

#### 13. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L775-L819` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L97) · [Before (L775-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L775-L819)

```diff
-         className: "ItemOdds",
-         role: "region",
-         "aria-label": dm("itemOdds:title"),
-         tabIndex: 0,
-         children: [(0, um.jsx)("p", {
-           className: "ItemOddsNote",
-           children: Hm
-         }), (xm ? Um : Um.slice(0, 1)).map((mm => (0, um.jsxs)("section", {
-           children: [(0, um.jsx)("h3", {
-             className: "ItemOddsRarity",
-             children: (0, um.jsx)(nm.e, {
-               tier: mm.rarity
-             })
-           }), void 0 !== mm.note && (0, um.jsx)("p", {
-             className: "ItemOddsNote",
-             children: mm.note
- ... (29 more removed lines; see GitHub link above)
+         className: "OnboardingColours",
```

#### 14. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L821-L828` → after: `L99-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L99-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L99-L125) · [Before (L821-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L821-L828)

```diff
-           className: "SeasonPassLotteryTicketCounts",
-           children: Hm.map((mm => {
-             let [Hm, Um] = mm;
-             return (0, um.jsxs)("span", {
-               className: "SeasonPassLotteryTicketCount SmallTextBold",
-               children: [Um, " ", (0, um.jsx)(nm.e, {
-                 tier: Hm
-               })]
+           className: "OnboardingColoursLabel",
+           children: xm
+         }), (0, km.jsx)("div", {
+           className: "OnboardingSwatches",
+           role: "radiogroup",
+           "aria-label": xm,
+           children: Qm.map(((mm, xm) => {
+             let {
+               rbg: Qm,
+               index: nm
+             } = mm;
+             return (0, km.jsx)("button", {
+               type: "button",
+               className: Om()("OnboardingSwatch", {
+                 OnboardingSwatchSelected: nm === am
+               }),
+ ... (11 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L840` → after: `L134-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L134-L136) · [Before (L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L840)

```diff
-         tickets: Hm
+         moreOptions: xm,
+         onToggleMoreOptions: Qm,
+         moreOptionsBelowPresets: Xm
```

#### 16. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L844-L860` → after: `L140-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L140-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L140-L156) · [Before (L844-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L844-L860)

```diff
-       } = (0, Lm.I)(), xm = (0, dm.useMemo)((() => Hm.map((mm => {
-         let [Hm] = mm;
-         const dm = function(mm) {
-           const {
-             enchantAtLevel: Hm
-           } = Zm[mm].find((mm => void 0 !== mm.enchantAtLevel));
-           return (0, Qm.j)(Hm).flatMap((mm => {
-             let {
-               item: Hm,
-               weight: Um
-             } = mm;
-             return Um > 0 ? [{
-               levels: Km[Hm],
-               probability: Um
-             }] : []
-           }))
- ... (1 more removed lines; see GitHub link above)
+       } = (0, nm.A)(), {
+         userContext: Ym,
+         isUserContextUpdating: cm
+       } = (0, Am.d)(), [, Km] = (0, am.useReducer)((mm => mm + 1), 0), ym = (0, am.useRef)({}), Fm = (0, am.useRef)(null), Vm = (0, am.useRef)({}), Dm = (0, Jm.d)(), Zm = {
+         ...Ym.getPlayerCosmetics(),
+         ...Fm.current
+       }, rm = (0, am.useRef)(null);
+       (0, am.useEffect)((() => {
+         var mm;
+         xm && (null === (mm = rm.current) || void 0 === mm || mm.scrollIntoView({
+           block: "nearest"
+         }))
+       }), [xm]);
+       const Um = (mm, xm) => {
+           (0, Pm.e)(mm, Object.entries(xm)), Dm.current ? Km() : mm.publishUpdateIfCurrent()
+         },
+ ... (1 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L862-L887` → after: `L158-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L158-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L158-L206) · [Before (L862-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L862-L887)

```diff
-             levels: Hm,
-             probability: Um
-           } = mm;
-           return `${Hm}\xa0(${em(Um)})`
-         }));
-         return {
-           rarity: Hm,
-           note: Um("seasonPassCurrencies:smpLotteryEnchantmentOdds", {
-             odds: dm.join(", ")
-           }),
-           items: Cm(Hm).map((mm => {
-             let {
-               loot: {
-                 item: Hm,
-                 amount: dm,
-                 enchantAtLevel: xm
- ... (10 more removed lines; see GitHub link above)
+             isDefault: xm = !1
+           } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+           const Qm = {
+             ...!cm && Ym.isLoggedIn() ? Vm.current : Fm.current,
+             ...mm
+           };
+           if (!cm) return Fm.current = null, Vm.current = {}, void Um(Ym, Qm);
+           Fm.current = Qm, xm || (Vm.current = {
+             ...Vm.current,
+             ...mm
+           }), Km(), um.userContextManager.getCurrentUserContext().then((mm => {
+             if (Fm.current !== Qm) return;
+             Fm.current = null;
+             const xm = Vm.current;
+             Vm.current = {};
+             const am = mm.isLoggedIn() ? xm : Qm;
+ ... (33 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L889-L890` → after: `L208-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L208-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L208-L234) · [Before (L889-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L889-L890)

```diff
-               probability: Am
-             }
+               "aria-label": gm("homePage:onboardingPreset", {
+                 number: xm + 1
+               }),
+               "aria-pressed": Xm,
+               onClick: () => {
+                 (0, em.e)(`preset.${Qm}`);
+                 const {
+                   eyes: mm,
+                   skin: xm
+                 } = ym.current;
+                 Nm({
+                   ...am,
+                   ...void 0 !== mm && {
+                     eyes: fm("eyes", Gm("eyes", am.eyes)[0], mm)
+                   },
+                   ...void 0 !== xm && {
+ ... (11 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L892-L896` → after: `L236-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L236-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L236-L271) · [Before (L892-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L892-L896)

```diff
-         }
-       }))), [Hm, Um]);
-       return (0, um.jsx)(rm, {
-         note: Um("seasonPassCurrencies:smpLotteryOddsNote"),
-         groups: xm
+         }), Xm && (0, km.jsx)(Sm, {
+           open: xm,
+           onToggle: Qm
+         }), xm && (0, km.jsxs)("div", {
+           ref: rm,
+           id: om,
+           className: "OnboardingMore",
+           children: [(0, km.jsx)("div", {
+             className: "OnboardingMorePreview",
+             children: (0, km.jsx)(tm.d, {
+               cosmetics: Zm
+             })
+           }), (0, km.jsxs)("div", {
+             className: "OnboardingMoreColours",
+             children: [(0, km.jsx)(hm, {
+               label: gm("homePage:onboardingEyeColour"),
+ ... (20 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L899-L907` → after: `L274-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L274-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L274-L278) · [Before (L899-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L899-L907)

```diff
-     var Em = Um(5878),
-       Vm = Um(2803),
-       Wm = Um(2202),
-       Om = Um(4911),
-       fm = Um(1946),
-       Gm = Um(7291),
-       wm = Um(39739),
-       Ym = Um(5273),
-       im = Um(4741);
+     var Nm = Qm(1518),
+       wm = Qm(16),
+       Im = Qm(39436),
+       Em = Qm(1949),
+       Bm = Qm(2307);
```

#### 21. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L915-L931` → after: `L283-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L283-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L283-L311) · [Before (L915-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L915-L931)

```diff
-       } = (0, Lm.I)(), {
-         userContext: dm
-       } = (0, sm.e)(), xm = (0, im.e)(), Am = dm.getOwnedCosmeticPacks(), Dm = (0, hm.z)(Hm);
-       if ("cosmetic" !== Hm.kind || null === Hm.pack || !Am.includes(Hm.pack) || null === Dm) return null;
-       const Bm = function(mm, Hm, Um) {
-         if (0 === Object.keys(Um.cosmetics).length) return null === Um.emote ? null : (0, Ym.A)(mm).includes(Um.emote) ? [] : [
-           ["emote", (0, Ym.n)(mm, Um.emote)]
-         ];
-         return (0, Ym.w)(mm, Um.cosmetics, Hm)
-       }(dm, Am, Dm);
-       if (null === Bm) return null;
-       const Pm = 0 === Bm.length;
-       return (0, um.jsxs)(fm.d, {
-         className: "SeasonPassRewardPreviewEquip",
-         disabled: Pm,
-         onClick: () => {
- ... (1 more removed lines; see GitHub link above)
+       } = (0, nm.A)(), {
+         userContext: Qm,
+         isUserContextUpdating: Xm
+       } = (0, Am.d)(), Om = Xm ? null : Qm.getPlayerName(), gm = (0, am.useRef)(null), [Ym, Km] = (0, am.useState)((() => null === Om ? (0, Nm.f)() : null)), [ym, Fm] = (0, am.useState)(null), [bm, Vm] = (0, am.useState)(!1), [Dm, um] = (0, am.useState)(!1), Pm = (0, am.useRef)(" … [truncated]
+         gm.current && (gm.current.value = mm), Km(mm)
+       }, Gm = (0, am.useRef)(!1);
+       (0, am.useEffect)((() => {
+         var mm, xm;
+         !Dm && Gm.current && (Gm.current = !1, null === (mm = gm.current) || void 0 === mm || mm.focus(), null === (xm = gm.current) || void 0 === xm || xm.select())
+       }), [Dm]);
+       const fm = (0, am.useRef)(null);
+       (0, am.useEffect)((() => {
+         var mm;
+         null !== ym && (null === (mm = fm.current) || void 0 === mm || mm.scrollIntoView({
+           block: "nearest"
+         }))
+ ... (13 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L933-L969` → after: `L313-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L313-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L313-L322) · [Before (L933-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L933-L969)

```diff
-         children: [Pm && (0, um.jsx)(Rm.d, {
-           name: "check"
-         }), Um(Pm ? "seasonPass:equipped" : "seasonPass:equip")]
-       })
-     }
-     var HH = Um(40214),
-       UH = Um(40217),
-       dH = Um(5884);
- 
-     function xH(mm) {
-       let {
-         reward: Hm,
-         rewardKey: Um,
-         tileState: xm,
-         claiming: Am,
-         hasHyperRank: Dm,
- ... (21 more removed lines; see GitHub link above)
+         pm = (mm, xm) => {
+           var Qm, am;
+           if (Tm.current === mm) return Pm.current = null !== (Qm = null === (am = dm.current) || void 0 === am ? void 0 : am.outcome) && void 0 !== Qm ? Qm : "RK", void Um();
+           Tm.current = mm, Fm(xm)
+         },
+         lm = mm => "refused" === mm.outcome ? mm.message : xm((0, Im.e)(mm.failure)),
+         Mm = mm => !(mm.length >= Nm.j) && (Fm({
+           kind: "error",
+           message: xm("homePage:changeNameMinLengthError", {
+             length: Nm.j
```

#### 23. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L971-L1008` → after: `L324-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L324-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L324-L340) · [Before (L971-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L971-L1008)

```diff
-         })))
-       }), [Pm, Xm]);
-       return (0, um.jsxs)(um.Fragment, {
-         children: [(0, um.jsxs)("div", {
-           className: "SeasonPassRewardPreviewActions",
-           children: ["claimed" === xm && (0, um.jsx)(mH, {
-             reward: Hm
-           }), "claimable" === xm && (0, um.jsx)(fm.h, {
-             loading: Am,
-             padDefaultFocus: !0,
-             onClick: () => {
-               hm(Fm ? "use" : void 0)
-             },
-             children: km(Fm ? "seasonPass:useNow" : "seasonPass:claimShort")
-           }), (null !== Bm || Nm) && (0, um.jsx)(fm.h, {
-             className: "SeasonPassRewardPreviewSkip",
- ... (22 more removed lines; see GitHub link above)
+         }), !0),
+         im = mm => {
+           var am, Xm, nm;
+           mm.toLowerCase() !== (null === (am = null !== (Xm = null === (nm = dm.current) || void 0 === nm ? void 0 : nm.name) && void 0 !== Xm ? Xm : Om) || void 0 === am ? void 0 : am.toLowerCase()) ? Mm(mm) || hm((0, Im.c)(Qm, mm), (Qm => {
+             "taken" !== Qm.outcome ? "refused" !== Qm.outcome && "failed" !== Qm.outcome ? Qm.name !== mm ? (Pm.current = "suffixed", dm.current = {
+               name: Qm.name,
+               outcome: Pm.current
+             }, sm(Qm.name), Fm({
+               kind: "suffixed",
+               taken: mm,
+               name: Qm.name
+             })) : Um() : pm(mm, {
+               kind: "error",
+               message: lm(Qm)
+             }) : pm(mm, {
+               kind: "error",
+ ... (1 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1010-L1029` → after: `L342-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L342-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L342-L365) · [Before (L1010-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L1010-L1029)

```diff
-           }), !Dm && Im && (0, um.jsxs)(fm.o, {
-             className: "SeasonPassRewardPreviewHyper",
-             onClick: () => {
-               bm(), (0, UH.f)(`seasonPassLocked:${tm}`)
-             },
-             analyticsClick: {
-               id: "season_pass.get_hyper",
-               value: tm
-             },
-             children: [(0, um.jsx)(Mm.b, {}), " ", km("homePage:getHyperRank")]
-           })]
-         }), "claimable" === xm && Fm && (0, um.jsxs)(Jm.b, {
-           className: "SeasonPassRewardPreviewSaveForLater",
-           disabled: Am,
-           onClick: () => {
-             const mm = Um;
- ... (4 more removed lines; see GitHub link above)
+           })) : Um()
+         };
+       (0, am.useEffect)((() => {
+         if (!Dm || null !== Om || !Sm.current) return;
+         const mm = setTimeout((() => {
+           Sm.current = !1, um(!1), pm(rm, {
+             kind: "noAccount"
+           })
+         }), 2e4);
+         return () => {
+           clearTimeout(mm)
+         }
+       }), [Dm, Om]), (0, am.useEffect)((() => {
+         if (null === Om) return;
+         const mm = om.current && "RK" === Pm.current && Qm.isLoggedIn();
+         om.current = !1, Tm.current = null, "noAccount" === (null === ym || void 0 === ym ? void 0 : ym.kind) && Fm(null), mm && sm(Om), Sm.current && (Sm.current = !1, um(!1), im(mm ? Om : rm))
+ ... (8 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1031-L1038` → after: `L367-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L367-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L367-L437) · [Before (L1031-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L1031-L1038)

```diff
-           children: [(0, um.jsx)(Gm.d, {}), km("seasonPass:saveForLater")]
-         }), null !== pm && (0, um.jsxs)("div", {
-           className: "SeasonPassRewardPreviewError SmallTextBold",
-           children: [(0, um.jsx)(Rm.d, {
-             name: "triangle-exclamation"
-           }), " ", km(pm)]
-         })]
-       })
+           children: [(0, km.jsx)("div", {
+             className: "OnboardingSubtitle",
+             children: xm("general:name")
+           }), null === rm && (0, km.jsx)(Em.c, {}), null !== rm && (0, km.jsxs)("div", {
+             className: "OnboardingNameRow",
+             children: [(0, km.jsx)(Bm.b, {
+               className: "OnboardingNameInput",
+               ariaLabel: xm("general:name"),
+               maxLength: Nm.g,
+               defaultValue: rm,
+               domRef: gm,
+               forcedText: Dm ? rm : null,
+               onEnter: () => {
+                 var mm;
+                 null === (mm = gm.current) || void 0 === mm || mm.blur()
+               },
+ ... (55 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1044-L1050` → after: `L440-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L440-L441) · [Before (L1044-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L1044-L1050)

```diff
-     function PH(mm, Hm) {
-       let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       LH((0, um.jsx)(bH, {
-         reward: mm,
-         rewardKey: Hm,
-         confirmedSkipPrice: Um
-       }))
+     function lm(mm) {
+       return mm < 500
```

#### 27. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1054-L1059` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L445) · [Before (L1054-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L1054-L1059)

```diff
-       const Hm = Fm.NotificationProvider.showCustomPopup({
-         body: mm
-       });
-       BH = Hm, Hm.getResult().finally((() => {
-         BH === Hm && (BH = null)
-       }))
+       return mm < 320
```

#### 28. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1063-L1064` → after: `L449-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L449-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L449-L473) · [Before (L1063-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L1063-L1064)

```diff
-       var mm;
-       null === (mm = BH) || void 0 === mm || mm.tearDownNotification()
+       const mm = {
+           finished: !1
+         },
+         xm = {
+           press: null
+         };
+       return Ym.NotificationProvider.showCustomPopup({
+         body: Qm => (0, km.jsx)(Wm, {
+           onFinish: () => {
+             mm.finished || ((0, em.d)(), mm.finished = !0, Qm())
+           },
+           doneRef: xm
+         }),
+         middleScreenPopupClassName: "OnboardingPopup",
+         disableExitButton: !0,
+         ignoreBackgroundPress: !0,
+ ... (9 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1077-L1079` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L478-L479) · [Before (L1077-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L1077-L1079)

```diff
-         reward: Um,
-         rewardKey: xm,
-         confirmedSkipPrice: Bm
+         onFinish: xm,
+         doneRef: Qm
```

#### 30. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1082-L1096` → after: `L482-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L482-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L482-L509) · [Before (L1082-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L1082-L1096)

```diff
-         t: Pm,
-         selectedLanguage: Fm
-       } = (0, Lm.I)(), {
-         userContext: Im
-       } = (0, sm.e)(), pm = (0, am.k)("listen"), Km = "loaded" === pm.status ? pm.view : null, Qm = (0, hm.F)(Um), qm = (0, dm.useMemo)((() => null === Qm ? (0, hm.z)(Um) : null), [Um, Qm]), {
-         tier: cm,
-         track: Xm
-       } = xm, tm = null !== Km && cm === Km.config.tierCount, jm = null !== (Hm = null === Km || void 0 === Km ? void 0 : Km.tileState(xm)) && void 0 !== Hm ? Hm : null, Zm = (0, km.e)((0, hm.q)(Um)), Cm = (0, AH.x)(), nm = (0, dm.useMemo)((() => (0, hm.x)(Um)), [Um]), [om, zm] = … [truncated]
-         bonuses: em,
-         loading: Sm
-       } = (0, DH.c)(null !== Tm), rm = null === Tm ? void 0 : em.get(Tm), Vm = (null === rm || void 0 === rm ? void 0 : rm.track) === Xm ? "held" : jm;
-       return (0, um.jsxs)("div", {
-         className: Am()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${Xm}`, {
-           SeasonPassRewardPreviewFinal: tm,
-           SeasonPassRewardPreviewLottery: null !== nm
+         t: Xm
+       } = (0, nm.A)(), Ym = pm(xm), Fm = Ym.ready && !Ym.busy ? Ym.submit : null;
+       (0, am.useEffect)((() => (Qm.press = Fm, () => {
+         Qm.press = null
+       })));
+       const [bm, Vm] = (0, am.useState)(!1), Dm = function(mm) {
+         const [xm, Qm] = (0, am.useState)(!1);
+         return (0, am.useLayoutEffect)((() => {
+           if (mm) return (0, gm.b)((mm => {
+             let {
+               height: xm
+             } = mm;
+             Qm(Mm(xm))
+           }))
+         }), [mm]), mm && xm
+       }(Ym.hadFocus), um = (0, am.useRef)(null);
+ ... (12 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1098-L1099` → after: `L511-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L511-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L511-L512) · [Before (L1098-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L1098-L1099)

```diff
-         children: [(0, um.jsx)(lm.b, {
-           children: (0, hm.m)(Um, Pm, Fm.code)
+         children: [(0, km.jsx)(Km.c, {
+           children: Xm("homePage:onboardingTitle")
```

#### 32. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1101-L1114` → after: `L514-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L514-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L514-L519) · [Before (L1101-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L1101-L1114)

```diff
-           className: "SeasonPassRewardPreviewHeader",
-           children: [(0, um.jsx)("span", {
-             className: "SeasonPassRewardPreviewTier SmallTextBold",
-             children: Pm("seasonPass:previewTier", {
-               tier: cm
-             })
-           }), (0, um.jsxs)("span", {
-             className: "SeasonPassRewardPreviewTrack SmallTextBold",
-             children: ["hyper" === Xm ? (0, um.jsx)(Mm.b, {}) : (0, um.jsx)(Rm.d, {
-               name: "star"
-             }), Pm("hyper" === Xm ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
-           }), tm && (0, um.jsx)("span", {
-             className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
-             children: Pm("seasonPass:finalReward")
+           className: "OnboardingBody",
+           ref: um,
+           children: [Ym.field, (0, km.jsx)(Um, {
+             moreOptions: bm,
+             onToggleMoreOptions: tm,
+             moreOptionsBelowPresets: !Pm
```

#### 33. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1117-L1165` → after: `L522-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L522-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L522-L532) · [Before (L1117-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L1117-L1165)

```diff
-           className: Am()("SeasonPassRewardPreviewStage", {
-             SeasonPassRewardPreviewStageGameArt: null !== Zm.src
-           }),
-           style: null !== Zm.src ? {
-             "--previewGameArt": `url("${Zm.src}")`
-           } : void 0,
-           children: [null !== Qm && (0, um.jsx)("div", {
-             className: "SeasonPassRewardPreviewProfileEffect",
-             children: (0, um.jsx)(Nm.e, {
-               profileEffect: Qm,
-               name: Im.getPlayerName(),
-               cosmetics: Im.getPlayerCosmetics()
-             })
-           }), null !== qm && (0, um.jsx)(RH, {
-             outfit: qm
-           }), null !== Jm && (0, um.jsx)(ym, {
- ... (33 more removed lines; see GitHub link above)
+           className: "OnboardingFooter",
+           children: [Pm && (0, km.jsx)(Sm, {
+             open: bm,
+             onToggle: tm
+           }), (0, km.jsx)(cm.l, {
+             className: "OnboardingPrimaryButton",
+             padDefaultFocus: !0,
+             loading: Ym.busy,
+             disabled: !Ym.ready,
+             onClick: Ym.submit,
+             children: Xm("homePage:onboardingDone")
```

#### 34. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1234` → after: `L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L538) · [Before (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L1234)

```diff
-   40214: (mm, Hm, Um) => {
+   39441: (mm, xm, Qm) => {
```

#### 35. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1237-L1293` → after: `L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L541) · [Before (L1237-L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L1237-L1293)

```diff
-       h: () => am
-     });
-     Um(6044);
-     var dm = Um(50),
-       xm = Um(1972),
-       Am = Um(5352),
-       Dm = Um(5846),
-       Bm = Um(5218),
-       Pm = Um(5423),
-       Lm = Um(5878),
-       Fm = Um(1361);
- 
-     function hm(mm) {
-       let {
-         cancel: Hm
-       } = mm;
- ... (41 more removed lines; see GitHub link above)
+       f: () => nm
```

#### 36. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1295-L1296` → after: `L543-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L543-L544) · [Before (L1295-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L1295-L1296)

```diff
-     var dm = Um(2704),
-       xm = Um(1988);
+     var am = Qm(2695),
+       Xm = Qm(1994);
```

#### 37. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1319-L1320` → after: `L567-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L567-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L567-L568) · [Before (L1319-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L1319-L1320)

```diff
-             Hx: Hm,
-             Ux: Um
+             CQ: xm,
+             RQ: Qm
```

#### 38. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1326` → after: `L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L574) · [Before (L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L1326)

```diff
-             Hx: xm
+             CQ: Xm
```

#### 39. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1331` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L579) · [Before (L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L1331)

```diff
-                 Hx: dm
+                 CQ: am
```

#### 40. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1337` → after: `L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L585) · [Before (L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L1337)

```diff
-         const Dm = xm.d.updateCosmetics(mm, Hm).then((() => (dm(!0), !0)), (mm => (console.error("Failed to update cosmetics", mm), dm(!1), !1))),
+         const nm = Xm.b.updateCosmetics(mm, xm).then((() => (am(!0), !0)), (mm => (console.error("Failed to update cosmetics", mm), am(!1), !1))),
```

#### 41. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1374-L1375` → after: `L622-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L622-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L622-L623) · [Before (L1374-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L1374-L1375)

```diff
-           Hx: Um,
-           Ux: xm
+           CQ: Qm,
+           RQ: Xm
```

#### 42. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1379` → after: `L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L627) · [Before (L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L1379)

```diff
-   40021: (mm, Hm, Um) => {
+   39436: (mm, xm, Qm) => {
```

#### 43. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1381` → after: `L629-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L629-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L629-L630) · [Before (L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L1381)

```diff
-       d: () => bm,
+       c: () => Pm,
+       e: () => cm,
```

#### 44. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1383-L1385` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L632) · [Before (L1383-L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L1383-L1385)

```diff
-       j: () => hm,
-       n: () => Lm,
-       r: () => Pm
+       j: () => bm
```

#### 45. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1387-L1469` → after: `L634-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L634-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L634-L638) · [Before (L1387-L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L1387-L1469)

```diff
-     var dm = Um(151);
-     const xm = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
-       Am = {
-         Damage: {
-           translationKey: "enchantments:damageDescription"
-         },
-         "Attack Speed": {
-           translationKey: "enchantments:attackSpeedDescription"
-         },
-         "Critical Damage": {
-           translationKey: "enchantments:criticalDamageDescription"
-         },
-         Protection: {
-           translationKey: "enchantments:protectionDescription"
-         },
-         Health: {
- ... (67 more removed lines; see GitHub link above)
+     var am = Qm(433),
+       Xm = Qm(1518),
+       Om = Qm(1485),
+       nm = Qm(1397),
+       gm = Qm(2397);
```

#### 46. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1471-L1520` → after: `L640-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L640-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L640-L643) · [Before (L1471-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L1471-L1520)

```diff
-       "Wood Enchanting Table": [{
-         min: 1,
-         max: 2
-       }, {
-         min: 3,
-         max: 4
-       }, {
-         min: 5,
-         max: 6
-       }],
-       "Stone Enchanting Table": [{
-         min: 2,
-         max: 4
-       }, {
-         min: 5,
-         max: 10
- ... (34 more removed lines; see GitHub link above)
+       offline: "homePage:onboardingNameNoAccount",
+       outdated: "general:updatedReloading",
+       busy: "homePage:changeNameTooFast",
+       server: "homePage:changeNameFailed"
```

#### 47. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1524` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L647) · [Before (L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L1524)

```diff
-       return xm.includes(mm)
+       return Ym[mm]
```

#### 48. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1528-L1529` → after: `L651-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L651-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L651-L660) · [Before (L1528-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L1528-L1529)

```diff
-       var Hm;
-       return !0 === (null === mm || void 0 === mm || null === (Hm = mm.customAttributes) || void 0 === Hm ? void 0 : Hm.cannotEnchant)
+       return (0, gm.d)(mm) ? "outdated" : mm instanceof am.d ? 429 === mm.httpCode ? "busy" : "server" : "offline"
+     }
+ 
+     function ym(mm, xm, Qm) {
+       return (0, nm.postJsonWithMetricsCookiesAndJsonResponse)(`${Om.clientSideServerUrls.indexUrl}${xm}`, Qm, {
+         retries: 3
+       }, mm.getMetricsCookies()).catch((mm => (console.error("Bad response from the server when trying to change name:", xm, mm), {
+         outcome: "failed",
+         failure: Km(mm)
+       })))
```

#### 49. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1533-L1559` → after: `L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L664) · [Before (L1533-L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L1533-L1559)

```diff
-       const Hm = Math.sin(mm / 80),
-         Um = mm => {
-           if (mm <= 0) return 0;
-           if (mm > 1) return 1;
-           let Hm = 0;
-           const Um = [1, 7, 21, 35, 35, 21, 7, 1];
-           for (let dm = 0; dm < Um.length; dm++) {
-             Hm += (dm % 2 === 0 ? 1 : -1) * Um[dm] * Math.pow(mm, 2 + dm) / (2 + dm)
-           }
-           return 72 * Hm
-         },
-         dm = .3 - .78 * Hm,
-         xm = .5 - .78 * Hm,
-         Am = .6 - .7 * Hm,
-         Dm = .8 - .6 * Hm;
-       let Bm = Um(dm),
- ... (11 more removed lines; see GitHub link above)
+       return "outcome" in mm && "failed" === mm.outcome
```

#### 50. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1563-L1585` → after: `L668-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L668-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L668-L689) · [Before (L1563-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L1563-L1585)

```diff
-       const {
-         commonProb: Hm,
-         uncommonProb: Um,
-         rareProb: dm,
-         epicProb: xm,
-         legendaryProb: Am
-       } = Fm(mm);
-       return [{
-         item: "Tier 1",
-         weight: Hm
-       }, {
-         item: "Tier 2",
-         weight: Um
-       }, {
-         item: "Tier 3",
-         weight: dm
- ... (7 more removed lines; see GitHub link above)
+       return console.error("Error when trying to get with new name from DB", mm), {
+         outcome: "refused",
+         message: mm
+       }
+     }
+     async function bm(mm) {
+       const xm = await ym(mm, "/index/name/random", {});
+       return em(xm) ? xm : "err" in xm ? Fm(xm.err) : (mm.setPlayerName(xm.name), {
+         outcome: "changed",
+         name: xm.name
+       })
+     }
+     async function Vm(mm, xm) {
+       const Qm = await ym(mm, "/index/name/update", {
+         name: xm
+       });
+ ... (6 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1589-L1592` → after: `L693-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L693-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L693-L706) · [Before (L1589-L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L1589-L1592)

```diff
-       const {
-         min: Um,
-         max: xm
-       } = Bm[mm][Hm], Am = dm.d.sampleUniformIntDistribution(Um, xm, "includeMax");
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const am = 1 === xm ? 1 : 10 ** (xm - 1),
+         Om = String(am + Math.floor(Qm() * (10 ** xm - am)));
+       return `${mm.slice(0,Xm.g-xm)}${Om}`
+     }
+     const um = [1, 2, 3, 4];
+     async function Pm(mm, xm) {
+       const Qm = await Vm(mm, xm);
+       if ("taken" !== Qm.outcome) return Qm;
+       for (const am of um) {
+         const Qm = Dm(xm, am),
+           Xm = await Vm(mm, Qm);
+         if ("taken" !== Xm.outcome) return Xm
+       }
```

#### 52. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1594-L1595` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L708) · [Before (L1594-L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L1594-L1595)

```diff
-         ...Fm(Am),
-         level: Am
+         outcome: "taken"
```

#### 53. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1598-L1600` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/280.js#L711) · [Before (L1598-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/280.js#L1598-L1600)

```diff
-   },
-   40227: () => {},
-   40233: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/281.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/281.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696)

#### 1. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L2)

```diff
- export const ids = [281, 282];
+ export const ids = [281];
```

#### 2. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L4)

```diff
-   39758: (mm, Hm, Um) => {
+   54991: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L6)

```diff
-       GemsBought: () => Vm
+       CharacterCustomisationUI: () => tx
```

#### 4. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L8-L9` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L8-L12) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L8-L9)

```diff
-     var dm = Um(50),
-       xm = Um(1319),
+     var am = Qm(54),
+       Xm = Qm(4813),
+       Om = Qm(1394),
+       nm = Qm(1397),
+       gm = Qm(1349),
```

#### 5. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L11-L24` → after: `L14-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L14-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L14-L77) · [Before (L11-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L11-L24)

```diff
-       Dm = Um(1471),
-       Bm = Um(3805),
-       Pm = Um(39760),
-       Lm = Um(7639),
-       Fm = Um(4911),
-       hm = Um(5729),
-       bm = Um(4058),
-       am = Um(6696),
-       km = Um(5489),
-       Rm = Um(3393),
-       lm = Um(5352),
-       Im = Um(5359),
-       Nm = Um(1361);
-     const sm = (0, dm.forwardRef)((function(mm, Hm) {
+       cm = Qm(729),
+       Km = Qm(428),
+       ym = Qm(414),
+       em = Qm(454),
+       Fm = Qm(1469),
+       bm = Qm(3765),
+       Vm = Qm(2059),
+       Dm = Qm(5470),
+       um = Qm(7844),
+       Pm = Qm(5824),
+       tm = Qm(2762),
+       Jm = Qm(1934),
+       Am = Qm(4944),
+       Zm = Qm(16),
+       km = Qm(54996),
+       om = Qm(2052),
+ ... (48 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L26-L36` → after: `L79-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L79-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L79-L308) · [Before (L26-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L26-L36)

```diff
-         let {
-           counting: xm
-         } = mm;
-         const Am = null !== (Um = null === (dm = (0, Rm.f)(lm.premiumCurrencyWalletStore, !1).data) || void 0 === dm ? void 0 : dm.balance) && void 0 !== Um ? Um : null,
-           Dm = (0, Im.j)(Im.b, null !== Am && void 0 !== Am ? Am : 0, xm);
-         return (0, Nm.jsx)("div", {
-           ref: Hm,
-           className: "GemsBoughtWallet",
-           children: (0, Nm.jsx)(Fm.d, {
-             className: "PremiumCurrencyAmountBalance",
-             amount: null === Am ? null : Dm
+         (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(mm)) || this.unsaved.before.set(mm, null !== (Qm = null === (am = this.getState().data) || void 0 === am ? void 0 : am[mm]) && void 0 !== Qm ? Qm : {});
+         this.unsaved.slots.set(mm, xm), this.update((Qm => Qm.map(((Qm, am) => am === mm ? xm : Qm)))), this.sending || this.sendUnsaved()
+       }
+       clear(mm) {
+         this.save(mm, {})
+       }
+       async sendUnsaved() {
+         this.sending = !0;
+         let mm = !1;
+         for (; this.unsaved.slots.size > 0;) {
+           const Qm = new Map(this.unsaved.slots);
+           let am = this.getState().accountId;
+           try {
+             const mm = await nm.userContextManager.getCurrentUserContext();
+             if (am = mm.whamm, this.unsaved.moveTo(mm.whamm), 0 === this.unsaved.slots.size) {
+               this.refresh();
+ ... (214 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L39-L42` → after: `L311-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L311-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L311-L314) · [Before (L39-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L39-L42)

```diff
-       })),
-       pm = 520,
-       Mm = 220,
-       Km = 100;
+       })
+     }
+     var zm = Qm(39441),
+       Lm = Qm(5440);
```

#### 8. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L45-L50` → after: `L317-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L317-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L317-L327) · [Before (L45-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L45-L50)

```diff
-       let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       try {
-         const dm = Pm.soundManager.play(mm, Hm);
-         1 !== Um && dm.rate(Um)
-       } catch (dm) {
-         console.warn("[gems-bought] a sound failed to play", dm)
+       const Qm = (0, bm.f)(mm, xm);
+       return void 0 === (null === Qm || void 0 === Qm ? void 0 : Qm.colourGroup) ? null : `${Qm.cosmeticPack}_${mm}_${Qm.colourGroup}`
+     }
+ 
+     function Rm(mm, xm) {
+       const Qm = new Set,
+         am = new Set,
+         Xm = new Set;
+       for (const Om of Object.keys(bm.b[mm])) {
+         const nm = Cm(mm, Om);
+         null !== nm && ((0, Lm.y)(mm, Om, xm) ? (am.add(nm), (0, Lm.D)((0, bm.f)(mm, Om).cosmeticPack, xm) || Xm.add(nm)) : Qm.add(nm))
```

#### 9. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L55-L61` → after: `L379-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L379-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L379-L470) · [Before (L55-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L55-L61)

```diff
-       const Hm = mm.getBoundingClientRect();
-       if (0 === Hm.width || 0 === Hm.height) return !1;
-       for (const Um of document.elementsFromPoint(Hm.left + Hm.width / 2, Hm.top + Hm.height / 2))
-         if (null === Um.closest(".GemsBoughtScreen")) {
-           if (mm.contains(Um)) return !0;
-           if (!Xm(Um)) return !1
-         } return !1
+       let {
+         emotes: xm,
+         equippedEmoteIds: Qm,
+         ownedPacks: am,
+         onUpdateLoadout: Xm,
+         onEmoteSelected: Om,
+         onEquipPreviewSkin: nm
+       } = mm;
+       const {
+         t: gm
+       } = (0, Fm.A)(), Km = new Set(Qm), ym = Qm.length >= cm.j;
+       return (0, pm.jsxs)(pm.Fragment, {
+         children: [!1, (0, pm.jsxs)("div", {
+           className: "EmoteLoadoutSummary",
+           children: [(0, pm.jsx)("span", {
+             className: "EmoteLoadoutSummaryText SmallTextBold",
+ ... (76 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L63` → after: `L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L472) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L63)

```diff
-     const cm = .9;
+     var gx = Qm(1523);
```

#### 11. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L66-L71` → after: `L475-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L475-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L475-L518) · [Before (L66-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L66-L71)

```diff
-       return !(mm instanceof HTMLImageElement || mm instanceof HTMLCanvasElement || mm instanceof HTMLVideoElement || mm instanceof HTMLIFrameElement || mm instanceof SVGElement) && [null, "::before", "::after"].every((Hm => function(mm) {
-         var Hm;
-         if ("none" !== mm.backgroundImage) return !1;
-         const Um = null === (Hm = /rgba?\(([^)]*)\)/.exec(mm.backgroundColor)) || void 0 === Hm ? void 0 : Hm[1].split(/[\s,/]+/).filter(Boolean)[3];
-         return "transparent" === mm.backgroundColor || void 0 !== Um && Number(Um) < cm
-       }(getComputedStyle(mm, Hm))))
+       var xm;
+       let {
+         CQ: Qm,
+         RQ: am,
+         colourGroup: Xm,
+         onPickColour: Om
+       } = mm;
+       const nm = null === (xm = (0, bm.d)(am)) || void 0 === xm ? void 0 : xm[1].toString(),
+         gm = Xm.colours.map(((mm, xm) => ({
+           colour: mm,
+           index: xm
+         }))).sort(((mm, xm) => mm.colour.order - xm.colour.order));
+       return (0, pm.jsxs)(gx.e, {
+         level: 3,
+         size: "medium",
+         surface: "panel",
+ ... (28 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L76-L81` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L525) · [Before (L76-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L76-L81)

```diff
-         flight: Hm,
-         count: Um,
-         total: xm,
-         endAfterMs: Am = Km,
-         takeHeld: Dm,
-         onDone: Bm
+         name: xm
```

#### 13. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L83-L147` → after: `L527-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L527-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L527-L573) · [Before (L83-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L83-L147)

```diff
-       const Pm = (0, dm.useRef)([]),
-         Lm = (0, dm.useRef)(Bm);
-       Lm.current = Bm;
-       const hm = (0, dm.useRef)(Dm);
-       hm.current = Dm;
-       const bm = (0, dm.useRef)(null);
-       return (0, dm.useEffect)((() => {
-         if (null === Hm) return;
-         const {
-           landing: mm,
-           fromX: dm,
-           fromY: Dm
-         } = Hm, Bm = mm.getBoundingClientRect(), Fm = Bm.left + Bm.width / 2, am = Bm.top + Bm.height / 2, km = null === bm.current;
-         bm.current ??= hm.current();
-         const Rm = bm.current > 0 ? bm.current : xm,
-           lm = Math.floor(Rm / Um);
- ... (49 more removed lines; see GitHub link above)
+       const {
+         t: Qm
+       } = (0, Fm.A)(), {
+         clientEscMenuOptions: am
+       } = (0, Zm.s)(["clientEscMenuOptions"]), Xm = am.ownCosmeticsInFirstPerson;
+       return (0, pm.jsxs)("label", {
+         className: "CharCustomisationFirstPersonToggle",
+         children: [Qm("general:showInFirstPerson"), (0, pm.jsx)(cx.c, {
+           checked: (0, vx.f)(Xm, xm),
+           onChange: mm => {
+             Zm.e.setClientEscMenuOptions({
+               ownCosmeticsInFirstPerson: {
+                 ...Xm,
+                 [xm]: mm.target.checked
+               }
+             })
+ ... (31 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L149-L158` → after: `L575-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L575-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L575-L588) · [Before (L149-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L149-L158)

```diff
-       }), [Hm, Um, xm, Am]), (0, Nm.jsx)(Nm.Fragment, {
-         children: Array.from({
-           length: Um
-         }, ((mm, Hm) => (0, Nm.jsx)("div", {
-           ref: mm => {
-             Pm.current[Hm] = mm
-           },
-           className: "GemsBoughtFlyingGem",
-           children: (0, Nm.jsx)(Fm.g, {})
-         }, Hm)))
+       } = mm;
+       const {
+         t: am
+       } = (0, Fm.A)();
+       return (0, pm.jsxs)(Jm.S, {
+         className: "CharCustomisationGet",
+         onClick: () => {
+           (0, yx.h)(Qm, "triedOnGet")
+         },
+         children: [(0, pm.jsx)(dm.d, {
+           name: "store"
+         }), "characters" === xm ? am("homePage:getPack", {
+           name: (0, ex.k)(Qm)
+         }) : am(Fx[xm])]
```

#### 15. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L161-L234` → after: `L591-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L591-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L591-L601) · [Before (L161-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L161-L234)

```diff
-     var jm = Um(5481);
-     const Zm = 2600,
-       Cm = 1900,
-       nm = 260,
-       om = 600,
-       zm = 600,
-       Jm = 600,
-       um = new Set(["Escape", "Enter", " "]),
-       Tm = 240,
-       em = 250,
-       Sm = 580,
-       rm = 920,
-       gm = 1200,
-       ym = [
-         [-90, 1],
-         [-150, .9],
- ... (58 more removed lines; see GitHub link above)
+     var Vx = Qm(5449);
+ 
+     function Dx(mm) {
+       let {
+         locked: xm,
+         children: Qm
+       } = mm;
+       return xm ? (0, pm.jsx)(ux, {
+         children: Qm
+       }) : Qm
+     }
```

#### 16. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L239` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L606) · [Before (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L239)

```diff
-         bought: Um
+         children: Qm
```

#### 17. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L243-L259` → after: `L610-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L610-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L610-L650) · [Before (L243-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L243-L259)

```diff
-       } = (0, Dm.I)(), [Rm, lm] = (0, dm.useState)("load"), [pm, Mm] = (0, dm.useState)(null), [Km, cm] = (0, dm.useState)(!1), [Xm] = (0, dm.useState)(Bm.c), Vm = (0, dm.useRef)(null), Wm = (0, dm.useRef)(null), Om = (0, dm.useRef)(Rm);
-       Om.current = Rm;
-       const fm = null !== (Hm = Em[Um.tier]) && void 0 !== Hm ? Hm : Em[0],
-         Gm = bm.d[Um.tier],
-         wm = Um.bonus > 0 && null !== Um.bonusTrack,
-         [Ym, im] = (0, dm.useState)(Xm);
-       (0, am.g)(Ym ? "unseen" : null), (0, dm.useEffect)((() => {
-         const mm = setTimeout((() => {
-           im(!0)
-         }), em + 100);
-         return () => {
-           clearTimeout(mm)
-         }
-       }), []);
-       const mH = !Xm && void 0 !== Um.heldInWallet,
-         HH = (0, dm.useRef)(null),
- ... (1 more removed lines; see GitHub link above)
+       } = (0, Fm.A)(), {
+         userContext: Xm
+       } = (0, Om.d)(), nm = null !== (xm = Xm.dailyDrop) && void 0 !== xm && xm.hidden ? am("dailyDrop:lockedFromHidden") : am("dailyDrop:lockedFrom");
+       return (0, pm.jsx)(Ox.g, {
+         tooltipInner: (0, pm.jsx)(pm.Fragment, {
+           children: nm
+         }),
+         children: Qm
+       })
+     }
+     var Px = Qm(39722);
+     const tx = (0, am.memo)((function(mm) {
+       var xm, Qm, gm, hm, Um, Nm;
+       let {
+         sections: wm,
+         jump: Im,
+ ... (25 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L263-L279` → after: `L662-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L662-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L662-L673) · [Before (L263-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L263-L279)

```diff
-         let Hm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if ("show" !== Om.current) return;
-         const Um = mH ? function() {
-           for (const mm of Im.f.getLandings(Im.b))
-             if (qm(mm)) return mm;
-           return null
-         }() : null;
-         if (mH && null === Um && null === HH.current && !Hm) return cm(!0), void setTimeout((() => {
-           BH.current(!0)
-         }));
-         const dm = null !== Um && void 0 !== Um ? Um : mH ? HH.current : null,
-           xm = null === (mm = Vm.current) || void 0 === mm ? void 0 : mm.getBoundingClientRect();
-         null !== dm && void 0 !== xm ? (dH(null === Um), Mm({
-           landing: dm,
-           fromX: xm.left + xm.width / 2,
-           fromY: xm.top + xm.height / 2
- ... (1 more removed lines; see GitHub link above)
+         Ax.current = {
+           ...Ax.current,
+           [mm]: xm
+         }, ax(), Qm && (0, zm.e)(Wm, [
+           [mm, xm]
+         ]);
+         const Xm = (0, bm.d)(xm),
+           Om = Cm(mm, xm);
+         Xm && null !== Om && ex((mm => ({
+           ...mm,
+           [Om]: parseInt(Xm[1])
+         }))), null !== (am = kx.current) && void 0 !== am && am.isReady() && kx.current.updateCosmetic(mm, xm)
```

#### 19. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L282-L335` → after: `L676-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L676-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L676-L695) · [Before (L282-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L282-L335)

```diff
-       function AH() {
-         const mm = Wm.current;
-         "fly" === Om.current ? (0, km.f)(Um) : "show" === Om.current && null !== mm && performance.now() - mm >= Jm && xH()
-       }
-       const DH = (0, dm.useRef)(AH);
-       DH.current = AH;
-       const BH = (0, dm.useRef)(xH);
-       BH.current = xH, (0, dm.useEffect)((() => {
-         const mm = document.activeElement;
-         mm instanceof HTMLElement && !mm.matches("input, textarea, [contenteditable]") && mm.blur();
-         const Hm = mm => {
-           (um.has(mm.key) || "Tab" === mm.key) && (mm.preventDefault(), mm.stopImmediatePropagation(), um.has(mm.key) && !mm.repeat && DH.current())
-         };
-         return window.addEventListener("keydown", Hm, {
-           capture: !0
-         }), () => {
- ... (38 more removed lines; see GitHub link above)
+       function wx(mm) {
+         cx((xm => {
+           const Qm = {
+             ...xm
+           };
+           return delete Qm[mm], Qm
+         }))
+       }
+ 
+       function Ix(mm) {
+         Object.keys(gx).length > 0 && cx({});
+         const xm = (0, Lm.j)(mm, Ax.current, Ex, px);
+         for (const [Qm, am] of xm) Nx(Qm, am, !1);
+         xm.length > 0 && (0, zm.e)(Wm, xm)
+       }(0, tm.c)("cosmeticsUpdated", (mm => {
+         let xm = !1;
+ ... (4 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L338-L344` → after: `L701-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L701-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L701-L705) · [Before (L338-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L338-L344)

```diff
-         if ("exit" === Rm) {
-           const mm = setTimeout((() => {
-             (0, km.f)(Um)
-           }), Xm ? 0 : nm);
-           return () => {
-             clearTimeout(mm)
-           }
+         xm && (Zx.current = !0)
+       })), (0, am.useEffect)((() => {
+         if (!mx) {
+           for (const [mm, xm] of Object.entries(Wm.getPlayerCosmetics())) Nx(mm, xm, !1);
+           ax()
```

#### 21. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L346-L373` → after: `L707-L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L707-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L707-L775) · [Before (L346-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L346-L373)

```diff
-       }), [Rm, fm, wm, Um, Xm, mH]);
-       const FH = Um.amount + Um.bonus;
-       return (0, Nm.jsx)(Lm.d, {
-         className: "GemsBoughtScreen",
-         close: AH,
-         togglePointerLock: !0,
-         forcePointerUnlock: !0,
-         globallyUniqueKey: "gemsBought",
-         closeOnPressBackground: !1,
-         escDoesExit: !1,
-         children: (0, Nm.jsxs)("div", {
-           className: Am()("GemsBought", `GemsBought_${Rm}`, `GemsBought_tier${Um.tier}`, {
-             GemsBoughtBig: fm.big,
-             GemsBoughtOwnWallet: UH
-           }),
-           style: {
- ... (12 more removed lines; see GitHub link above)
+       }), [mx]), (0, am.useEffect)((() => () => {
+         Ux()
+       }), []);
+       const Ex = Wm.getOwnedCosmeticPacks(),
+         Bx = (0, Vx.e)(Wm.dailyDrop, Ex),
+         px = (mm, xm) => (0, Vx.i)(Bx, mm, xm),
+         lx = (0, sm.usePurchasesAllowed)(),
+         Mx = (0, am.useMemo)((() => {
+           const mm = new Map;
+           for (const xm of wm) "characters" !== xm && mm.set(xm, xx(xm, Ex, lx, yx));
+           return mm
+         }), [wm, Ex, lx, yx]),
+         ix = Wm.getPlayerRanks(),
+         Wx = Wm === nm.NULL_USER_CONTEXT ? "" : Wm.getPlayerName(),
+         jx = null !== (Um = null !== (Nm = gx.nameColour) && void 0 !== Nm ? Nm : Wm.getPlayerCosmetics().nameColour) && void 0 !== Um ? Um : Km.b,
+         qx = (0, am.useMemo)((() => ({
+ ... (53 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L375-L394` → after: `L777-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L777-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L777-L880) · [Before (L375-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L375-L394)

```diff
-           }), (0, Nm.jsxs)("div", {
-             className: "GemsBoughtStage",
-             children: [(0, Nm.jsx)("div", {
-               className: "GemsBoughtRays"
-             }), (0, Nm.jsx)("div", {
-               className: "GemsBoughtGlow"
-             }), (0, Nm.jsx)("div", {
-               className: "GemsBoughtRing"
-             }), fm.big && (0, Nm.jsx)("div", {
-               className: "GemsBoughtRing GemsBoughtRingSecond"
-             }), (0, Nm.jsx)("div", {
-               className: "GemsBoughtShards",
-               children: ym.slice(0, fm.shards).map(((mm, Hm) => {
-                 let [Um, dm] = mm;
-                 return (0, Nm.jsx)("div", {
-                   className: "GemsBoughtShard",
- ... (4 more removed lines; see GitHub link above)
+             return "nameColour" !== mm || (0, Mm.Tc)(Qm, xm) ? [] : [ym.u.rank]
+           }(mm, xm, ix),
+           em = 0 === cm.length;
+         return (0, pm.jsx)(Dx, {
+           locked: nm,
+           children: (0, pm.jsxs)("div", {
+             "data-pad-focusable": !0,
+             className: Ym()("CharCustomPartWrapper", {
+               SelectedCharCustomPartWrapper: am && !Xm,
+               TryingOnCharCustomPartWrapper: Xm,
+               DisabledCharCustomPartWrapper: !em,
+               CharCustomPartWrapperProfileEffect: "profileEffect" === mm
+             }),
+             onClick: () => {
+               if (!em) return Qm = {
+                 CQ: mm,
+ ... (88 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L396-L397` → after: `L882-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L882-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L882-L902) · [Before (L396-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L396-L397)

```diff
-                   children: (0, Nm.jsx)(Fm.g, {})
-                 }, Hm)
+                   children: [(0, pm.jsx)("div", {
+                     className: "CharacterPresetCardPreview",
+                     style: {
+                       backgroundImage: `url(${(0,rm.h)(xm)})`
+                     }
+                   }), gm && (0, pm.jsx)(dm.d, {
+                     name: "lock",
+                     className: "LockedCosmeticIcon"
+                   })]
+                 })
+               }, xm)
+             }))
+           }), zx.map((mm => {
+             let [xm, {
+               cosmetics: Qm
+             }] = mm;
+ ... (5 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L399-L406` → after: `L904-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L904-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L904-L935) · [Before (L399-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L399-L406)

```diff
-             }), (0, Nm.jsx)("div", {
-               className: "GemsBoughtPileDrop",
-               children: (0, Nm.jsx)("img", {
-                 ref: Vm,
-                 className: "GemsBoughtPile",
-                 src: Gm,
-                 alt: "",
-                 draggable: !1
+             }, xm)
+           }))]
+         })
+       }
+ 
+       function OQ(mm) {
+         return (0, pm.jsxs)(pm.Fragment, {
+           children: [("cape" === mm || "nameColour" === mm) && !(0, ym.d)(ix) && (0, pm.jsxs)("div", {
+             className: "CharCustomisationBodyHeader",
+             children: [(0, pm.jsx)(Am.j, {}), im((0, Am.v)(Date.now()).unlockWithKey), lx && (0, pm.jsx)(Jm.l, {
+               onClick: () => {
+                 jm()
+               },
+               children: im("general:getItNow")
+             })]
+           }), "characters" === mm && XQ(), "emote" === mm && (0, pm.jsx)(nx, {
+ ... (16 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L409-L425` → after: `L957-L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L957-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L957-L968) · [Before (L409-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L409-L425)

```diff
-           }), (0, Nm.jsxs)("div", {
-             className: "GemsBoughtText",
-             children: [(0, Nm.jsx)("div", {
-               className: "GemsBoughtTitle SmallTextBold",
-               children: xm("gemsBought:title")
-             }), (0, Nm.jsxs)("div", {
-               className: "GemsBoughtAmount",
-               children: [(0, Nm.jsx)("div", {
-                 className: "GemsBoughtAmountFlash"
-               }), (0, Nm.jsx)(Fm.g, {}), (0, Nm.jsx)("span", {
-                 children: Um.amount.toLocaleString()
-               })]
-             }), (0, Nm.jsx)("div", {
-               className: "GemsBoughtName SmallTextBold",
-               children: xm("gemsBought:superGems")
-             }), wm && (0, Nm.jsx)("div", {
- ... (1 more removed lines; see GitHub link above)
+           }))]
+         });
+         var xm
+       }
+       return (0, pm.jsx)("div", {
+         className: "CharCustomisationBody",
+         children: (0, pm.jsxs)("div", {
+           className: "CharCustomisationBodyInner",
+           children: [(0, pm.jsxs)("div", {
+             className: "CharCustomisationPreviewColumn",
+             children: [sx && (0, pm.jsx)("div", {
+               className: "CharCustomisationPreview CharCustomisationPreviewFallback",
```

#### 26. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L427-L432` → after: `L970-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L970-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L970-L973) · [Before (L427-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L427-L432)

```diff
-                 track: Um.bonusTrack,
-                 compact: !0,
-                 kicker: xm("seasonPass:title"),
-                 name: xm("superGemBonuses:bonus", {
-                   bonus: Um.bonus.toLocaleString()
-                 })
+                 cosmetics: {
+                   ...Ax.current,
+                   ...gx
+                 }
```

#### 27. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L434-L436` → after: `L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L975) · [Before (L434-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L434-L436)

```diff
-             })]
-           }), mH && (Km || null !== pm) && (0, Nm.jsxs)(Nm.Fragment, {
-             children: [(0, Nm.jsx)(sm, {
+             }), !sx && (0, pm.jsx)(km.CharacterPreview, {
```

#### 28. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L438-L446` → after: `L977-L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L977-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L977-L988) · [Before (L438-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L438-L446)

```diff
-               counting: UH
-             }), (0, Nm.jsx)(tm, {
-               flight: pm,
-               count: fm.walletGems,
-               total: FH,
-               endAfterMs: UH ? om : void 0,
-               takeHeld: () => (0, km.J)(Um),
-               onDone: () => {
-                 UH ? lm("exit") : (0, km.f)(Um)
+               forcedCosmetics: gx,
+               tY: tx.id,
+               emotePlaySeq: tx.seq,
+               nametag: qx,
+               xx: !0,
+               loadingOutfit: Wm.getPlayerCosmetics(),
+               onReady: () => {
+                 for (const mm of cm.n) Nx(mm, Ax.current[mm], !1)
+               },
+               onDrawn: () => {},
+               onSetupFailed: () => {
+                 Gx(!0)
```

#### 29. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L449-L455` → after: `L1003-L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1003-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L1003-L1025) · [Before (L449-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L449-L455)

```diff
-           }), (0, Nm.jsx)("button", {
-             type: "button",
-             className: "GemsBoughtTap",
-             "data-click-sound": "off",
-             "data-pad-default-focus": !0,
-             "aria-label": xm("gemsBought:tapToContinue"),
-             onClick: AH
+           }), (0, pm.jsx)("div", {
+             ref: ox,
+             className: "CharCustomisPartSelectorWrapper",
+             ...Sx,
+             children: wm.map((mm => {
+               const xm = (0, vx.c)(mm, Ax.current);
+               return (0, pm.jsxs)("section", {
+                 ref: rx(mm),
+                 className: Ym()("CharCustomisationSection", {
+                   CharCustomisationSectionPending: !Tx(mm)
+                 }),
+                 children: [(0, pm.jsxs)("h3", {
+                   className: Ym()("CharCustomisationSectionHeading SmallTextBold", {
+                     CharCustomisationSectionHeadingSwitch: null !== xm
+                   }),
+                   children: [(0, pm.jsx)(dm.d, {
+ ... (7 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L459` → after: `L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L1029) · [Before (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L459)

```diff
-     }
+     }))
```

#### 31. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L461-L464` → after: `L1031-L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1031-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L1031-L1034) · [Before (L461-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L461-L464)

```diff
-   39760: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       soundManager: () => Im,
-       soundVolumes: () => Rm
+   39441: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => gm,
+       f: () => nm
```

#### 32. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L466-L515` → after: `L1036-L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1036-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L1036-L1040) · [Before (L466-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L466-L515)

```diff
-     var dm = Um(14223),
-       xm = Um(8652),
-       Am = Um(14212),
-       Dm = Um(39766),
-       Bm = Um(39786),
-       Pm = Um(17),
-       Lm = Um(14),
-       Fm = Um(39775),
-       hm = Um(14225),
-       bm = Um(14233),
-       am = Um(14215),
-       km = Um(39778);
-     const Rm = {
-       gunHeadshot: .96,
-       bulletShellBounce: .18,
-       firstPersonReload: .24,
- ... (34 more removed lines; see GitHub link above)
+     var am = Qm(2695),
+       Xm = Qm(1994);
+     const Om = new class {
+       constructor() {
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Ma … [truncated]
```

#### 33. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L517-L518` → after: `L1042-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1042-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L1042-L1051) · [Before (L517-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L517-L518)

```diff
-       liveHowl() {
-         return this._unloaded ? null : this._howl
+       save(mm, xm) {
+         mm !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = mm;
+         for (const [am, Xm] of xm) this.pending.set(am, Xm);
+         if (null !== this.timer) return;
+         const Qm = this.lastSentAt + 1100 - Date.now();
+         Qm <= 0 ? this.send(mm) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), Qm), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
```

#### 34. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L520-L521` → after: `L1053-L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1053-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L1053-L1054) · [Before (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L520-L521)

```diff
-       loaded() {
-         return "loaded" === this._howl.state()
+       sendHeld() {
+         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
```

#### 35. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L523-L525` → after: `L1056-L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1056-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L1056-L1084) · [Before (L523-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L523-L525)

```diff
-       unloadOnceIdle() {
-         (0, Am.k)(this._howl, (() => {
-           this._unloaded = !0
+       send(mm) {
+         const xm = Array.from(this.pending, (mm => {
+           let [xm, Qm] = mm;
+           return {
+             CQ: xm,
+             RQ: Qm
+           }
+         }));
+         this.pending.clear(), this.lastSentAt = Date.now();
+         const Qm = ++this.sends;
+         for (const {
+             CQ: Xm
+           }
+           of xm) this.latestSend.set(Xm, Qm);
+         const am = mm => {
+             for (const {
+ ... (13 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L528-L529` → after: `L1087-L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1087-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L1087-L1088) · [Before (L528-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L528-L529)

```diff
-       setGlobalVolume(mm) {
-         this._volumeMultiplier.setMultiplierType("globalVolume", mm), this._howl.volume(mm)
+       get sendCount() {
+         return this.sends
```

#### 37. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L531-L535` → after: `L1090-L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1090-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L1090-L1095) · [Before (L531-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L531-L535)

```diff
-     }
-     const Im = new class {
-       constructor() {
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Pm.l.subscribe("appManagerUpdated|soundVolume", (mm => {
-           for (const Hm of Object.values(this.stereoSounds)) Hm.setGlobalVolume(mm)
+       failedSince(mm) {
+         return [...this.unsaved.values()].some((xm => xm > mm))
+       }
+       whenSaved() {
+         return null === this.timer ? this.inFlight : new Promise((mm => {
+           this.heldWaiters.push(mm)
```

#### 38. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L538-L563` → after: `L1098-L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1098-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L1098-L1106) · [Before (L538-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L538-L563)

```diff
-       play(mm, Hm) {
-         const Um = this.loadSound(this.stereoSounds, mm).play();
-         return Um.setRelativeVolume(Hm), Um
-       }
-       preload(mm) {
-         const Hm = (0, dm.m)(mm) ? [mm] : (0, dm.y)(mm);
-         if (0 === Hm.length) throw new Error(`Invalid sound name ${mm} (no sound has it or starts with it)`);
-         for (const Um of Hm) this.loadSound(this.stereoSounds, Um)
-       }
-       preloadAtIdle(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bm.g;
-         const Um = mm.filter((mm => !this.idlePreloads.has(mm)));
-         for (const xm of Um) this.idlePreloads.add(xm);
-         const dm = this.idlePreloadGeneration;
-         (0, hm.e)(Um, {
-           ...Hm,
- ... (10 more removed lines; see GitHub link above)
+     };
+ 
+     function nm() {
+       const mm = Om.sendCount;
+       return {
+         whenSaved: async () => {
+           const xm = await Om.whenSaved();
+           return Om.failedSince(mm) ? "failed" : xm ? "saved" : "unsaved"
+         }
```

#### 39. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L565` → after: `L1108-L1149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1108-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L1108-L1149) · [Before (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L565)

```diff
-       loadSound(mm, Hm) {
+     }
+ 
+     function gm(mm, xm) {
+       for (const [Qm, am] of xm) mm.setPlayerCosmetics(Qm, am);
+       if (null === am.gameBridge.latest("connectedGame").websocketUrl) Om.save(mm, xm);
+       else
+         for (const [Qm, Xm] of xm) am.gameBridge.send("updateMyCosmetic", {
+           CQ: Qm,
+           RQ: Xm
+         })
+     }
+   },
+   39722: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => Vm,
+       d: () => ym,
+ ... (26 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L567-L571` → after: `L1151-L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1151-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L1151-L1172) · [Before (L567-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L567-L571)

```diff
-         if (Um) return Um;
-         const xm = this.makeSound(mm, Hm);
-         for (const Dm of null !== (Am = (0, dm.q)(Hm)) && void 0 !== Am ? Am : []) {
-           var Am;
-           mm[Dm] || this.makeSound(mm, Dm)
+         void 0 !== Xm && xm(am, Xm) && (Qm[am] = Xm)
+       }
+       return Qm
+     }
+ 
+     function bm(mm, xm) {
+       return null === Km || (0, nm.C)(mm) !== Xm.r.CUSTOMISATION || Km.account !== xm ? null : Km
+     }
+ 
+     function Vm(mm) {
+       const xm = bm(Om.e.get("menuStack"), mm.whamm);
+       if (null === xm) return null;
+       const Qm = function(mm, xm, Qm, am, Xm) {
+         const Om = {},
+           nm = {};
+         let gm = !1,
+ ... (6 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L575-L578` → after: `L1256-L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1256-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L1256-L1268) · [Before (L575-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L575-L578)

```diff
-       makeSound(mm, Hm) {
-         (0, am.i)(Hm);
-         const Um = new lm(Hm, Lm.d.get("soundVolume"));
-         return mm[Hm] = Um, Um
+ 
+       function tm(mm, xm, Qm) {
+         let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : nm;
+         const gm = Km.current,
+           Ym = gm.scrollTop,
+           cm = mm();
+         gm.scrollTop = cm, ym.current = xm ? cm : gm.scrollTop;
+         const em = gm.scrollTop === Ym ? am + 1 : 0;
+         if (Xm <= 1 || em > Om && (!xm || Math.abs(gm.scrollTop - cm) < 1)) return Vm.current = null, void Qm();
+         Vm.current = requestAnimationFrame((() => {
+           tm(mm, xm, Qm, em, Xm - 1)
+         }))
```

#### 42. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L580-L581` → after: `L1270-L1282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1270-L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L1270-L1282) · [Before (L580-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L580-L581)

```diff
-       freeSoundsAfterGame() {
-         (0, km.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+ 
+       function Jm() {
+         if (null !== Vm.current) return;
+         const xm = Km.current;
+         ym.current = xm.scrollTop;
+         const am = xm.getBoundingClientRect().top,
+           Om = xm.scrollTop + xm.clientHeight >= xm.scrollHeight - 2;
+         let nm = mm[0];
+         for (const Qm of mm) {
+           const mm = Fm.current.get(Qm);
+           mm && (Om || mm.getBoundingClientRect().top <= am + Xm) && (nm = Qm)
+         }
+         nm !== bm.current && (bm.current = nm, Qm(nm))
```

#### 43. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L583-L584` → after: `L1284-L1327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1284-L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L1284-L1327) · [Before (L583-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/281.js#L583-L584)

```diff
-       freeSounds() {
-         for (const [mm, Hm] of Object.entries(this.stereoSounds)) !Fm.c.has((0, dm.i)(mm)) && Hm.loaded() && (Hm.unloadOnceIdle(), delete this.stereoSounds[mm])
+       return (0, am.useEffect)((() => {
+         if (gm) return;
+         const mm = new Map;
+         for (const [Qm, am] of Fm.current) mm.set(am, Qm);
+         const xm = new IntersectionObserver((xm => {
+           const Qm = xm.filter((mm => mm.isIntersecting));
+           Qm.length > 0 && um((xm => {
+             const am = new Set(xm);
+             for (const Xm of Qm) am.add(mm.get(Xm.target));
+             return am
+           }))
+         }), {
+           root: Km.current,
+           rootMargin: "100% 0px"
+         });
+         for (const Qm of mm.keys()) xm.observe(Qm);
+ ... (28 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/282.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/282.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8)

#### 1. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/282.js#L4-L8) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/282.js#L4-L7)

```diff
-   39760: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       soundManager: () => Im,
-       soundVolumes: () => Rm
+   39926: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => Jm,
+       g: () => Am,
+       j: () => tm
```

#### 2. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L9-L20` → after: `L10-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L10-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/282.js#L10-L145) · [Before (L9-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/282.js#L9-L20)

```diff
-     var dm = Um(14223),
-       xm = Um(8652),
-       Am = Um(14212),
-       Dm = Um(39766),
-       Bm = Um(39786),
-       Pm = Um(17),
-       Lm = Um(14),
-       Fm = Um(39775),
-       hm = Um(14225),
-       bm = Um(14233),
-       am = Um(14215),
-       km = Um(39778);
+     var am = Qm(1349),
+       Xm = Qm.n(am),
+       Om = Qm(2062),
+       nm = Qm(414),
+       gm = Qm(4953),
+       Ym = Qm(1469),
+       cm = Qm(2798),
+       Km = Qm(1934),
+       ym = Qm(2895),
+       em = Qm(4068),
+       Fm = Qm(4131),
+       bm = Qm(5557),
+       Vm = Qm(4841),
+       Dm = Qm(5799),
+       um = Qm(6176),
+       Pm = Qm(1375);
+ ... (120 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L22-L26` → after: `L147-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L147-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/282.js#L147-L151) · [Before (L22-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/282.js#L22-L26)

```diff
-       gunHeadshot: .96,
-       bulletShellBounce: .18,
-       firstPersonReload: .24,
-       thirdPersonReload: .08,
-       gunShot: .4
+       "Tier 1": 1,
+       "Tier 2": 2,
+       "Tier 3": 3,
+       "Tier 4": 4,
+       "Tier 5": 5
```

#### 4. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L28-L33` → after: `L153-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L153-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/282.js#L153-L1191) · [Before (L28-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/282.js#L28-L33)

```diff
-     class lm {
-       constructor(mm, Hm) {
-         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new Bm.h, this._volumeMultiplier.setMultiplierType("globalVolume", Hm), this._howl = (0, Dm.countDecodesAs)(new xm.Howl({
-           src: [...(0, dm.u)(mm).src],
-           pool: 15
-         }), "sound")
+     var km = Qm(39737);
+     const om = 10,
+       Sm = 20,
+       Tm = 45,
+       rm = 60,
+       dm = 80,
+       sm = {
+         common: [{
+           item: "Cooked Porkchop",
+           amount: 32
+         }, {
+           item: "Steak",
+           amount: 32
+         }, {
+           item: "Block of Coal",
+           amount: 8
+ ... (1023 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L35-L41` → after: `L1193-L1222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1193-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/282.js#L1193-L1222) · [Before (L35-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/282.js#L35-L41)

```diff
-       play() {
-         const mm = this._howl.play(Am.e);
-         (0, Am.i)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), mm);
-         const Hm = {
-           stop: () => {
-             var Um;
-             return null === (Um = this.liveHowl()) || void 0 === Um || Um.stop(mm), Hm
+     }
+ 
+     function Fx(mm) {
+       return void 0 !== mm && !((xm = mm).endsWith("_none") || xm === Ym.f);
+       var xm
+     }
+ 
+     function bx(mm) {
+       let {
+         outfit: xm,
+         fallback: Qm
+       } = mm;
+       const {
+         userContext: Xm
+       } = (0, tm.d)(), Om = (0, am.useRef)(null), {
+         previewEmote: nm,
+ ... (14 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L43-L45` → after: `L1224-L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1224-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/282.js#L1224-L1225) · [Before (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/282.js#L43-L45)

```diff
-           fade: (Um, dm, xm) => {
-             var Am;
-             return null === (Am = this.liveHowl()) || void 0 === Am || Am.fade(Um, dm, xm, mm), Hm
+           onDrawn: () => {
+             null !== ym && Ym(ym)
```

#### 7. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L47-L49` → after: `L1227-L1333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1227-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/282.js#L1227-L1333) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/282.js#L47-L49)

```diff
-           rate: Um => {
-             var dm;
-             return null === (dm = this.liveHowl()) || void 0 === dm || dm.rate(Um, mm), Hm
+           onSetupFailed: () => {
+             Km(!0)
+           }
+         })
+       })
+     }
+   },
+   39924: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => em,
+       e: () => Fm
+     });
+     Qm(6185);
+     var am = Qm(54),
+       Xm = Qm(1969),
+       Om = Qm(5522),
+ ... (91 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L51-L68` → after: `L1335-L1343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1335-L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/282.js#L1335-L1343) · [Before (L51-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/282.js#L51-L68)

```diff
-           setRelativeVolume: Um => {
-             if (Um > 1) throw new Error("Volume should be <= 1");
-             const dm = Lm.d.get("soundOnFromAd") ? Um : 0,
-               xm = this.liveHowl();
-             return xm && (0, Am.i)(xm, Math.min(1, dm * this._volumeMultiplier.getTotalMultipliedVal()), mm), Hm
-           }
-         };
-         return Hm
-       }
-       liveHowl() {
-         return this._unloaded ? null : this._howl
-       }
-       loaded() {
-         return "loaded" === this._howl.state()
-       }
-       unloadOnceIdle() {
- ... (2 more removed lines; see GitHub link above)
+           Om = this.heldWaiters;
+         this.heldWaiters = [];
+         const nm = Xm.b.updateCosmetics(mm, xm).then((() => (am(!0), !0)), (mm => (console.error("Failed to update cosmetics", mm), am(!1), !1))),
+           gm = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
+         this.sendsInFlight++, this.inFlight = Promise.all([gm, nm]).then((mm => {
+           let [xm, Qm] = mm;
+           return this.sendsInFlight--, xm && Qm
+         })), this.inFlight.then((mm => {
+           for (const xm of Om) xm(mm)
```

#### 9. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L71-L72` → after: `L1346-L1347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1346-L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/282.js#L1346-L1347) · [Before (L71-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/282.js#L71-L72)

```diff
-       setGlobalVolume(mm) {
-         this._volumeMultiplier.setMultiplierType("globalVolume", mm), this._howl.volume(mm)
+       get sendCount() {
+         return this.sends
```

#### 10. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L74-L78` → after: `L1349-L1354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1349-L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/282.js#L1349-L1354) · [Before (L74-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/282.js#L74-L78)

```diff
-     }
-     const Im = new class {
-       constructor() {
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Pm.l.subscribe("appManagerUpdated|soundVolume", (mm => {
-           for (const Hm of Object.values(this.stereoSounds)) Hm.setGlobalVolume(mm)
+       failedSince(mm) {
+         return [...this.unsaved.values()].some((xm => xm > mm))
+       }
+       whenSaved() {
+         return null === this.timer ? this.inFlight : new Promise((mm => {
+           this.heldWaiters.push(mm)
```

#### 11. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L81-L83` → after: `L1357-L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1357-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/282.js#L1357-L1365) · [Before (L81-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/282.js#L81-L83)

```diff
-       play(mm, Hm) {
-         const Um = this.loadSound(this.stereoSounds, mm).play();
-         return Um.setRelativeVolume(Hm), Um
+     };
+ 
+     function nm() {
+       const mm = Om.sendCount;
+       return {
+         whenSaved: async () => {
+           const xm = await Om.whenSaved();
+           return Om.failedSince(mm) ? "failed" : xm ? "saved" : "unsaved"
+         }
```

#### 12. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L85-L88` → after: `L1367-L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1367-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/282.js#L1367-L1467) · [Before (L85-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/282.js#L85-L88)

```diff
-       preload(mm) {
-         const Hm = (0, dm.m)(mm) ? [mm] : (0, dm.y)(mm);
-         if (0 === Hm.length) throw new Error(`Invalid sound name ${mm} (no sound has it or starts with it)`);
-         for (const Um of Hm) this.loadSound(this.stereoSounds, Um)
+     }
+ 
+     function gm(mm, xm) {
+       for (const [Qm, am] of xm) mm.setPlayerCosmetics(Qm, am);
+       if (null === am.gameBridge.latest("connectedGame").websocketUrl) Om.save(mm, xm);
+       else
+         for (const [Qm, Xm] of xm) am.gameBridge.send("updateMyCosmetic", {
+           CQ: Qm,
+           RQ: Xm
+         })
+     }
+   },
+   39737: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => em,
+       f: () => nm,
+ ... (85 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L90-L104` → after: `L1469-L1540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1469-L1540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/282.js#L1469-L1540) · [Before (L90-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/282.js#L90-L104)

```diff
-       preloadAtIdle(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bm.g;
-         const Um = mm.filter((mm => !this.idlePreloads.has(mm)));
-         for (const xm of Um) this.idlePreloads.add(xm);
-         const dm = this.idlePreloadGeneration;
-         (0, hm.e)(Um, {
-           ...Hm,
-           Pm: () => dm !== this.idlePreloadGeneration,
-           fetchFile: mm => {
-             this.idlePreloads.delete(mm);
-             try {
-               return this.preload(mm), Promise.resolve()
-             } catch (Hm) {
-               return Promise.reject(Hm)
-             }
+     }
+     const gm = {
+       "Wood Enchanting Table": [{
+         min: 1,
+         max: 2
+       }, {
+         min: 3,
+         max: 4
+       }, {
+         min: 5,
+         max: 6
+       }],
+       "Stone Enchanting Table": [{
+         min: 2,
+         max: 4
+       }, {
+ ... (56 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L106` → after: `L1542-L1558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1542-L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/282.js#L1542-L1558) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/282.js#L106)

```diff
-         })
+           return 72 * xm
+         },
+         am = .3 - .78 * xm,
+         Xm = .5 - .78 * xm,
+         Om = .6 - .7 * xm,
+         nm = .8 - .6 * xm;
+       let gm = Qm(am),
+         Ym = Qm(Xm) - gm,
+         cm = Qm(Om) - Ym - gm,
+         Km = Qm(nm) - cm - Ym - gm;
+       am < .041 && (Ym /= 1 - gm, cm /= 1 - gm, Km /= 1 - gm, gm = 0), Xm < .041 && (gm /= 1 - Ym, cm /= 1 - Ym, Km /= 1 - Ym, Ym = 0), Om < .041 && (gm /= 1 - cm, Ym /= 1 - cm, Km /= 1 - cm, cm = 0), nm < .041 && (gm /= 1 - Km, Ym /= 1 - Km, cm /= 1 - Km, Km = 0);
+       return {
+         commonProb: gm,
+         uncommonProb: Ym,
+         rareProb: cm,
+         epicProb: Km,
+ ... (1 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L108-L116` → after: `L1560-L1595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1560-L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/282.js#L1560-L1595) · [Before (L108-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/282.js#L108-L116)

```diff
-       loadSound(mm, Hm) {
-         const Um = mm[Hm];
-         if (Um) return Um;
-         const xm = this.makeSound(mm, Hm);
-         for (const Dm of null !== (Am = (0, dm.q)(Hm)) && void 0 !== Am ? Am : []) {
-           var Am;
-           mm[Dm] || this.makeSound(mm, Dm)
-         }
-         return xm
+     }
+ 
+     function ym(mm) {
+       const {
+         commonProb: xm,
+         uncommonProb: Qm,
+         rareProb: am,
+         epicProb: Xm,
+         legendaryProb: Om
+       } = Km(mm);
+       return [{
+         item: "Tier 1",
+         weight: xm
+       }, {
+         item: "Tier 2",
+         weight: Qm
+ ... (20 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L118-L130` → after: `L1597-L1600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1597-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/282.js#L1597-L1600) · [Before (L118-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/282.js#L118-L130)

```diff
-       makeSound(mm, Hm) {
-         (0, am.i)(Hm);
-         const Um = new lm(Hm, Lm.d.get("soundVolume"));
-         return mm[Hm] = Um, Um
-       }
-       freeSoundsAfterGame() {
-         (0, km.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
-       }
-       freeSounds() {
-         for (const [mm, Hm] of Object.entries(this.stereoSounds)) !Fm.c.has((0, dm.i)(mm)) && Hm.loaded() && (Hm.unloadOnceIdle(), delete this.stereoSounds[mm])
-       }
-     }
-   }
+     }
+   },
+   39939: () => {},
+   39941: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/283.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/283.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e)

#### 1. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L2)

```diff
- export const ids = [282, 283];
+ export const ids = [283, 284];
```

#### 2. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L4)

```diff
-   42938: (mm, Hm, Um) => {
+   39464: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L6)

```diff
-       GiftOpening: () => BH
+       GemsBought: () => Wm
```

#### 4. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L8-L9)

```diff
-     var dm = Um(50),
-       xm = Um(1319),
+     var am = Qm(54),
+       Xm = Qm(1349),
```

#### 5. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L11-L45` → after: `L11-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L11-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L11-L31) · [Before (L11-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L11-L45)

```diff
-       Dm = Um(1471),
-       Bm = Um(14),
-       Pm = Um(1972),
-       Lm = Um(3784),
-       Fm = Um(7639),
-       hm = Um(1946),
-       bm = Um(1844),
-       am = Um(4911),
-       km = Um(3772),
-       Rm = Um(3734),
-       lm = Um(1376),
-       Im = Um(6696),
-       Nm = Um(1361);
-     const sm = {
-       festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
-       sweater: "\u2744"
- ... (19 more removed lines; see GitHub link above)
+       nm = Qm(1469),
+       gm = Qm(3821),
+       Ym = Qm(39467),
+       cm = Qm(7663),
+       Km = Qm(4998),
+       ym = Qm(5896),
+       em = Qm(4073),
+       Fm = Qm(6747),
+       bm = Qm(5689),
+       Vm = Qm(3370),
+       Dm = Qm(5522),
+       um = Qm(5530),
+       Pm = Qm(1375);
+     const tm = (0, am.forwardRef)((function(mm, xm) {
+         var Qm, am;
+         let {
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L47-L97` → after: `L33-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L33-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L33-L42) · [Before (L47-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L47-L97)

```diff
-           children: [(0, Nm.jsxs)("div", {
-             className: "GiftBoxCube",
-             children: [(0, Nm.jsxs)("div", {
-               className: "GiftBoxFace GiftBoxFront",
-               children: [Pm && (0, Nm.jsx)("span", {
-                 className: "GiftBoxPrint",
-                 children: Pm
-               }), "blocks" === Hm && (0, Nm.jsxs)("svg", {
-                 className: "GiftBoxCracks",
-                 viewBox: "0 0 100 80",
-                 "aria-hidden": !0,
-                 children: [(0, Nm.jsx)("polyline", {
-                   points: "50,0 44,18 56,30 47,48 58,62 52,80"
-                 }), (0, Nm.jsx)("polyline", {
-                   points: "44,18 24,26 14,44"
-                 }), (0, Nm.jsx)("polyline", {
- ... (35 more removed lines; see GitHub link above)
+           className: "GemsBoughtWallet",
+           children: (0, Pm.jsx)(Km.j, {
+             className: "PremiumCurrencyAmountBalance",
+             amount: null === Om ? null : nm
+           })
+         })
+       })),
+       Jm = 520,
+       Am = 220,
+       Zm = 100;
```

#### 7. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L100-L109` → after: `L45-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L45-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L45-L51) · [Before (L100-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L100-L109)

```diff
-       const [Um] = Hm.cosmeticPacks;
-       return void 0 !== Um ? (0, Qm.i)(Um) : Hm.superDays > 0 ? mm("paymentHistory:superRankDays", {
-         count: Hm.superDays
-       }) : Hm.hyperDays > 0 ? mm("paymentHistory:hyperRankDays", {
-         count: Hm.hyperDays
-       }) : void 0 !== Hm.seasonPassLevel ? mm("paymentHistory:seasonPassLevel", {
-         level: Hm.seasonPassLevel
-       }) : mm("paymentHistory:premiumCurrency", {
-         count: Hm.premiumCurrency
-       })
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       try {
+         const am = Ym.soundManager.play(mm, xm);
+         1 !== Qm && am.rate(Qm)
+       } catch (am) {
+         console.warn("[gems-bought] a sound failed to play", am)
+       }
```

#### 8. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L113-L120` → after: `L55-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L55-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L55-L61) · [Before (L113-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L113-L120)

```diff
-       var Hm, Um;
-       const {
-         t: dm
-       } = (0, Dm.I)(), xm = (0, Km.e)(null !== (Hm = mm.message) && void 0 !== Hm ? Hm : "");
-       return null === xm ? null : dm(xm.key, {
-         name: mm.recipientName,
-         tier: null !== (Um = mm.tierLabel) && void 0 !== Um ? Um : ""
-       })
+       const xm = mm.getBoundingClientRect();
+       if (0 === xm.width || 0 === xm.height) return !1;
+       for (const Qm of document.elementsFromPoint(xm.left + xm.width / 2, xm.top + xm.height / 2))
+         if (null === Qm.closest(".GemsBoughtScreen")) {
+           if (mm.contains(Qm)) return !0;
+           if (!Tm(Qm)) return !1
+         } return !1
```

#### 9. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L124-L145` → after: `L66-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L66-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L66-L71) · [Before (L124-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L124-L145)

```diff
-       let {
-         gift: Hm,
-         shown: Um
-       } = mm;
-       const {
-         t: dm
-       } = (0, Dm.I)(), xm = cm(Hm);
-       return (0, Nm.jsxs)("div", {
-         className: Am()("GiftOpeningCard", {
-           GiftOpeningCardShown: Um
-         }),
-         children: [(0, Nm.jsx)("div", {
-           className: "GiftOpeningItem SmallTextBold",
-           children: qm(dm, Hm.items)
-         }), null !== xm && (0, Nm.jsx)("div", {
-           className: "GiftOpeningCardMessage SmallTextLight",
- ... (6 more removed lines; see GitHub link above)
+       return !(mm instanceof HTMLImageElement || mm instanceof HTMLCanvasElement || mm instanceof HTMLVideoElement || mm instanceof HTMLIFrameElement || mm instanceof SVGElement) && [null, "::before", "::after"].every((xm => function(mm) {
+         var xm;
+         if ("none" !== mm.backgroundImage) return !1;
+         const Qm = null === (xm = /rgba?\(([^)]*)\)/.exec(mm.backgroundColor)) || void 0 === xm ? void 0 : xm[1].split(/[\s,/]+/).filter(Boolean)[3];
+         return "transparent" === mm.backgroundColor || void 0 !== Qm && Number(Qm) < Sm
+       }(getComputedStyle(mm, xm))))
```

#### 10. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L150` → after: `L76-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L76-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L76-L81) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L150)

```diff
-         gift: Hm
+         flight: xm,
+         count: Qm,
+         total: Xm,
+         endAfterMs: Om = Zm,
+         takeHeld: nm,
+         onDone: gm
```

#### 11. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L152-L155` → after: `L83-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L83-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L83-L158) · [Before (L152-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L152-L155)

```diff
-       const Um = cm(Hm);
-       return null === Um ? null : (0, Nm.jsx)("div", {
-         className: "GiftOpeningIntroMessage SmallTextLight",
-         children: `"${Um}"`
+       const Ym = (0, am.useRef)([]),
+         cm = (0, am.useRef)(gm);
+       cm.current = gm;
+       const ym = (0, am.useRef)(nm);
+       ym.current = nm;
+       const em = (0, am.useRef)(null);
+       return (0, am.useEffect)((() => {
+         if (null === xm) return;
+         const {
+           landing: mm,
+           fromX: am,
+           fromY: nm
+         } = xm, gm = mm.getBoundingClientRect(), Km = gm.left + gm.width / 2, Fm = gm.top + gm.height / 2, bm = null === em.current;
+         em.current ??= ym.current();
+         const Vm = em.current > 0 ? em.current : Xm,
+           Dm = Math.floor(Vm / Qm);
+ ... (60 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L161-L165` → after: `L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L239) · [Before (L161-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L161-L165)

```diff
-         gift: Hm,
-         preview: Um,
-         analyticsValue: dm,
-         onReplay: xm,
-         onClose: Am
+         bought: Qm
```

#### 13. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L169-L642` → after: `L243-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L243-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L243-L254) · [Before (L169-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L169-L642)

```diff
-       } = (0, Dm.I)(), {
-         gameState: Fm
-       } = (0, Bm.l)(["gameState"]), am = !Um && Hm.items.cosmeticPacks.length > 0 && !(0, Bm.e)(Fm);
-       return (0, Nm.jsxs)("div", {
-         className: "GiftOpeningButtons",
-         children: [Um && (0, Nm.jsxs)(hm.d, {
-           className: "GiftOpeningButton",
-           touchPressOn: "pointerup",
-           onClick: xm,
-           children: [(0, Nm.jsx)(bm.d, {
-             name: "rotate-right"
-           }), " ", Lm("giftOpening:replay")]
-         }), am && (0, Nm.jsx)(hm.d, {
-           className: "GiftOpeningButton",
-           padDefaultFocus: !0,
-           touchPressOn: "pointerup",
- ... (458 more removed lines; see GitHub link above)
+       } = (0, nm.A)(), [Vm, Dm] = (0, am.useState)("load"), [Jm, Am] = (0, am.useState)(null), [Zm, Sm] = (0, am.useState)(!1), [Tm] = (0, am.useState)(gm.d), Wm = (0, am.useRef)(null), jm = (0, am.useRef)(null), qm = (0, am.useRef)(Vm);
+       qm.current = Vm;
+       const zm = null !== (xm = im[Qm.tier]) && void 0 !== xm ? xm : im[0],
+         Lm = em.b[Qm.tier],
+         Cm = Qm.bonus > 0 && null !== Qm.bonusTrack,
+         [Rm, Hm] = (0, am.useState)(Tm);
+       (0, Fm.e)(Rm ? "unseen" : null), (0, am.useEffect)((() => {
+         const mm = setTimeout((() => {
+           Hm(!0)
+         }), Em + 100);
+         return () => {
+           clearTimeout(mm)
```

#### 14. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L644-L702` → after: `L256-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L256-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L256-L259) · [Before (L644-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L644-L702)

```diff
-         Hm.closePath(), Hm.fill()
-       }))
-     }
- 
-     function fm(mm, Hm) {
-       return Em(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, Hm, ((Hm, Um) => {
-         const dm = Hm.createRadialGradient(Um / 2, Um / 2, 0, Um / 2, Um / 2, Um / 2);
-         dm.addColorStop(0, "rgba(255,255,255,1)"), dm.addColorStop(.25, mm), dm.addColorStop(1, "rgba(0,0,0,0)"), Hm.fillStyle = dm, Hm.fillRect(0, 0, Um, Um)
-       }))
-     }
-     const Gm = {
-       classic: mm => [Vm("#e63946", mm), Vm("#ffffff", mm), Vm("#ffd166", mm), Vm("#2a9d8f", mm), Om("#ffd166", mm, 14)],
-       blocks: mm => [Wm("#6abe30", "#8a5a33", mm), Wm("#8a5a33", "#6d4426", mm), Wm("#9da3a6", "#7b8083", mm), Wm("#7ff3f0", "#3fb7c0", mm)],
-       sweater: mm => [fm("#ffffff", mm, 18), fm("#dff3ff", mm, 12), Om("#ffffff", mm, 12)],
-       festive: mm => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((Hm => function(mm, Hm) {
-         return Em(26, Hm, ((Hm, Um) => {
- ... (43 more removed lines; see GitHub link above)
+       }), []);
+       const mx = !Tm && void 0 !== Qm.heldInWallet,
+         xx = (0, am.useRef)(null),
+         [Qx, ax] = (0, am.useState)(!1);
```

#### 15. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L704-L840` → after: `L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L261) · [Before (L704-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L704-L840)

```diff
-     function im(mm) {
-       return mm[Math.floor(Math.random() * mm.length)]
-     }
-     class mH {
-       constructor(mm, Hm) {
-         var Um, dm, xm;
-         this.canvas = mm, this.options = Hm, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
-           const Hm = Math.min(mm - this.lastAt, 50);
-           this.lastAt = mm, this.spawnLingering(Hm), this.step(Hm), this.draw();
-           const Um = mm < this.embersUntil || mm < this.rainUntil;
-           this.frame = this.particles.length > 0 || Um ? requestAnimationFrame(this.Rb) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
-         }, this.context = mm.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, Hm.phone ? 1.5 : 2), this.sprites = (Um = Hm.wrap, dm = ym[Hm.tier], xm = this.scale, {
-           burst: Gm[Um](xm),
-           spark: fm(dm, xm),
-           rain: [Om("#ffc83d", xm, 16), Vm("#ffc83d", xm), Vm("#fff1b8", xm)]
-         }), this.resize()
- ... (121 more removed lines; see GitHub link above)
+       function Xx() {
```

#### 16. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L842-L864` → after: `L263-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L263-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L263-L279) · [Before (L842-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L842-L864)

```diff
-         this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (mm = this.context) || void 0 === mm || mm.clearRect(0, 0, this.canvas.width, this.canvas.height)
-       }
-       stop() {
-         this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
-       }
-       wake() {
-         0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.Rb), this.canvas.style.visibility = "visible")
-       }
-       step(mm) {
-         const Hm = mm / 1e3;
-         let Um = 0;
-         for (const dm of this.particles)
-           if (dm.ageMs += mm, !(dm.ageMs >= dm.lifeMs)) {
-             if ("converge" === dm.motion) {
-               const mm = dm.ageMs / dm.lifeMs,
-                 Hm = mm * mm * mm;
- ... (7 more removed lines; see GitHub link above)
+         let xm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if ("show" !== qm.current) return;
+         const Qm = mx ? function() {
+           for (const mm of um.e.getLandings(um.b))
+             if (om(mm)) return mm;
+           return null
+         }() : null;
+         if (mx && null === Qm && null === xx.current && !xm) return Sm(!0), void setTimeout((() => {
+           gx.current(!0)
+         }));
+         const am = null !== Qm && void 0 !== Qm ? Qm : mx ? xx.current : null,
+           Xm = null === (mm = Wm.current) || void 0 === mm ? void 0 : mm.getBoundingClientRect();
+         null !== am && void 0 !== Xm ? (ax(null === Qm), Am({
+           landing: am,
+           fromX: Xm.left + Xm.width / 2,
+           fromY: Xm.top + Xm.height / 2
+ ... (1 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L894-L959` → after: `L282-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L282-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L282-L293) · [Before (L894-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L894-L959)

```diff
-     function BH(mm) {
-       let {
-         request: Hm
-       } = mm;
-       const {
-         t: Um
-       } = (0, Dm.I)(), {
-         userContext: xm
-       } = (0, lm.e)(), {
-         gift: sm,
-         preview: Km
-       } = Hm, {
-         isTouchScreen: Qm
-       } = (0, Bm.l)(["isTouchScreen"]), qm = function(mm) {
-         var Hm;
-         const Um = em.i.find((Hm => Hm.id === mm));
- ... (50 more removed lines; see GitHub link above)
+       function Ox() {
+         const mm = jm.current;
+         "fly" === qm.current ? (0, bm.j)(Qm) : "show" === qm.current && null !== mm && performance.now() - mm >= Nm && Xx()
+       }
+       const nx = (0, am.useRef)(Ox);
+       nx.current = Ox;
+       const gx = (0, am.useRef)(Xx);
+       gx.current = Xx, (0, am.useEffect)((() => {
+         const mm = document.activeElement;
+         mm instanceof HTMLElement && !mm.matches("input, textarea, [contenteditable]") && mm.blur();
+         const xm = mm => {
+           (wm.has(mm.key) || "Tab" === mm.key) && (mm.preventDefault(), mm.stopImmediatePropagation(), wm.has(mm.key) && !mm.repeat && nx.current())
```

#### 18. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L961-L964` → after: `L295-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L295-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L295-L312) · [Before (L961-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L961-L964)

```diff
-       (0, Im.g)("paused"), (0, dm.useEffect)((() => {
-         const mm = setTimeout((() => {
-           wm(!0)
-         }), DH);
+         return window.addEventListener("keydown", xm, {
+           capture: !0
+         }), () => {
+           window.removeEventListener("keydown", xm, {
+             capture: !0
+           })
+         }
+       }), []);
+       const [Yx, vx] = (0, am.useState)(!1);
+       (0, am.useEffect)((() => {
+         let mm = !0;
+         const xm = () => {
+             mm && vx(!0)
+           },
+           Qm = setTimeout(xm, Um),
+           am = Wm.current;
+ ... (2 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L966` → after: `L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L314) · [Before (L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L966)

```diff
-           clearTimeout(mm)
+           mm = !1, clearTimeout(Qm)
```

#### 20. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L969-L1004` → after: `L317-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L317-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L317-L335) · [Before (L969-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L969-L1004)

```diff
-         const mm = (0, AH.c)(),
-           Um = BH.canvas.current,
-           dm = Um && !mm ? new mH(Um, {
-             wrap: qm,
-             tier: cm,
-             phone: Qm
-           }) : null,
-           xm = () => {
-             null === dm || void 0 === dm || dm.resize()
-           };
-         window.addEventListener("resize", xm),
-           function(mm) {
-             for (const Hm of ["wobble", "pop", "sparkle", "sting"]) Zm.soundManager.preload(zm(Hm, mm))
-           }(cm), um("arrive");
-         const Am = new Tm({
-           box: BH.box.current,
- ... (20 more removed lines; see GitHub link above)
+         Yx && Rm && Dm((mm => "load" === mm ? "show" : mm))
+       }), [Yx, Rm]), (0, am.useEffect)((() => {
+         if ("show" === Vm) {
+           jm.current = performance.now();
+           const mm = [setTimeout((() => {
+             km(zm.sting, .7)
+           }), Im), setTimeout((() => {
+             km("exp_collect", .4)
+           }), Bm), setTimeout((() => {
+             Sm(!0)
+           }), lm), setTimeout((() => {
+             Cm && km("harp_pling", .35)
+           }), pm), setTimeout((() => {
+             mx && gx.current()
+           }), Gm), setTimeout((() => {
+             Dm("exit")
+ ... (3 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1019-L1038` → after: `L338-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L338-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L338-L350) · [Before (L1019-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L1019-L1038)

```diff
-       }), [rm]);
-       const PH = () => {
-           (0, Mm.d)(Hm)
-         },
-         LH = () => {
-           var mm;
-           Km || (0, Pm.reportAnalyticsClick)({
-             id: "gift.open_skip",
-             value: `${nm}:${Jm}`
-           }), null === (mm = im.current) || void 0 === mm || mm.skip()
-         },
-         FH = Vm || Gm,
-         hH = "arrive" === Jm || "wait" === Jm || "charge" === Jm,
-         bH = "charge" === Jm || "reveal" === Jm || "card" === Jm || "wait" === Jm && FH,
-         aH = {
-           "--gift-tier": ym[cm]
- ... (4 more removed lines; see GitHub link above)
+         if ("exit" === Vm) {
+           const mm = setTimeout((() => {
+             (0, bm.j)(Qm)
+           }), Tm ? 0 : fm);
+           return () => {
+             clearTimeout(mm)
+           }
+         }
+       }), [Vm, zm, Cm, Qm, Tm, mx]);
+       const cx = Qm.amount + Qm.bonus;
+       return (0, Pm.jsx)(cm.e, {
+         className: "GemsBoughtScreen",
+         close: Ox,
```

#### 22. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1041` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L353) · [Before (L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L1041)

```diff
-         globallyUniqueKey: "giftOpening",
+         globallyUniqueKey: "gemsBought",
```

#### 23. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1044-L1046` → after: `L357-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L357-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L357-L369) · [Before (L1044-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L1044-L1046)

```diff
-           className: Am()("GiftOpening", `GiftOpeningTier${cm}`, `GiftOpeningPhase_${Jm}`),
-           style: aH,
-           ref: BH.shake,
+           className: Om()("GemsBought", `GemsBought_${Vm}`, `GemsBought_tier${Qm.tier}`, {
+             GemsBoughtBig: zm.big,
+             GemsBoughtOwnWallet: Qx
+           }),
+           style: {
+             "--reachScale": zm.reach,
+             "--stampFrom": zm.stampFrom
+           },
+           role: "dialog",
+           "aria-modal": "true",
+           "aria-label": Xm("gemsBought:label", {
+             amount: cx.toLocaleString()
+           }),
```

#### 24. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1048-L1050` → after: `L371-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L371-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L371-L374) · [Before (L1048-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L1048-L1050)

```diff
-             className: "GiftOpeningBackdrop"
-           }), (0, Nm.jsx)("div", {
-             className: "GiftOpeningRays"
+             className: "GemsBoughtBackdrop",
+             onAnimationEnd: mm => {
+               mm.target === mm.currentTarget && Hm(!0)
+             }
```

#### 25. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1052` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L376) · [Before (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L1052)

```diff
-             className: "GiftOpeningStage",
+             className: "GemsBoughtStage",
```

#### 26. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1054-L1093` → after: `L378-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L378-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L378-L398) · [Before (L1054-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L1054-L1093)

```diff
-               className: "GiftOpeningBeam",
-               ref: BH.beam
-             }), (0, Nm.jsxs)("div", {
-               className: "GiftOpeningCharacter",
-               ref: BH.character,
-               children: [(0, Nm.jsx)(km.e, {
-                 ref: Ym,
-                 framing: "store",
-                 owner: "other",
-                 turntableFromYaw: hH ? null : Lm.c.store.yaw,
-                 onReady: () => {
-                   var mm, Hm;
-                   null === (mm = Ym.current) || void 0 === mm || mm.resetCamera(), null === (Hm = Ym.current) || void 0 === Hm || Hm.setAllCosmetics(om.cosmetics)
-                 },
-                 onDrawn: () => {
-                   Wm(!0)
- ... (24 more removed lines; see GitHub link above)
+               className: "GemsBoughtRays"
+             }), (0, Pm.jsx)("div", {
+               className: "GemsBoughtGlow"
+             }), (0, Pm.jsx)("div", {
+               className: "GemsBoughtRing"
+             }), zm.big && (0, Pm.jsx)("div", {
+               className: "GemsBoughtRing GemsBoughtRingSecond"
+             }), (0, Pm.jsx)("div", {
+               className: "GemsBoughtShards",
+               children: Mm.slice(0, zm.shards).map(((mm, xm) => {
+                 let [Qm, am] = mm;
+                 return (0, Pm.jsx)("div", {
+                   className: "GemsBoughtShard",
+                   style: {
+                     "--angle": `${Qm}deg`,
+                     "--reach": am,
+ ... (5 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1095-L1096` → after: `L400-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L400-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L400-L407) · [Before (L1095-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L1095-L1096)

```diff
-               className: "GiftOpeningRing",
-               ref: BH.ring
+               className: "GemsBoughtPileDrop",
+               children: (0, Pm.jsx)("img", {
+                 ref: Wm,
+                 className: "GemsBoughtPile",
+                 src: Lm,
+                 alt: "",
+                 draggable: !1
+               })
```

#### 28. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1098-L1105` → after: `L409-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L409-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L409-L410) · [Before (L1098-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L1098-L1105)

```diff
-           }), (0, Nm.jsx)("canvas", {
-             className: "GiftOpeningFx",
-             ref: BH.canvas
-           }), (0, Nm.jsx)("div", {
-             className: "GiftOpeningFlash",
-             ref: BH.flash
-           }), hH && (0, Nm.jsxs)("div", {
-             className: "GiftOpeningTitle",
+           }), (0, Pm.jsxs)("div", {
+             className: "GemsBoughtText",
```

#### 29. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1107-L1109` → after: `L412-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L412-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L412-L432) · [Before (L1107-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L1107-L1109)

```diff
-               className: "SmallTextBold",
-               children: Um("giftOpening:sentYou", {
-                 name: sm.senderName
+               className: "GemsBoughtTitle SmallTextBold",
+               children: Xm("gemsBought:title")
+             }), (0, Pm.jsxs)("div", {
+               className: "GemsBoughtAmount",
+               children: [(0, Pm.jsx)("div", {
+                 className: "GemsBoughtAmountFlash"
+               }), (0, Pm.jsx)(Km.l, {}), (0, Pm.jsx)("span", {
+                 children: Qm.amount.toLocaleString()
+               })]
+             }), (0, Pm.jsx)("div", {
+               className: "GemsBoughtName SmallTextBold",
+               children: Xm("gemsBought:superGems")
+             }), Cm && (0, Pm.jsx)("div", {
+               className: "GemsBoughtBonus",
+               children: (0, Pm.jsx)(ym.c, {
+                 track: Qm.bonusTrack,
+ ... (5 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1112` → after: `L440-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L440-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L440-L447) · [Before (L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L1112)

```diff
-               gift: sm
+               flight: Jm,
+               count: zm.walletGems,
+               total: cx,
+               endAfterMs: Qx ? hm : void 0,
+               takeHeld: () => (0, bm.G)(Qm),
+               onDone: () => {
+                 Qx ? Dm("exit") : (0, bm.j)(Qm)
+               }
```

#### 31. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1114-L1120` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L449) · [Before (L1114-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L1114-L1120)

```diff
-           }), "wait" === Jm && FH && (0, Nm.jsx)("div", {
-             className: "GiftOpeningHint SmallTextBold",
-             children: Um("giftOpening:tapToOpen")
-           }), (0, Nm.jsx)(Xm, {
-             gift: sm,
-             shown: "card" === Jm || "done" === Jm
-           }), "done" !== Jm && (0, Nm.jsx)("button", {
+           }), (0, Pm.jsx)("button", {
```

#### 32. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1122` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L451) · [Before (L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L1122)

```diff
-             className: "GiftOpeningTap",
+             className: "GemsBoughtTap",
```

#### 33. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1125-L1143` → after: `L454-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L454-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L454-L455) · [Before (L1125-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L1125-L1143)

```diff
-             "aria-label": Um("giftOpening:tapToOpen"),
-             onClick: () => {
-               var mm;
-               ("wait" !== Jm || FH) && (null === (mm = im.current) || void 0 === mm || mm.tap())
-             }
-           }), bH && (0, Nm.jsxs)(hm.e, {
-             className: "GiftOpeningSkip",
-             onClick: LH,
-             children: [Um("giftOpening:skip"), " ", (0, Nm.jsx)(bm.d, {
-               name: "arrow-right"
-             })]
-           }), "done" === Jm && (0, Nm.jsx)(jm, {
-             gift: sm,
-             preview: Km,
-             analyticsValue: nm,
-             onReplay: () => {
- ... (3 more removed lines; see GitHub link above)
+             "aria-label": Xm("gemsBought:tapToContinue"),
+             onClick: Ox
```

#### 34. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1149` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L461) · [Before (L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L1149)

```diff
-   39760: (mm, Hm, Um) => {
+   39467: (mm, xm, Qm) => {
```

#### 35. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1154-L1165` → after: `L466-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L466-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L466-L477) · [Before (L1154-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L1154-L1165)

```diff
-     var dm = Um(14223),
-       xm = Um(8652),
-       Am = Um(14212),
-       Dm = Um(39766),
-       Bm = Um(39786),
-       Pm = Um(17),
-       Lm = Um(14),
-       Fm = Um(39775),
-       hm = Um(14225),
-       bm = Um(14233),
-       am = Um(14215),
-       km = Um(39778);
+     var am = Qm(14117),
+       Xm = Qm(8598),
+       Om = Qm(14109),
+       nm = Qm(39471),
+       gm = Qm(39491),
+       Ym = Qm(23),
+       cm = Qm(16),
+       Km = Qm(39477),
+       ym = Qm(14123),
+       em = Qm(14127),
+       Fm = Qm(14111),
+       bm = Qm(39485);
```

#### 36. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1175-L1176` → after: `L487-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L487-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L487-L488) · [Before (L1175-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L1175-L1176)

```diff
-         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new Bm.h, this._volumeMultiplier.setMultiplierType("globalVolume", Hm), this._howl = (0, Dm.countDecodesAs)(new xm.Howl({
-           src: [...(0, dm.u)(mm).src],
+         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new gm.e, this._volumeMultiplier.setMultiplierType("globalVolume", xm), this._howl = (0, nm.countDecodesAs)(new Xm.Howl({
+           src: [...(0, am.s)(mm).src],
```

#### 37. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1180-L1202` → after: `L492-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L492-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L492-L509) · [Before (L1180-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L1180-L1202)

```diff
-       play() {
-         const mm = this._howl.play(Am.e);
-         (0, Am.i)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), mm);
-         const Hm = {
-           stop: () => {
-             var Um;
-             return null === (Um = this.liveHowl()) || void 0 === Um || Um.stop(mm), Hm
-           },
-           fade: (Um, dm, xm) => {
-             var Am;
-             return null === (Am = this.liveHowl()) || void 0 === Am || Am.fade(Um, dm, xm, mm), Hm
-           },
-           rate: Um => {
-             var dm;
-             return null === (dm = this.liveHowl()) || void 0 === dm || dm.rate(Um, mm), Hm
-           },
- ... (7 more removed lines; see GitHub link above)
+       play(mm) {
+         if (mm > 1) throw new Error("Volume should be <= 1");
+         const xm = cm.e.get("soundOnFromAd") ? mm : 0,
+           Qm = (0, Om.e)(this._howl, Math.min(1, xm * this._volumeMultiplier.getTotalMultipliedVal())),
+           am = {
+             stop: () => {
+               var mm;
+               return null === (mm = this.liveHowl()) || void 0 === mm || mm.stop(Qm), am
+             },
+             fade: (mm, xm, Xm) => {
+               var Om;
+               return null === (Om = this.liveHowl()) || void 0 === Om || Om.fade(mm, xm, Xm, Qm), am
+             },
+             rate: mm => {
+               var xm;
+               return null === (xm = this.liveHowl()) || void 0 === xm || xm.rate(mm, Qm), am
+ ... (2 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1212` → after: `L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L519) · [Before (L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L1212)

```diff
-         (0, Am.k)(this._howl, (() => {
+         (0, Om.i)(this._howl, (() => {
```

#### 39. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1222` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L529) · [Before (L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L1222)

```diff
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Pm.l.subscribe("appManagerUpdated|soundVolume", (mm => {
+         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Ym.k.subscribe("appManagerUpdated|soundVolume", (mm => {
```

#### 40. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1227-L1228` → after: `L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L534) · [Before (L1227-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L1227-L1228)

```diff
-         const Um = this.loadSound(this.stereoSounds, mm).play();
-         return Um.setRelativeVolume(Hm), Um
+         return this.loadSound(this.stereoSounds, mm).play(xm)
```

#### 41. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1231` → after: `L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L537) · [Before (L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L1231)

```diff
-         const Hm = (0, dm.m)(mm) ? [mm] : (0, dm.y)(mm);
+         const xm = (0, am.n)(mm) ? [mm] : (0, am.u)(mm);
```

#### 42. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1236` → after: `L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L542) · [Before (L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L1236)

```diff
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bm.g;
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : em.f;
```

#### 43. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1240` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L546) · [Before (L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L1240)

```diff
-         (0, hm.e)(Um, {
+         (0, ym.d)(Qm, {
```

#### 44. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1242` → after: `L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L548) · [Before (L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L1242)

```diff
-           Pm: () => dm !== this.idlePreloadGeneration,
+           bQ: () => am !== this.idlePreloadGeneration,
```

#### 45. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1257` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L563) · [Before (L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L1257)

```diff
-         for (const Dm of null !== (Am = (0, dm.q)(Hm)) && void 0 !== Am ? Am : []) {
+         for (const nm of null !== (Om = (0, am.r)(xm)) && void 0 !== Om ? Om : []) {
```

#### 46. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1264-L1265` → after: `L570-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L570-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L570-L571) · [Before (L1264-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L1264-L1265)

```diff
-         (0, am.i)(Hm);
-         const Um = new lm(Hm, Lm.d.get("soundVolume"));
+         (0, Fm.e)(xm);
+         const Qm = new Dm(xm, cm.e.get("soundVolume"));
```

#### 47. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1269` → after: `L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L575) · [Before (L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L1269)

```diff
-         (0, km.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+         (0, bm.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
```

#### 48. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1272` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L578) · [Before (L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/283.js#L1272)

```diff
-         for (const [mm, Hm] of Object.entries(this.stereoSounds)) !Fm.c.has((0, dm.i)(mm)) && Hm.loaded() && (Hm.unloadOnceIdle(), delete this.stereoSounds[mm])
+         for (const [mm, xm] of Object.entries(this.stereoSounds)) !Km.d.has((0, am.h)(mm)) && xm.loaded() && (xm.unloadOnceIdle(), delete this.stereoSounds[mm])
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/284.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/284.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887)

#### 1. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/284.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/284.js#L2)

```diff
- export const ids = [282, 284];
+ export const ids = [284];
```

#### 2. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4-L1352` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/284.js#L4) · [Before (L4-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/284.js#L4-L1352)

```diff
-   42957: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       openTeamRace: () => tH,
-       showTeamRaceResult: () => jH
-     });
-     Um(5400), Um(40227), Um(40233);
-     var dm = Um(1319),
-       xm = Um.n(dm),
-       Am = Um(50),
-       Dm = Um(1471),
-       Bm = Um(1814),
-       Pm = Um(5846),
-       Lm = Um(39760),
-       Fm = Um(39739),
-       hm = Um(5273),
-       bm = Um(4824),
- ... (1333 more removed lines; see GitHub link above)
+   39467: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1357-L1368` → after: `L9-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L9-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/284.js#L9-L20) · [Before (L1357-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/284.js#L1357-L1368)

```diff
-     var dm = Um(14223),
-       xm = Um(8652),
-       Am = Um(14212),
-       Dm = Um(39766),
-       Bm = Um(39786),
-       Pm = Um(17),
-       Lm = Um(14),
-       Fm = Um(39775),
-       hm = Um(14225),
-       bm = Um(14233),
-       am = Um(14215),
-       km = Um(39778);
+     var am = Qm(14117),
+       Xm = Qm(8598),
+       Om = Qm(14109),
+       nm = Qm(39471),
+       gm = Qm(39491),
+       Ym = Qm(23),
+       cm = Qm(16),
+       Km = Qm(39477),
+       ym = Qm(14123),
+       em = Qm(14127),
+       Fm = Qm(14111),
+       bm = Qm(39485);
```

#### 4. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1378-L1379` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/284.js#L30-L31) · [Before (L1378-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/284.js#L1378-L1379)

```diff
-         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new Bm.h, this._volumeMultiplier.setMultiplierType("globalVolume", Hm), this._howl = (0, Dm.countDecodesAs)(new xm.Howl({
-           src: [...(0, dm.u)(mm).src],
+         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new gm.e, this._volumeMultiplier.setMultiplierType("globalVolume", xm), this._howl = (0, nm.countDecodesAs)(new Xm.Howl({
+           src: [...(0, am.s)(mm).src],
```

#### 5. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1383-L1405` → after: `L35-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L35-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/284.js#L35-L52) · [Before (L1383-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/284.js#L1383-L1405)

```diff
-       play() {
-         const mm = this._howl.play(Am.e);
-         (0, Am.i)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), mm);
-         const Hm = {
-           stop: () => {
-             var Um;
-             return null === (Um = this.liveHowl()) || void 0 === Um || Um.stop(mm), Hm
-           },
-           fade: (Um, dm, xm) => {
-             var Am;
-             return null === (Am = this.liveHowl()) || void 0 === Am || Am.fade(Um, dm, xm, mm), Hm
-           },
-           rate: Um => {
-             var dm;
-             return null === (dm = this.liveHowl()) || void 0 === dm || dm.rate(Um, mm), Hm
-           },
- ... (7 more removed lines; see GitHub link above)
+       play(mm) {
+         if (mm > 1) throw new Error("Volume should be <= 1");
+         const xm = cm.e.get("soundOnFromAd") ? mm : 0,
+           Qm = (0, Om.e)(this._howl, Math.min(1, xm * this._volumeMultiplier.getTotalMultipliedVal())),
+           am = {
+             stop: () => {
+               var mm;
+               return null === (mm = this.liveHowl()) || void 0 === mm || mm.stop(Qm), am
+             },
+             fade: (mm, xm, Xm) => {
+               var Om;
+               return null === (Om = this.liveHowl()) || void 0 === Om || Om.fade(mm, xm, Xm, Qm), am
+             },
+             rate: mm => {
+               var xm;
+               return null === (xm = this.liveHowl()) || void 0 === xm || xm.rate(mm, Qm), am
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1415` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/284.js#L62) · [Before (L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/284.js#L1415)

```diff
-         (0, Am.k)(this._howl, (() => {
+         (0, Om.i)(this._howl, (() => {
```

#### 7. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1425` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/284.js#L72) · [Before (L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/284.js#L1425)

```diff
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Pm.l.subscribe("appManagerUpdated|soundVolume", (mm => {
+         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Ym.k.subscribe("appManagerUpdated|soundVolume", (mm => {
```

#### 8. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1430-L1431` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/284.js#L77) · [Before (L1430-L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/284.js#L1430-L1431)

```diff
-         const Um = this.loadSound(this.stereoSounds, mm).play();
-         return Um.setRelativeVolume(Hm), Um
+         return this.loadSound(this.stereoSounds, mm).play(xm)
```

#### 9. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1434` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/284.js#L80) · [Before (L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/284.js#L1434)

```diff
-         const Hm = (0, dm.m)(mm) ? [mm] : (0, dm.y)(mm);
+         const xm = (0, am.n)(mm) ? [mm] : (0, am.u)(mm);
```

#### 10. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1439` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/284.js#L85) · [Before (L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/284.js#L1439)

```diff
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bm.g;
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : em.f;
```

#### 11. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1443` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/284.js#L89) · [Before (L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/284.js#L1443)

```diff
-         (0, hm.e)(Um, {
+         (0, ym.d)(Qm, {
```

#### 12. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1445` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/284.js#L91) · [Before (L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/284.js#L1445)

```diff
-           Pm: () => dm !== this.idlePreloadGeneration,
+           bQ: () => am !== this.idlePreloadGeneration,
```

#### 13. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1460` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/284.js#L106) · [Before (L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/284.js#L1460)

```diff
-         for (const Dm of null !== (Am = (0, dm.q)(Hm)) && void 0 !== Am ? Am : []) {
+         for (const nm of null !== (Om = (0, am.r)(xm)) && void 0 !== Om ? Om : []) {
```

#### 14. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1467-L1468` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/284.js#L113-L114) · [Before (L1467-L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/284.js#L1467-L1468)

```diff
-         (0, am.i)(Hm);
-         const Um = new lm(Hm, Lm.d.get("soundVolume"));
+         (0, Fm.e)(xm);
+         const Qm = new Dm(xm, cm.e.get("soundVolume"));
```

#### 15. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1472` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/284.js#L118) · [Before (L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/284.js#L1472)

```diff
-         (0, km.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+         (0, bm.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
```

#### 16. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1475` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/284.js#L121) · [Before (L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/284.js#L1475)

```diff
-         for (const [mm, Hm] of Object.entries(this.stereoSounds)) !Fm.c.has((0, dm.i)(mm)) && Hm.loaded() && (Hm.unloadOnceIdle(), delete this.stereoSounds[mm])
+         for (const [mm, xm] of Object.entries(this.stereoSounds)) !Km.d.has((0, am.h)(mm)) && xm.loaded() && (xm.unloadOnceIdle(), delete this.stereoSounds[mm])
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/285.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/285.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2)

#### 1. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L2)

```diff
- export const ids = [285];
+ export const ids = [284, 285];
```

#### 2. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L4-L8` → after: `L4-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L4-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L4-L27) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L4-L8)

```diff
-   39791: function(mm) {
-     var Hm;
-     "undefined" !== typeof self && self, Hm = function() {
-       return function(mm) {
-         var Hm = {};
+   42516: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       GiftOpening: () => gx
+     });
+     var am = Qm(54),
+       Xm = Qm(1349),
+       Om = Qm.n(Xm),
+       nm = Qm(1469),
+       gm = Qm(16),
+       Ym = Qm(1969),
+       cm = Qm(3804),
+       Km = Qm(7663),
+       ym = Qm(1934),
+       em = Qm(1835),
+       Fm = Qm(4998),
+       bm = Qm(3791),
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L10-L158` → after: `L29-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L29-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L29-L97) · [Before (L10-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L10-L158)

```diff
-         function Um(dm) {
-           if (Hm[dm]) return Hm[dm].exports;
-           var xm = Hm[dm] = {
-             i: dm,
-             l: !1,
-             exports: {}
-           };
-           return mm[dm].call(xm.exports, xm, xm.exports, Um), xm.l = !0, xm.exports
-         }
-         return Um.m = mm, Um.c = Hm, Um.d = function(mm, Hm, dm) {
-           Um.o(mm, Hm) || Object.defineProperty(mm, Hm, {
-             configurable: !1,
-             enumerable: !0,
-             get: dm
-           })
-         }, Um.n = function(mm) {
- ... (133 more removed lines; see GitHub link above)
+     function Jm(mm) {
+       let {
+         wrap: xm,
+         className: Qm,
+         rootRef: am,
+         bodyRef: Xm,
+         lidRef: nm,
+         seamRef: gm
+       } = mm;
+       const Ym = tm[xm];
+       return (0, Pm.jsxs)("div", {
+         className: Om()("GiftBox", `GiftBoxWrap_${xm}`, Qm),
+         ref: am,
+         children: [(0, Pm.jsx)("div", {
+           className: "GiftBoxPlinth"
+         }), (0, Pm.jsxs)("div", {
+ ... (53 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L160-L497` → after: `L99-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L99-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L99-L110) · [Before (L160-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L160-L497)

```diff
-         function Bm(mm) {
-           var Hm = Dm.locate(mm);
-           if (!Hm) return null;
-           for (var Um = 0, dm = Hm; Um < dm.length; Um++) {
-             var Bm = dm[Um],
-               Pm = Am.extract(mm, Bm),
-               Lm = xm.decode(Pm.matrix);
-             if (Lm) return {
-               binaryData: Lm.bytes,
-               data: Lm.text,
-               chunks: Lm.chunks,
-               version: Lm.version,
-               location: {
-                 topRightCorner: Pm.mappingFunction(Bm.dimension, 0),
-                 topLeftCorner: Pm.mappingFunction(0, 0),
-                 bottomRightCorner: Pm.mappingFunction(Bm.dimension, Bm.dimension),
- ... (322 more removed lines; see GitHub link above)
+     function om(mm, xm) {
+       const [Qm] = xm.cosmeticPacks;
+       return void 0 !== Qm ? (0, km.k)(Qm) : xm.superDays > 0 ? mm("paymentHistory:superRankDays", {
+         count: xm.superDays
+       }) : xm.hyperDays > 0 ? mm("paymentHistory:hyperRankDays", {
+         count: xm.hyperDays
+       }) : void 0 !== xm.seasonPassLevel ? mm("paymentHistory:seasonPassLevel", {
+         level: xm.seasonPassLevel
+       }) : mm("paymentHistory:premiumCurrency", {
+         count: xm.premiumCurrency
+       })
+     }
```

#### 5. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L499-L527` → after: `L112-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L112-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L112-L121) · [Before (L499-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L499-L527)

```diff
-         function hm(mm, Hm, Um) {
-           for (var xm = Fm[Um.dataMask], Am = mm.height, Dm = function(mm) {
-               var Hm = 17 + 4 * mm.versionNumber,
-                 Um = dm.BitMatrix.createEmpty(Hm, Hm);
-               Um.setRegion(0, 0, 9, 9, !0), Um.setRegion(Hm - 8, 0, 8, 9, !0), Um.setRegion(0, Hm - 8, 9, 8, !0);
-               for (var xm = 0, Am = mm.alignmentPatternCenters; xm < Am.length; xm++)
-                 for (var Dm = Am[xm], Bm = 0, Pm = mm.alignmentPatternCenters; Bm < Pm.length; Bm++) {
-                   var Lm = Pm[Bm];
-                   6 === Dm && 6 === Lm || 6 === Dm && Lm === Hm - 7 || Dm === Hm - 7 && 6 === Lm || Um.setRegion(Dm - 2, Lm - 2, 5, 5, !0)
-                 }
-               return Um.setRegion(6, 9, 1, Hm - 17, !0), Um.setRegion(9, 6, Hm - 17, 1, !0), mm.versionNumber > 6 && (Um.setRegion(Hm - 11, 0, 3, 6, !0), Um.setRegion(0, Hm - 11, 6, 3, !0)), Um
-             }(Hm), Bm = [], Lm = 0, hm = 0, bm = !0, am = Am - 1; am > 0; am -= 2) {
-             6 === am && am--;
-             for (var km = 0; km < Am; km++)
-               for (var Rm = bm ? Am - 1 - km : km, lm = 0; lm < 2; lm++) {
-                 var Im = am - lm;
- ... (13 more removed lines; see GitHub link above)
+     function Sm(mm) {
+       var xm, Qm;
+       const {
+         t: am
+       } = (0, nm.A)(), Xm = (0, Zm.h)(null !== (xm = mm.message) && void 0 !== xm ? xm : "");
+       return null === Xm ? null : am(Xm.key, {
+         name: mm.recipientName,
+         tier: null !== (Qm = mm.tierLabel) && void 0 !== Qm ? Qm : ""
+       })
+     }
```

#### 6. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L529-L616` → after: `L123-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L123-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L123-L146) · [Before (L529-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L529-L616)

```diff
-         function bm(mm) {
-           var Hm = function(mm) {
-             var Hm = mm.height,
-               Um = Math.floor((Hm - 17) / 4);
-             if (Um <= 6) return Dm.VERSIONS[Um - 1];
-             for (var dm = 0, xm = 5; xm >= 0; xm--)
-               for (var Am = Hm - 9; Am >= Hm - 11; Am--) dm = Pm(mm.get(Am, xm), dm);
-             var Lm = 0;
-             for (Am = 5; Am >= 0; Am--)
-               for (xm = Hm - 9; xm >= Hm - 11; xm--) Lm = Pm(mm.get(Am, xm), Lm);
-             for (var Fm, hm = 1 / 0, bm = 0, am = Dm.VERSIONS; bm < am.length; bm++) {
-               var km = am[bm];
-               if (km.infoBits === dm || km.infoBits === Lm) return km;
-               var Rm = Bm(dm, km.infoBits);
-               Rm < hm && (Fm = km, hm = Rm), (Rm = Bm(Lm, km.infoBits)) < hm && (Fm = km, hm = Rm)
-             }
- ... (72 more removed lines; see GitHub link above)
+     function Tm(mm) {
+       let {
+         gift: xm,
+         shown: Qm
+       } = mm;
+       const {
+         t: am
+       } = (0, nm.A)(), Xm = Sm(xm);
+       return (0, Pm.jsxs)("div", {
+         className: Om()("GiftOpeningCard", {
+           GiftOpeningCardShown: Qm
+         }),
+         children: [(0, Pm.jsx)("div", {
+           className: "GiftOpeningItem SmallTextBold",
+           children: om(am, xm.items)
+         }), null !== Xm && (0, Pm.jsx)("div", {
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L618-L644` → after: `L148-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L148-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L148-L157) · [Before (L618-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L618-L644)

```diff
-         function Bm(mm, Hm) {
-           for (var Um = [], dm = "", xm = [10, 12, 14][Hm], Am = mm.readBits(xm); Am >= 3;) {
-             if ((Lm = mm.readBits(10)) >= 1e3) throw new Error("Invalid numeric value above 999");
-             var Dm = Math.floor(Lm / 100),
-               Bm = Math.floor(Lm / 10) % 10,
-               Pm = Lm % 10;
-             Um.push(48 + Dm, 48 + Bm, 48 + Pm), dm += Dm.toString() + Bm.toString() + Pm.toString(), Am -= 3
-           }
-           if (2 === Am) {
-             if ((Lm = mm.readBits(7)) >= 100) throw new Error("Invalid numeric value above 99");
-             Dm = Math.floor(Lm / 10), Bm = Lm % 10, Um.push(48 + Dm, 48 + Bm), dm += Dm.toString() + Bm.toString()
-           } else if (1 === Am) {
-             var Lm;
-             if ((Lm = mm.readBits(4)) >= 10) throw new Error("Invalid numeric value above 9");
-             Um.push(48 + Lm), dm += Lm.toString()
-           }
- ... (11 more removed lines; see GitHub link above)
+     function rm(mm) {
+       let {
+         gift: xm
+       } = mm;
+       const Qm = Sm(xm);
+       return null === Qm ? null : (0, Pm.jsx)("div", {
+         className: "GiftOpeningIntroMessage SmallTextLight",
+         children: `"${Qm}"`
+       })
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L646-L657` → after: `L159-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L159-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L159-L217) · [Before (L646-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L646-L657)

```diff
-         function Lm(mm, Hm) {
-           for (var Um = [], dm = "", xm = [9, 11, 13][Hm], Am = mm.readBits(xm); Am >= 2;) {
-             var Dm = mm.readBits(11),
-               Bm = Math.floor(Dm / 45),
-               Lm = Dm % 45;
-             Um.push(Pm[Bm].charCodeAt(0), Pm[Lm].charCodeAt(0)), dm += Pm[Bm] + Pm[Lm], Am -= 2
-           }
-           return 1 === Am && (Bm = mm.readBits(6), Um.push(Pm[Bm].charCodeAt(0)), dm += Pm[Bm]), {
-             bytes: Um,
-             text: dm
-           }
-         }
+     function dm(mm) {
+       let {
+         gift: xm,
+         preview: Qm,
+         analyticsValue: am,
+         onReplay: Xm,
+         onClose: Om
+       } = mm;
+       const {
+         t: cm
+       } = (0, nm.A)(), {
+         gameState: Km
+       } = (0, gm.s)(["gameState"]), Fm = !Qm && xm.items.cosmeticPacks.length > 0 && !(0, gm.i)(Km);
+       return (0, Pm.jsxs)("div", {
+         className: "GiftOpeningButtons",
+         children: [Qm && (0, Pm.jsxs)(ym.f, {
+ ... (43 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L659-L673` → after: `L219-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L219-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L219-L221) · [Before (L659-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L659-L673)

```diff
-         function Fm(mm, Hm) {
-           for (var Um = [], dm = "", xm = [8, 16, 16][Hm], Am = mm.readBits(xm), Dm = 0; Dm < Am; Dm++) {
-             var Bm = mm.readBits(8);
-             Um.push(Bm)
-           }
-           try {
-             dm += decodeURIComponent(Um.map((function(mm) {
-               return "%" + ("0" + mm.toString(16)).substr(-2)
-             })).join(""))
-           } catch (Pm) {}
-           return {
-             bytes: Um,
-             text: dm
-           }
-         }
+     function Um(mm, xm) {
+       return "sting" === mm ? Gm[xm] : fm[mm]
+     }
```

#### 10. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L675-L8602` → after: `L223-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L223-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L223-L256) · [Before (L675-L8602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L675-L8602)

```diff
-         function hm(mm, Hm) {
-           for (var Um = [], dm = "", xm = [8, 10, 12][Hm], Am = mm.readBits(xm), Bm = 0; Bm < Am; Bm++) {
-             var Pm = mm.readBits(13),
-               Lm = Math.floor(Pm / 192) << 8 | Pm % 192;
-             Lm += Lm < 7936 ? 33088 : 49472, Um.push(Lm >> 8, 255 & Lm), dm += String.fromCharCode(Dm.shiftJISTable[Lm])
-           }
-           return {
-             bytes: Um,
-             text: dm
-           }
-         }
-         Hm.decode = function(mm, Hm) {
-           for (var Um, Dm, Pm, bm, am = new Am.BitStream(mm), km = Hm <= 9 ? 0 : Hm <= 26 ? 1 : 2, Rm = {
-               text: "",
-               bytes: [],
-               chunks: [],
- ... (7912 more removed lines; see GitHub link above)
+     function Nm(mm, xm) {
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       try {
+         sm.soundManager.play(Um(mm, xm), hm[mm]).rate(Math.pow(2, 2 * Qm / 12))
+       } catch (am) {
+         console.warn("[gift-opening] a sound failed to play", am)
+       }
+     }
+     const wm = "cubic-bezier(0.22, 1, 0.36, 1)";
+     class Im {
+       constructor(mm, xm) {
+         this.parts = mm, this.options = xm, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
+       }
+       setPhase(mm) {
+         this.phase = mm, this.options.onPhase(mm)
+       }
+ ... (18 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L8604-L8640` → after: `L258-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L258-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L258-L262) · [Before (L8604-L8640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L8604-L8640)

```diff
-           infoBits: 87683,
-           versionNumber: 21,
-           alignmentPatternCenters: [6, 28, 50, 72, 94],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 4,
-               dataCodewordsPerBlock: 116
-             }, {
-               numBlocks: 4,
-               dataCodewordsPerBlock: 117
-             }]
-           }, {
-             ecCodewordsPerBlock: 26,
-             ecBlocks: [{
-               numBlocks: 17,
- ... (21 more removed lines; see GitHub link above)
+           opacity: 1
+         }] : [{
+           transform: "translateY(-140%) scale(0.9)",
+           opacity: 0,
+           easing: "cubic-bezier(0.55, 0, 1, 0.45)"
```

#### 12. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L8642-L8675` → after: `L264-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L264-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L264-L266) · [Before (L8642-L8675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L8642-L8675)

```diff
-           infoBits: 92361,
-           versionNumber: 22,
-           alignmentPatternCenters: [6, 26, 50, 74, 98],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 2,
-               dataCodewordsPerBlock: 111
-             }, {
-               numBlocks: 7,
-               dataCodewordsPerBlock: 112
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 17,
- ... (18 more removed lines; see GitHub link above)
+           transform: "translateY(0) scale(1.14, 0.86)",
+           opacity: 1,
+           offset: .68
```

#### 13. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L8677-L8716` → after: `L268-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L268-L269) · [Before (L8677-L8716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L8677-L8716)

```diff
-           infoBits: 96236,
-           versionNumber: 23,
-           alignmentPatternCenters: [6, 30, 54, 74, 102],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 4,
-               dataCodewordsPerBlock: 121
-             }, {
-               numBlocks: 5,
-               dataCodewordsPerBlock: 122
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 4,
- ... (24 more removed lines; see GitHub link above)
+           transform: "scale(0.95, 1.07)",
+           offset: .84
```

#### 14. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L8718-L9003` → after: `L271-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L271-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L271-L293) · [Before (L8718-L9003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L8718-L9003)

```diff
-           infoBits: 102084,
-           versionNumber: 24,
-           alignmentPatternCenters: [6, 28, 54, 80, 106],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 6,
-               dataCodewordsPerBlock: 117
-             }, {
-               numBlocks: 4,
-               dataCodewordsPerBlock: 118
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 6,
- ... (270 more removed lines; see GitHub link above)
+           transform: "none"
+         }];
+         this.animate(this.parts.body, Qm, {
+           duration: xm ? 200 : mm.arriveMs,
+           fill: "none"
+         }), this.at(xm ? 200 : mm.arriveMs, (() => {
+           this.setPhase("wait")
+         }))
+       }
+       tap() {
+         switch (this.phase) {
+           case "wait":
+             return void(this.options.reducedMotion ? this.openQuietly() : this.charge());
+           case "charge":
+             return this.clearTimers(), this.cancelAnimations(), void this.burst(this.options.timeline.burstAt);
+           case "reveal":
+ ... (7 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9005-L9044` → after: `L295-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L295-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L295-L300) · [Before (L9005-L9044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L9005-L9044)

```diff
-           infoBits: 127568,
-           versionNumber: 31,
-           alignmentPatternCenters: [6, 30, 56, 82, 108, 134],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 13,
-               dataCodewordsPerBlock: 115
-             }, {
-               numBlocks: 3,
-               dataCodewordsPerBlock: 116
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 2,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 0
+         }], {
+           duration: 300
+         }), this.animate(this.parts.character, [{
+           opacity: 0,
+           transform: "scale(0.95)"
```

#### 16. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9046-L9082` → after: `L302-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L302-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L302-L370) · [Before (L9046-L9082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L9046-L9082)

```diff
-           infoBits: 133589,
-           versionNumber: 32,
-           alignmentPatternCenters: [6, 34, 60, 86, 112, 138],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 17,
-               dataCodewordsPerBlock: 115
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 10,
-               dataCodewordsPerBlock: 46
-             }, {
-               numBlocks: 23,
- ... (21 more removed lines; see GitHub link above)
+           opacity: 1,
+           transform: "none"
+         }], {
+           duration: 300
+         }), Nm("sting", this.options.tier), this.at(300, (() => {
+           this.setPhase("done")
+         }))
+       }
+       charge() {
+         const {
+           timeline: mm,
+           tier: xm,
+           fx: Qm
+         } = this.options;
+         this.setPhase("charge");
+         const am = mm.wobbles,
+ ... (53 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9084-L9123` → after: `L372-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L372-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L372-L407) · [Before (L9084-L9123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L9084-L9123)

```diff
-           infoBits: 136944,
-           versionNumber: 33,
-           alignmentPatternCenters: [6, 30, 58, 86, 114, 142],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 17,
-               dataCodewordsPerBlock: 115
-             }, {
-               numBlocks: 1,
-               dataCodewordsPerBlock: 116
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 14,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 1
+         }], {
+           duration: Xm,
+           easing: "steps(3, end)"
+         });
+         const {
+           x: cm,
+           y: Km
+         } = this.boxCentre();
+         null === Qm || void 0 === Qm || Qm.charge(cm, Km, mm.chargeMs), this.at(Xm, (() => {
+           this.burst(Xm)
+         }))
+       }
+       boxCentre() {
+         const mm = this.parts.box.getBoundingClientRect();
+         return {
+ ... (20 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9125-L9164` → after: `L409-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L409-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L409-L410) · [Before (L9125-L9164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L9125-L9164)

```diff
-           infoBits: 141498,
-           versionNumber: 34,
-           alignmentPatternCenters: [6, 34, 62, 90, 118, 146],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 13,
-               dataCodewordsPerBlock: 115
-             }, {
-               numBlocks: 6,
-               dataCodewordsPerBlock: 116
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 14,
- ... (24 more removed lines; see GitHub link above)
+           transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
+           offset: .55
```

#### 19. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9166-L9205` → after: `L412-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L412-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L412-L415) · [Before (L9166-L9205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L9166-L9205)

```diff
-           infoBits: 145311,
-           versionNumber: 35,
-           alignmentPatternCenters: [6, 30, 54, 78, 102, 126, 150],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 12,
-               dataCodewordsPerBlock: 121
-             }, {
-               numBlocks: 7,
-               dataCodewordsPerBlock: 122
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 12,
- ... (24 more removed lines; see GitHub link above)
+           transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
+         }], Om);
+         for (const cm of this.parts.lid.querySelectorAll(":scope > *")) this.animate(cm, [{
+           opacity: 1
```

#### 20. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9207-L9246` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L417-L418) · [Before (L9207-L9246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L9207-L9246)

```diff
-           infoBits: 150283,
-           versionNumber: 36,
-           alignmentPatternCenters: [6, 24, 50, 76, 102, 128, 154],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 6,
-               dataCodewordsPerBlock: 121
-             }, {
-               numBlocks: 14,
-               dataCodewordsPerBlock: 122
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 6,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 1,
+           offset: .55
```

#### 21. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9248-L9287` → after: `L420-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L420-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L420-L513) · [Before (L9248-L9287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L9248-L9287)

```diff
-           infoBits: 152622,
-           versionNumber: 37,
-           alignmentPatternCenters: [6, 28, 54, 80, 106, 132, 158],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 17,
-               dataCodewordsPerBlock: 122
-             }, {
-               numBlocks: 4,
-               dataCodewordsPerBlock: 123
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 29,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 0
+         }], Om);
+         if (this.animate(this.parts.body, [{
+             transform: "scale(1.12, 0.84)"
+           }, {
+             transform: "scale(0.94, 1.1)",
+             offset: .35
+           }, {
+             transform: "none"
+           }], {
+             duration: 260,
+             easing: "cubic-bezier(0.34, 1.56, 0.64, 1)"
+           }), this.animate(this.parts.seam, [{
+             opacity: 1,
+             transform: "translate(-50%, -50%) scale(1.3)"
+           }, {
+ ... (78 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9289-L9328` → after: `L515-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L515-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L515-L517) · [Before (L9289-L9328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L9289-L9328)

```diff
-           infoBits: 158308,
-           versionNumber: 38,
-           alignmentPatternCenters: [6, 32, 58, 84, 110, 136, 162],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 4,
-               dataCodewordsPerBlock: 122
-             }, {
-               numBlocks: 18,
-               dataCodewordsPerBlock: 123
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 13,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 1,
+           transform: "translateY(-4%) scale(1.08)",
+           offset: .6
```

#### 23. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9330-L9369` → after: `L519-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L519-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L519-L526) · [Before (L9330-L9369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L9330-L9369)

```diff
-           infoBits: 161089,
-           versionNumber: 39,
-           alignmentPatternCenters: [6, 26, 54, 82, 110, 138, 166],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 20,
-               dataCodewordsPerBlock: 117
-             }, {
-               numBlocks: 4,
-               dataCodewordsPerBlock: 118
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 40,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 1,
+           transform: "none"
+         }], {
+           duration: 520,
+           easing: wm
+         }), this.animate(this.parts.body, [{
+           opacity: 1,
+           transform: "none"
```

#### 24. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9371-L9416` → after: `L528-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L528-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L528-L598) · [Before (L9371-L9416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L9371-L9416)

```diff
-           infoBits: 167017,
-           versionNumber: 40,
-           alignmentPatternCenters: [6, 30, 58, 86, 114, 142, 170],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 19,
-               dataCodewordsPerBlock: 118
-             }, {
-               numBlocks: 6,
-               dataCodewordsPerBlock: 119
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 18,
- ... (30 more removed lines; see GitHub link above)
+           opacity: 0,
+           transform: "translateY(25%) scale(0.85)"
+         }], {
+           duration: 420,
+           delay: 120,
+           easing: "ease-in"
+         }), Nm("sting", xm), null === Qm || void 0 === Qm || Qm.linger(this.boxCentre().x, mm.buttonsAt - mm.revealAt + 1500, mm.rain)
+       }
+       skip() {
+         var mm;
+         (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (mm = this.options.fx) || void 0 === mm || mm.clear());
+         this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
+       }
+       cancelAnimations() {
+         for (const mm of this.animations) mm.cancel();
+         this.animations = []
+ ... (55 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9418-L9509` → after: `L600-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L600-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L600-L611) · [Before (L9418-L9509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L9418-L9509)

```diff
-         function xm(mm, Hm, Um, dm) {
-           var xm = mm.x - Hm.x + Um.x - dm.x,
-             Am = mm.y - Hm.y + Um.y - dm.y;
-           if (0 === xm && 0 === Am) return {
-             a11: Hm.x - mm.x,
-             a12: Hm.y - mm.y,
-             a13: 0,
-             a21: Um.x - Hm.x,
-             a22: Um.y - Hm.y,
-             a23: 0,
-             a31: mm.x,
-             a32: mm.y,
-             a33: 1
-           };
-           var Dm = Hm.x - Um.x,
-             Bm = dm.x - Um.x,
- ... (76 more removed lines; see GitHub link above)
+     function lm(mm) {
+       const xm = pm[mm];
+       return {
+         ...xm,
+         burstAt: xm.chargeMs + xm.hitStopMs
+       }
+     }
+     const Mm = {
+       1: "#5ab8ff",
+       2: "#b673ff",
+       3: "#ffc83d"
+     };
```

#### 26. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9511-L9515` → after: `L613-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L613-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L613-L621) · [Before (L9511-L9515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L9511-L9515)

```diff
-         function xm(mm) {
-           return mm.reduce((function(mm, Hm) {
-             return mm + Hm
-           }))
-         }
+     function im(mm, xm, Qm) {
+       const am = document.createElement("canvas"),
+         Xm = Math.ceil(mm * xm);
+       am.width = Xm, am.height = Xm;
+       const Om = am.getContext("2d");
+       return Om && Qm(Om, Xm), {
+         image: am
+       }
+     }
```

#### 27. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9517-L9538` → after: `L623-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L623-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L623-L627) · [Before (L9517-L9538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L9517-L9538)

```diff
-         function Am(mm, Hm, Um, xm) {
-           var Am, Dm, Bm, Pm, Lm = [{
-               x: Math.floor(mm.x),
-               y: Math.floor(mm.y)
-             }],
-             Fm = Math.abs(Hm.y - mm.y) > Math.abs(Hm.x - mm.x);
-           Fm ? (Am = Math.floor(mm.y), Dm = Math.floor(mm.x), Bm = Math.floor(Hm.y), Pm = Math.floor(Hm.x)) : (Am = Math.floor(mm.x), Dm = Math.floor(mm.y), Bm = Math.floor(Hm.x), Pm = Math.floor(Hm.y));
-           for (var hm = Math.abs(Bm - Am), bm = Math.abs(Pm - Dm), am = Math.floor(-hm / 2), km = Am < Bm ? 1 : -1, Rm = Dm < Pm ? 1 : -1, lm = !0, Im = Am, Nm = Dm; Im !== Bm + km; Im += km) {
-             var sm = Fm ? Nm : Im,
-               pm = Fm ? Im : Nm;
-             if (Um.get(sm, pm) !== lm && (lm = !lm, Lm.push({
-                 x: sm,
-                 y: pm
-               }), Lm.length === xm + 1)) break;
-             if ((am += bm) > 0) {
-               if (Nm === Pm) break;
- ... (6 more removed lines; see GitHub link above)
+     function Wm(mm, xm) {
+       return im(16, xm, ((xm, Qm) => {
+         xm.fillStyle = mm, xm.fillRect(.3 * Qm, 0, .4 * Qm, Qm)
+       }))
+     }
```

#### 28. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9540-L9550` → after: `L629-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L629-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L629-L633) · [Before (L9540-L9550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L9540-L9550)

```diff
-         function Dm(mm, Hm, Um, dm) {
-           var xm, Dm = Hm.y - mm.y,
-             Bm = Hm.x - mm.x,
-             Pm = Am(mm, Hm, Um, Math.ceil(dm / 2)),
-             Lm = Am(mm, {
-               x: mm.x - Bm,
-               y: mm.y - Dm
-             }, Um, Math.ceil(dm / 2)),
-             Fm = Pm.shift() + Lm.shift() - 1;
-           return (xm = Lm.concat(Fm)).concat.apply(xm, Pm)
-         }
+     function jm(mm, xm, Qm) {
+       return im(14, Qm, ((Qm, am) => {
+         Qm.fillStyle = xm, Qm.fillRect(0, 0, am, am), Qm.fillStyle = mm, Qm.fillRect(0, 0, am, .35 * am)
+       }))
+     }
```

#### 29. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9552-L9560` → after: `L635-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L635-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L635-L642) · [Before (L9552-L9560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L9552-L9560)

```diff
-         function Bm(mm, Hm) {
-           var Um = xm(mm) / xm(Hm),
-             dm = 0;
-           return Hm.forEach((function(Hm, xm) {
-             dm += Math.pow(mm[xm] - Hm * Um, 2)
-           })), {
-             averageSize: Um,
-             error: dm
-           }
+     function qm(mm, xm) {
+       return im(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, xm, ((xm, Qm) => {
+         const am = Qm / 2;
+         xm.fillStyle = mm, xm.beginPath();
+         for (let mm = 0; mm < 10; mm++) {
+           const Qm = mm % 2 === 0 ? am : .45 * am,
+             Xm = -Math.PI / 2 + mm * Math.PI / 5;
+           xm.lineTo(am + Math.cos(Xm) * Qm, am + Math.sin(Xm) * Qm)
```

#### 30. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9563-L9591` → after: `L648-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L648-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L648-L697) · [Before (L9563-L9591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L9563-L9591)

```diff
-         function Pm(mm, Hm, Um) {
-           try {
-             var dm = Dm(mm, {
-                 x: -1,
-                 y: mm.y
-               }, Um, Hm.length),
-               xm = Dm(mm, {
-                 x: mm.x,
-                 y: -1
-               }, Um, Hm.length),
-               Am = Dm(mm, {
-                 x: Math.max(0, mm.x - mm.y) - 1,
-                 y: Math.max(0, mm.y - mm.x) - 1
-               }, Um, Hm.length),
-               Pm = Dm(mm, {
-                 x: Math.min(Um.width, mm.x + mm.y) + 1,
- ... (13 more removed lines; see GitHub link above)
+     function zm(mm, xm) {
+       return im(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, xm, ((xm, Qm) => {
+         const am = xm.createRadialGradient(Qm / 2, Qm / 2, 0, Qm / 2, Qm / 2, Qm / 2);
+         am.addColorStop(0, "rgba(255,255,255,1)"), am.addColorStop(.25, mm), am.addColorStop(1, "rgba(0,0,0,0)"), xm.fillStyle = am, xm.fillRect(0, 0, Qm, Qm)
+       }))
+     }
+     const Lm = {
+       classic: mm => [Wm("#e63946", mm), Wm("#ffffff", mm), Wm("#ffd166", mm), Wm("#2a9d8f", mm), qm("#ffd166", mm, 14)],
+       blocks: mm => [jm("#6abe30", "#8a5a33", mm), jm("#8a5a33", "#6d4426", mm), jm("#9da3a6", "#7b8083", mm), jm("#7ff3f0", "#3fb7c0", mm)],
+       sweater: mm => [zm("#ffffff", mm, 18), zm("#dff3ff", mm, 12), qm("#ffffff", mm, 12)],
+       festive: mm => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((xm => function(mm, xm) {
+         return im(26, xm, ((xm, Qm) => {
+           xm.font = `${Math.round(.8*Qm)}px sans-serif`, xm.textAlign = "center", xm.textBaseline = "middle", xm.fillText(mm, Qm / 2, Qm / 2 + .05 * Qm)
+         }))
+       }(xm, mm)))
+     };
+ ... (34 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9593-L9598` → after: `L699-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L699-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L699-L758) · [Before (L9593-L9598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L9593-L9598)

```diff
-         function Lm(mm, Hm) {
-           for (var Um = Math.round(Hm.x); mm.get(Um, Math.round(Hm.y));) Um--;
-           for (var dm = Math.round(Hm.x); mm.get(dm, Math.round(Hm.y));) dm++;
-           for (var xm = (Um + dm) / 2, Am = Math.round(Hm.y); mm.get(Math.round(xm), Am);) Am--;
-           for (var Dm = Math.round(Hm.y); mm.get(Math.round(xm), Dm);) Dm++;
-           return {
+     function Rm(mm) {
+       let [xm, Qm] = mm;
+       return xm + Math.random() * (Qm - xm)
+     }
+ 
+     function Hm(mm) {
+       return mm[Math.floor(Math.random() * mm.length)]
+     }
+     class mx {
+       constructor(mm, xm) {
+         var Qm, am, Xm;
+         this.canvas = mm, this.options = xm, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
+           const xm = Math.min(mm - this.lastAt, 50);
+           this.lastAt = mm, this.spawnLingering(xm), this.step(xm), this.draw();
+           const Qm = mm < this.embersUntil || mm < this.rainUntil;
+           this.frame = this.particles.length > 0 || Qm ? requestAnimationFrame(this.Py) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
+ ... (44 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9600` → after: `L760-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L760-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L760-L881) · [Before (L9600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L9600)

```diff
-             y: (Am + Dm) / 2
+             y: xm,
+             fromX: mm + Math.cos(am) * Xm,
+             fromY: xm + Math.sin(am) * Xm,
+             size: Rm([.5, 1]),
+             lifeMs: Qm * Rm([.55, 1]),
+             additive: !0
+           })
+         }
+       }
+       burst(mm, xm, Qm, am) {
+         const Xm = Cm[this.options.wrap];
+         for (let Om = 0; Om < this.count(Qm); Om++) {
+           const Qm = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
+             Om = Rm(Xm.speed);
+           this.add({
+             sprite: Hm(this.sprites.burst),
+ ... (106 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9604-L9634` → after: `L894-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L894-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L894-L928) · [Before (L9604-L9634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L9604-L9634)

```diff
-         function Fm(mm, Hm, Um, Am, Bm) {
-           var Lm, Fm, hm;
-           try {
-             Lm = function(mm, Hm, Um, Am) {
-               var Bm = (xm(Dm(mm, Um, Am, 5)) / 7 + xm(Dm(mm, Hm, Am, 5)) / 7 + xm(Dm(Um, mm, Am, 5)) / 7 + xm(Dm(Hm, mm, Am, 5)) / 7) / 4;
-               if (Bm < 1) throw new Error("Invalid module size");
-               var Pm = Math.round(dm(mm, Hm) / Bm),
-                 Lm = Math.round(dm(mm, Um) / Bm),
-                 Fm = Math.floor((Pm + Lm) / 2) + 7;
-               switch (Fm % 4) {
-                 case 0:
-                   Fm++;
-                   break;
-                 case 2:
-                   Fm--
-               }
- ... (15 more removed lines; see GitHub link above)
+     function gx(mm) {
+       let {
+         request: xm
+       } = mm;
+       const {
+         t: Qm
+       } = (0, nm.A)(), {
+         userContext: Xm
+       } = (0, Dm.d)(), {
+         gift: tm,
+         preview: Zm
+       } = xm, {
+         isTouchScreen: km
+       } = (0, gm.s)(["isTouchScreen"]), om = function(mm) {
+         var xm;
+         const Qm = Em.h.find((xm => xm.id === mm));
+ ... (19 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9636-L9657` → after: `L930-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L930-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L930-L934) · [Before (L9636-L9657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L9636-L9657)

```diff
-             Im = Hm.map((function(Hm) {
-               var Um = (Hm.top.startX + Hm.top.endX + Hm.bottom.startX + Hm.bottom.endX) / 4,
-                 Am = (Hm.top.y + Hm.bottom.y + 1) / 2;
-               if (mm.get(Math.floor(Um), Math.floor(Am))) {
-                 var Dm = [Hm.top.endX - Hm.top.startX, Hm.bottom.endX - Hm.bottom.startX, Hm.bottom.y - Hm.top.y + 1];
-                 return xm(Dm), {
-                   x: Um,
-                   y: Am,
-                   score: Pm({
-                     x: Math.floor(Um),
-                     y: Math.floor(Am)
-                   }, [1, 1, 1], mm) + dm({
-                     x: Um,
-                     y: Am
-                   }, lm)
-                 }
- ... (6 more removed lines; see GitHub link above)
+             gm = new Set;
+           for (const Ym of (0, Xx.e)(Qm)) {
+             const [mm, xm] = Ym.split("|");
+             gm.has(mm) || (gm.add(mm), nm[mm] = xm)
+           }
```

#### 35. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9659-L9660` → after: `L936-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L936-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L936-L937) · [Before (L9659-L9660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L9659-L9660)

```diff
-             alignmentPattern: km >= 15 && Im.length ? Im[0] : lm,
-             dimension: Fm
+             cosmetics: nm,
+             badge: am
```

#### 36. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9663-L9758` → after: `L968-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L968-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L968-L1128) · [Before (L9663-L9758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L9663-L9758)

```diff
-         Hm.locate = function(mm) {
-           for (var Hm = [], Um = [], Am = [], Dm = [], Bm = function(dm) {
-               for (var Bm = 0, Pm = !1, Lm = [0, 0, 0, 0, 0], Fm = function(Hm) {
-                   var Am = mm.get(Hm, dm);
-                   if (Am === Pm) Bm++;
-                   else {
-                     Lm = [Lm[1], Lm[2], Lm[3], Lm[4], Bm], Bm = 1, Pm = Am;
-                     var Fm = xm(Lm) / 7,
-                       hm = Math.abs(Lm[0] - Fm) < Fm && Math.abs(Lm[1] - Fm) < Fm && Math.abs(Lm[2] - 3 * Fm) < 3 * Fm && Math.abs(Lm[3] - Fm) < Fm && Math.abs(Lm[4] - Fm) < Fm && !Am,
-                       bm = xm(Lm.slice(-3)) / 3,
-                       am = Math.abs(Lm[2] - bm) < bm && Math.abs(Lm[3] - bm) < bm && Math.abs(Lm[4] - bm) < bm && Am;
-                     if (hm) {
-                       var km = Hm - Lm[3] - Lm[4],
-                         Rm = km - Lm[2],
-                         lm = {
-                           startX: Rm,
- ... (80 more removed lines; see GitHub link above)
+       }), []), (0, am.useEffect)((() => {
+         const mm = (0, Ox.d)(),
+           Qm = gx.canvas.current,
+           am = Qm && !mm ? new mx(Qm, {
+             wrap: om,
+             tier: Sm,
+             phone: km
+           }) : null,
+           Xm = () => {
+             null === am || void 0 === am || am.resize()
+           };
+         window.addEventListener("resize", Xm),
+           function(mm) {
+             for (const xm of ["wobble", "pop", "sparkle", "sting"]) sm.soundManager.preload(Um(xm, mm))
+           }(Sm), wm("arrive");
+         const Om = new Im({
+ ... (145 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9760-L9784` → after: `L1130-L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L1130-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L1130-L1141) · [Before (L9760-L9784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L9760-L9784)

```diff
-           })).filter((function(mm) {
-             return !!mm
-           })).sort((function(mm, Hm) {
-             return mm.score - Hm.score
-           }));
-           if (0 === bm.length) return null;
-           var am = function(mm, Hm, Um) {
-               var xm, Am, Dm, Bm, Pm, Lm, Fm, hm = dm(mm, Hm),
-                 bm = dm(Hm, Um),
-                 am = dm(mm, Um);
-               return bm >= hm && bm >= am ? (Pm = (xm = [Hm, mm, Um])[0], Lm = xm[1], Fm = xm[2]) : am >= bm && am >= hm ? (Pm = (Am = [mm, Hm, Um])[0], Lm = Am[1], Fm = Am[2]) : (Pm = (Dm = [mm, Um, Hm])[0], Lm = Dm[1], Fm = Dm[2]), (Fm.x - Lm.x) * (Pm.y - Lm.y) - (Fm.y - Lm.y)  … [truncated]
-                 bottomLeft: Pm,
-                 topLeft: Lm,
-                 topRight: Fm
-               }
-             }(bm[0].points[0], bm[0].points[1], bm[0].points[2]),
- ... (9 more removed lines; see GitHub link above)
+           }), yx && (0, Pm.jsxs)(ym.g, {
+             className: "GiftOpeningSkip",
+             onClick: vx,
+             children: [Qm("giftOpening:skip"), " ", (0, Pm.jsx)(em.d, {
+               name: "arrow-right"
+             })]
+           }), "done" === Nm && (0, Pm.jsx)(dm, {
+             gift: tm,
+             preview: Zm,
+             analyticsValue: fm,
+             onReplay: () => {
+               im(pm + 1)
```

#### 38. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9786-L9788` → after: `L1143-L1187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L1143-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L1143-L1187) · [Before (L9786-L9788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L9786-L9788)

```diff
-             bottomLeft: {
-               x: lm.x,
-               y: lm.y
+             onClose: Yx
+           })]
+         })
+       })
+     }
+   },
+   39467: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       soundManager: () => um,
+       soundVolumes: () => Vm
+     });
+     var am = Qm(14117),
+       Xm = Qm(8598),
+       Om = Qm(14109),
+       nm = Qm(39471),
+       gm = Qm(39491),
+ ... (29 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9790-L9793` → after: `L1189-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R1189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L1189-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L1189-L1191) · [Before (L9790-L9793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L9790-L9793)

```diff
-             dimension: Im.dimension,
-             topLeft: {
-               x: Rm.x,
-               y: Rm.y
+             fade: (mm, xm, Xm) => {
+               var Om;
+               return null === (Om = this.liveHowl()) || void 0 === Om || Om.fade(mm, xm, Xm, Qm), am
```

#### 40. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9795-L9797` → after: `L1193-L1195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R1193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L1193-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L1193-L1195) · [Before (L9795-L9797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L9795-L9797)

```diff
-             topRight: {
-               x: km.x,
-               y: km.y
+             rate: mm => {
+               var xm;
+               return null === (xm = this.liveHowl()) || void 0 === xm || xm.rate(mm, Qm), am
```

#### 41. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9799-L9822` → after: `L1197-L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R1197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L1197-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L1197-L1253) · [Before (L9799-L9822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L9799-L9822)

```diff
-           });
-           var sm = Lm(mm, km),
-             pm = Lm(mm, Rm),
-             Mm = Lm(mm, lm),
-             Km = Fm(mm, Am, sm, pm, Mm);
-           return Km && Nm.push({
-             alignmentPattern: {
-               x: Km.alignmentPattern.x,
-               y: Km.alignmentPattern.y
-             },
-             bottomLeft: {
-               x: Mm.x,
-               y: Mm.y
-             },
-             topLeft: {
-               x: pm.x,
- ... (8 more removed lines; see GitHub link above)
+           };
+         return am
+       }
+       liveHowl() {
+         return this._unloaded ? null : this._howl
+       }
+       loaded() {
+         return "loaded" === this._howl.state()
+       }
+       unloadOnceIdle() {
+         (0, Om.i)(this._howl, (() => {
+           this._unloaded = !0
+         }))
+       }
+       setGlobalVolume(mm) {
+         this._volumeMultiplier.setMultiplierType("globalVolume", mm), this._howl.volume(mm)
+ ... (41 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9824-L9825` → after: `L1255-L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R1255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L1255-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L1255-L1268) · [Before (L9824-L9825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/285.js#L9824-L9825)

```diff
-       }]).default
-     }, mm.exports = Hm()
+         return Xm
+       }
+       makeSound(mm, xm) {
+         (0, Fm.e)(xm);
+         const Qm = new Dm(xm, cm.e.get("soundVolume"));
+         return mm[xm] = Qm, Qm
+       }
+       freeSoundsAfterGame() {
+         (0, bm.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+       }
+       freeSounds() {
+         for (const [mm, xm] of Object.entries(this.stereoSounds)) !Km.d.has((0, am.h)(mm)) && xm.loaded() && (xm.unloadOnceIdle(), delete this.stereoSounds[mm])
+       }
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/286.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/286.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469)

#### 1. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/286.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/286.js#L2)

```diff
- export const ids = [286];
+ export const ids = [284, 286];
```

#### 2. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/286.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/286.js#L4)

```diff
-   39861: (mm, Hm, Um) => {
+   42534: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/286.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/286.js#L6-L7)

```diff
-       coreDevTools: () => xm,
-       devTools: () => Am
+       openTeamRace: () => rx,
+       showTeamRaceResult: () => dx
```

#### 4. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L9` → after: `L9-L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L9-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/286.js#L9-L1368) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/286.js#L9)

```diff
-     var dm = Um(1603);
+     Qm(5567), Qm(39939), Qm(39941);
+     var am = Qm(1349),
+       Xm = Qm.n(am),
+       Om = Qm(54),
+       nm = Qm(1469),
+       gm = Qm(1805),
+       Ym = Qm(6015),
+       cm = Qm(39467),
+       Km = Qm(39441),
+       ym = Qm(5440),
+       em = Qm(4907),
+       Fm = Qm(1835),
+       bm = Qm(4068),
+       Vm = Qm(1934),
+       Dm = Qm(1577),
+       um = Qm(1394),
+ ... (1344 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L11-L23` → after: `L1370-L1374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R1370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L1370-L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/286.js#L1370-L1374) · [Before (L11-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/286.js#L11-L23)

```diff
-       tools: Um(39866).b,
-       downloadScene: async () => {
-         throw new Error("This client can't download the scene")
-       },
-       setAmbientLightIntensity: async () => {
-         throw new Error("This client can't set the ambient light")
-       },
-       capturePhoto: async () => {
-         throw new Error("No game is drawing yet")
-       },
-       snapshotNextFrame: async () => {
-         throw new Error("No game is drawing yet")
-       }
+       gunHeadshot: .96,
+       bulletShellBounce: .18,
+       firstPersonReload: .24,
+       thirdPersonReload: .08,
+       gunShot: .4
```

#### 6. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L27-L50` → after: `L1420-L1471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R1420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L1420-L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/286.js#L1420-L1471) · [Before (L27-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/286.js#L27-L50)

```diff
-         this.host = xm
-       }
-       setHost(mm) {
-         this.host = null !== mm && void 0 !== mm ? mm : xm
-       }
-       supports(mm) {
-         return this.host.tools.has(mm)
-       }
-       downloadScene(mm, Hm) {
-         return this.host.downloadScene(mm, Hm)
-       }
-       setAmbientLightIntensity(mm) {
-         return this.host.setAmbientLightIntensity(mm)
-       }
-       capturePhoto(mm, Hm, Um) {
-         return this.host.capturePhoto(mm, Hm, Um)
- ... (8 more removed lines; see GitHub link above)
+         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Ym.k.subscribe("appManagerUpdated|soundVolume", (mm => {
+           for (const xm of Object.values(this.stereoSounds)) xm.setGlobalVolume(mm)
+         }))
+       }
+       play(mm, xm) {
+         return this.loadSound(this.stereoSounds, mm).play(xm)
+       }
+       preload(mm) {
+         const xm = (0, am.n)(mm) ? [mm] : (0, am.u)(mm);
+         if (0 === xm.length) throw new Error(`Invalid sound name ${mm} (no sound has it or starts with it)`);
+         for (const Qm of xm) this.loadSound(this.stereoSounds, Qm)
+       }
+       preloadAtIdle(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : em.f;
+         const Qm = mm.filter((mm => !this.idlePreloads.has(mm)));
+         for (const Xm of Qm) this.idlePreloads.add(Xm);
+ ... (36 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/287.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/287.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1)

#### 1. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/287.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/287.js#L2)

```diff
- export const ids = [286, 287];
+ export const ids = [287];
```

#### 2. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L4-L56` → after: `L4-L9825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L4-L9825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/287.js#L4-L9825) · [Before (L4-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/287.js#L4-L56)

```diff
-   39866: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => dm
-     });
-     const dm = new Set(["chunkBorders"])
-   },
-   39861: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       coreDevTools: () => xm,
-       devTools: () => Am
-     });
-     var dm = Um(1603);
-     const xm = {
-       tools: Um(39866).b,
-       downloadScene: async () => {
-         throw new Error("This client can't download the scene")
- ... (37 more removed lines; see GitHub link above)
+   39498: function(mm) {
+     var xm;
+     "undefined" !== typeof self && self, xm = function() {
+       return function(mm) {
+         var xm = {};
+ 
+         function Qm(am) {
+           if (xm[am]) return xm[am].exports;
+           var Xm = xm[am] = {
+             i: am,
+             l: !1,
+             exports: {}
+           };
+           return mm[am].call(Xm.exports, Xm, Xm.exports, Qm), Xm.l = !0, Xm.exports
+         }
+         return Qm.m = mm, Qm.c = xm, Qm.d = function(mm, xm, am) {
+ ... (9806 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/288.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/288.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1)

#### 1. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/288.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/288.js#L4-L6)

```diff
-   39872: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => om
+   39573: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       coreDevTools: () => Xm,
+       devTools: () => Om
```

#### 2. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8-L51` → after: `L9-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/288.js#L9-L22) · [Before (L8-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/288.js#L8-L51)

```diff
-     var dm = Um(50),
-       xm = Um(39889),
-       Am = Um(14),
-       Dm = Um(1471),
-       Bm = Um(5352),
-       Pm = Um(7861),
-       Lm = Um(1953),
-       Fm = Um(3076),
-       hm = Um(1957),
-       bm = Um(4911),
-       am = Um(1946),
-       km = Um(1585),
-       Rm = Um(2317),
-       lm = Um(3097),
-       Im = Um(3135),
-       Nm = Um(1376),
- ... (28 more removed lines; see GitHub link above)
+     var am = Qm(1588);
+     const Xm = {
+       tools: Qm(39582).b,
+       downloadScene: async () => {
+         throw new Error("This client can't download the scene")
+       },
+       setAmbientLightIntensity: async () => {
+         throw new Error("This client can't set the ambient light")
+       },
+       capturePhoto: async () => {
+         throw new Error("No game is drawing yet")
+       },
+       snapshotNextFrame: async () => {
+         throw new Error("No game is drawing yet")
```

#### 3. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L53-L65` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/288.js#L24-L27) · [Before (L53-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/288.js#L53-L65)

```diff
-       try {
-         xm = await mm(Km.g, {
-           code: Um,
-           trafficCode: dm
-         })
-       } catch (Dm) {
-         return Dm instanceof sm.b && 435 === Dm.httpCode && Dm.errorMessageForUser === Km.i ? {
-           ok: !1,
-           reason: "tooFast"
-         } : (console.error("Redeeming a gift card failed:", Dm), {
-           ok: !1,
-           reason: "failed"
-         })
+     };
+     const Om = new class {
+       constructor() {
+         this.host = Xm
```

#### 4. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L67-L198` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/288.js#L29-L30) · [Before (L67-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/288.js#L67-L198)

```diff
-       const Am = function(mm) {
-         if ("object" !== typeof mm || null === mm) return null;
-         const Hm = mm;
-         if (!0 === Hm.ok) {
-           if ("number" !== typeof Hm.gems || "number" !== typeof Hm.balance) return null;
-           const mm = {
-             ok: !0,
-             gems: Hm.gems,
-             balance: Hm.balance
-           };
-           return !0 === Hm.alreadyRedeemed ? {
-             ...mm,
-             alreadyRedeemed: !0
-           } : mm
-         }
-         if (!1 !== Hm.ok || "string" !== typeof Hm.reason) return null;
- ... (116 more removed lines; see GitHub link above)
+       setHost(mm) {
+         this.host = null !== mm && void 0 !== mm ? mm : Xm
```

#### 5. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L200-L298` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/288.js#L32-L33) · [Before (L200-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/288.js#L200-L298)

```diff
-       const UH = ym && (0, jm.jsx)("div", {
-           className: ("notYetRedeemable" === ym.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
-           children: (0, tm.e)(Km, ym)
-         }),
-         dH = (0, jm.jsx)(lm.b, {
-           disabled: rm,
-           onClick: () => {
-             Em(null), Sm({
-               kind: "enter"
-             })
-           },
-           children: Km("giftCardRedeem:changeCode")
-         });
-       if ("done" === em.kind) return (0, jm.jsxs)("div", {
-         className: "GiftCardRedeemStep GiftCardRedeemDone",
-         children: [(0, jm.jsx)(Lm.b, {
- ... (83 more removed lines; see GitHub link above)
+       supports(mm) {
+         return this.host.tools.has(mm)
```

#### 6. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L300-L397` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/288.js#L35-L36) · [Before (L300-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/288.js#L300-L397)

```diff
-       const xH = null !== Ym && Ym !== Vm,
-         AH = () => {
-           xH && (Em(null), Sm({
-             kind: "confirm"
-           }))
-         };
-       return (0, jm.jsxs)("div", {
-         className: "GiftCardRedeemStep",
-         "data-replay-mask-input": !0,
-         children: [(0, jm.jsx)(km.b, {
-           children: Km("giftCardRedeem:title")
-         }), (0, jm.jsx)(Rm.b, {
-           className: "GiftCardRedeemInput",
-           domRef: Gm,
-           defaultValue: um,
-           placeholderText: Km("giftCardRedeem:codePlaceholder"),
- ... (82 more removed lines; see GitHub link above)
+       downloadScene(mm, xm) {
+         return this.host.downloadScene(mm, xm)
```

#### 7. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L399-L446` → after: `L38-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L38-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/288.js#L38-L50) · [Before (L399-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/288.js#L399-L446)

```diff
-     }
- 
-     function Bm(mm) {
-       return "invalid" === mm.reason || "notYetRedeemable" === mm.reason
-     }
-   },
-   39878: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => xm,
-       g: () => dm,
-       i: () => Am,
-       k: () => Bm,
-       n: () => Dm
-     });
-     const dm = "/index/gift-cards/redeem",
-       xm = "/index/gift-cards/purchased",
- ... (32 more removed lines; see GitHub link above)
+       setAmbientLightIntensity(mm) {
+         return this.host.setAmbientLightIntensity(mm)
+       }
+       capturePhoto(mm, xm, Qm) {
+         return this.host.capturePhoto(mm, xm, Qm)
+       }
+       snapshotNextFrame() {
+         return this.host.snapshotNextFrame()
+       }
+     };
+     (0, am.pb)((() => {
+       Om.setHost(Xm)
+     }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/289.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/289.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848)

#### 1. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/289.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/289.js#L2)

```diff
- export const ids = [289];
+ export const ids = [288, 289];
```

#### 2. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L4` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/289.js#L4-L10) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/289.js#L4)

```diff
-   43500: (mm, Hm, Um) => {
+   39582: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => am
+     });
+     const am = new Set(["chunkBorders"])
+   },
+   39573: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L6` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/289.js#L12-L13) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/289.js#L6)

```diff
-       default: () => tH
+       coreDevTools: () => Xm,
+       devTools: () => Om
```

#### 4. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L8-L192` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/289.js#L15) · [Before (L8-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/289.js#L8-L192)

```diff
-     Um(43508);
-     var dm = Um(2119),
-       xm = Um(1471),
-       Am = Um(5218),
-       Dm = Um(6741),
-       Bm = Um(7884),
-       Pm = Um(1997),
-       Lm = Um(40150),
-       Fm = Um(1544),
-       hm = (Um(5712), Um(50)),
-       bm = Um(1319),
-       am = Um.n(bm),
-       km = Um(5727),
-       Rm = Um(5738),
-       lm = Um(1946),
-       Im = Um(7428),
- ... (169 more removed lines; see GitHub link above)
+     var am = Qm(1588);
```

#### 5. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L194-L195` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/289.js#L17-L19) · [Before (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/289.js#L194-L195)

```diff
-         redeemed: "giftCard:statusRedeemed",
-         voided: "giftCard:statusVoided"
+       tools: Qm(39582).b,
+       downloadScene: async () => {
+         throw new Error("This client can't download the scene")
```

#### 6. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L197-L204` → after: `L21-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L21-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/289.js#L21-L28) · [Before (L197-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/289.js#L197-L204)

```diff
-       ym = [3e3, 6e3, 12e3, 24e3];
- 
-     function Em(mm, Hm) {
-       const Um = Hm.filter((Hm => void 0 !== Hm.intentId && mm.includes(Hm.intentId))),
-         dm = new Set(Um.map((mm => mm.intentId)));
-       return {
-         bought: Um,
-         unlisted: mm.filter((mm => !dm.has(mm)))
+       setAmbientLightIntensity: async () => {
+         throw new Error("This client can't set the ambient light")
+       },
+       capturePhoto: async () => {
+         throw new Error("No game is drawing yet")
+       },
+       snapshotNextFrame: async () => {
+         throw new Error("No game is drawing yet")
```

#### 7. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L206-L355` → after: `L30-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L30-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/289.js#L30-L33) · [Before (L206-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/289.js#L206-L355)

```diff
-     }
- 
-     function Vm(mm) {
-       let {
-         card: Hm
-       } = mm;
-       const {
-         t: Um
-       } = (0, xm.I)(), dm = Hm.gems.toLocaleString();
-       return (0, Km.jsxs)("li", {
-         className: "GiftCardCode",
-         children: [(0, Km.jsx)("span", {
-           className: "SmallTextBold",
-           children: Um("giftCard:codeGems", {
-             gems: dm
-           })
- ... (134 more removed lines; see GitHub link above)
+     };
+     const Om = new class {
+       constructor() {
+         this.host = Xm
```

#### 8. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L357-L362` → after: `L35-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L35-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/289.js#L35-L52) · [Before (L357-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/289.js#L357-L362)

```diff
-     }
-     var BH = Um(5421),
-       PH = Um(151);
-     const LH = {
-       day: PH.g,
-       week: 7 * PH.g
+       setHost(mm) {
+         this.host = null !== mm && void 0 !== mm ? mm : Xm
+       }
+       supports(mm) {
+         return this.host.tools.has(mm)
+       }
+       downloadScene(mm, xm) {
+         return this.host.downloadScene(mm, xm)
+       }
+       setAmbientLightIntensity(mm) {
+         return this.host.setAmbientLightIntensity(mm)
+       }
+       capturePhoto(mm, xm, Qm) {
+         return this.host.capturePhoto(mm, xm, Qm)
+       }
+       snapshotNextFrame() {
+ ... (2 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L364-L946` → after: `L54-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L54-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/289.js#L54-L57) · [Before (L364-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/289.js#L364-L946)

```diff
-     PH.j;
- 
-     function FH(mm, Hm) {
-       const Um = LH[mm];
-       return (Math.floor(Hm / Um) + 1) * Um
-     }
-     var hH = Um(5552),
-       bH = Um(5497),
-       aH = Um(5573),
-       kH = Um(17),
-       RH = Um(1511);
-     const lH = 6e5;
-     let IH = !1;
- 
-     function NH(mm) {
-       return {
- ... (567 more removed lines; see GitHub link above)
+     (0, am.pb)((() => {
+       Om.setHost(Xm)
+     }))
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/290.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/290.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b)

#### 1. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/290.js#L4)

```diff
-   39929: (mm, Hm, Um) => {
+   39589: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L6-L43` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L6) · [Before (L6-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/290.js#L6-L43)

```diff
-       d: () => Am,
-       f: () => xm,
-       g: () => dm
-     });
-     const dm = 64,
-       xm = 1e6;
-     class Am {
-       constructor() {
-         this.timedTotal = 0, this.usTotal = 0, this.primed = !1, this.timed = 0, this.us = 0
-       }
-       read(mm, Hm) {
-         const Um = mm - this.timedTotal >>> 0,
-           Am = Hm - this.usTotal >>> 0,
-           Dm = this.primed;
-         return this.timedTotal = mm, this.usTotal = Hm, this.primed = !0, !(!Dm || Um > dm || Am > Um * xm) && (this.timed = Um, this.us = Am, !0)
-       }
- ... (22 more removed lines; see GitHub link above)
+       b: () => hm
```

#### 3. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L45-L85` → after: `L8-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L8-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L8-L50) · [Before (L45-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/290.js#L45-L85)

```diff
-     var dm = Um(936),
-       xm = Um(14),
-       Am = Um(92),
-       Dm = Um(2179),
-       Bm = Um(6886),
-       Pm = Um(6606),
-       Lm = Um(6612),
-       Fm = Um(6584),
-       hm = Um(6601);
-     Um(3896), Um(3911);
-     let bm = null;
- 
-     function am() {
-       return null !== bm && !(0, Am.isMobile)()
-     }
-     var km = Um(6617),
- ... (25 more removed lines; see GitHub link above)
+     var am = Qm(54),
+       Xm = Qm(39605),
+       Om = Qm(16),
+       nm = Qm(1469),
+       gm = Qm(5522),
+       Ym = Qm(7863),
+       cm = Qm(1940),
+       Km = Qm(3041),
+       ym = Qm(1949),
+       em = Qm(4998),
+       Fm = Qm(1934),
+       bm = Qm(1577),
+       Vm = Qm(2307),
+       Dm = Qm(3062),
+       um = Qm(3112),
+       Pm = Qm(1394),
+ ... (27 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L88-L270` → after: `L53-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L53-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L53-L64) · [Before (L88-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/290.js#L88-L270)

```diff
-       reset() {
-         this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
-       }
-     }
-     const {
-       windows: Nm,
-       target: sm,
-       stepDown: pm,
-       stepUp: Mm,
-       noGain: Km,
-       probe: Qm,
-       gpuBoundStep: qm
-     } = Lm.d, cm = 1e3 / 60 * 1.08, Xm = 1e3 / 55, tm = 1e3 / 45, jm = 1e3 / 30 * .92, Zm = 1e3 / 30 * 1.08;
-     class Cm {
-       constructor() {
-         this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
- ... (167 more removed lines; see GitHub link above)
+       try {
+         Xm = await mm(Zm.i, {
+           code: Qm,
+           trafficCode: am
+         })
+       } catch (nm) {
+         return nm instanceof tm.d && 435 === nm.httpCode && nm.errorMessageForUser === Zm.l ? {
+           ok: !1,
+           reason: "tooFast"
+         } : (console.error("Redeeming a gift card failed:", nm), {
+           ok: !1,
+           reason: "failed"
```

#### 5. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L273-L353` → after: `L67-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L67-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L67-L80) · [Before (L273-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/290.js#L273-L353)

```diff
-       decide(mm, Hm, Um, dm) {
-         var xm, Am, Dm, Bm;
-         const {
-           dropping: Pm,
-           masked: Lm
-         } = Um;
-         128 === this.windows.length && this.windows.shift();
-         const Fm = {
-           atMs: dm,
-           step: this.step,
-           fps: Math.round(10 * mm) / 10,
-           windows: Hm,
-           masked: Lm,
-           dropping: Pm
-         };
-         this.windows.push(Fm), null === (xm = (Am = this.hooks).window) || void 0 === xm || xm.call(Am, Fm), this.decideFrom(mm, Hm, Um, dm), null === (Dm = (Bm = this.hooks).decided) || void 0 === Dm || Dm.call(Bm)
- ... (65 more removed lines; see GitHub link above)
+       const Om = function(mm) {
+         if ("object" !== typeof mm || null === mm) return null;
+         const xm = mm;
+         if (!0 === xm.ok) {
+           if ("number" !== typeof xm.gems || "number" !== typeof xm.balance) return null;
+           const mm = {
+             ok: !0,
+             gems: xm.gems,
+             balance: xm.balance
+           };
+           return !0 === xm.alreadyRedeemed ? {
+             ...mm,
+             alreadyRedeemed: !0
+           } : mm
```
