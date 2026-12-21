# Changed — Bundle Modifications Report (Part 005 / 073)

- **Updated at**: `2026-12-22T01:01 JST`
- **Part**: `5 / 73` (**306** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 004](part-004.md) · [Part 006 →](part-006.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/145.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a · continued)

- **File**: `bundles/bloxd.io/chunks/js/145.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977)

#### 8. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L46-L58` → after: `L128-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L128-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/145.js#L128-L133) · [Before (L46-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/145.js#L46-L58)

```diff
-         Yk.d.makeSocialApiRequest("/social/creator-monetisation/status", kk, Qk, {
-           retries: 2
-         }).then((kk => {
-           yk("ok" === kk.outcome ? {
-             kind: "loaded",
-             status: kk.status
-           } : {
-             kind: "error"
-           })
-         })).catch((kk => {
-           console.error("Failed to load creator monetisation status", kk), yk({
-             kind: "error"
-           })
+         XE.current = () => {
+           !AE || JE || EE.over() || EE.paused() || QE()
+         }, EE.whenShown((() => {
+           JE = !1, AE = !1, mE(null), DE ??= performance.now(), OE.then((mE => {
+             EE.over() || EE.paused() || AE || (ME || (ME = !0, pE = "decoded" === mE ? "drew" : "drew, its pictures timed out", (0, eE.f)(uE, TE("present"))), AE = !0, XE.current())
+           }))
```

#### 9. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L60-L75` → after: `L135-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L135-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/145.js#L135-L146) · [Before (L60-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/145.js#L60-L75)

```diff
-       }
-       answered(kk, Rk) {
-         kk === this.userContext && (this.setAnswer(Rk.dbId, Rk), this.setAnswer(ck, Rk))
-       }
-       setAnswer(kk, Rk) {
-         var jk;
-         this.generations.set(kk, (null !== (jk = this.generations.get(kk)) && void 0 !== jk ? jk : 0) + 1), this.set(kk, {
-           kind: "loaded",
-           status: Rk
-         })
-       }
-       set(kk, Rk) {
-         this.states = new Map(this.states).set(kk, Rk);
-         for (const jk of this.listeners) jk()
-       }
-     };
+       }), {
+         drawsOnShow: !0,
+         keepsWatching: !0
+       });
+       return (0, uE.useEffect)((() => DE.gameBridge.subscribe("players", (() => {
+         XE.current()
+       }))), []), (0, ME.c)("appManagerUpdated|menuStack", (() => {
+         XE.current()
+       })), OE && null !== EE ? (0, AE.jsx)(HE, {
+         index: EE
+       }) : null
+     }
```

#### 10. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L80-L88` → after: `L150-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L150-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/145.js#L150-L171) · [Before (L80-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/145.js#L80-L88)

```diff
-         refresh: jk = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const {
-         userContext: Yk,
-         isUserContextUpdating: Uk
-       } = (0, wk.d)(), Ak = null !== kk && void 0 !== kk ? kk : ck, Ck = (0, Qk.b)(yk);
-       return (0, rk.useEffect)((() => {
-         Uk || yk.load(Yk, Ak, jk)
-       }), [Yk, Uk, Ak, jk]), null !== (Rk = Ck.get(Ak)) && void 0 !== Rk ? Rk : Tk
+         index: mE
+       } = EE;
+       const XE = PE[mE];
+       if (void 0 === XE) return null;
+       const [, uE] = XE;
+       return (0, OE.createPortal)((0, AE.jsx)("div", {
+         className: "ChatMessages ChatEffectPrewarm",
+         "aria-hidden": !0,
+         children: (0, AE.jsxs)("div", {
+           className: "MessageWrapper ChatMsgSelectWrapper Still",
+           children: [(0, AE.jsx)(uE, {
+             className: "ChatMessageBackground",
+             simple: !0
+           }), (0, AE.jsx)("div", {
+             className: "TextFromServer",
+             children: (0, AE.jsx)("div", {
+ ... (6 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L91-L93` → after: `L223-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L223-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/145.js#L223-L228) · [Before (L91-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/145.js#L91-L93)

```diff
-     function Ak(kk, Rk) {
-       const jk = Uk();
-       return Rk || !kk ? Rk : "loaded" === jk.kind ? null !== jk.status.tab : null
+     function zE() {
+       (0, uE.useEffect)((() => {
+         (0, hE.g)((() => {
+           for (const EE of Object.values(jE))(0, HE.m)(EE)
+         }))
+       }), [])
```

#### 12. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L95-L102` → after: `L230-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L230-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/145.js#L230-L298) · [Before (L95-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/145.js#L95-L102)

```diff
-     const Ck = new class {
-       constructor() {
-         this.prefetched = null
-       }
-       prefetch(kk) {
-         const Rk = {
-           userContext: kk,
-           response: this.fetch(kk)
+   },
+   41734: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => YP
+     });
+     XE(41732);
+     var uE = XE(2521),
+       OE = XE(86),
+       pE = XE(1392),
+       lE = XE.n(pE),
+       UE = XE(3406),
+       DE = XE(1979),
+       qE = XE(2599),
+       CE = XE(1412);
+ 
+     function IE() {
+ ... (53 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L104-L106` → after: `L300-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L300-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/145.js#L300-L384) · [Before (L104-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/145.js#L104-L106)

```diff
-         this.prefetched = Rk;
-         const jk = () => {
-           this.prefetched === Rk && (this.prefetched = null)
+       return window.addEventListener("focus", XE), window.addEventListener("blur", mE), () => {
+         window.removeEventListener("blur", mE), window.removeEventListener("focus", XE), clearTimeout(EE)
+       }
+     }
+     var PE = XE(41738),
+       oE = XE(25),
+       JE = XE(4247),
+       TE = XE(51),
+       yE = XE(1530);
+     const bE = "SeenSurvivalTouchArm";
+ 
+     function HE() {
+       return (0, CE.jsx)("svg", {
+         className: "TouchHand",
+         viewBox: "0 0 64 64",
+         "aria-hidden": !0,
+ ... (69 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L108-L110` → after: `L386-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L386-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/145.js#L386-L549) · [Before (L108-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/145.js#L108-L110)

```diff
-         return Rk.response.then((kk => {
-           "ok" !== kk.outcome && jk()
-         }), jk), jk
+         const UE = null !== XE;
+         (0, OE.useEffect)((() => {
+           if (UE) return (0, QE.f)()
+         }), [UE]), (0, OE.useEffect)((() => {
+           if (!UE) return;
+           const EE = new Map,
+             mE = new Map,
+             XE = XE => {
+               if (pE.current.covered) return;
+               const OE = SE();
+               for (const qE of Array.from(XE.changedTouches)) {
+                 const XE = (lE = OE, UE = qE.clientX, DE = qE.clientY, UE >= lE.left && UE <= lE.right && DE >= lE.top && DE <= lE.bottom);
+                 mE.set(qE.identifier, {
+                   x: qE.clientX,
+                   onStick: XE
+                 }), "break" !== pE.current.step || XE || EE.set(qE.identifier, setTimeout((() => {
+ ... (148 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L112-L114` → after: `L551-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L551-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/145.js#L551-L556) · [Before (L112-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/145.js#L112-L114)

```diff
-       load(kk) {
-         const Rk = this.prefetched;
-         return this.prefetched = null, (null === Rk || void 0 === Rk ? void 0 : Rk.userContext) === kk ? Rk.response : this.fetch(kk)
+       componentDidMount() {
+         this.sub = cE.n.subscribe("TopRightHelper", (EE => {
+           this.showQueue.push(EE), this.setState({
+             showQueue: this.showQueue
+           })
+         }))
```

#### 16. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L116-L122` → after: `L558-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L558-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/145.js#L558-L613) · [Before (L116-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/145.js#L116-L122)

```diff
-       fetch(kk) {
-         const Rk = Yk.d.makeSocialApiRequest("/social/creator-monetisation/agreement", kk, {}, {
-           retries: 2
-         });
-         return Rk.catch((kk => {
-           console.error("Failed to load the creator agreement", kk)
-         })), Rk
+       componentWillUnmount() {
+         cE.n.unsubscribe(this.sub), clearTimeout(this.slideOutTimeout), clearTimeout(this.hidingMessageTimeout)
+       }
+       componentDidUpdate(EE, mE) {
+         this.justShowed && (this.justShowed = !1, this.setState({
+           currState: "slideIn"
+         }), this.slideOutTimeout = setTimeout((() => {
+           this.setState({
+             currState: "slideOut"
+           })
+         }), 1e3 * ((this.currMessage.duration || 8) - 1)), this.hidingMessageTimeout = setTimeout((() => {
+           this.showQueue.shift(), this.currMessage = null, this.setState({
+             showQueue: this.showQueue,
+             currState: null
+           })
+         }), 1e3 * (this.currMessage.duration || 8)))
+ ... (40 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L126-L129` → after: `L648-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L648-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/145.js#L648-L665) · [Before (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/145.js#L126-L129)

```diff
-     function Ek(kk, Rk) {
-       var jk;
-       return kk("creatorMonetise:creatorTitle", {
-         name: null !== (jk = Rk.name) && void 0 !== jk ? jk : Rk.dbId
+     function tE(EE) {
+       let {
+         idx: mE,
+         draggedInfo: XE,
+         specialItemInfo: uE,
+         craftFlyHoldbackInfo: OE,
+         ...pE
+       } = EE;
+       const lE = mE === YE ? uE : null;
+       return (0, CE.jsx)(Em, {
+         idx: mE,
+         draggedHeld: ZE(XE, mE),
+         specialHeld: ZE(uE, mE),
+         craftHeld: ZE(OE, mE),
+         specialName: null === lE || void 0 === lE ? void 0 : lE.name,
+         specialAmount: null === lE || void 0 === lE ? void 0 : lE.amount,
+ ... (2 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L132-L136` → after: `L668-L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L668-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/145.js#L668-L740) · [Before (L132-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/145.js#L132-L136)

```diff
-     async function Gk(kk, Rk) {
-       return await Yk.d.makeSocialApiRequest("/social/creator-monetisation/accept", kk, {
-         agreementVersion: Rk
-       }, {
-         retries: 1
+     const Em = (0, OE.memo)((function(EE) {
+       var mE, XE, uE;
+       let {
+         idx: OE,
+         setHovered: pE,
+         pointerDown: UE,
+         pointerUp: DE,
+         draggedHeld: qE,
+         specialHeld: IE,
+         craftHeld: cE,
+         specialName: ME,
+         specialAmount: eE,
+         specialAttributes: AE,
+         defaultIconB64: PE = null,
+         variation: oE,
+         isSelected: JE = !1,
+ ... (57 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L138-L160` → after: `L742-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L742-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/145.js#L742-L744) · [Before (L138-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/145.js#L138-L160)

```diff
-     }
-   },
-   7896: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       default: () => ak
-     });
-     var rk = jk(2044),
-       Yk = jk(76),
-       Qk = jk(1528),
-       wk = jk(1454),
-       Tk = jk(1445),
-       ck = jk(2864),
-       yk = jk(2034),
-       Uk = jk(1982),
-       Ak = jk(1436),
-       Ck = jk(1386),
- ... (7 more removed lines; see GitHub link above)
+     }));
+     var mm = XE(12504),
+       Xm = XE(41747);
```

#### 20. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L164-L169` → after: `L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/145.js#L749) · [Before (L164-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/145.js#L164-L169)

```diff
-         tab: Rk,
-         icon: jk,
-         active: rk,
-         rainbow: Yk = !1,
-         className: Qk,
-         children: wk
+         slotIdx: UE
```

#### 21. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L171-L182` → after: `L751-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L751-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/145.js#L751-L839) · [Before (L171-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/145.js#L171-L182)

```diff
-       const Tk = (0, yk.useNavigatePreserveSearch)(),
-         ck = Yk ? bk.P : bk._;
-       return (0, Ik.jsxs)(ck, {
-         className: Qk,
-         active: rk,
-         href: Dk.q[Rk],
-         onClick: () => {
-           Tk(Dk.q[Rk])
-         },
-         children: [(0, Ik.jsx)(Bk.e, {
-           name: jk
-         }), wk]
+       const IE = (0, VE.j)("hotbar", (EE => {
+           var mE;
+           return null !== (mE = EE.items[UE]) && void 0 !== mE ? mE : null
+         })),
+         cE = (0, VE.j)("hotbar", (EE => EE.ammo)),
+         [LE, ME] = (0, OE.useState)(!1),
+         eE = (0, OE.useRef)(null),
+         [AE, PE] = (0, OE.useState)(null),
+         [oE, TE] = (0, OE.useState)(null),
+         yE = (0, JE.d)("maxAuraLevel"),
+         bE = (0, wE.e)(),
+         HE = (0, WE.c)(),
+         hE = (0, OE.useCallback)((() => {
+           if (clearTimeout(eE.current), IE) {
+             var EE, mE, XE, uE;
+             const UE = IE.displayName,
+ ... (73 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L185-L187` → after: `L842-L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L842-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/145.js#L842-L855) · [Before (L185-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/145.js#L185-L187)

```diff
-     var lk = jk(1383),
-       Sk = jk.n(lk),
-       qk = jk(7901);
+     let Om = 0;
+ 
+     function pm() {
+       return Om += 1, Om
+     }
+ 
+     function lm(EE, mE) {
+       let XE = 0;
+       for (const uE of EE) "ingredient" !== uE.kind && uE.yC === mE && (XE += uE.amount);
+       return XE > 0 ? {
+         idx: mE,
+         amount: XE
+       } : null
+     }
```

#### 23. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L190` → after: `L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/145.js#L858) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/145.js#L190)

```diff
-       var Rk;
+       var mE, XE;
```

#### 24. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L192-L193` → after: `L860-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L860-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/145.js#L860-L861) · [Before (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/145.js#L192-L193)

```diff
-         active: jk,
-         isPortrait: rk
+         anim: uE,
+         onComplete: pE
```

#### 25. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L195-L206` → after: `L863-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L863-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/145.js#L863-L894) · [Before (L195-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/145.js#L195-L206)

```diff
-       const {
-         t: Yk
-       } = (0, Qk.D)(), wk = (0, qk.h)(), Tk = "loaded" === wk.kind ? wk.status : null, ck = null !== (Rk = null === Tk || void 0 === Tk ? void 0 : Tk.tab) && void 0 !== Rk ? Rk : null;
-       if (null === ck && !0 !== (null === Tk || void 0 === Tk ? void 0 : Tk.viewerIsDeveloper)) return null;
-       const yk = "monetiseOnboarding" === ck;
-       return (0, Ik.jsxs)(dk, {
-         tab: "monetise",
-         icon: "sparkle",
-         active: jk,
-         rainbow: yk,
-         className: Sk()({
-           StudioMonetiseTab: yk
+       const UE = null !== (mE = uE.delayMs) && void 0 !== mE ? mE : 0,
+         DE = null !== (XE = uE.durationMs) && void 0 !== XE ? XE : 350,
+         [qE, IE] = (0, OE.useState)(uE.from),
+         [cE, LE] = (0, OE.useState)(0 === UE),
+         [ME, eE] = (0, OE.useState)(!1),
+         AE = (0, OE.useRef)(!1);
+       return (0, OE.useEffect)((() => {
+         let EE, mE;
+         const XE = () => {
+             AE.current = !0, LE(!0), EE = requestAnimationFrame((() => {
+               mE = requestAnimationFrame((() => {
+                 IE({
+                   x: uE.to.x,
+                   y: uE.to.y
+                 }), eE(!0)
+               }))
+ ... (16 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L208-L213` → after: `L896-L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L896-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/145.js#L896-L904) · [Before (L208-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/145.js#L208-L213)

```diff
-         children: [yk && (0, Ik.jsx)("span", {
-           className: Sk()("StudioMonetiseTabLabel", {
-             StudioMonetiseTabLabelShimmer: !jk
-           }),
-           children: Yk("creatorMonetise:tab")
-         }), !yk && !rk && Yk("creatorMonetise:tab")]
+         style: {
+           left: qE.x,
+           top: qE.y,
+           "--fly-duration": `${DE}ms`
+         },
+         children: (0, CE.jsx)(RE.e, {
+           itemName: uE.itemName,
+           amount: uE.amount
+         })
```

#### 27. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L216-L228` → after: `L907-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L907-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/145.js#L907-L971) · [Before (L216-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/145.js#L216-L228)

```diff
-     const Kk = [{
-       id: "myGames",
-       icon: "joystick",
-       title: "studio:myGames"
-     }, {
-       id: "leaderboard",
-       icon: "trophy",
-       title: "studio:leaderboard"
-     }, {
-       id: "docs",
-       icon: "file-lines",
-       title: "general:docs"
-     }];
+     var Dm = XE(1394),
+       qm = XE(1401),
+       Cm = XE(756),
+       Im = XE(6445),
+       cm = XE(6448);
+     var Lm = XE(12841),
+       Mm = XE(4396),
+       em = XE(12816),
+       Am = XE(12833),
+       Pm = XE(12839);
+     var om = XE(12824),
+       Jm = XE(1433);
+     const Tm = "--touch-hotbar-moved-keys-reach";
+ 
+     function ym(EE) {
+       var mE, XE, uE;
+ ... (49 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L231-L261` → after: `L974-L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L974-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/145.js#L974-L1070) · [Before (L231-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/145.js#L231-L261)

```diff
-       var kk;
-       const {
-         t: Rk
-       } = (0, Qk.D)(), jk = (0, yk.useNavigatePreserveSearch)(), bk = (0, rk.v)(), {
-         isUserContextUpdating: Bk
-       } = (0, wk.d)(), lk = (0, ck.g)("studio"), Sk = (0, Tk.u)(), qk = (ak = bk.pathname).startsWith(Dk.p) ? null : ak.startsWith(Dk.q.docs) ? "docs" : ak.startsWith(Dk.q.leaderboard) ? "leaderboard" : ak.startsWith(Dk.q.monetise) ? "monetise" : "myGames";
-       var ak;
-       const pk = null === (kk = (0, Gk.n)()) || void 0 === kk ? void 0 : kk.pageNav,
-         zk = function(kk) {
-           return kk.startsWith(Dk.p) ? {
-             title: "studio:backToStudio",
-             icon: "arrow-left",
-             to: Dk.q.myGames
-           } : {
-             title: "studio:leaveStudio",
-             icon: "left-from-bracket",
- ... (15 more removed lines; see GitHub link above)
+       var EE, mE;
+       return null !== (EE = null === (mE = Rm) || void 0 === mE ? void 0 : mE.state) && void 0 !== EE ? EE : null
+     }
+ 
+     function fm(EE) {
+       const mE = function(EE) {
+           return sm.flatMap((mE => {
+             if ("draggedInfo" !== mE && "specialItemInfo" !== mE) return [EE[mE]];
+             const XE = EE[mE];
+             return [XE, ...im.map((EE => null === XE || void 0 === XE ? void 0 : XE[EE]))]
+           }))
+         }(EE),
+         XE = null === Rm || (uE = Rm.key, OE = mE, !uE.every(((EE, mE) => Object.is(EE, OE[mE]))));
+       var uE, OE;
+       Rm = {
+         state: EE,
+ ... (81 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L263-L280` → after: `L1072-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1072-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/145.js#L1072-L1103) · [Before (L263-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/145.js#L263-L280)

```diff
-             className: "StudioTop",
-             children: [void 0 === pk && (0, Ik.jsx)(Ak.c, {
-               show: !0,
-               socialBarIsDocked: lk
-             }), (0, Ik.jsxs)("nav", {
-               className: "StudioNav",
-               children: [Fk && (0, Ik.jsx)(Ek.e, {
-                 fallback: () => {
-                   jk(zk.to, {
-                     replace: !0
-                   })
-                 }
-               }), !Fk && (0, Ik.jsx)(Ek.b, {
-                 icon: zk.icon,
-                 onClick: () => {
-                   jk(zk.to)
- ... (2 more removed lines; see GitHub link above)
+             className: lE()("HotBar", {
+               HoverDisabled: QE
+             }),
+             children: [pE && (0, CE.jsx)(Wm, {
+               useFullInventory: XE,
+               inventoryOpen: ME,
+               bagHidden: eE
+             }), !pE && (0, CE.jsxs)(CE.Fragment, {
+               children: [(0, CE.jsx)("div", {
+                 className: "HotBarEndRoom"
+               }), (0, CE.jsx)("div", {
+                 className: "HotBarFiller"
+               })]
+             }), (0, CE.jsx)("div", {
+               className: "HotBarGameItemsContainer",
+               children: new Array(10).fill(0).map(((EE, mE) => (0, CE.jsx)(tE, {
+ ... (16 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L282-L290` → after: `L1105-L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1105-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/145.js#L1105-L1117) · [Before (L282-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/145.js#L282-L290)

```diff
-                 className: "StudioNavTabs",
-                 children: [Kk.map((kk => (0, Ik.jsx)(dk, {
-                   tab: kk.id,
-                   icon: kk.icon,
-                   active: qk === kk.id,
-                   children: !Sk && Rk(kk.title)
-                 }, kk.id))), (0, Ik.jsx)(nk, {
-                   active: "monetise" === qk,
-                   isPortrait: Sk
+                 className: lE()("HotBarBagStack", {
+                   NoBag: !XE
+                 }),
+                 children: [(0, CE.jsx)(xm, {
+                   holdingItem: null !== RE
+                 }), (0, CE.jsx)("div", {
+                   className: lE()("HotBarItem ButtonHotBarItem BagButtonHotBarItem", {
+                     HiddenButtonHotBarItem: !XE || eE
+                   }),
+                   onPointerDown: () => {
+                     Dm.f.toggleDialog("inventory")
+                   },
+                   children: (0, CE.jsx)(wm, {})
```

#### 31. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L294-L302` → after: `L1121-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1121-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/145.js#L1121-L1122) · [Before (L294-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/145.js#L294-L302)

```diff
-           }), (0, Ik.jsxs)("main", {
-             className: "StudioBottom",
-             children: [Bk && (0, Ik.jsx)("div", {
-               className: "StudioCentredMessage",
-               children: (0, Ik.jsx)(Uk.c, {})
-             }), !Bk && (0, Ik.jsx)("div", {
-               className: "StudioContent",
-               children: (0, Ik.jsx)(rk.f, {})
-             })]
+           }), (0, CE.jsx)(um, {
+             slotIdx: HE
```

#### 32. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L304` → after: `L1124-L1343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1124-L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/145.js#L1124-L1343) · [Before (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/145.js#L304)

```diff
-         }), void 0 !== pk && (0, Ik.jsx)(pk, {})]
+         })
+       })),
+       Wm = (0, OE.memo)((function(EE) {
+         let {
+           useFullInventory: mE,
+           inventoryOpen: XE,
+           bagHidden: uE
+         } = EE;
+         const pE = (0, JE.d)("maxAuraLevel"),
+           UE = (0, OE.useRef)(null),
+           DE = (0, wE.h)(),
+           qE = (0, FE.b)() && !DE;
+         return function(EE, mE, XE) {
+             (0, OE.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", mE), cE.n.DI(cm.e), () => {
+               document.documentElement.classList.remove("TouchHotbarHasShop")
+             })), [mE]), (0, OE.useLayoutEffect)((() => {
+ ... (204 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/146.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/146.js` (57 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af)

#### 1. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L4-L6)

```diff
-   9625: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       default: () => ek
+   38840: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => cE
```

#### 2. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L8-L26` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L8-L26) · [Before (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L8-L26)

```diff
-     jk(7911);
-     var rk = jk(76),
-       Yk = jk(2044),
-       Qk = jk(1528),
-       wk = jk(1982),
-       Tk = jk(1454),
-       ck = jk(9630),
-       yk = jk(7901),
-       Uk = jk(9635),
-       Ak = (jk(9633), jk(9643)),
-       Ck = jk(1867),
-       Ek = jk(2034),
-       Gk = jk(1606),
-       Lk = jk(2061),
-       Dk = jk(9648),
-       bk = jk(9641),
- ... (3 more removed lines; see GitHub link above)
+     var uE = XE(1607),
+       OE = XE(1392),
+       pE = XE.n(OE),
+       lE = XE(2018),
+       UE = XE(2015),
+       DE = XE(2804),
+       qE = XE(2599),
+       CE = XE(1412);
+ 
+     function IE(EE) {
+       return Array.isArray(EE) ? EE.map((EE => "object" === typeof EE && "style" in EE && EE.style ? {
+         ...EE,
+         style: {
+           ...EE.style,
+           colour: void 0,
+           color: void 0
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L30` → after: `L31-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L31-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L31-L36) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L30)

```diff
-         canEdit: Rk
+         title: OE,
+         buttonText: cE,
+         onClick: LE,
+         analyticsClick: ME,
+         touchPressOn: eE,
+         compact: AE = !1
```

#### 4. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L32-L35` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L38) · [Before (L32-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L32-L35)

```diff
-       const {
-         t: jk
-       } = (0, Qk.D)();
-       return (0, Ik.jsxs)(Gk.b, {
+       return (0, CE.jsxs)(uE.e, {
```

#### 5. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L37-L38` → after: `L40-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L40-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L40-L47) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L37-L38)

```diff
-         surface: "panel",
-         className: "StudioMonetiseSection StudioMonetiseNoGames",
+         className: pE()("ShopHyperOffer", {
+           Compact: AE
+         }),
+         "data-pad-focusable": !0,
+         ...(0, lE.getAnalyticsClickAttributes)(ME),
+         ...eE ? (0, UE.c)(LE, eE) : {
+           onClick: LE
+         },
```

#### 6. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L40-L48` → after: `L49-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L49-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L49-L59) · [Before (L40-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L40-L48)

```diff
-           name: "gamepad"
-         }), (0, Ik.jsx)("p", {
-           children: jk(Rk ? "creatorMonetise:noGames" : "creatorMonetise:noGamesDev")
-         }), Rk && (0, Ik.jsxs)(Ek.LinkPreserveSearch, {
-           className: "StudioMonetiseLink StudioMonetiseNoGamesLink",
-           to: Lk.q.myGames,
-           children: [jk("creatorMonetise:noGamesLink"), (0, Ik.jsx)(Ck.e, {
-             name: "arrow-right"
-           })]
+           className: "ShopHyperOfferLogo"
+         }), (0, CE.jsx)("div", {
+           className: "ShopHyperOfferTitle",
+           children: (0, CE.jsx)(qE.c, {
+             text: null !== (mE = IE(OE)) && void 0 !== mE ? mE : ""
+           })
+         }), !AE && void 0 !== cE && (0, CE.jsx)("div", {
+           className: "ShopHyperOfferButton",
+           children: (0, CE.jsx)(qE.c, {
+             text: null !== (XE = IE(cE)) && void 0 !== XE ? XE : ""
+           })
```

#### 7. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L55` → after: `L75-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L75-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L75-L79) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L55)

```diff
-         game: Rk
+         columns: mE,
+         rows: XE,
+         getRowKey: OE,
+         renderRow: UE,
+         className: DE
```

#### 8. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L57-L86` → after: `L81-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L81-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L81-L93) · [Before (L57-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L57-L86)

```diff
-       const {
-         t: jk
-       } = (0, Qk.D)(), rk = Rk.products.filter((kk => "membership" === kk.kind)).length, Yk = Rk.products.filter(Ak.e).length;
-       return (0, Ik.jsx)("li", {
-         children: (0, Ik.jsxs)(Ek.LinkPreserveSearch, {
-           className: "StudioMonetiseGame",
-           to: (0, Bk.f)(Rk.schematicId),
-           children: [(0, Ik.jsxs)("span", {
-             className: "StudioMonetiseGameText",
-             children: [(0, Ik.jsx)("span", {
-               className: "StudioMonetiseGameTitle",
-               children: Rk.published ? Rk.name : jk("creatorMonetise:gameDraft", {
-                 name: Rk.name
-               })
-             }), (0, Ik.jsxs)("span", {
-               className: "StudioMonetiseGameCounts",
- ... (14 more removed lines; see GitHub link above)
+       return (0, lE.jsxs)("table", {
+         className: pE()("Table", DE),
+         children: [(0, lE.jsx)("thead", {
+           children: (0, lE.jsx)("tr", {
+             children: mE.map((EE => (0, lE.jsx)("th", {
+               children: EE.header
+             }, EE.key)))
+           })
+         }), (0, lE.jsx)("tbody", {
+           children: XE.map(((EE, mE) => (0, lE.jsx)(uE.Fragment, {
+             children: UE(EE, mE)
+           }, OE(EE))))
+         })]
```

#### 9. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L92-L94` → after: `L179-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L179-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L179-L181) · [Before (L92-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L92-L94)

```diff
-         owner: Rk,
-         justAccepted: jk,
-         state: rk
+         place: mE,
+         hidden: XE = !1,
+         children: uE
```

#### 10. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L96-L104` → after: `L183-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L183-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L183-L193) · [Before (L96-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L96-L104)

```diff
-       const {
-         t: Yk
-       } = (0, Qk.D)(), Tk = null === Rk, ck = "loaded" === rk.status ? rk.data : null, Uk = null === ck ? 0 : (0, bk.c)(ck);
-       return (0, Ik.jsxs)(Ik.Fragment, {
-         children: [(0, Ik.jsx)("div", {
-           className: "StudioPageHeader",
-           children: (0, Ik.jsx)("h1", {
-             className: "StudioPageTitle",
-             children: null === Rk ? Yk("creatorMonetise:tab") : (0, yk.g)(Yk, Rk)
+       return "OverHotbar" !== mE ? (0, lE.jsx)("div", {
+         className: OE()("ClientGameCentreSlot", mE, {
+           Hidden: XE
+         }),
+         children: uE
+       }) : (0, lE.jsx)(pE.g, {
+         children: (0, lE.jsx)("div", {
+           className: "ClientGameOverHotbar",
+           children: (0, lE.jsx)("div", {
+             className: "ClientGameCentreSlot OverHotbar",
+             children: uE
```

#### 11. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L106-L148` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L195) · [Before (L106-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L106-L148)

```diff
-         }), jk && (0, Ik.jsxs)("div", {
-           className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
-           children: [(0, Ik.jsx)(Ck.e, {
-             name: "circle-check"
-           }), Yk("creatorMonetise:accepted")]
-         }), "monetiseRevoked" === (null === Rk || void 0 === Rk ? void 0 : Rk.tab) && (0, Ik.jsxs)("div", {
-           className: "StudioMonetiseNotice",
-           children: [(0, Ik.jsx)(Ck.e, {
-             name: "ban"
-           }), Yk("creatorMonetise:offForCreator")]
-         }), "loading" === rk.status && (0, Ik.jsx)("div", {
-           className: "StudioPageLoader",
-           children: (0, Ik.jsx)(wk.c, {})
-         }), "error" === rk.status && (0, Ik.jsx)("div", {
-           className: "StudioPageMessage",
-           children: Yk("creatorMonetise:productsFailed")
- ... (27 more removed lines; see GitHub link above)
+         })
```

#### 12. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L151-L160` → after: `L198-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L198-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L198-L273) · [Before (L151-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L151-L160)

```diff
-     var nk = jk(1383),
-       Kk = jk.n(nk);
-     const ak = !1;
-     var pk = jk(1386),
-       zk = jk(2956),
-       Fk = jk(4277),
-       Hk = jk(3228),
-       Zk = jk(1970),
-       tk = jk(1833),
-       Xk = jk(7975);
+   },
+   64473: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => lE,
+       f: () => DE
+     });
+     var uE = XE(64475),
+       OE = XE(44831),
+       pE = XE(33);
+     const lE = "clientGame:mapVote";
+     class UE {
+       constructor(EE, mE) {
+         this.DI = EE, this.api = mE, this.view = {
+           hidden: !1,
+           pending: null
+         }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = EE => {
+ ... (60 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L163-L166` → after: `L276-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L276-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L276-L343) · [Before (L163-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L163-L166)

```diff
-       let {
-         close: Rk,
-         onAccepted: jk
-       } = kk;
+       return new UE((EE => {
+         pE.n.DI(lE, EE, !0)
+       }), EE)
+     }
+   },
+   64527: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => um
+     });
+     var uE = XE(86),
+       OE = XE(1392),
+       pE = XE.n(OE),
+       lE = XE(64475),
+       UE = XE(41932),
+       DE = XE(1897),
+       qE = XE(38840),
+ ... (52 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L169-L175` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L346) · [Before (L169-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L169-L175)

```diff
-       } = (0, Qk.D)(), {
-         userContext: ck
-       } = (0, Tk.d)(), [Uk, Ak] = (0, rk.useState)(null), [Ck, Ek] = (0, rk.useState)(0), [Gk, Lk] = (0, rk.useState)(null), [Dk, bk] = (0, rk.useState)(!1), [Bk, dk] = (0, rk.useState)(null), lk = "ok" === (null === Uk || void 0 === Uk ? void 0 : Uk.outcome) ? Uk.agreement.versi … [truncated]
-         Lk(lk)
-       }), [lk]), nk = () => {
-         Ek((kk => kk + 1))
-       }, Kk = "refused" === (null === Bk || void 0 === Bk ? void 0 : Bk.kind) ? "ok" === (null === Uk || void 0 === Uk ? void 0 : Uk.outcome) && (Uk.agreement.version === Bk.version ? "creatorMonetise:acceptFailed" : "creatorMonetise:agreementReplaced") : Bk && "creatorMonetise:a … [truncated]
+       } = (0, hE.F)(), [UE, DE] = (0, uE.useState)(!1), [qE, CE] = (0, uE.useState)(!1), IE = OE && "open" === (null === EE || void 0 === EE ? void 0 : EE[0]) ? EE[1] : null, cE = OE && "pending" === (null === EE || void 0 === EE ? void 0 : EE[0]);
```

#### 15. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L177-L185` → after: `L348-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L348-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L348-L362) · [Before (L177-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L177-L185)

```diff
-         let kk = !0;
-         return Ak(null), yk.e.load(ck).then((Rk => {
-           kk && Ak(Rk)
-         })).catch((() => {
-           kk && Ak({
-             outcome: "failed"
-           })
-         })), () => {
-           kk = !1
+         if (!OE) return;
+         mE.showAddMap(!0);
+         const EE = setInterval((() => {
+           mE.showAddMap(!0)
+         }), wE);
+         return () => {
+           clearInterval(EE), mE.showAddMap(!1)
+         }
+       }), [OE, mE]), (0, uE.useEffect)((() => {
+         if (!qE) return;
+         const EE = setTimeout((() => {
+           CE(!1)
+         }), RE.d);
+         return () => {
+           clearTimeout(EE)
```

#### 16. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L188-L210` → after: `L365-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L365-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L365-L378) · [Before (L188-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L188-L210)

```diff
-       return (0, Ik.jsxs)(tk.h, {
-         close: Rk,
-         className: "CreatorAgreementPopup",
-         title: "creatorMonetise:agreementTitle",
-         padStartsOn: "content",
-         confirm: {
-           text: Sk ? "creatorMonetise:agreementAccept" : "creatorMonetise:agreementScrollToAccept",
-           disabled: !Sk || Dk,
-           loading: Dk,
-           onClick: () => {
-             "ok" === (null === Uk || void 0 === Uk ? void 0 : Uk.outcome) && (bk(!0), dk(null), (0, yk.b)(ck, Uk.agreement.version).then((kk => {
-               "accepted" === kk.outcome ? (jk(), Rk()) : "refused" === kk.outcome ? (dk({
-                 kind: "refused",
-                 version: Uk.agreement.version
-               }), bk(!1), nk()) : (dk({
-                 kind: "failed"
- ... (7 more removed lines; see GitHub link above)
+       const LE = cE || void 0 !== EE && null !== EE && "open" !== EE[0];
+       (0, uE.useEffect)((() => {
+         LE && qE && CE(!1)
+       }), [LE, qE]), (0, uE.useEffect)((() => {
+         null === IE && DE(!1)
+       }), [IE]);
+       return {
+         maps: IE,
+         adding: cE || qE,
+         pickerOpen: UE && null !== IE,
+         pressAdd: () => {
+           (0, BE.g)({
+             id: "map_vote.add_map"
+           }), DE(!0)
```

#### 17. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L212-L214` → after: `L380-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L380-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L380-L383) · [Before (L212-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L212-L214)

```diff
-         cancel: {
-           text: "general:cancel",
-           onClick: Rk
+         pressBack: () => {
+           (0, BE.g)({
+             id: "map_vote.add_map_back"
+           }), DE(!1)
```

#### 18. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L216-L235` → after: `L385-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L385-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L385-L410) · [Before (L216-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L216-L235)

```diff
-         footer: Kk && (0, Ik.jsx)("div", {
-           className: "CreatorAgreementError",
-           children: Yk(Kk)
-         }),
-         children: ["ok" === (null === Uk || void 0 === Uk ? void 0 : Uk.outcome) && (0, Ik.jsx)(Xk.e, {
-           className: "CreatorAgreementText",
-           padDefaultFocus: !0,
-           onScrolledToEnd: qk,
-           children: Uk.agreement.sections.map((kk => {
-             let {
-               title: Rk,
-               paragraphs: jk
-             } = kk;
-             return (0, Ik.jsxs)("section", {
-               children: [(0, Ik.jsx)("h3", {
-                 children: Rk
- ... (4 more removed lines; see GitHub link above)
+         buy: EE => {
+           const [uE, OE, UE] = EE;
+           (0, BE.g)({
+             id: "map_vote.add_map_pick",
+             value: uE
+           });
+           const qE = function() {
+             var EE, mE;
+             const XE = null !== (EE = null === (mE = NE.premiumCurrencyWalletStore.getState().data) || void 0 === mE ? void 0 : mE.balance) && void 0 !== EE ? EE : null,
+               uE = nE();
+             if (null === XE || null === uE) return null;
+             return XE < uE ? "short" : "decline"
+           }();
+           (async function(EE, mE, XE) {
+             const uE = sE(EE);
+             return null === uE ? null : await (0, fE.k)(mE, XE, uE.price, `inGameItem:${EE}`) ? uE.price : null
+ ... (10 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L237-L247` → after: `L412-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L412-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L412-L413) · [Before (L237-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L237-L247)

```diff
-         }), "ok" !== (null === Uk || void 0 === Uk ? void 0 : Uk.outcome) && (0, Ik.jsxs)("div", {
-           className: "CreatorAgreementText CreatorAgreementTextPending",
-           children: [null === Uk && (0, Ik.jsx)(wk.c, {}), "refused" === (null === Uk || void 0 === Uk ? void 0 : Uk.outcome) && Yk("creatorMonetise:acceptRefused"), "failed" === (null === Uk || void 0 === Uk ? void 0 : Uk.outcome) && (0, Ik.jsxs)(Ik.Fragment, {
-             children: [Yk("creatorMonetise:agreementFailed"), (0, Ik.jsx)(Zk.d, {
-               padDefaultFocus: !0,
-               onClick: nk,
-               children: Yk("general:tryAgain")
-             })]
-           })]
-         })]
-       })
+         }
+       }
```

#### 20. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L266` → after: `L416-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L416-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L416-L420) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L266)

```diff
-     function vk() {
+     function YE(EE) {
+       let {
+         name: mE,
+         src: XE
+       } = EE;
```

#### 21. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L269-L279` → after: `L423-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L423-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L423-L435) · [Before (L269-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L269-L279)

```diff
-       } = (0, Qk.D)(), {
-         userContext: Rk
-       } = (0, Tk.d)(), jk = Rk.isLoggedIn();
-       return (0, Ik.jsx)(Zk._, {
-         className: "StudioMonetiseFix",
-         onClick: () => {
-           jk ? pk.g.openAccountSettings() : (0, zk.e)({
-             titleKey: "creatorMonetise:logInTitle"
-           })
-         },
-         children: kk(jk ? "creatorMonetise:accountLoginLink" : "creatorMonetise:accountLoginLogIn")
+       } = (0, hE.F)();
+       return (0, FE.jsxs)("div", {
+         className: "MapAddConfirmCard",
+         children: [(0, FE.jsx)("img", {
+           alt: "",
+           src: XE
+         }), (0, FE.jsx)("div", {
+           className: "MapAddConfirmName",
+           children: mE
+         }), (0, FE.jsx)("div", {
+           className: "MapAddConfirmText",
+           children: uE("mapPick:confirmText")
+         })]
```

#### 22. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L285-L286` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L441) · [Before (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L285-L286)

```diff
-         status: Rk,
-         isOwn: jk
+         price: mE
```

#### 23. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L288-L318` → after: `L443-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L443-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L443-L445) · [Before (L288-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L288-L318)

```diff
-       const {
-         t: rk
-       } = (0, Qk.D)();
-       return (0, Ik.jsx)("ul", {
-         className: "StudioMonetiseRequirementList",
-         children: Nk.map((kk => {
-           const Yk = Rk.requirements[kk];
-           return (0, Ik.jsxs)(Gk.b, {
-             level: 2,
-             surface: "card",
-             as: "li",
-             className: Kk()("StudioMonetiseRequirement", {
-               StudioMonetiseRequirementMet: Yk
-             }),
-             children: [(0, Ik.jsx)("span", {
-               className: "StudioMonetiseRequirementIcon",
- ... (15 more removed lines; see GitHub link above)
+       return (0, FE.jsxs)("span", {
+         className: "MapAddPrice",
+         children: [(0, FE.jsx)(KE.g, {}), mE]
```

#### 24. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L324-L326` → after: `L451-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L451-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L451-L453) · [Before (L324-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L324-L326)

```diff
-         status: Rk,
-         isOwn: jk,
-         onAccepted: Yk
+         adding: mE,
+         price: XE,
+         onOpen: uE
```

#### 25. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L330-L409` → after: `L457-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L457-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L457-L466) · [Before (L330-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L330-L409)

```diff
-       } = (0, Qk.D)(), [ck, Uk] = (0, rk.useState)(!1), [Ak, Ek] = (0, rk.useState)(!1), [Lk, Dk] = (0, rk.useState)(!1), bk = null !== Rk.agreement, Bk = function(kk) {
-         return 0 === kk ? null : 1 === kk ? "creatorMonetise:acceptNeedsOne" : "creatorMonetise:acceptNeedsBoth"
-       }(bk ? 0 : Nk.filter((kk => !Rk.requirements[kk])).length), {
-         userContext: dk
-       } = (0, Tk.d)(), lk = jk && null === Bk;
-       (0, rk.useEffect)((() => {
-         if (lk && ak) return yk.e.prefetch(dk)
-       }), [lk, dk]);
-       return (0, Ik.jsxs)(Ik.Fragment, {
-         children: [(0, Ik.jsxs)(Gk.b, {
-           level: 2,
-           surface: "panel",
-           as: "section",
-           className: "StudioMonetiseOnboarding",
-           children: [(0, Ik.jsx)(Zk.M, {}), (0, Ik.jsxs)("header", {
-             className: "StudioMonetiseHero",
- ... (64 more removed lines; see GitHub link above)
+       } = (0, hE.F)();
+       return (0, FE.jsxs)("button", {
+         type: "button",
+         className: "MapAddHeaderButton",
+         disabled: mE,
+         ...(0, jE.c)(uE, "pointerup"),
+         children: [(0, FE.jsx)(DE.d, {
+           name: "plus"
+         }), OE(mE ? "mapPick:adding" : "mapPick:addMapShort"), !mE && (0, FE.jsx)(kE, {
+           price: XE
```

#### 26. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L426-L431` → after: `L473-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L473-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L473-L476) · [Before (L426-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L426-L431)

```diff
-         game: {
-           schematicId: Rk,
-           items: jk
-         },
-         assets: rk,
-         onProduct: Yk
+         maps: mE,
+         imageDir: XE,
+         onPick: uE,
+         onBack: OE
```

#### 27. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L435-L449` → after: `L480-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L480-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L480-L494) · [Before (L435-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L435-L449)

```diff
-       } = (0, Qk.D)(), [{
-         product: Tk,
-         gameName: ck,
-         ownerName: yk
-       }] = jk;
-       return (0, Ik.jsxs)("li", {
-         className: "StudioMonetiseQueueGame",
-         children: [(0, Ik.jsxs)(Ek.LinkPreserveSearch, {
-           className: "StudioMonetiseLink StudioMonetiseArrowLink",
-           to: (0, Bk.f)(Rk),
-           children: [wk("creatorMonetise:queueOpen", {
-             game: null !== ck && void 0 !== ck ? ck : Rk,
-             creator: null !== yk && void 0 !== yk ? yk : Tk.ownerDbId
-           }), (0, Ik.jsx)(Ck.e, {
-             name: "arrow-right"
+       } = (0, hE.F)();
+       return (0, FE.jsxs)("div", {
+         className: "MapAddPicker",
+         children: [(0, FE.jsxs)("div", {
+           className: "MapVoteHeader MapAddPickerHeader",
+           children: [(0, FE.jsx)("span", {
+             className: "MapVoteTitle",
+             children: pE("mapPick:pickTitle")
+           }), (0, FE.jsxs)("button", {
+             type: "button",
+             className: "MapVoteHide",
+             ...(0, jE.c)(OE, "pointerup"),
+             children: [(0, FE.jsx)(DE.d, {
+               name: "arrow-left"
+             }), pE("mapPick:back")]
```

#### 28. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L451-L459` → after: `L496-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L496-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L496-L507) · [Before (L451-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L451-L459)

```diff
-         }), (0, Ik.jsx)("ul", {
-           className: "CreatorProductRows",
-           children: jk.map((kk => (0, Ik.jsx)(Pk.d, {
-             product: kk.product,
-             assets: rk,
-             isDeveloper: !0,
-             onProduct: Yk,
-             inReviewQueue: !0
-           }, kk.product.sku)))
+         }), (0, FE.jsx)("div", {
+           className: "MapAddPickerMaps",
+           children: mE.map((EE => {
+             const [mE, OE, pE] = EE;
+             return (0, FE.jsx)(dE, {
+               name: OE,
+               src: `/textures/games/${XE}/${pE}`,
+               onPick: () => {
+                 uE(EE)
+               }
+             }, mE)
+           }))
```

#### 29. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L466-L471` → after: `L514-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L514-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L514-L545) · [Before (L466-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L466-L471)

```diff
-         load: {
-           state: Rk,
-           loadingMore: jk,
-           loadMore: Yk,
-           onProduct: Tk
-         }
+         name: mE,
+         src: XE,
+         onPick: OE
+       } = EE;
+       const [pE, lE] = (0, uE.useState)(!1);
+       return (0, FE.jsxs)(LE.e, {
+         as: "button",
+         level: 2,
+         surface: "tint",
+         type: "button",
+         className: "MapAddPickerMap",
+         ...(0, jE.c)(OE, "pointerup"),
+         children: [(0, FE.jsx)("span", {
+           className: "MapAddPickerMapImage",
+           children: !pE && (0, FE.jsx)("img", {
+             alt: "",
+ ... (16 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L475-L522` → after: `L549-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L549-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L549-L558) · [Before (L475-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L475-L522)

```diff
-       } = (0, Qk.D)(), yk = (0, sk.d)(), Uk = "loaded" === Rk.status ? Rk.data : null, Ak = (0, rk.useMemo)((() => null === Uk ? [] : function(kk) {
-         let {
-           items: Rk,
-           games: jk
-         } = kk;
-         return jk.flatMap((kk => {
-           const jk = Rk.filter((Rk => Rk.product.schematicId === kk));
-           return 0 === jk.length ? [] : [{
-             schematicId: kk,
-             items: jk
-           }]
-         }))
-       }(Uk)), [Uk]);
-       return (0, Ik.jsxs)(Gk.b, {
-         level: 2,
-         surface: "panel",
- ... (32 more removed lines; see GitHub link above)
+       } = (0, hE.F)(), OE = null === (mE = (0, HE.k)("players").byId[XE]) || void 0 === mE ? void 0 : mE.name, pE = OE ? uE("mapPick:addedBy", {
+         player: (0, xE.f)(OE, gE.gameBridge.latest("hiddenPlayerNames"))
+       }) : uE("mapPick:addedTag");
+       return (0, FE.jsxs)("span", {
+         className: "MapVoteCardAdded",
+         children: [(0, FE.jsx)(DE.d, {
+           name: "plus"
+         }), (0, FE.jsx)("span", {
+           className: "MapVoteCardAddedText",
+           children: pE
```

#### 31. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L530-L544` → after: `L584-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L584-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L584-L597) · [Before (L530-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L530-L544)

```diff
-       } = (0, Qk.D)(), {
-         dbId: Rk
-       } = (0, Yk.E)(), {
-         userContext: jk
-       } = (0, Tk.d)(), Ck = (0, yk.h)(Rk, {
-         refresh: !0
-       }), [Ek, Gk] = (0, rk.useState)(!1), Lk = void 0 === Rk, Dk = "loaded" === Ck.kind && ("monetiseManage" === Ck.status.tab || "monetiseRevoked" === Ck.status.tab && !Lk), bk = (0, Uk.v)(Rk, Dk), Bk = Lk && jk.playerHasRank("developer"), dk = function(kk, Rk) {
-         const {
-           userContext: jk,
-           isUserContextUpdating: Yk
-         } = (0, Tk.d)(), [Qk, wk] = (0, uk.g)((async () => {
-           const kk = await (0, Uk.e)(jk, null);
-           return {
-             ...kk,
-             games: mk([], kk.items)
+       } = (0, hE.F)(), gE = HE > 1, xE = (0, CE.i)(), NE = !gE && xE, [wE, YE] = (0, uE.useState)(null), kE = (0, oE.f)(zE.c, SE.getView()), {
+         isTouchScreen: dE,
+         loadingOverlayVisible: aE
+       } = (0, yE.m)(["isTouchScreen", "loadingOverlayVisible"]), mm = (0, bE.j)().length > 0, um = (0, tE.f)(wE, dE), pm = function() {
+         const EE = !1,
+           [mE, XE] = (0, uE.useState)(!0 === vE);
+         return (0, uE.useEffect)((() => {
+           let EE = !0;
+           return (0, WE.m)(QE.A, {
+             maxAgeMs: GE
+           }).catch((() => null)).then((mE => {
+             vE = null !== mE && void 0 !== mE ? mE : vE, EE && XE(!0 === vE)
+           })), () => {
+             EE = !1
```

#### 32. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L546-L578` → after: `L599-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L599-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L599-L624) · [Before (L546-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L546-L578)

```diff
-         }), [jk], kk && !Yk, "Failed to load the creator product review queue", {
-           keepOnReload: () => !0
-         }), [ck, yk] = (0, rk.useState)(!1);
-         return {
-           state: Qk,
-           loadingMore: ck,
-           loadMore: kk => {
-             yk(!0), (0, Uk.e)(jk, kk).then((kk => {
-               wk((Rk => ({
-                 items: [...Rk.items, ...kk.items],
-                 cursor: kk.cursor,
-                 games: mk(Rk.games, kk.items)
-               })))
-             })).catch((kk => {
-               console.error("Failed to load more of the creator product review queue", kk), Vk.NotificationProvider.showAlertPopup({
-                 title: "creatorMonetise:queueFailed"
- ... (17 more removed lines; see GitHub link above)
+         }), [EE]), mE
+       }(), lm = VE(fE, SE, iE, pm), Um = nE(), Dm = pm && null !== Um && (null !== lm.maps || lm.adding);
+       ! function(EE) {
+         const mE = (0, uE.useRef)(!1);
+         (0, uE.useEffect)((() => {
+           EE && !mE.current && (mE.current = !0, (0, BE.g)({
+             id: "map_vote.add_map_shown"
+           }))
+         }), [EE])
+       }(Dm && !lm.adding && !kE.hidden && !aE && !mm);
+       const qm = (0, PE.c)(),
+         Cm = !dE && !kE.hidden && !mm && !qm;
+       (0, AE.c)(!0, Cm, Em, !0);
+       const Im = Cm && !aE;
+       (0, uE.useEffect)((() => {
+         if (!Im) return;
+ ... (10 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L580-L585` → after: `L626-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L626-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L626-L658) · [Before (L580-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L580-L585)

```diff
-       }(Bk, bk.onProduct), [lk, Sk] = (0, rk.useState)(!1);
-       if (!lk && "loaded" === dk.state.status && dk.state.data.games.length > 0 && Sk(!0), "loading" === Ck.kind || Bk && "loading" === dk.state.status) return (0, Ik.jsx)("div", {
-         className: "StudioPage",
-         children: (0, Ik.jsx)("div", {
-           className: "StudioPageLoader AnimFadeIn",
-           children: (0, Ik.jsx)(wk.c, {})
+       }), [Im, SE]);
+       const cm = NE && !aE;
+       (0, uE.useEffect)((() => {
+         cm && (0, IE.g)()
+       }), [cm]);
+       const Lm = null !== (mE = null !== (XE = kE.pending) && void 0 !== XE ? XE : null === (OE = JE.find((EE => EE[6]))) || void 0 === OE ? void 0 : OE[0]) && void 0 !== mE ? mE : null,
+         Mm = null !== (cE = null === (ME = JE.find((EE => EE[0] === Lm))) || void 0 === ME ? void 0 : ME[1]) && void 0 !== cE ? cE : null;
+       return aE ? null : kE.hidden ? (0, FE.jsx)(UE.g, {
+         children: (0, FE.jsxs)(LE.e, {
+           as: "button",
+           level: 3,
+           surface: "hud",
+           type: "button",
+           className: "MapVoteChip",
+           "data-over-keys": "",
+           ...(0, jE.c)((() => {
+ ... (17 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L587-L592` → after: `L660-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L660-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L660-L736) · [Before (L587-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L587-L592)

```diff
-       });
-       if ("error" === Ck.kind) return (0, Ik.jsx)("div", {
-         className: "StudioPage",
-         children: (0, Ik.jsx)("div", {
-           className: "StudioPageMessage AnimFadeIn",
-           children: kk("creatorMonetise:failedToLoad")
+       }) : (0, FE.jsx)("div", {
+         className: pE()("MapVoteOverlay", {
+           Touch: dE
+         }),
+         style: null === um ? void 0 : {
+           top: um.top,
+           height: um.bottom - um.top
+         },
+         children: (0, FE.jsxs)(LE.e, {
+           level: 3,
+           surface: "hud",
+           ref: YE,
+           className: pE()("MapVoteStrip", RE, {
+             Touch: dE
+           }),
+           children: [(0, FE.jsxs)("div", {
+ ... (61 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L594` → after: `L738-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L738-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L738-L751) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L594)

```diff
-       });
+       })
+     }
+ 
+     function Om(EE) {
+       let {
+         map: mE,
+         chance: XE,
+         mine: OE,
+         onVote: lE,
+         showHeads: UE,
+         imageDir: qE,
+         mutationLabel: CE,
+         addShown: IE
+       } = EE;
```

#### 36. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L596-L617` → after: `L753-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L753-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L753-L841) · [Before (L596-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L596-L617)

```diff
-         status: nk
-       } = Ck, Kk = (0, Ik.jsx)(gk, {
-         load: dk
-       });
-       return (0, Ik.jsxs)("div", {
-         className: "StudioPage StudioMonetise AnimFadeIn",
-         children: [Bk && lk && Kk, "monetiseOnboarding" === nk.tab && (0, Ik.jsx)(ik, {
-           status: nk,
-           isOwn: Lk,
-           onAccepted: () => {
-             Gk(!0)
-           }
-         }), "monetiseRevoked" === nk.tab && Lk && (0, Ik.jsx)(ck.c, {
-           status: nk
-         }), Dk && (0, Ik.jsx)(qk, {
-           owner: Lk ? null : nk,
- ... (6 more removed lines; see GitHub link above)
+         t: ME
+       } = (0, hE.F)(), [eE, AE, PE, , oE, , , JE, TE, yE] = mE, [bE, HE] = (0, uE.useState)(!1);
+       return (0, FE.jsxs)(LE.e, {
+         as: "button",
+         level: 2,
+         surface: "tint",
+         type: "button",
+         className: pE()("MapVoteCard", {
+           Mine: OE
+         }),
+         "aria-pressed": OE,
+         ...(0, jE.c)((() => {
+           OE || lE(eE)
+         }), "pointerup"),
+         children: [(0, FE.jsxs)("div", {
+           className: "MapVoteCardImage",
+ ... (73 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L621` → after: `L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L845) · [Before (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L621)

```diff
-   7901: (kk, Rk, jk) => {
+   64479: (EE, mE, XE) => {
```

#### 38. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L627-L628` → after: `L848-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L848-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L848-L849) · [Before (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L627-L628)

```diff
-       h: () => Uk,
-       i: () => Ak
+       c: () => eE,
+       e: () => ME
```

#### 39. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L630-L692` → after: `L851-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L851-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L851-L860) · [Before (L630-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L630-L692)

```diff
-     var rk = jk(76),
-       Yk = jk(2015),
-       Qk = jk(4844),
-       wk = jk(1454);
-     const Tk = {
-         kind: "loading"
-       },
-       ck = "own";
-     const yk = new class {
-       constructor() {
-         this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
-       }
-       getState() {
-         return this.states
-       }
-       subscribe(kk) {
- ... (47 more removed lines; see GitHub link above)
+     var uE = XE(1392),
+       OE = XE.n(uE),
+       pE = XE(1897),
+       lE = XE(1607),
+       UE = XE(1991),
+       DE = XE(7006),
+       qE = XE(7970),
+       CE = XE(4274),
+       IE = XE(64488),
+       cE = XE(1412);
```

#### 40. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L697-L705` → after: `L864-L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L864-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L864-L907) · [Before (L697-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L697-L705)

```diff
-         refresh: jk = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const {
-         userContext: Yk,
-         isUserContextUpdating: Uk
-       } = (0, wk.d)(), Ak = null !== kk && void 0 !== kk ? kk : ck, Ck = (0, Qk.b)(yk);
-       return (0, rk.useEffect)((() => {
-         Uk || yk.load(Yk, Ak, jk)
-       }), [Yk, Uk, Ak, jk]), null !== (Rk = Ck.get(Ak)) && void 0 !== Rk ? Rk : Tk
+         titleId: mE,
+         title: XE,
+         meta: uE,
+         leading: qE,
+         className: IE,
+         children: LE,
+         footer: ME
+       } = EE;
+       return (0, cE.jsx)(DE.b, {
+         close: CE.r,
+         togglePointerLock: !1,
+         className: "MatchBoardOverlay",
+         children: (0, cE.jsxs)(lE.e, {
+           as: "section",
+           level: 3,
+           surface: "page",
+ ... (28 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L708-L710` → after: `L910-L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L910-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L910-L939) · [Before (L708-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L708-L710)

```diff
-     function Ak(kk, Rk) {
-       const jk = Uk();
-       return Rk || !kk ? Rk : "loaded" === jk.kind ? null !== jk.status.tab : null
+     function ME(EE) {
+       let {
+         columns: mE,
+         teamStyle: XE,
+         rows: uE,
+         getRowKey: pE,
+         renderRow: UE,
+         className: DE,
+         card: CE = !1
+       } = EE;
+       const IE = (0, cE.jsx)(qE.e, {
+         className: OE()("MatchBoardTable", {
+           Team: void 0 !== XE
+         }),
+         columns: mE,
+         rows: uE,
+ ... (14 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L743-L746` → after: `L942-L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L942-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L942-L974) · [Before (L743-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L743-L746)

```diff
-     function Ek(kk, Rk) {
-       var jk;
-       return kk("creatorMonetise:creatorTitle", {
-         name: null !== (jk = Rk.name) && void 0 !== jk ? jk : Rk.dbId
+     function eE(EE) {
+       let {
+         playerId: mE,
+         name: XE,
+         mine: uE,
+         dead: pE,
+         values: lE,
+         lead: UE,
+         note: DE,
+         style: qE
+       } = EE;
+       return (0, cE.jsxs)("tr", {
+         className: OE()({
+           Mine: uE,
+           Dead: pE
+         }),
+ ... (17 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L749-L753` → after: `L977-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L977-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L977-L1019) · [Before (L749-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L749-L753)

```diff
-     async function Gk(kk, Rk) {
-       return await Yk.d.makeSocialApiRequest("/social/creator-monetisation/accept", kk, {
-         agreementVersion: Rk
-       }, {
-         retries: 1
+   },
+   64569: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => qE
+     });
+     var uE = XE(1392),
+       OE = XE.n(uE),
+       pE = XE(1897),
+       lE = XE(1412);
+     const UE = 19,
+       DE = 2 * Math.PI * UE;
+ 
+     function qE(EE) {
+       let {
+         secondsLeft: mE,
+         totalSeconds: XE,
+ ... (27 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L757` → after: `L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L1023) · [Before (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L757)

```diff
-   9451: (kk, Rk, jk) => {
+   64561: (EE, mE, XE) => {
```

#### 45. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L759-L761` → after: `L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L1025) · [Before (L759-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L759-L761)

```diff
-       e: () => wk,
-       f: () => Qk,
-       g: () => Yk
+       b: () => DE
```

#### 46. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L763` → after: `L1027-L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1027-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L1027-L1031) · [Before (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L763)

```diff
-     var rk = jk(76);
+     var uE = XE(1897),
+       OE = XE(1607),
+       pE = XE(64569),
+       lE = XE(64488),
+       UE = XE(1412);
```

#### 47. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L765` → after: `L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L1033) · [Before (L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L765)

```diff
-     function Yk(kk, Rk, jk, Yk) {
+     function DE(EE) {
```

#### 48. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L767-L780` → after: `L1035-L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1035-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L1035-L1048) · [Before (L767-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L767-L780)

```diff
-         keepOnReload: Qk
-       } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
-       const [wk, Tk] = (0, rk.useState)({
-         status: "loading"
-       });
-       (0, rk.useEffect)((() => {
-         if (!jk) return;
-         let Rk = !1;
-         return Tk((kk => "loaded" === kk.status && !0 === (null === Qk || void 0 === Qk ? void 0 : Qk(kk.data)) ? kk : {
-           status: "loading"
-         })), kk().then((kk => {
-           Rk || Tk({
-             status: "loaded",
-             data: kk
+         killerId: mE,
+         eyebrow: XE,
+         title: DE,
+         detail: qE,
+         state: CE
+       } = EE;
+       return (0, UE.jsxs)(OE.e, {
+         level: 3,
+         surface: "panel",
+         className: "MatchDeathKiller",
+         children: [null !== mE && (0, UE.jsx)("div", {
+           className: "MatchDeathHead",
+           children: (0, UE.jsx)(lE.e, {
+             playerId: mE
```

#### 49. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L782-L784` → after: `L1050-L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1050-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L1050-L1053) · [Before (L782-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L782-L784)

```diff
-         })).catch((kk => {
-           console.error(Yk, kk), Rk || Tk({
-             status: "error"
+         }), null === mE && (0, UE.jsx)("div", {
+           className: "MatchDeathHead MatchDeathSkull",
+           children: (0, UE.jsx)(uE.d, {
+             name: "skull"
```

#### 50. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L786-L787` → after: `L1055-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1055-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L1055-L1087) · [Before (L786-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L786-L787)

```diff
-         })), () => {
-           Rk = !0
+         }), (0, UE.jsxs)("div", {
+           className: "MatchDeathWho",
+           children: [XE && (0, UE.jsx)("div", {
+             className: "MatchDeathEyebrow SmallTextBold",
+             children: XE
+           }), (0, UE.jsx)("div", {
+             className: "MatchDeathName FullyFancyText",
+             children: DE
+           }), qE && (0, UE.jsx)("div", {
+             className: "MatchDeathDetail SmallTextBold",
+             children: qE
+           })]
+         }), (0, UE.jsx)(pE.d, {
+           secondsLeft: CE.secondsLeft,
+           totalSeconds: CE.totalSeconds,
+           done: CE.alive || CE.secondsLeft <= 0
+ ... (17 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L789-L795` → after: `L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L1089) · [Before (L789-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L789-L795)

```diff
-       }), [jk, ...Rk]);
-       return [wk, (0, rk.useCallback)((kk => {
-         Tk((Rk => "loaded" === Rk.status ? {
-           status: "loaded",
-           data: kk(Rk.data)
-         } : Rk))
-       }), [])]
+       }), [EE])
```

#### 52. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L798-L799` → after: `L1100-L1101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1100-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L1100-L1101) · [Before (L798-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L798-L799)

```diff
-     function Qk(kk, Rk, jk, rk) {
-       return Yk(kk, Rk, jk, rk)[0]
+     function pE(EE, mE) {
+       return EE >= mE - OE
```

#### 53. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L802-L804` → after: `L1104-L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1104-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L1104-L1113) · [Before (L802-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L802-L804)

```diff
-     function wk() {
-       for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
-       return Rk.some((kk => "error" === kk.status)) ? "error" : Rk.some((kk => "loading" === kk.status)) ? "loading" : "ready"
+     function lE(EE, mE) {
+       var XE;
+       const OE = (0, uE.useRef)(performance.now()),
+         lE = (0, uE.useRef)(mE);
+       !mE && lE.current && (OE.current = performance.now()), lE.current = mE;
+       const UE = (0, uE.useRef)(null);
+       return EE && pE(EE.at, OE.current) && (UE.current = {
+         diedAt: OE.current,
+         wire: EE.wire
+       }), (null === (XE = UE.current) || void 0 === XE ? void 0 : XE.diedAt) === OE.current ? UE.current.wire : null
```

#### 54. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L807` → after: `L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L1116) · [Before (L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L807)

```diff
-   7975: (kk, Rk, jk) => {
+   64530: (EE, mE, XE) => {
```

#### 55. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L811-L815` → after: `L1120-L1135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1120-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L1120-L1135) · [Before (L811-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L811-L815)

```diff
-     var rk = jk(76),
-       Yk = jk(1383),
-       Qk = jk.n(Yk),
-       wk = jk(7047),
-       Tk = jk(1413);
+     var uE = XE(64519);
+     const OE = {
+       offsetVar: "--clientGameKillfeedOffset",
+       gapRem: .3,
+       find: () => document.querySelector(".InGameUi .Killfeed")
+     };
+ 
+     function pE(EE, mE) {
+       (0, uE.e)(null === mE ? null : EE, mE, OE)
+     }
+   },
+   64545: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => OE
+     });
+     var uE = XE(86);
```

#### 56. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L818-L839` → after: `L1138-L1146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1138-L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L1138-L1146) · [Before (L818-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L818-L839)

```diff
-       let {
-         children: Rk,
-         className: jk,
-         padDefaultFocus: Yk = !1,
-         onScrolledToEnd: ck
-       } = kk;
-       const yk = (0, rk.useRef)(null),
-         {
-           after: Uk
-         } = (0, wk.g)(yk, "y");
-       return (0, rk.useEffect)((() => {
-         Uk || null === ck || void 0 === ck || ck()
-       }), [Uk, ck]), (0, Tk.jsx)("div", {
-         ref: yk,
-         className: Qk()("ScrollToEndText", jk, {
-           ScrollToEndTextMoreBelow: Uk
- ... (6 more removed lines; see GitHub link above)
+       const [mE, XE] = (0, uE.useReducer)((EE => EE + 1), 0);
+       (0, uE.useEffect)((() => {
+         const mE = EE - performance.now();
+         if (0 === EE || mE <= 0) return;
+         const uE = window.setTimeout(XE, Math.ceil(mE));
+         return () => {
+           window.clearTimeout(uE)
+         }
+       }), [EE, mE])
```

#### 57. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L842` → after: `L1149-L1166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1149-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/146.js#L1149-L1166) · [Before (L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/146.js#L842)

```diff
-   7911: () => {}
+   64475: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => UE,
+       f: () => pE,
+       j: () => lE,
+       n: () => uE,
+       o: () => OE
+     });
+     const uE = "lobbyMapVote";
+ 
+     function OE(EE, mE) {
+       const XE = EE.reduce(((EE, mE) => EE + mE[5]), 0);
+       return 0 === XE ? 0 === EE.length ? 0 : Math.round(100 / EE.length) : Math.round(EE[mE][5] / XE * 100)
+     }
+     const pE = "lobbyMapAdd",
+       lE = "lobbyMapAddShown",
+ ... (2 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/147.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/147.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05)

#### 1. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/147.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/147.js#L4)

```diff
-   7920: (kk, Rk, jk) => {
+   8001: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/147.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/147.js#L6)

```diff
-       b: () => Ck
+       b: () => cE,
+       e: () => IE,
+       f: () => LE
```

#### 3. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L8` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/147.js#L10-L12) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/147.js#L8)

```diff
-     var rk = jk(1383),
+     var uE = XE(1607),
+       OE = (XE(8005), XE(1530)),
+       pE = XE(1392),
```

#### 4. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L10-L16` → after: `L14-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/147.js#L14-L17) · [Before (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/147.js#L10-L16)

```diff
-       Qk = jk(1867),
-       wk = jk(1982),
-       Tk = jk(5161),
-       ck = jk(835),
-       yk = jk(5114),
-       Uk = jk(6556),
-       Ak = jk(1413);
+       UE = XE(1865),
+       DE = (XE(86), XE(6828)),
+       qE = XE(1897),
+       CE = XE(1412);
```

#### 5. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L20` → after: `L21-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L21-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/147.js#L21-L26) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/147.js#L20)

```diff
-         game: Rk
+         children: mE,
+         label: XE,
+         className: pE,
+         circleInfoText: DE,
+         disabled: IE,
+         onLabelClick: cE
```

#### 6. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L22-L25` → after: `L28-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L28-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/147.js#L28-L40) · [Before (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/147.js#L22-L25)

```diff
-       const jk = (0, ck.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         rk = (0, yk.g)(Rk, jk),
-         Ck = (0, Tk.f)(rk),
-         Ek = void 0 !== Ck.blurhash;
+       const {
+         t: LE
+       } = (0, OE.F)(), ME = (0, CE.jsxs)(uE.e, {
+         level: 2,
+         surface: "panel",
+         className: lE()("Label", {
+           ClickableLabel: void 0 !== cE
+         }),
+         onClick: cE,
+         children: [LE(XE), DE && (0, CE.jsx)(qE.d, {
+           name: "circle-info"
+         })]
+       });
```

#### 7. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L27-L32` → after: `L42-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L42-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/147.js#L42-L49) · [Before (L27-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/147.js#L27-L32)

```diff
-         className: "SchematicImageContainer",
-         children: [Ck.isLoading && !Ek && (0, Ak.jsx)(wk.c, {
-           loaderType: "Secondary"
-         }), !Ck.failed && (null !== Ck.src || Ek) && (0, Ak.jsx)("div", {
-           className: Yk()("SchematicImage", Uk.g, {
-             SchematicImageFadeIn: Ck.fadeIn && !Ek
+         className: lE()("LabeledInput", {
+           [pE]: pE,
+           DisabledLabelInput: IE
+         }),
+         children: [DE && (0, CE.jsx)(UE.g, {
+           tooltipInner: (0, CE.jsx)("div", {
+             className: "LabeledInputTooltip",
+             children: LE(DE)
```

#### 8. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L34-L41` → after: `L51-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L51-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/147.js#L51-L175) · [Before (L34-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/147.js#L34-L41)

```diff
-           style: (0, Uk.f)(Ck),
-           children: (0, Ak.jsx)(Uk.b, {
-             image: Ck
-           })
-         }), Ck.failed && (0, Ak.jsx)("div", {
-           className: "SchematicImageError",
-           children: (0, Ak.jsx)(Qk.e, {
-             name: "face-dizzy"
+           children: ME
+         }), !DE && ME, mE]
+       })
+     }
+ 
+     function cE(EE) {
+       let {
+         checked: mE,
+         setChecked: XE,
+         disabled: OE = !1,
+         ariaLabel: pE
+       } = EE;
+       return (0, CE.jsx)(uE.e, {
+         level: 2,
+         surface: "panel",
+         className: "OtherInput ClickableOtherInput",
+ ... (109 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L47-L49` → after: `L211-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L211-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/147.js#L211-L213) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/147.js#L47-L49)

```diff
-   7908: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       default: () => Kk
+   8022: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => qE
```

#### 10. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L51-L53` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/147.js#L215) · [Before (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/147.js#L51-L53)

```diff
-     jk(7911);
-     var rk = jk(76),
-       Yk = jk(1383),
+     var uE = XE(1392),
```

#### 11. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L55-L72` → after: `L217-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L217-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/147.js#L217-L331) · [Before (L55-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/147.js#L55-L72)

```diff
-       wk = jk(460),
-       Tk = jk(1356),
-       ck = jk(446),
-       yk = jk(1528),
-       Uk = jk(1454),
-       Ak = jk(2015),
-       Ck = jk(7920),
-       Ek = jk(1970),
-       Gk = jk(7922),
-       Lk = jk(1982),
-       Dk = jk(2034),
-       bk = jk(3087),
-       Bk = jk(1867),
-       Ik = jk(1348),
-       dk = jk(4508),
-       lk = jk(7931),
- ... (2 more removed lines; see GitHub link above)
+       pE = XE(1530),
+       lE = XE(1897),
+       UE = XE(1412);
+ 
+     function DE(EE) {
+       let {
+         textKey: mE,
+         allowed: XE
+       } = EE;
+       const {
+         t: uE
+       } = (0, pE.F)();
+       return (0, UE.jsxs)("li", {
+         className: OE()("PolicyListItem", XE ? "Allowed" : "NotAllowed"),
+         children: [(0, UE.jsx)(lE.d, {
+           name: XE ? "check" : "x"
+ ... (99 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L77-L81` → after: `L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/147.js#L336) · [Before (L77-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/147.js#L77-L81)

```diff
-       } = (0, yk.D)(), Rk = (0, Dk.useNavigatePreserveSearch)(), jk = (0, dk.l)(), Yk = (0, rk.useMemo)((() => [...Ik.e].sort(((Rk, rk) => {
-         var Yk, Qk;
-         const wk = (null !== (Yk = (0, dk.c)(rk, jk)) && void 0 !== Yk ? Yk : 0) - (null !== (Qk = (0, dk.c)(Rk, jk)) && void 0 !== Qk ? Qk : 0);
-         return 0 !== wk ? wk : (0, Sk.l)(Rk, kk).localeCompare((0, Sk.l)(rk, kk))
-       }))), [jk, kk]);
+       } = (0, pE.F)(), [mE, XE] = (0, uE.useState)(!1);
```

#### 13. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L83-L87` → after: `L338-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L338-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/147.js#L338-L638) · [Before (L83-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/147.js#L83-L87)

```diff
-         children: [(0, qk.jsx)("div", {
-           className: "StudioPageHeader",
-           children: (0, qk.jsx)("h1", {
-             className: "StudioPageTitle",
-             children: kk("studio:firstPartyGames")
+         children: [(0, cE.jsxs)(qE.V, {
+           className: "PublishingPolicyLink",
+           onClick: () => {
+             XE(!0)
+           },
+           children: [(0, cE.jsx)(UE.d, {
+             name: "shield-halved"
+           }), " ", EE("worldBuilder:publishingPolicy")]
+         }), mE && (0, cE.jsx)(DE.i, {
+           close: () => {
+             XE(!1)
+           },
+           exitButton: !0,
+           className: "PublishingPolicyPopup",
+           title: "worldBuilder:publishingPolicy",
+           children: (0, cE.jsx)(eE, {})
+ ... (285 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L89-L100` → after: `L640-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L640-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/147.js#L640-L718) · [Before (L89-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/147.js#L89-L100)

```diff
-         }), (0, qk.jsx)(Gk.e, {
-           className: "StudioTable AnimFadeIn",
-           columns: [{
-             key: "game",
-             header: kk("general:game")
-           }, {
-             key: "ccu",
-             header: kk("studio:metricCcu")
-           }],
-           rows: Yk,
-           getRowKey: kk => kk,
-           renderRow: rk => {
+         })]
+       })
+     }
+   },
+   7992: (EE, mE, XE) => {
+     XE.d(mE, {
+       g: () => Am,
+       c: () => em,
+       f: () => Mm,
+       j: () => Pm
+     });
+     var uE = XE(86),
+       OE = XE(1850),
+       pE = XE(1991),
+       lE = XE(2306),
+       UE = XE(1530),
+ ... (63 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L102-L111` → after: `L720-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L720-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/147.js#L720-L1014) · [Before (L102-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/147.js#L102-L111)

```diff
-             return (0, qk.jsxs)("tr", {
-               onClick: () => {
-                 Rk((0, Sk.n)((0, Tk.g)(rk, !0)))
-               },
-               children: [(0, qk.jsx)("td", {
-                 children: (0, qk.jsx)(lk.i, {
-                   thumbnail: (0, qk.jsx)(lk.e, {
-                     game: rk
-                   }),
-                   name: (0, Sk.l)(rk, kk)
+             return XE(null !== (EE = uE.error) && void 0 !== EE ? EE : new Error("Couldn't read the file"))
+           }, uE.readAsDataURL(EE)
+         }))
+       }(EE), XE = await
+       function(EE) {
+         return new Promise(((mE, XE) => {
+           const uE = new Image;
+           uE.onload = () => mE(uE), uE.onerror = () => XE(new gE("Failed to load image")), uE.src = EE
+         }))
+       }(mE);
+       if (0 === XE.naturalWidth || 0 === XE.naturalHeight) throw new gE(`Image has no size (${XE.naturalWidth}x${XE.naturalHeight})`);
+       if (XE.naturalHeight > XE.naturalWidth) throw new fE;
+       const uE = 1024 * xE,
+         {
+           dataUrl: OE,
+           finalQuality: pE
+ ... (279 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L113-L114` → after: `L1016-L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L1016-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/147.js#L1016-L1046) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/147.js#L113-L114)

```diff
-               }), (0, qk.jsx)("td", {
-                 children: (0, ck.N)(null !== (Yk = (0, dk.c)(rk, jk)) && void 0 !== Yk ? Yk : 0)
+               }), (0, WE.jsx)(GE, {
+                 schematicId: mE,
+                 hasReadUploadPolicy: ME,
+                 onPolicyValidationError: () => {
+                   oE(!0)
+                 },
+                 onThumbnailReady: async (EE, mE, XE) => {
+                   await pE(EE, mE, XE), LE(!0), TE.current = setTimeout(OE, vE)
+                 }
+               })]
+             }), (0, WE.jsxs)("div", {
+               className: "ThumbnailUploadPolicy",
+               children: [(0, WE.jsx)("h3", {
+                 className: "ThumbnailUploadPolicyTitle",
+                 children: lE("thumbnail:uploadPolicy")
+               }), (0, WE.jsx)(jE.d, {
+ ... (15 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L117` → after: `L1198-L1209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R1198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L1198-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/147.js#L1198-L1209) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/147.js#L117)

```diff
-           }
+           }), pE.policyRows.length > 0 && (0, WE.jsx)("ul", {
+             className: "RejectedThumbnailPolicyRows",
+             children: pE.policyRows.map((EE => (0, WE.jsxs)("li", {
+               children: [(0, WE.jsx)(CE.d, {
+                 name: "x"
+               }), (0, WE.jsx)("span", {
+                 children: OE(EE)
+               })]
+             }, EE)))
+           }), (0, WE.jsxs)("div", {
+             children: [null !== pE.example && null === uE.reason && `${OE(pE.example)} `, OE(pE.fix)]
+           })]
```

#### 18. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L122` → after: `L1215-L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R1215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L1215-L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/147.js#L1215-L1234) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/147.js#L122)

```diff
-     function Kk() {
+     function Em(EE) {
+       return null !== EE.preview ? EE.preview : EE.approved ? `${tE.clientSideServerUrls.s3Url}/${(0,AE.d)(EE.id)}` : null
+     }
+ 
+     function mm(EE) {
+       return null !== EE.pendingKey ? {
+         pendingKey: EE.pendingKey
+       } : {
+         thumbnailId: EE.id
+       }
+     }
+ 
+     function Xm(EE) {
+       var mE, XE;
+       let {
+         schematicData: lE,
+ ... (4 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L125` → after: `L1237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R1237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/147.js#L1237) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/147.js#L125)

```diff
-       } = (0, yk.D)(), Rk = (0, Dk.useNavigatePreserveSearch)(), {
+       } = (0, UE.F)(), {
```

#### 20. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L128-L147` → after: `L1240-L1261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L1240-L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/147.js#L1240-L1261) · [Before (L128-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/147.js#L128-L147)

```diff
-       } = (0, Uk.d)(), {
-         isCreating: Ik,
-         create: dk
-       } = (0, bk.j)(), [Kk, ak] = (0, rk.useState)(null), [pk, zk] = (0, rk.useState)(null), [Fk, Hk] = (0, rk.useState)(!1);
-       (0, rk.useEffect)((() => {
-         Yk || (Hk(!1), Ak.d.getPublishedGamePreviews(jk, {
-           searchQuery: null,
-           pageNumber: 1,
-           pageSize: 50,
-           onlyFavouriteGames: !1,
-           onlyOwnedGames: !0,
-           onlyApprovedGames: !1,
-           schematicIdsToExclude: [],
-           gameCategories: [],
-           upAndComing: !1
-         }).then((kk => {
- ... (4 more removed lines; see GitHub link above)
+       } = (0, JE.d)(), yE = (0, oE.c)(), [bE, HE] = (0, uE.useState)([]), [hE, jE] = (0, uE.useState)([]), [zE, QE] = (0, uE.useState)(!0), [SE, iE] = (0, uE.useState)(!1), [sE, RE] = (0, uE.useState)(null !== (mE = lE.customThumbnailId) && void 0 !== mE ? mE : null), [BE, fE] =  … [truncated]
+ 
+       function GE(EE, mE) {
+         FE.current && (clearTimeout(FE.current), FE.current = null), fE(EE), null !== EE && mE && (FE.current = setTimeout((() => {
+           fE(null), FE.current = null
+         }), 5e3))
+       }(0, uE.useEffect)((() => () => {
+         clearTimeout(NE.current), clearTimeout(FE.current)
+       }), []);
+       const vE = (0, uE.useCallback)((() => {
+         QE(!0), PE.b.getOwnedThumbnails(ME).then((EE => {
+           const mE = [],
+             XE = [];
+           for (const uE of EE.thumbnails) uE.rejection ? mE.push({
+             thumbnail: uE,
+             rejection: uE.rejection
+ ... (6 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L149-L151` → after: `L1263-L1287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R1263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L1263-L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/147.js#L1263-L1287) · [Before (L149-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/147.js#L149-L151)

```diff
-           console.error("Failed to get owned published games", kk), Hk(!0)
-         })), Ak.d.getOwnedUnpublishedGames(jk).then((kk => {
-           zk(kk)
+           console.error("Failed to fetch thumbnails:", EE)
+         })).finally((() => {
+           QE(!1)
+         }))
+       }), [ME]);
+       async function kE(EE, mE, XE) {
+         return PE.b.uploadSchematicThumbnail(ME, EE, mE, XE).then((() => {
+           GE({
+             text: LE("thumbnail:uploadedAwaitingModeration"),
+             type: "success"
+           }, !0), vE()
+         }))
+       }
+ 
+       function rE() {
+         gE.current = Date.now(), NE.current = null;
+ ... (9 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L153-L161` → after: `L1289-L1309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R1289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L1289-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/147.js#L1289-L1309) · [Before (L153-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/147.js#L153-L161)

```diff
-           console.error("Failed to get owned unpublished games", kk), Hk(!0)
-         })))
-       }), [Yk, jk]);
-       const Zk = null !== Kk && null !== pk ? [...Kk.results, ...pk] : [],
-         tk = !Fk && (null === Kk || null === pk),
-         Xk = !tk && !Fk && 0 === Zk.length,
-         xk = !Yk && jk.playerHasRank("developer");
-       return (0, qk.jsxs)("div", {
-         className: "StudioPage StudioGameList",
+           yE.current && (GE({
+             text: EE.errorMessageForUser ? LE(EE.errorMessageForUser, EE.errorMessageTranslationParams) : LE("thumbnail:failedToSetThumbnail"),
+             type: "error"
+           }, !0), RE(KE.current))
+         }))
+       }
+ 
+       function ZE(EE) {
+         RE(EE), xE.current = EE;
+         const mE = Date.now() - gE.current;
+         mE >= 1e3 ? rE() : (GE({
+           text: LE("thumbnail:settingThumbnail"),
+           type: "info"
+         }, !1), NE.current || (NE.current = setTimeout((() => {
+           rE()
+         }), 1e3 - mE)))
+ ... (5 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L163-L172` → after: `L1311-L1314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R1311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L1311-L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/147.js#L1311-L1314) · [Before (L163-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/147.js#L163-L172)

```diff
-           className: "StudioPageHeader",
-           children: [(0, qk.jsx)("h1", {
-             className: "StudioPageTitle",
-             children: kk("studio:myGames")
-           }), (0, qk.jsxs)(Ek.j, {
-             onClick: dk,
-             loading: Ik,
-             children: [(0, qk.jsx)(Bk.e, {
-               name: "plus"
-             }), " ", kk("homePage:createCustomGame")]
+           className: "SectionTitle",
+           children: [LE("thumbnail:gameThumbnail"), BE && (0, WE.jsx)("span", {
+             className: eE()("ThumbnailActionMsg", `ThumbnailActionMsg--${BE.type}`),
+             children: BE.text
```

#### 24. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L174-L204` → after: `L1316-L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R1316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L1316-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/147.js#L1316-L1422) · [Before (L174-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/147.js#L174-L204)

```diff
-         }), tk && (0, qk.jsx)("div", {
-           className: "StudioPageLoader AnimFadeIn",
-           children: (0, qk.jsx)(Lk.c, {})
-         }), Fk && (0, qk.jsx)("div", {
-           className: "StudioPageMessage AnimFadeIn",
-           children: kk("studio:failedToLoadGames")
-         }), Xk && (0, qk.jsx)("div", {
-           className: "StudioPageMessage AnimFadeIn",
-           children: kk("studio:noGamesYet")
-         }), !tk && !Fk && !Xk && (0, qk.jsx)(Gk.e, {
-           className: "StudioTable AnimFadeIn",
-           columns: [{
-             key: "game",
-             header: kk("general:game")
-           }, {
-             key: "status",
- ... (15 more removed lines; see GitHub link above)
+         }), (0, WE.jsxs)(VE.e, {
+           level: 2,
+           className: "SectionBody",
+           children: [hE.length > 0 && (0, WE.jsx)(dE, {
+             rejectedThumbnails: hE,
+             isAcknowledging: SE,
+             onAcknowledge: async function() {
+               iE(!0);
+               const EE = await Promise.allSettled(hE.map((EE => {
+                 let {
+                   thumbnail: mE
+                 } = EE;
+                 return PE.b.deleteSchematicThumbnail(ME, mm(mE))
+               })));
+               if (!yE.current) return;
+               iE(!1);
+ ... (91 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L206-L214` → after: `L1424-L1446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R1424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L1424-L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/147.js#L1424-L1446) · [Before (L206-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/147.js#L206-L214)

```diff
-                 var kk;
-                 kk = jk.schematicId, Rk((0, Sk.n)((0, Tk.c)(kk)))
-               },
-               children: [(0, qk.jsx)("td", {
-                 children: (0, qk.jsx)(lk.i, {
-                   thumbnail: (0, qk.jsx)(Ck.b, {
-                     game: jk
-                   }),
-                   name: jk.name
+                 IE && function(EE) {
+                   let {
+                     schematicId: mE,
+                     ownedThumbnailCount: XE,
+                     onThumbnailReady: uE,
+                     onClose: pE
+                   } = EE;
+                   OE.NotificationProvider.showCustomPopup({
+                     body: EE => (0, WE.jsx)(nE, {
+                       schematicId: mE,
+                       ownedThumbnailCount: XE,
+                       onClose: EE,
+                       onThumbnailReady: uE
+                     }),
+                     middleScreenPopupClassName: "SchematicThumbnailPopup",
+                     onClose: pE,
+ ... (7 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L216-L227` → after: `L1448-L1453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R1448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L1448-L1453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/147.js#L1448-L1453) · [Before (L216-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/147.js#L216-L227)

```diff
-               }), (0, qk.jsx)("td", {
-                 children: (0, qk.jsx)("span", {
-                   className: Qk()("StudioGameListStatusChip", {
-                     StudioGameListStatusChipPublished: "published" === rk,
-                     StudioGameListStatusChipTakenDown: "takenDown" === rk
-                   }),
-                   children: (0, Sk.d)(kk, rk)
-                 })
-               }), (0, qk.jsx)("td", {
-                 children: (0, ck.N)(jk.ccu)
-               }), (0, qk.jsx)("td", {
-                 children: (0, ck.N)(jk.favourites)
+               },
+               children: [(0, WE.jsx)(CE.d, {
+                 name: "plus"
+               }), (0, WE.jsx)("div", {
+                 className: "ThumbnailGridItemLabel",
+                 children: LE("thumbnail:uploadThumbnail")
```

#### 27. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L230-L231` → after: `L1509-L1521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R1509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L1509-L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/147.js#L1509-L1521) · [Before (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/147.js#L230-L231)

```diff
-           }
-         }), xk && (0, qk.jsx)(nk, {})]
+           }), Object.values(um.q).map((EE => (0, WE.jsx)(pm.f, {
+             id: EE,
+             isSelected: EE === DE,
+             setSelected: JE,
+             disabled: !AE
+           }, EE)))]
+         }), DE === um.q.CUSTOM && (0, WE.jsx)(lm.e, {
+           folderName: CE,
+           onTexturePackUpdated: JE,
+           disabled: !AE,
+           maxFileSizeMb: 25,
+           packOwner: "customGame"
+         })]
```

#### 28. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L234-L241` → after: `L1524-L1527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R1524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L1524-L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/147.js#L1524-L1527) · [Before (L234-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/147.js#L234-L241)

```diff
-   },
-   7931: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => wk,
-       i: () => Qk
-     });
-     var rk = jk(2061),
-       Yk = jk(1413);
+     var Dm = XE(8108),
+       qm = XE(452),
+       Cm = XE(8001),
+       Im = XE(5262);
```

#### 29. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L245-L246` → after: `L1532-L1534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L1532-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/147.js#L1532-L1534) · [Before (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/147.js#L245-L246)

```diff
-         thumbnail: Rk,
-         name: jk
+         gameCategory: XE,
+         setGameCategory: uE,
+         disabled: OE
```

#### 30. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L249-L255` → after: `L1538-L1568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R1538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L1538-L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/147.js#L1538-L1568) · [Before (L249-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/147.js#L249-L255)

```diff
-         className: "StudioTableGameCell",
-         children: [(0, Yk.jsx)("div", {
-           className: "StudioTableThumbnail",
-           children: Rk
-         }), (0, Yk.jsx)("span", {
-           className: "StudioTableGameName",
-           children: jk
+         className: "GameCategoryPicker",
+         children: [(0, WE.jsx)(Cm.e, {
+           label: "worldBuilder:gameCategoryGroup",
+           className: "GameCategoryGroup",
+           disabled: OE,
+           children: (0, WE.jsx)(Im.e, {
+             options: qm.pb.map((EE => ({
+               value: EE,
+               label: qm.mb[EE]
+             }))),
+             value: lE,
+             onChange: EE => {
+               EE.value !== lE && uE(qm.gb[EE.value][0])
+             }
+           })
+         }), (0, WE.jsx)(Cm.e, {
+ ... (15 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L262` → after: `L1576-L1585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R1576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L1576-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/147.js#L1576-L1585) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/147.js#L262)

```diff
-         game: Rk
+         editor: mE,
+         onClose: XE
+       } = EE;
+       const {
+         t: uE
+       } = (0, UE.F)(), {
+         schematicData: OE,
+         updateSchematicData: pE,
+         publishFormEnabled: DE,
+         formEnabled: qE
```

#### 32. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L264-L267` → after: `L1587-L1749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R1587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L1587-L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/147.js#L1587-L1749) · [Before (L264-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/147.js#L264-L267)

```diff
-       return (0, Yk.jsx)("img", {
-         className: "StudioTableThumbnailImage",
-         src: (0, rk.k)(Rk),
-         alt: ""
+       return (0, WE.jsxs)(WE.Fragment, {
+         children: [(0, WE.jsxs)(cE.b, {
+           icon: "pen-to-square",
+           title: uE("worldBuilder:basicsSection"),
+           disabled: !qE,
+           children: [(0, WE.jsx)(cE.d, {
+             label: uE("general:name"),
+             caption: uE("worldBuilder:schematicNameTagsHint"),
+             children: (0, WE.jsx)(lE.e, {
+               className: "SchematicPageName",
+               defaultValue: OE.name,
+               onValueChange: EE => pE("name", EE),
+               placeholderText: uE("worldBuilder:schematicNamePlaceholder"),
+               maxLength: IE._
+             })
+           }), (0, WE.jsx)(cE.d, {
+ ... (147 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L271` → after: `L1753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R1753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/147.js#L1753) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/147.js#L271)

```diff
-   7922: (kk, Rk, jk) => {
+   8011: (EE, mE, XE) => {
```

#### 34. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L273` → after: `L1755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R1755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/147.js#L1755) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/147.js#L273)

```diff
-       e: () => Tk
+       d: () => eE
```

#### 35. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L275-L276` → after: `L1757-L1758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R1757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L1757-L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/147.js#L1757-L1758) · [Before (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/147.js#L275-L276)

```diff
-     var rk = jk(76),
-       Yk = jk(1383),
+     var uE = XE(86),
+       OE = XE(1392),
```

#### 36. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L278` → after: `L1760-L1768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R1760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L1760-L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/147.js#L1760-L1768) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/147.js#L278)

```diff
-       wk = jk(1413);
+       lE = XE(1530),
+       UE = XE(1897),
+       DE = XE(1991),
+       qE = XE(1865),
+       CE = XE(2001),
+       IE = XE(8013),
+       cE = XE(1859),
+       LE = XE(8029),
+       ME = XE(1412);
```

#### 37. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L282-L286` → after: `L1772-L1774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R1772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L1772-L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/147.js#L1772-L1774) · [Before (L282-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/147.js#L282-L286)

```diff
-         columns: Rk,
-         rows: jk,
-         getRowKey: Yk,
-         renderRow: Tk,
-         className: ck
+         editor: mE,
+         className: XE,
+         publishRefusal: OE = null
```

#### 38. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L288-L294` → after: `L1776-L1809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R1776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L1776-L1809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/147.js#L1776-L1809) · [Before (L288-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/147.js#L288-L294)

```diff
-       return (0, wk.jsxs)("table", {
-         className: Qk()("Table", ck),
-         children: [(0, wk.jsx)("thead", {
-           children: (0, wk.jsx)("tr", {
-             children: Rk.map((kk => (0, wk.jsx)("th", {
-               children: kk.header
-             }, kk.key)))
+       const {
+         t: eE
+       } = (0, lE.F)(), {
+         schematicData: AE,
+         formEnabled: PE,
+         publishFormEnabled: oE,
+         publishSuspendedUntil: JE
+       } = mE, TE = !PE || !oE, yE = (0, LE.h)(), [bE, HE] = (0, uE.useState)(!1), hE = () => {
+         HE(!1)
+       };
+       return (0, ME.jsxs)("div", {
+         className: pE()("PublishButtonContainer", XE),
+         children: [mE.canEditSourceWorld && (0, ME.jsxs)(DE.f, {
+           onClick: mE.editSourceWorld,
+           disabled: !PE,
+           children: [(0, ME.jsx)(UE.d, {
+ ... (18 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L296-L299` → after: `L1811-L1846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R1811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L1811-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/147.js#L1811-L1846) · [Before (L296-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/147.js#L296-L299)

```diff
-         }), (0, wk.jsx)("tbody", {
-           children: jk.map(((kk, Rk) => (0, wk.jsx)(rk.Fragment, {
-             children: Tk(kk, Rk)
-           }, Yk(kk))))
+         }), !0 === AE.gamePublished && (0, ME.jsxs)(ME.Fragment, {
+           children: [(0, ME.jsx)(qE.g, {
+             tooltipInner: (0, ME.jsx)("div", {
+               className: "PublishButtonTooltip",
+               children: eE("worldBuilder:unpublishAsGameDescription")
+             }),
+             children: (0, ME.jsxs)(DE.P, {
+               onClick: mE.unpublishSchematic,
+               disabled: TE,
+               children: [(0, ME.jsx)(UE.d, {
+                 name: "rocket-launch"
+               }), " ", eE("worldBuilder:unpublishAsGame"), " ", (0, ME.jsx)(UE.d, {
+                 name: "info-circle"
+               })]
+             })
+           }), (0, ME.jsxs)(DE.f, {
+ ... (20 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L304` → after: `L1851-L2145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R1851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L1851-L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/147.js#L1851-L2145) · [Before (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/147.js#L304)

```diff
-   7911: () => {}
+   8074: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => lE,
+       h: () => pE
+     });
+     var uE = XE(1547),
+       OE = XE(2032);
+     async function pE(EE, mE) {
+       try {
+         return await OE.b.getGame(EE, mE, !0)
+       } catch (XE) {
+         if ((0, OE.c)(XE)) throw XE;
+         return console.error("Failed to get game, asking again", XE), await OE.b.getGame(EE, mE, !0)
+       }
+     }
+     async function lE(EE) {
+ ... (279 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/148.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/148.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162)

#### 1. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L4` → after: `L4-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L4-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/148.js#L4-L167) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/148.js#L4)

```diff
-   7920: (kk, Rk, jk) => {
+   38320: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => DE
+     });
+     var uE = XE(1392),
+       OE = XE.n(uE),
+       pE = XE(86),
+       lE = XE(7071),
+       UE = XE(1412);
+ 
+     function DE(EE) {
+       let {
+         locked: mE,
+         children: XE
+       } = EE;
+       const uE = (0, pE.useRef)(null),
+ ... (148 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L8` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/148.js#L171) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/148.js#L8)

```diff
-     var rk = jk(1383),
+     var uE = XE(1392),
```

#### 3. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L10-L42` → after: `L173-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L173-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/148.js#L173-L204) · [Before (L10-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/148.js#L10-L42)

```diff
-       Qk = jk(1867),
-       wk = jk(1982),
-       Tk = jk(5161),
-       ck = jk(835),
-       yk = jk(5114),
-       Uk = jk(6556),
-       Ak = jk(1413);
- 
-     function Ck(kk) {
-       let {
-         game: Rk
-       } = kk;
-       const jk = (0, ck.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         rk = (0, yk.g)(Rk, jk),
-         Ck = (0, Tk.f)(rk),
-         Ek = void 0 !== Ck.blurhash;
- ... (17 more removed lines; see GitHub link above)
+       pE = XE(7094),
+       lE = XE(1530),
+       UE = XE(1607),
+       DE = XE(1412);
+     const qE = [...pE.g, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
+ 
+     function CE(EE) {
+       const {
+         disabled: mE,
+         hideWrapper: XE
+       } = EE, {
+         t: uE
+       } = (0, lE.F)(), OE = (EE.advancedMode ? qE.map((mE => [mE, EE.callbacks[mE]])) : pE.g.map((mE => [mE, EE.callbacks[mE]]))).map((EE => {
+         let [XE, uE] = EE;
+         return (0, DE.jsx)(IE, {
+           plugin: XE,
+ ... (16 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L46-L252` → after: `L208-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L208-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/148.js#L208-L231) · [Before (L46-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/148.js#L46-L252)

```diff
-   },
-   9617: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       default: () => vk
-     });
-     jk(7911);
-     var rk = jk(76),
-       Yk = jk(1383),
-       Qk = jk.n(Yk),
-       wk = jk(460),
-       Tk = jk(1356),
-       ck = jk(446),
-       yk = jk(1348),
-       Uk = jk(1528),
-       Ak = jk(2015),
-       Ck = jk(6570),
- ... (191 more removed lines; see GitHub link above)
+ 
+     function IE(EE) {
+       let {
+         plugin: mE,
+         callbacks: {
+           isEnabled: XE,
+           kR: uE
+         },
+         disabled: pE
+       } = EE;
+       const {
+         t: qE
+       } = (0, lE.F)(), CE = XE();
+       return (0, DE.jsxs)(UE.e, {
+         level: 2,
+         className: OE()("PluginCard", {
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L254-L257` → after: `L233-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L233-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/148.js#L233-L236) · [Before (L254-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/148.js#L254-L257)

```diff
-           className: "StudioPageHeader",
-           children: (0, ak.jsx)("h1", {
-             className: "StudioPageTitle",
-             children: jk("studio:leaderboard")
+           className: "PluginCardIcon",
+           children: (0, DE.jsx)("img", {
+             src: `/textures/games/classic/customGames/${mE}.png`,
+             alt: mE
```

#### 6. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L260-L264` → after: `L239-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L239-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/148.js#L239-L242) · [Before (L260-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/148.js#L260-L264)

```diff
-           className: "StudioLeaderboardBanner",
-           children: [!Mk && (0, ak.jsx)("div", {
-             children: jk("studio:leaderboardBanner")
-           }), Mk && (0, ak.jsx)("div", {
-             children: jk("studio:leaderboardDormantBanner")
+           className: "PluginCardBody",
+           children: [(0, DE.jsx)("div", {
+             className: "PluginCardTitle",
+             children: qE(cE[mE])
```

#### 7. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L266-L268` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/148.js#L244-L245) · [Before (L266-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/148.js#L266-L268)

```diff
-             children: jk("studio:leaderboardMetricsBanner", {
-               days: tk
-             })
+             className: "PluginCardDescription",
+             children: qE(LE[mE])
```

#### 8. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L270-L393` → after: `L247-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L247-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/148.js#L247-L249) · [Before (L270-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/148.js#L270-L393)

```diff
-         }), Wk && (0, ak.jsx)("div", {
-           className: "StudioLeaderboardScopes",
-           children: pk.map((kk => (0, ak.jsx)(Dk._, {
-             active: ik === kk.scope,
-             onClick: () => {
-               ek({
-                 scope: kk.scope,
-                 category: sk,
-                 page: 1
-               })
-             },
-             children: jk(kk.title)
-           }, kk.scope)))
-         }), (0, ak.jsxs)("div", {
-           className: "StudioLeaderboardCategories",
-           children: [(0, ak.jsx)(Dk._, {
- ... (108 more removed lines; see GitHub link above)
+         }), (0, DE.jsx)("span", {
+           className: "PluginCardToggleLabel",
+           children: qE(CE ? "general:on" : "general:off")
```

#### 9. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L398` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/148.js#L272) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/148.js#L398)

```diff
-   7931: (kk, Rk, jk) => {
+   38315: (EE, mE, XE) => {
```

#### 10. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L400-L435` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/148.js#L274) · [Before (L400-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/148.js#L400-L435)

```diff
-       e: () => wk,
-       i: () => Qk
-     });
-     var rk = jk(2061),
-       Yk = jk(1413);
- 
-     function Qk(kk) {
-       let {
-         thumbnail: Rk,
-         name: jk
-       } = kk;
-       return (0, Yk.jsxs)("div", {
-         className: "StudioTableGameCell",
-         children: [(0, Yk.jsx)("div", {
-           className: "StudioTableThumbnail",
-           children: Rk
- ... (20 more removed lines; see GitHub link above)
+       c: () => CE,
```

#### 11. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L438-L441` → after: `L277-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L277-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/148.js#L277-L360) · [Before (L438-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/148.js#L438-L441)

```diff
-     const rk = {
-       1: jk(9426),
-       2: jk(9435),
-       3: jk(9442)
+     var uE = XE(1607),
+       OE = (XE(86), XE(1392)),
+       pE = XE.n(OE),
+       lE = XE(7094),
+       UE = XE(452),
+       DE = XE(1530),
+       qE = XE(1412);
+ 
+     function CE(EE) {
+       let {
+         value: mE,
+         onChange: XE,
+         showAll: OE,
+         disabled: CE = !1
+       } = EE;
+       const {
+ ... (68 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L444-L486` → after: `L363-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L363-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/148.js#L363-L364) · [Before (L444-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/148.js#L444-L486)

```diff
-   7922: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => Tk
-     });
-     var rk = jk(76),
-       Yk = jk(1383),
-       Qk = jk.n(Yk),
-       wk = jk(1413);
- 
-     function Tk(kk) {
-       let {
-         columns: Rk,
-         rows: jk,
-         getRowKey: Yk,
-         renderRow: Tk,
-         className: ck
- ... (27 more removed lines; see GitHub link above)
+   8005: () => {},
+   38304: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/149.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/149.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353)

#### 1. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L4-L541` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L4) · [Before (L4-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L4-L541)

```diff
-   8001: (kk, Rk, jk) => {
-     var rk = jk(8010);
- 
-     function Yk() {}
- 
-     function Qk() {}
-     Qk.resetWarningCache = Yk, kk.exports = function() {
-       function kk(kk, Rk, jk, Yk, Qk, wk) {
-         if (wk !== rk) {
-           var Tk = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw Tk.name = "Invariant Violation", Tk
-         }
-       }
- 
-       function Rk() {
-         return kk
- ... (522 more removed lines; see GitHub link above)
+   38320: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L543` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L6) · [Before (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L543)

```diff
-       d: () => ck
+       c: () => DE
```

#### 3. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L545` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L8) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L545)

```diff
-     var rk = jk(1383),
+     var uE = XE(1392),
```

#### 4. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L547-L549` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L10-L12) · [Before (L547-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L547-L549)

```diff
-       Qk = jk(76),
-       wk = jk(7047),
-       Tk = jk(1413);
+       pE = XE(86),
+       lE = XE(7071),
+       UE = XE(1412);
```

#### 5. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L569-L572` → after: `L32-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L32-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L32-L34) · [Before (L569-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L569-L572)

```diff
-   38551: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => Ck,
-       e: () => Gk
+   41630: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       showFirstWorldSetupPopup: () => PE
```

#### 6. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L574-L619` → after: `L36-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L36-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L36-L50) · [Before (L574-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L574-L619)

```diff
-     var rk = jk(76),
-       Yk = jk(1828),
-       Qk = jk(1528),
-       wk = jk(1982),
-       Tk = jk(6534),
-       ck = jk(7947),
-       yk = jk(1606),
-       Uk = jk(1642),
-       Ak = jk(1413);
- 
-     function Ck(kk) {
-       let {
-         loading: Rk,
-         schematics: jk,
-         onSchematicPicked: rk,
-         selectedSchematicIdList: Yk = [],
- ... (30 more removed lines; see GitHub link above)
+     XE(8005), XE(38304);
+     var uE = XE(7094),
+       OE = XE(86),
+       pE = XE(3071),
+       lE = XE(1530),
+       UE = XE(1850),
+       DE = XE(38320),
+       qE = XE(1897),
+       CE = XE(8009),
+       IE = XE(1991),
+       cE = XE(1640),
+       LE = XE(2978),
+       ME = XE(38315),
+       eE = XE(7091),
+       AE = XE(1412);
```

#### 7. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L622-L673` → after: `L53-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L53-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L53-L57) · [Before (L622-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L622-L673)

```diff
-       let {
-         ownedSchematics: Rk,
-         currentWorldSchematicId: jk,
-         onClose: Yk
-       } = kk;
-       const {
-         t: wk
-       } = (0, Qk.D)(), [Tk, Ek] = (0, rk.useState)(null);
-       return (0, Ak.jsxs)("div", {
-         className: "SchematicListWindow",
-         children: [null === Tk && (0, Ak.jsxs)(Ak.Fragment, {
-           children: [(0, Ak.jsx)(Uk.c, {
-             role: "heading",
-             "aria-level": 1,
-             children: wk("worldBuilder:schematicList")
-           }), (0, Ak.jsxs)("div", {
- ... (36 more removed lines; see GitHub link above)
+       const mE = {
+         requested: !1,
+         closed: !1,
+         requestClose: () => {}
+       };
```

#### 8. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L676-L678` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L60-L62) · [Before (L676-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L676-L678)

```diff
-           ownedSchematics: Rk,
-           currentWorldSchematicId: jk,
-           onClose: kk
+           flow: mE,
+           close: XE,
+           ...EE
```

#### 9. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L680-L725` → after: `L64-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L64-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L64-L74) · [Before (L680-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L680-L725)

```diff
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: rk,
-         unlockPointerKey: "schematicListPopup"
-       })
-     }
-   },
-   7920: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => Ck
-     });
-     var rk = jk(1383),
-       Yk = jk.n(rk),
-       Qk = jk(1867),
-       wk = jk(1982),
-       Tk = jk(5161),
-       ck = jk(835),
- ... (30 more removed lines; see GitHub link above)
+         middleScreenPopupClassName: "CreateCustomLobbyPopup",
+         ignoreBackgroundPress: !0,
+         onExitButton: () => {
+           mE.requestClose("x")
+         },
+         dismiss: () => {
+           mE.requestClose("back")
+         },
+         onClose: () => {
+           mE.closed = !0, mE.requested || (0, eE.n)("none")
+         }
```

#### 10. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L749-L753` → after: `L80-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L80-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L80-L85) · [Before (L749-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L749-L753)

```diff
-         folderName: Rk,
-         onTexturePackUpdated: Yk,
-         disabled: Dk = !1,
-         maxFileSizeMb: bk,
-         packOwner: Bk
+         flow: mE,
+         close: XE,
+         onCreating: UE,
+         onCreated: PE,
+         onFailedClosed: oE,
+         join: JE
```

#### 11. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L757-L768` → after: `L89-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L89-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L89-L106) · [Before (L757-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L757-L768)

```diff
-       } = (0, ck.D)(), [dk, lk] = (0, rk.useState)(!1), [Sk, qk] = (0, rk.useState)(null), [nk, Kk] = (0, rk.useState)(null), ak = (0, rk.useRef)(null);
-       async function pk(kk) {
-         lk(!0);
-         try {
-           const Rk = await (0, yk.q)(kk);
-           if ("customGame" === Bk && (0, Uk.i)(Rk)) return void qk(Ik(Uk.d));
-           if (void 0 !== bk) {
-             const kk = JSON.stringify(Rk).length / 1048576;
-             if (kk > bk) return void qk(Ik("customTexturePack:packTooBig", {
-               size: kk.toFixed(1),
-               max: bk
-             }))
+       } = (0, lE.F)(), [yE, bE] = (0, OE.useState)(uE.n), [HE, hE] = (0, OE.useState)(!1), [jE, zE] = (0, OE.useState)(!1), [QE, SE] = (0, OE.useState)(""), iE = (0, OE.useRef)(performance.now()), sE = (0, LE.c)();
+       (0, OE.useEffect)((() => {
+         (0, eE.u)()
+       }), []);
+       const RE = () => (performance.now() - iE.current) / 1e3,
+         BE = EE => ({
+           isEnabled: () => yE.plugins[EE],
+           kR: mE => {
+             (0, eE.p)({
+               plugin: EE,
+               enabled: mE
+             }), bE({
+               ...yE,
+               plugins: {
+                 ...yE.plugins,
+                 [EE]: mE
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L770-L793` → after: `L108-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L108-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L108-L122) · [Before (L770-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L770-L793)

```diff
-           qk(null), Kk(null), Yk(Rk), ak.current = Rk,
-             function(kk, Rk) {
-               const rk = kk.modelOverrides;
-               rk && jk.e(309).then((() => jk(39368))).then((jk => {
-                 let {
-                   packDisplayName: Yk,
-                   refusedPackModels: Qk,
-                   packModelSummary: wk
-                 } = jk;
-                 const Tk = Yk(kk.metaData);
-                 Rk(wk(Tk, Qk(Tk, rk, !1)))
-               })).catch((kk => {
-                 console.error("Checking the texture pack's models failed:", kk)
-               }))
-             }(Rk, (kk => {
-               ak.current === Rk && Kk(kk)
- ... (8 more removed lines; see GitHub link above)
+         }),
+         fE = EE => {
+           (0, eE.j)(EE, RE()), mE.requested = !0, zE(!0), UE(!0), SE(""), (0, eE.q)(yE), pE.e.createPersonalWorld(yE).then((EE => {
+             UE(!1);
+             const uE = PE(EE);
+             !mE.closed && sE.current ? (XE(), JE(EE)) : uE || (0, eE.n)("II")
+           }), (EE => {
+             if (console.error("Failed to create personal world:", EE), UE(!1), mE.requested = !1, mE.closed || !sE.current) return (0, eE.n)("none"), void oE(EE);
+             SE(EE.message), zE(!1)
+           }))
+         };
+       (0, OE.useLayoutEffect)((() => {
+         mE.requestClose = EE => {
+           if (mE.requested || QE) return (0, eE.j)(EE, RE()), void XE();
+           fE(EE)
```

#### 13. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L795-L807` → after: `L124-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L124-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L124-L125) · [Before (L795-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L795-L807)

```diff
-       }
-       const {
-         getRootProps: zk,
-         getInputProps: Fk,
-         isDragActive: Hk,
-         open: Zk
-       } = (0, wk.e)({
-         onDrop: pk,
-         noClick: !0,
-         noKeyboard: !0,
-         useFsAccessApi: !1,
-         disabled: Dk
-       });
+       }));
+       const KE = (0, eE.h)(yE, TE);
```

#### 14. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L809-L823` → after: `L127-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L127-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L127-L129) · [Before (L809-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L809-L823)

```diff
-         className: "CustomTexturePackContainer",
-         children: [(0, Lk.jsxs)("div", {
-           className: "CustomTextureWarning",
-           children: [Ik("settingsMenu:customTextureWarning"), ".", (0, Lk.jsx)("br", {}), Ik("settingsMenu:viewDocumentation"), ":", " ", (0, Lk.jsx)("a", {
-             href: "https://github.com/Bloxdy/texturePacks",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "github.com/Bloxdy/texturePacks"
-           })]
-         }), Sk && (0, Lk.jsxs)("div", {
-           className: "CustomTextureError",
-           children: [Ik("general:error"), ": ", Sk]
-         }), nk && (0, Lk.jsx)("div", {
-           className: "CustomTextureError",
-           children: nk
+         className: "CreateCustomLobby FirstWorldSetup",
+         children: [(0, AE.jsx)(cE.b, {
+           children: TE("homePage:myWorld")
```

#### 15. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L825-L834` → after: `L131-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L131-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L131-L142) · [Before (L825-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L825-L834)

```diff
-           ...zk({
-             className: Qk()("CustomTextureFolderUpload", {
-               ActiveDrag: Hk,
-               Disabled: Dk
-             })
-           }),
-           children: [(0, Lk.jsx)("input", {
-             ...Fk({
-               webkitdirectory: "true"
-             })
+           className: "FirstWorldSetupLead",
+           children: [(0, AE.jsx)("div", {
+             className: "FirstWorldSetupSummary",
+             children: KE
+           }), (0, AE.jsx)(IE.o, {
+             className: "FirstWorldSetupPlay",
+             padDefaultFocus: !0,
+             loading: jE,
+             onClick: () => {
+               fE("play")
+             },
+             children: TE("general:play")
```

#### 16. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L836-L858` → after: `L144-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L144-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L144-L149) · [Before (L836-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L836-L858)

```diff
-             className: "CustomTextureFolderUploadLoading",
-             children: (0, Lk.jsx)(Tk.c, {})
-           }), !dk && !Hk && Rk && (0, Lk.jsxs)(Lk.Fragment, {
-             children: [(0, Lk.jsx)("div", {
-               className: "CustomTextureFolderUploadIcon Active",
-               children: (0, Lk.jsx)(Ak.e, {
-                 name: "folder-image"
-               })
-             }), (0, Lk.jsx)("div", {
-               className: "CustomTextureFolderUploadInstructions Active",
-               children: Rk
-             })]
-           }), !dk && (Hk || !Rk) && (0, Lk.jsxs)(Lk.Fragment, {
-             children: [(0, Lk.jsx)("div", {
-               className: "CustomTextureFolderUploadIcon",
-               children: (0, Lk.jsx)(Ak.e, {
- ... (7 more removed lines; see GitHub link above)
+             className: "CreateCustomLobbyError AnimFadeInScaleUp",
+             children: QE
+           }), (0, AE.jsxs)("button", {
+             type: "button",
+             className: "FirstWorldSetupCustomise",
+             "aria-expanded": HE,
```

#### 17. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L860-L863` → after: `L151-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L151-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L151-L156) · [Before (L860-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L860-L863)

```diff
-             openFolderPicker: Zk,
-             onFiles: kk => {
-               pk(kk)
-             }
+             onClick: () => {
+               HE || (0, eE.m)(), hE(!HE)
+             },
+             children: [TE("general:customize"), (0, AE.jsx)(qE.d, {
+               name: HE ? "caret-up" : "caret-down"
+             })]
```

#### 18. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L869` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L201) · [Before (L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L869)

```diff
-   8048: (kk, Rk, jk) => {
+   8009: (EE, mE, XE) => {
```

#### 19. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L871-L872` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L203) · [Before (L871-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L871-L872)

```diff
-       c: () => Uk,
-       e: () => yk
+       b: () => CE
```

#### 20. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L874-L883` → after: `L205-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L205-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L205-L211) · [Before (L874-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L874-L883)

```diff
-     var rk = jk(76),
-       Yk = jk(1970),
-       Qk = jk(1528),
-       wk = jk(117),
-       Tk = jk(6111),
-       ck = jk(1413);
- 
-     function yk() {
-       return !(0, wk.isMobile)()
-     }
+     var uE = XE(1392),
+       OE = XE.n(uE),
+       pE = XE(7094),
+       lE = XE(1530),
+       UE = XE(1607),
+       DE = XE(1412);
+     const qE = [...pE.g, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
```

#### 21. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L893-L915` → after: `L219-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L219-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L219-L238) · [Before (L893-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L893-L915)

```diff
-       } = (0, Qk.D)(), Ak = (0, rk.useRef)(null);
-       return (0, ck.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, ck.jsx)("input", {
-           ref: Ak,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
-           onChange: function(kk) {
-             const Rk = Array.from(kk.target.files);
-             kk.target.value = "", wk(Rk)
-           }
-         }), yk() && (0, ck.jsx)(Yk.d, {
-           disabled: Rk,
-           onClick: jk,
- ... (7 more removed lines; see GitHub link above)
+       } = (0, lE.F)(), OE = (EE.advancedMode ? qE.map((mE => [mE, EE.callbacks[mE]])) : pE.g.map((mE => [mE, EE.callbacks[mE]]))).map((EE => {
+         let [XE, uE] = EE;
+         return (0, DE.jsx)(IE, {
+           plugin: XE,
+           callbacks: uE,
+           disabled: mE
+         }, XE)
+       }));
+       return XE ? (0, DE.jsx)("div", {
+         className: "PluginsGrid",
+         children: OE
+       }) : (0, DE.jsxs)("div", {
+         className: "BloxdForm",
+         children: [(0, DE.jsx)("div", {
+           className: "SectionTitle",
+           children: uE("worldBuilder:pluginsSection")
+ ... (4 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L992-L995` → after: `L245-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L245-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L245-L250) · [Before (L992-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L992-L995)

```diff
-         id: Rk,
-         isSelected: jk,
-         setSelected: wk,
-         disabled: Uk = !1
+         plugin: mE,
+         callbacks: {
+           isEnabled: XE,
+           kR: uE
+         },
+         disabled: pE
```

#### 23. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L997-L1006` → after: `L252-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L252-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L252-L260) · [Before (L997-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L997-L1006)

```diff
-       const [Ak, Ck] = (0, Qk.useState)(!0), [Ek, Lk] = (0, Qk.useState)(""), [Dk, bk] = (0, Qk.useState)(""), [Bk, Ik] = (0, Qk.useState)(""), dk = (0, Qk.useRef)({});
-       return (0, Qk.useEffect)((() => {
-         (0, rk.n)(Rk).then((kk => {
-           var Rk;
-           kk && (dk.current = kk, Ck(!1), Lk(dk.current.metaData.name), bk(dk.current.metaData.author), Ik(null !== (Rk = dk.current.metaData.previewImage) && void 0 !== Rk ? Rk : ""))
-         })).catch((kk => {
-           console.warn(`Failed to fetch texture pack ${Rk}`, kk)
-         }))
-       }), [Rk]), (0, Gk.jsxs)(ck.b, {
-         level: 3,
+       const {
+         t: qE
+       } = (0, lE.F)(), CE = XE();
+       return (0, DE.jsxs)(UE.e, {
+         level: 2,
+         className: OE()("PluginCard", {
+           PluginCardEnabled: CE,
+           PluginCardDisabledForm: pE
+         }),
```

#### 24. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1015` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L264) · [Before (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L1015)

```diff
-           Ak || Uk || wk(dk.current)
+           pE || uE(!CE)
```

#### 25. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1018-L1030` → after: `L267-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L267-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L267-L283) · [Before (L1018-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L1018-L1030)

```diff
-           className: "TexturePackBg",
-           style: {
-             backgroundImage: Bk ? `url(${Bk})` : void 0
-           }
-         }), Ak && (0, Gk.jsx)("div", {
-           className: "TexturePackName",
-           children: (0, Gk.jsx)(yk.c, {})
-         }), !Ak && Ek && (0, Gk.jsx)("div", {
-           className: "TexturePackName",
-           children: Ek
-         }), !Ak && Dk && (0, Gk.jsx)("div", {
-           className: "TexturePackAuthor",
-           children: Dk
+           className: "PluginCardIcon",
+           children: (0, DE.jsx)("img", {
+             src: `/textures/games/classic/customGames/${mE}.png`,
+             alt: mE
+           })
+         }), (0, DE.jsxs)("div", {
+           className: "PluginCardBody",
+           children: [(0, DE.jsx)("div", {
+             className: "PluginCardTitle",
+             children: qE(cE[mE])
+           }), (0, DE.jsx)("div", {
+             className: "PluginCardDescription",
+             children: qE(LE[mE])
+           })]
+         }), (0, DE.jsx)("span", {
+           className: "PluginCardToggleLabel",
+ ... (1 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1034-L1086` → after: `L287-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L287-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L287-L303) · [Before (L1034-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L1034-L1086)

```diff
-   },
-   8041: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => Tk,
-       h: () => wk,
-       k: () => Qk
-     });
-     var rk = jk(5754);
-     const Yk = [kk => kk.strict ? "strict" : "nonStrict", kk => kk.program];
- 
-     function Qk(kk, Rk) {
-       let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const rk = {};
-       for (const Yk in jk) rk[Yk] = `\0${Yk}\0`;
-       return kk(Rk, rk).replace(/\0(\w+)\0/g, ((kk, Rk) => jk[Rk]))
-     }
- ... (37 more removed lines; see GitHub link above)
+     const cE = {
+         fallDamage: "classic:enableFallDamage",
+         tpRequests: "classic:enableTpRequests",
+         spawnProtection: "classic:enableSpawnProtection",
+         spawnReset: "classic:enableSpawnReset",
+         smpMarketplace: "classic:enableSmpMarketplace",
+         survivalGuns: "classic:enableSurvivalGuns",
+         dayNight: "classic:enableDayNight"
+       },
+       LE = {
+         fallDamage: "classic:enableFallDamageDescription",
+         tpRequests: "classic:enableTpRequestsDescription",
+         spawnProtection: "classic:enableSpawnProtectionDescription",
+         spawnReset: "classic:enableSpawnResetDescription",
+         smpMarketplace: "classic:enableSmpMarketplaceDescription",
+         survivalGuns: "classic:enableSurvivalGunsDescription",
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1091` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L306) · [Before (L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L1091)

```diff
-   38556: (kk, Rk, jk) => {
+   38315: (EE, mE, XE) => {
```

#### 28. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1094` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L309) · [Before (L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L1094)

```diff
-       f: () => Ak
+       e: () => IE
```

#### 29. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1096-L1097` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L311-L312) · [Before (L1096-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L1096-L1097)

```diff
-     var rk = jk(1606),
-       Yk = (jk(76), jk(1383)),
+     var uE = XE(1607),
+       OE = (XE(86), XE(1392)),
```

#### 30. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1100-L1102` → after: `L315-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L315-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L315-L317) · [Before (L1100-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L1100-L1102)

```diff
-       Tk = jk(460),
-       ck = jk(1528),
-       yk = jk(1413);
+       UE = XE(452),
+       DE = XE(1530),
+       qE = XE(1412);
```

#### 31. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1113` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L328) · [Before (L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L1113)

```diff
-       } = (0, ck.D)();
+       } = (0, DE.F)();
```

#### 32. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1121` → after: `L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L336) · [Before (L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L1121)

```diff
-         }), (0, yk.jsx)(rk.b, {
+         }), (0, qE.jsx)(uE.e, {
```

#### 33. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1124` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L339) · [Before (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L1124)

```diff
-           children: wk.K.map((kk => Yk || (0, wk.B)(kk) ? (0, yk.jsx)("button", {
+           children: lE.A.map((EE => OE || (0, lE.r)(EE) ? (0, qE.jsx)("button", {
```

#### 34. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1134` → after: `L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L349) · [Before (L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L1134)

```diff
-               "--background-image": `url(${Tk.A[kk]})`
+               "--background-image": `url(${UE.B[EE]})`
```

#### 35. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1136` → after: `L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L351) · [Before (L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L1136)

```diff
-             children: Tk.x[kk]
+             children: UE.y[EE]
```

#### 36. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1153` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L368) · [Before (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L1153)

```diff
-       } = (0, ck.D)();
+       } = (0, DE.F)();
```

#### 37. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1161` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L376) · [Before (L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L1161)

```diff
-         }), (0, yk.jsx)(rk.b, {
+         }), (0, qE.jsx)(uE.e, {
```

#### 38. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1164` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L379) · [Before (L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L1164)

```diff
-           children: Rk.map((kk => Uk || (0, wk.C)(kk) ? (0, yk.jsx)("button", {
+           children: mE.map((EE => CE || (0, lE.u)(EE) ? (0, qE.jsx)("button", {
```

#### 39. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1174` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L389) · [Before (L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L1174)

```diff
-               "--background-image": `url(${Tk.p[kk]})`
+               "--background-image": `url(${UE.m[EE]})`
```

#### 40. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1176` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L391) · [Before (L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L1176)

```diff
-             children: Tk.m[kk]
+             children: UE.k[EE]
```

#### 41. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1182-L1237` → after: `L397-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/149.js#L397-L398) · [Before (L1182-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/149.js#L1182-L1237)

```diff
-   8059: (kk, Rk, jk) => {
-     function rk(kk, Rk) {
-       return wk(kk, Rk)
-     }
- 
-     function Yk(kk, Rk) {
-       return wk(Qk(kk), Qk(Rk))
-     }
- 
-     function Qk(kk) {
-       var Rk, jk, rk, Yk, Qk;
-       return {
-         textureOverrides: null !== (Rk = kk.textureOverrides) && void 0 !== Rk ? Rk : {},
-         modelOverrides: null !== (jk = kk.modelOverrides) && void 0 !== jk ? jk : {},
-         skyBoxes: null !== (rk = kk.skyBoxes) && void 0 !== rk ? rk : {},
-         customCss: null !== (Yk = kk.customCss) && void 0 !== Yk ? Yk : {
- ... (40 more removed lines; see GitHub link above)
+   8005: () => {},
+   38304: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/150.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/150.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166)

#### 1. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L4-L5` → after: `L4-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L4-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/150.js#L4-L25) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/150.js#L4-L5)

```diff
-   8001: (kk, Rk, jk) => {
-     var rk = jk(8010);
+   8065: (EE, mE) => {
+     mE.b = function(EE, mE) {
+       if (EE && mE) {
+         var XE = Array.isArray(mE) ? mE : mE.split(","),
+           uE = EE.name || "",
+           OE = (EE.type || "").toLowerCase(),
+           pE = OE.replace(/\/.*$/, "");
+         return XE.some((function(EE) {
+           var mE = EE.trim().toLowerCase();
+           return "." === mE.charAt(0) ? uE.toLowerCase().endsWith(mE) : mE.endsWith("/*") ? pE === mE.replace(/\/.*$/, "") : OE === mE
+         }))
+       }
+       return !0
+     }
+   },
+   8038: (EE, mE, XE) => {
+ ... (6 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L7` → after: `L27-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L27-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/150.js#L27-L35) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/150.js#L7)

```diff
-     function Yk() {}
+     function lE(EE, mE, XE, uE) {
+       return new(XE || (XE = Promise))((function(OE, pE) {
+         function lE(EE) {
+           try {
+             DE(uE.next(EE))
+           } catch (mE) {
+             pE(mE)
+           }
+         }
```

#### 3. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L9-L14` → after: `L37-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L37-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/150.js#L37-L126) · [Before (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/150.js#L9-L14)

```diff
-     function Qk() {}
-     Qk.resetWarningCache = Yk, kk.exports = function() {
-       function kk(kk, Rk, jk, Yk, Qk, wk) {
-         if (wk !== rk) {
-           var Tk = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw Tk.name = "Invariant Violation", Tk
+         function UE(EE) {
+           try {
+             DE(uE.throw(EE))
+           } catch (mE) {
+             pE(mE)
+           }
+         }
+ 
+         function DE(EE) {
+           var mE;
+           EE.done ? OE(EE.value) : (mE = EE.value, mE instanceof XE ? mE : new XE((function(EE) {
+             EE(mE)
+           }))).then(lE, UE)
+         }
+         DE((uE = uE.apply(EE, mE || [])).next())
+       }))
+ ... (74 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L18` → after: `L132-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L132-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/150.js#L132-L256) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/150.js#L18)

```diff
-       function Rk() {
+     function DE(EE, mE) {
+       var XE = "function" === typeof Symbol && EE[Symbol.iterator];
+       if (!XE) return EE;
+       var uE, OE, pE = XE.call(EE),
+         lE = [];
+       try {
+         for (;
+           (void 0 === mE || mE-- > 0) && !(uE = pE.next()).done;) lE.push(uE.value)
+       } catch (UE) {
+         OE = {
+           error: UE
+         }
+       } finally {
+         try {
+           uE && !uE.done && (XE = pE.return) && XE.call(pE)
+         } finally {
+ ... (109 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L21-L45` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/150.js#L268) · [Before (L21-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/150.js#L21-L45)

```diff
-       kk.isRequired = kk;
-       var jk = {
-         array: kk,
-         bigint: kk,
-         bool: kk,
-         func: kk,
-         number: kk,
-         object: kk,
-         string: kk,
-         symbol: kk,
-         any: kk,
-         arrayOf: Rk,
-         element: kk,
-         elementType: kk,
-         instanceOf: Rk,
-         node: kk,
- ... (9 more removed lines; see GitHub link above)
+       return XE
```

#### 6. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L47-L67` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/150.js#L270) · [Before (L47-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/150.js#L47-L67)

```diff
-   },
-   7994: (kk, Rk, jk) => {
-     kk.exports = jk(8001)()
-   },
-   8010: kk => {
-     kk.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
-   },
-   38551: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => Ck,
-       e: () => Gk
-     });
-     var rk = jk(76),
-       Yk = jk(1828),
-       Qk = jk(1528),
-       wk = jk(1982),
- ... (5 more removed lines; see GitHub link above)
+     var cE = [".DS_Store", "Thumbs.db"];
```

#### 7. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L70-L103` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/150.js#L273) · [Before (L70-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/150.js#L70-L103)

```diff
-       let {
-         loading: Rk,
-         schematics: jk,
-         onSchematicPicked: rk,
-         selectedSchematicIdList: Yk = [],
-         disableAutoExport: ck
-       } = kk;
-       const {
-         t: yk
-       } = (0, Qk.D)();
-       return (0, Ak.jsxs)("div", {
-         className: "SchematicList",
-         children: [Rk && (0, Ak.jsx)(wk.c, {}), !Rk && 0 === jk.length && (0, Ak.jsx)("div", {
-           className: "NoSchematicsText",
-           children: yk("worldBuilder:noSavedSchematic")
-         }), !Rk && jk.map((kk => (0, Ak.jsx)(Tk.e, {
- ... (18 more removed lines; see GitHub link above)
+       return "object" === typeof EE && null !== EE
```

#### 8. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L107-L150` → after: `L277-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/150.js#L277-L279) · [Before (L107-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/150.js#L107-L150)

```diff
-       let {
-         ownedSchematics: Rk,
-         currentWorldSchematicId: jk,
-         onClose: Yk
-       } = kk;
-       const {
-         t: wk
-       } = (0, Qk.D)(), [Tk, Ek] = (0, rk.useState)(null);
-       return (0, Ak.jsxs)("div", {
-         className: "SchematicListWindow",
-         children: [null === Tk && (0, Ak.jsxs)(Ak.Fragment, {
-           children: [(0, Ak.jsx)(Uk.c, {
-             role: "heading",
-             "aria-level": 1,
-             children: wk("worldBuilder:schematicList")
-           }), (0, Ak.jsxs)("div", {
- ... (28 more removed lines; see GitHub link above)
+       return oE(EE.target.files).map((function(EE) {
+         return IE(EE)
+       }))
```

#### 9. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L154-L168` → after: `L283-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L283-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/150.js#L283-L316) · [Before (L154-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/150.js#L154-L168)

```diff
-       let {
-         ownedSchematics: Rk,
-         currentWorldSchematicId: jk,
-         onClose: rk
-       } = kk;
-       Yk.NotificationProvider.showCustomPopup({
-         body: kk => (0, Ak.jsx)(Ek, {
-           ownedSchematics: Rk,
-           currentWorldSchematicId: jk,
-           onClose: kk
-         }),
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: rk,
-         unlockPointerKey: "schematicListPopup"
-       })
+       return lE(this, void 0, void 0, (function() {
+         return UE(this, (function(mE) {
+           switch (mE.label) {
+             case 0:
+               return [4, Promise.all(EE.map((function(EE) {
+                 return EE.getFile()
+               })))];
+             case 1:
+               return [2, mE.sent().map((function(EE) {
+                 return IE(EE)
+               }))]
+           }
+         }))
+       }))
+     }
+ 
+ ... (18 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L186-L211` → after: `L320-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/150.js#L320-L322) · [Before (L186-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/150.js#L186-L211)

```diff
-       let {
-         game: Rk
-       } = kk;
-       const jk = (0, ck.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         rk = (0, yk.g)(Rk, jk),
-         Ck = (0, Tk.f)(rk),
-         Ek = void 0 !== Ck.blurhash;
-       return (0, Ak.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [Ck.isLoading && !Ek && (0, Ak.jsx)(wk.c, {
-           loaderType: "Secondary"
-         }), !Ck.failed && (null !== Ck.src || Ek) && (0, Ak.jsx)("div", {
-           className: Yk()("SchematicImage", Uk.g, {
-             SchematicImageFadeIn: Ck.fadeIn && !Ek
-           }),
-           style: (0, Uk.f)(Ck),
- ... (10 more removed lines; see GitHub link above)
+       return EE.filter((function(EE) {
+         return -1 === cE.indexOf(EE.name)
+       }))
```

#### 11. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L233-L279` → after: `L326-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L326-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/150.js#L326-L329) · [Before (L233-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/150.js#L233-L279)

```diff
-       let {
-         folderName: Rk,
-         onTexturePackUpdated: Yk,
-         disabled: Dk = !1,
-         maxFileSizeMb: bk,
-         packOwner: Bk
-       } = kk;
-       const {
-         t: Ik
-       } = (0, ck.D)(), [dk, lk] = (0, rk.useState)(!1), [Sk, qk] = (0, rk.useState)(null), [nk, Kk] = (0, rk.useState)(null), ak = (0, rk.useRef)(null);
-       async function pk(kk) {
-         lk(!0);
-         try {
-           const Rk = await (0, yk.q)(kk);
-           if ("customGame" === Bk && (0, Uk.i)(Rk)) return void qk(Ik(Uk.d));
-           if (void 0 !== bk) {
- ... (31 more removed lines; see GitHub link above)
+       if (null === EE) return [];
+       for (var mE = [], XE = 0; XE < EE.length; XE++) {
+         var uE = EE[XE];
+         mE.push(uE)
```

#### 12. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L281-L351` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/150.js#L331) · [Before (L281-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/150.js#L281-L351)

```diff
-       const {
-         getRootProps: zk,
-         getInputProps: Fk,
-         isDragActive: Hk,
-         open: Zk
-       } = (0, wk.e)({
-         onDrop: pk,
-         noClick: !0,
-         noKeyboard: !0,
-         useFsAccessApi: !1,
-         disabled: Dk
-       });
-       return (0, Lk.jsxs)("div", {
-         className: "CustomTexturePackContainer",
-         children: [(0, Lk.jsxs)("div", {
-           className: "CustomTextureWarning",
- ... (55 more removed lines; see GitHub link above)
+       return mE
```

#### 13. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L366-L367` → after: `L334-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L334-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/150.js#L334-L337) · [Before (L366-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/150.js#L366-L367)

```diff
-     function yk() {
-       return !(0, wk.isMobile)()
+     function JE(EE) {
+       if ("function" !== typeof EE.webkitGetAsEntry) return yE(EE);
+       var mE = EE.webkitGetAsEntry();
+       return mE && mE.isDirectory ? HE(mE) : yE(EE)
```

#### 14. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L371-L402` → after: `L341-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L341-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/150.js#L341-L343) · [Before (L371-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/150.js#L371-L402)

```diff
-       let {
-         disabled: Rk,
-         openFolderPicker: jk,
-         onFiles: wk
-       } = kk;
-       const {
-         t: Uk
-       } = (0, Qk.D)(), Ak = (0, rk.useRef)(null);
-       return (0, ck.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, ck.jsx)("input", {
-           ref: Ak,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
- ... (16 more removed lines; see GitHub link above)
+       return EE.reduce((function(EE, mE) {
+         return qE(qE([], DE(EE), !1), DE(Array.isArray(mE) ? TE(mE) : [mE]), !1)
+       }), [])
```

#### 15. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L427-L472` → after: `L346-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L346-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/150.js#L346-L350) · [Before (L427-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/150.js#L427-L472)

```diff
-       function jk(kk) {
-         Uk.c.setFromJson(kk, "player");
-         const jk = Uk.c.saveTexturePack(),
-           rk = Uk.c.toJson();
-         jk.then((kk => {
-           kk && (0, Ek.d)(rk)
-         })), Rk()
-       }
-       async function wk(kk) {
-         if (Uk.c.getId() !== kk.metaData.id) {
-           if (Uk.c.getId() === Yk.r.CUSTOM && Uk.c.getFromFolderName()) {
-             const kk = Ak.NotificationProvider.showPromptPopup({
-               title: "settingsMenu:loseChangesTitle",
-               subtitle: "settingsMenu:loseChangesSubtitle",
-               confirmText: "general:continue",
-               tone: "destructive",
- ... (30 more removed lines; see GitHub link above)
+     function yE(EE) {
+       var mE = EE.getAsFile();
+       if (!mE) return Promise.reject("".concat(EE, " is not a File"));
+       var XE = IE(mE);
+       return Promise.resolve(XE)
```

#### 16. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L476-L488` → after: `L354-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L354-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/150.js#L354-L356) · [Before (L476-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/150.js#L476-L488)

```diff
-       let {
-         id: Rk,
-         isSelected: jk,
-         setSelected: wk,
-         disabled: Uk = !1
-       } = kk;
-       const [Ak, Ck] = (0, Qk.useState)(!0), [Ek, Lk] = (0, Qk.useState)(""), [Dk, bk] = (0, Qk.useState)(""), [Bk, Ik] = (0, Qk.useState)(""), dk = (0, Qk.useRef)({});
-       return (0, Qk.useEffect)((() => {
-         (0, rk.n)(Rk).then((kk => {
-           var Rk;
-           kk && (dk.current = kk, Ck(!1), Lk(dk.current.metaData.name), bk(dk.current.metaData.author), Ik(null !== (Rk = dk.current.metaData.previewImage) && void 0 !== Rk ? Rk : ""))
-         })).catch((kk => {
-           console.warn(`Failed to fetch texture pack ${Rk}`, kk)
+       return lE(this, void 0, void 0, (function() {
+         return UE(this, (function(mE) {
+           return [2, EE.isDirectory ? HE(EE) : hE(EE)]
```

#### 17. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L490-L517` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/150.js#L358) · [Before (L490-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/150.js#L490-L517)

```diff
-       }), [Rk]), (0, Gk.jsxs)(ck.b, {
-         level: 3,
-         "data-pad-focusable": !0,
-         "aria-disabled": Uk || void 0,
-         className: Tk()("TexturePack", {
-           Selected: jk,
-           Custom: Rk === Yk.r.CUSTOM,
-           Disabled: Uk
-         }),
-         onClick: () => {
-           Ak || Uk || wk(dk.current)
-         },
-         children: [(0, Gk.jsx)("div", {
-           className: "TexturePackBg",
-           style: {
-             backgroundImage: Bk ? `url(${Bk})` : void 0
- ... (12 more removed lines; see GitHub link above)
+       }))
```

#### 18. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L529-L533` → after: `L361-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L361-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/150.js#L361-L394) · [Before (L529-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/150.js#L529-L533)

```diff
-     function Qk(kk, Rk) {
-       let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const rk = {};
-       for (const Yk in jk) rk[Yk] = `\0${Yk}\0`;
-       return kk(Rk, rk).replace(/\0(\w+)\0/g, ((kk, Rk) => jk[Rk]))
+     function HE(EE) {
+       var mE = EE.createReader();
+       return new Promise((function(EE, XE) {
+         var uE = [];
+         ! function OE() {
+           var pE = this;
+           mE.readEntries((function(mE) {
+             return lE(pE, void 0, void 0, (function() {
+               var pE, lE, DE;
+               return UE(this, (function(UE) {
+                 switch (UE.label) {
+                   case 0:
+                     if (mE.length) return [3, 5];
+                     UE.label = 1;
+                   case 1:
+                     return UE.trys.push([1, 3, , 4]), [4, Promise.all(uE)];
+ ... (18 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L537` → after: `L398-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L398-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/150.js#L398-L409) · [Before (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/150.js#L537)

```diff
-       return null === kk.file ? null : kk.line > 0 ? `${kk.file}:${kk.line}` : kk.file
+       return lE(this, void 0, void 0, (function() {
+         return UE(this, (function(mE) {
+           return [2, new Promise((function(mE, XE) {
+             EE.file((function(XE) {
+               var uE = IE(XE, EE.fullPath);
+               mE(uE)
+             }), (function(EE) {
+               XE(EE)
+             }))
+           }))]
+         }))
+       }))
```

#### 20. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L541-L544` → after: `L414-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L414-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/150.js#L414-L420) · [Before (L541-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/150.js#L541-L544)

```diff
-       const Rk = new Map(kk.map((kk => [ck(kk).join("."), kk])));
-       if (0 === Rk.size) return [];
-       const jk = Uk([...Rk.values()]);
-       return 0 === jk[0].length ? [] : jk
+       return function(EE) {
+         if (Array.isArray(EE)) return BE(EE)
+       }(EE) || function(EE) {
+         if ("undefined" !== typeof Symbol && null != EE[Symbol.iterator] || null != EE["@@iterator"]) return Array.from(EE)
+       }(EE) || RE(EE) || function() {
+         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
```

#### 21. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L547-L548` → after: `L423-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L423-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/150.js#L423-L431) · [Before (L547-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/150.js#L547-L548)

```diff
-     function ck(kk) {
-       return Yk.map((Rk => Rk(kk)))
+     function QE(EE, mE) {
+       var XE = Object.keys(EE);
+       if (Object.getOwnPropertySymbols) {
+         var uE = Object.getOwnPropertySymbols(EE);
+         mE && (uE = uE.filter((function(mE) {
+           return Object.getOwnPropertyDescriptor(EE, mE).enumerable
+         }))), XE.push.apply(XE, uE)
+       }
+       return XE
```

#### 22. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L553-L561` → after: `L435-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L435-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/150.js#L435-L441) · [Before (L553-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/150.js#L553-L561)

```diff
-       const Rk = Yk.map((Rk => new Set(kk.map(Rk)))),
-         jk = Rk.reduce(((kk, Rk) => kk * Rk.size), 1),
-         rk = Rk.every(((kk, Rk) => 1 === kk.size || kk.size === yk[Rk]));
-       if (jk === kk.length && rk) return [Yk.filter(((kk, jk) => 1 === Rk[jk].size)).map((Rk => Rk(kk[0])))];
-       let Qk = null;
-       for (let wk = 0; wk < Yk.length; wk++) {
-         if (1 === Rk[wk].size) continue;
-         const jk = Ak(kk, Yk[wk]).flatMap(Uk);
-         (null === Qk || jk.length < Qk.length) && (Qk = jk)
+       for (var mE = 1; mE < arguments.length; mE++) {
+         var XE = null != arguments[mE] ? arguments[mE] : {};
+         mE % 2 ? QE(Object(XE), !0).forEach((function(mE) {
+           iE(EE, mE, XE[mE])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(EE, Object.getOwnPropertyDescriptors(XE)) : QE(Object(XE)).forEach((function(mE) {
+           Object.defineProperty(EE, mE, Object.getOwnPropertyDescriptor(XE, mE))
+         }))
```

#### 23. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L567-L571` → after: `L456-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L456-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/150.js#L456-L485) · [Before (L567-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/150.js#L567-L571)

```diff
-       const jk = new Map;
-       for (const Yk of kk) {
-         var rk;
-         const kk = Rk(Yk);
-         jk.set(kk, [...null !== (rk = jk.get(kk)) && void 0 !== rk ? rk : [], Yk])
+       return function(EE) {
+         if (Array.isArray(EE)) return EE
+       }(EE) || function(EE, mE) {
+         var XE = null == EE ? null : "undefined" !== typeof Symbol && EE[Symbol.iterator] || EE["@@iterator"];
+         if (null == XE) return;
+         var uE, OE, pE = [],
+           lE = !0,
+           UE = !1;
+         try {
+           for (XE = XE.call(EE); !(lE = (uE = XE.next()).done) && (pE.push(uE.value), !mE || pE.length !== mE); lE = !0);
+         } catch (DE) {
+           UE = !0, OE = DE
+         } finally {
+           try {
+             lE || null == XE.return || XE.return()
+           } finally {
+ ... (14 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L575-L596` → after: `L488-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L488-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/150.js#L488-L537) · [Before (L575-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/150.js#L575-L596)

```diff
-   },
-   55683: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       runClientGameMessage: () => fk
-     });
-     var rk = jk(3417),
-       Yk = jk(782),
-       Qk = jk(3454),
-       wk = jk(1802),
-       Tk = jk(38551),
-       ck = jk(7986),
-       yk = jk(1383),
-       Uk = jk.n(yk),
-       Ak = jk(76),
-       Ck = jk(1828),
-       Ek = jk(1970),
- ... (6 more removed lines; see GitHub link above)
+ 
+     function BE(EE, mE) {
+       (null == mE || mE > EE.length) && (mE = EE.length);
+       for (var XE = 0, uE = new Array(mE); XE < mE; XE++) uE[XE] = EE[XE];
+       return uE
+     }
+     var fE = "file-invalid-type",
+       KE = "file-too-large",
+       gE = "file-too-small",
+       WE = "too-many-files",
+       xE = function(EE) {
+         EE = Array.isArray(EE) && 1 === EE.length ? EE[0] : EE;
+         var mE = Array.isArray(EE) ? "one of ".concat(EE.join(", ")) : EE;
+         return {
+           code: fE,
+           message: "File type must be ".concat(mE)
+ ... (34 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L599-L659` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/150.js#L540) · [Before (L599-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/150.js#L599-L659)

```diff
-       let {
-         onFilePicked: Rk
-       } = kk;
-       const {
-         t: jk
-       } = (0, Lk.D)(), [rk, Yk] = (0, Ak.useState)(null), {
-         getRootProps: Qk,
-         getInputProps: wk,
-         isDragActive: Tk
-       } = (0, ck.e)({
-         onDrop: kk => {
-           kk.length > 0 && Yk(kk[0])
-         },
-         useFsAccessApi: !1
-       }), yk = rk && rk.size > 1024 * Gk.gd;
-       return (0, Ik.jsxs)("div", {
- ... (45 more removed lines; see GitHub link above)
+       return void 0 !== EE && null !== EE
```

#### 26. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L663-L708` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/150.js#L544) · [Before (L663-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/150.js#L663-L708)

```diff
-       let {
-         ownedSchematics: Rk,
-         onClose: jk,
-         onChosenPreset: rk,
-         onChosenFile: Yk
-       } = kk;
-       const {
-         t: Qk
-       } = (0, Lk.D)();
-       return (0, Ik.jsxs)(Ik.Fragment, {
-         children: [(0, Ik.jsx)(Bk.c, {
-           role: "heading",
-           "aria-level": 1,
-           children: Qk("worldBuilder:loadSchematic")
-         }), (0, Ik.jsxs)("div", {
-           className: "SchematicPopupBody",
- ... (30 more removed lines; see GitHub link above)
+       return "function" === typeof EE.isPropagationStopped ? EE.isPropagationStopped() : "undefined" !== typeof EE.cancelBubble && EE.cancelBubble
```

#### 27. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L716-L780` → after: `L548-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L548-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/150.js#L548-L550) · [Before (L716-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/150.js#L716-L780)

```diff
-       var Rk;
-       let {
-         ownedSchematics: jk,
-         onClose: rk,
-         onChosenEdit: Yk,
-         onChosenNew: Qk,
-         onChosenDownload: wk
-       } = kk;
-       const {
-         t: ck
-       } = (0, Lk.D)(), [yk, Uk] = (0, Ak.useState)("choose"), [Ck, Gk] = (0, Ak.useState)(null), [Dk, dk] = (0, Ak.useState)(null);
-       return (0, Ik.jsxs)(Ik.Fragment, {
-         children: [(0, Ik.jsx)(Bk.c, {
-           role: "heading",
-           "aria-level": 1,
-           children: ck("worldBuilder:saveSchematic")
- ... (49 more removed lines; see GitHub link above)
+       return EE.dataTransfer ? Array.prototype.some.call(EE.dataTransfer.types, (function(EE) {
+         return "Files" === EE || "application/x-moz-file" === EE
+       })) : !!EE.target && !!EE.target.files
```

#### 28. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L784-L864` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/150.js#L554) · [Before (L784-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/150.js#L784-L864)

```diff
-       let {
-         type: Rk,
-         prepopName: jk,
-         ownedSchematics: rk,
-         onSubmit: Yk,
-         onBack: Qk
-       } = kk;
-       const {
-         t: wk
-       } = (0, Lk.D)(), [Tk, ck] = (0, Ak.useState)(""), [yk, Ck] = (0, Ak.useState)(""), [Gk, Dk] = (0, Ak.useState)(null), [bk, Bk] = (0, Ak.useState)(!0), dk = kk => {
-         var Yk;
-         kk = null !== (Yk = kk) && void 0 !== Yk ? Yk : Tk;
-         const Qk = (0, Kk.yb)(kk, "new" === Rk || "existing" === Rk && kk !== jk);
-         return Qk ? (Dk(wk(Qk.translationKey, Qk.params)), !1) : "new" === Rk && rk.find((Rk => Rk.name === kk)) ? (Dk(wk("worldBuilder:schematicAlreadyExists")), !1) : (Dk(null), !0)
-       };
-       return (0, Ik.jsxs)("div", {
- ... (65 more removed lines; see GitHub link above)
+       EE.preventDefault()
```

#### 29. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L866-L878` → after: `L556-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L556-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/150.js#L556-L563) · [Before (L866-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/150.js#L866-L878)

```diff
-     var zk = jk(2015),
-       Fk = jk(1583),
-       Hk = jk(1463);
-     async function Zk(kk) {
-       var Rk;
-       let jk;
-       try {
-         const Rk = await Hk.userContextManager.getCurrentUserContext();
-         jk = await zk.d.makeSocialApiRequest("/social/get-custom-game-live-counts", Rk, {
-           schematicId: kk
-         })
-       } catch (Qk) {
-         return console.warn("Couldn't count a custom game's players before saving over it", Qk), !0
+ 
+     function rE() {
+       for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
+       return function(EE) {
+         for (var XE = arguments.length, uE = new Array(XE > 1 ? XE - 1 : 0), OE = 1; OE < XE; OE++) uE[OE - 1] = arguments[OE];
+         return mE.some((function(mE) {
+           return !VE(EE) && mE && mE.apply(void 0, [EE].concat(uE)), VE(EE)
+         }))
```

#### 30. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L912-L915` → after: `L568-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L568-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/150.js#L568-L586) · [Before (L912-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/150.js#L912-L915)

```diff
-       tk.gameBridge.send("sendChatMessage", {
-         TT: `//export ${kk}`,
-         channelName: null
-       })
+       return "audio/*" === EE || "video/*" === EE || "image/*" === EE || "text/*" === EE || /\w+\/[-+.\w]+/g.test(EE)
+     }
+ 
+     function dE(EE) {
+       return /^.*\.[\w]+$/.test(EE)
+     }
+     var aE = ["children"],
+       tE = ["open"],
+       Em = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
+       mm = ["refKey", "onChange", "onClick"];
+ 
+     function Xm(EE) {
+       return function(EE) {
+         if (Array.isArray(EE)) return pm(EE)
+       }(EE) || function(EE) {
+         if ("undefined" !== typeof Symbol && null != EE[Symbol.iterator] || null != EE["@@iterator"]) return Array.from(EE)
+ ... (3 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L919-L1053` → after: `L590-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L590-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/150.js#L590-L606) · [Before (L919-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/150.js#L919-L1053)

```diff
-       if ("devDownloadJson" !== kk) ! function(kk, Rk) {
-         const jk = Xk.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, wk.e)().websocketUrl);
-         let ck = !1;
-         const yk = async (kk, Rk) => {
-           if (ck) return;
-           ck = !0;
-           const {
-             gameNameWithVariation: rk,
-             lobbyName: Yk
-           } = (0, wk.e)(), Tk = {
-             gameNameWithVariation: rk,
-             lobbyName: Yk
-           };
-           return await (0, Hk.postJsonWithMetricsCookiesAndJsonResponse)(`${jk}/schematic/${kk}`, Qk.m[kk].toBuffer({
-             ...Tk,
-             ...Rk
- ... (119 more removed lines; see GitHub link above)
+       return function(EE) {
+         if (Array.isArray(EE)) return EE
+       }(EE) || function(EE, mE) {
+         var XE = null == EE ? null : "undefined" !== typeof Symbol && EE[Symbol.iterator] || EE["@@iterator"];
+         if (null == XE) return;
+         var uE, OE, pE = [],
+           lE = !0,
+           UE = !1;
+         try {
+           for (XE = XE.call(EE); !(lE = (uE = XE.next()).done) && (pE.push(uE.value), !mE || pE.length !== mE); lE = !0);
+         } catch (DE) {
+           UE = !0, OE = DE
+         } finally {
+           try {
+             lE || null == XE.return || XE.return()
+           } finally {
+ ... (1 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L1055-L1085` → after: `L608-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L608-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/150.js#L608-L619) · [Before (L1055-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/150.js#L1055-L1085)

```diff
-         });
-         else if ("Plugin|WorldBuilder|ExportWorld" === kk) {
-           var Uk;
-           const kk = null !== (Uk = Rk.schematic) && void 0 !== Uk ? Uk : Rk;
-           (0, Sk.j)({
-             schematic: kk,
-             inSourceWorld: kk.schematicId === Rk.currentWorldSchematicId,
-             presetGameCategory: (0, Jk.k)(),
-             onClose: () => {
-               yk("cancel", {})
-             }
-           })
-         } else if ("Plugin|WorldBuilder|ConfirmGameUpdate" === kk) {
-           var Ak;
-           if (!Array.isArray(Rk) || "string" !== typeof Rk[0] || "string" !== typeof Rk[1]) return;
-           const [kk, jk] = Rk;
- ... (15 more removed lines; see GitHub link above)
+         }
+         return pE
+       }(EE, mE) || Om(EE, mE) || function() {
+         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
+     }
+ 
+     function Om(EE, mE) {
+       if (EE) {
+         if ("string" === typeof EE) return pm(EE, mE);
+         var XE = Object.prototype.toString.call(EE).slice(8, -1);
+         return "Object" === XE && EE.constructor && (XE = EE.constructor.name), "Map" === XE || "Set" === XE ? Array.from(EE) : "Arguments" === XE || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(XE) ? pm(EE, mE) : void 0
```

#### 33. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L1088-L1089` → after: `L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/150.js#L622) · [Before (L1088-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/150.js#L1088-L1089)

```diff
-   },
-   8059: (kk, Rk, jk) => {
+ 
```

#### 34. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L1091` → after: `L624-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L624-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/150.js#L624-L626) · [Before (L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/150.js#L1091)

```diff
-       return wk(kk, Rk)
+       (null == mE || mE > EE.length) && (mE = EE.length);
+       for (var XE = 0, uE = new Array(mE); XE < mE; XE++) uE[XE] = EE[XE];
+       return uE
```

#### 35. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L1095` → after: `L630-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L630-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/150.js#L630-L637) · [Before (L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/150.js#L1095)

```diff
-       return wk(Qk(kk), Qk(Rk))
+       var XE = Object.keys(EE);
+       if (Object.getOwnPropertySymbols) {
+         var uE = Object.getOwnPropertySymbols(EE);
+         mE && (uE = uE.filter((function(mE) {
+           return Object.getOwnPropertyDescriptor(EE, mE).enumerable
+         }))), XE.push.apply(XE, uE)
+       }
+       return XE
```

#### 36. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L1099-L1108` → after: `L641-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L641-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/150.js#L641-L647) · [Before (L1099-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/150.js#L1099-L1108)

```diff
-       var Rk, jk, rk, Yk, Qk;
-       return {
-         textureOverrides: null !== (Rk = kk.textureOverrides) && void 0 !== Rk ? Rk : {},
-         modelOverrides: null !== (jk = kk.modelOverrides) && void 0 !== jk ? jk : {},
-         skyBoxes: null !== (rk = kk.skyBoxes) && void 0 !== rk ? rk : {},
-         customCss: null !== (Yk = kk.customCss) && void 0 !== Yk ? Yk : {
-           fontFaces: [],
-           classStyles: {}
-         },
-         animations: null !== (Qk = kk.animations) && void 0 !== Qk ? Qk : {}
+       for (var mE = 1; mE < arguments.length; mE++) {
+         var XE = null != arguments[mE] ? arguments[mE] : {};
+         mE % 2 ? lm(Object(XE), !0).forEach((function(mE) {
+           Dm(EE, mE, XE[mE])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(EE, Object.getOwnPropertyDescriptors(XE)) : lm(Object(XE)).forEach((function(mE) {
+           Object.defineProperty(EE, mE, Object.getOwnPropertyDescriptor(XE, mE))
+         }))
```

#### 37. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L1112-L1118` → after: `L652-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L652-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/150.js#L652-L658) · [Before (L1112-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/150.js#L1112-L1118)

```diff
-     function wk(kk, Rk) {
-       if (kk === Rk) return !0;
-       if ("object" !== typeof kk || "object" !== typeof Rk || null === kk || null === Rk || Array.isArray(kk) !== Array.isArray(Rk)) return !1;
-       const jk = kk,
-         rk = Rk,
-         Yk = Object.keys(jk);
-       return Yk.length === Object.keys(rk).length && Yk.every((kk => Object.prototype.hasOwnProperty.call(rk, kk) && wk(jk[kk], rk[kk])))
+     function Dm(EE, mE, XE) {
+       return mE in EE ? Object.defineProperty(EE, mE, {
+         value: XE,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : EE[mE] = XE, EE
```

#### 38. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L1134-L1136` → after: `L661-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L661-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/150.js#L661-L672) · [Before (L1134-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/150.js#L1134-L1136)

```diff
-     function wk(kk) {
-       Qk = {
-         pack: kk.metaData.id === rk.e ? null : kk
+     function qm(EE, mE) {
+       if (null == EE) return {};
+       var XE, uE, OE = function(EE, mE) {
+         if (null == EE) return {};
+         var XE, uE, OE = {},
+           pE = Object.keys(EE);
+         for (uE = 0; uE < pE.length; uE++) XE = pE[uE], mE.indexOf(XE) >= 0 || (OE[XE] = EE[XE]);
+         return OE
+       }(EE, mE);
+       if (Object.getOwnPropertySymbols) {
+         var pE = Object.getOwnPropertySymbols(EE);
+         for (uE = 0; uE < pE.length; uE++) XE = pE[uE], mE.indexOf(XE) >= 0 || Object.prototype.propertyIsEnumerable.call(EE, XE) && (OE[XE] = EE[XE])
```

#### 39. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L1140-L1141` → after: `L753-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L753-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/150.js#L753-L1076) · [Before (L1140-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/150.js#L1140-L1141)

```diff
-     function Tk(kk) {
-       return !(null === Qk || !(0, Yk.c)(Qk.pack, kk)) && (Qk = null, !0)
+     function Lm() {
+       var EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+         mE = Um(Um({}, Im), EE),
+         XE = mE.accept,
+         OE = mE.disabled,
+         pE = mE.getFilesFromEvent,
+         lE = mE.maxSize,
+         UE = mE.minSize,
+         DE = mE.multiple,
+         qE = mE.maxFiles,
+         CE = mE.onDragEnter,
+         IE = mE.onDragLeave,
+         cE = mE.onDragOver,
+         LE = mE.onDrop,
+         ME = mE.onDropAccepted,
+         eE = mE.onDropRejected,
+ ... (308 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/151.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/151.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b)

#### 1. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4-L36` → after: `L5-L2558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L5-L2558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/151.js#L5-L2558) · [Before (L4-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/151.js#L4-L36)

```diff
-   9932: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       default: () => sk
-     });
-     var rk = jk(76),
-       Yk = jk(2691),
-       Qk = jk(9938),
-       wk = jk(9945),
-       Tk = jk(9952),
-       ck = jk(9954),
-       yk = jk(9901),
-       Uk = jk(1528),
-       Ak = jk(1867),
-       Ck = jk(1982),
-       Ek = jk(9969),
-       Gk = jk(1970),
- ... (17 more removed lines; see GitHub link above)
+   9290: function(EE, mE, XE) {
+     var uE;
+     ! function() {
+       var OE, pE = 1e9,
+         lE = {
+           precision: 20,
+           rounding: 4,
+           toExpNeg: -7,
+           toExpPos: 21,
+           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
+         },
+         UE = !0,
+         DE = "[DecimalError] ",
+         qE = DE + "Invalid argument: ",
+         CE = DE + "Exponent out of range: ",
+         IE = Math.floor,
+ ... (2538 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L38-L46` → after: `L2560-L2574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR2560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L2560-L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/151.js#L2560-L2574) · [Before (L38-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/151.js#L38-L46)

```diff
-         plans: Qk,
-         loadingLevels: wk = nk.h,
-         actionLabel: Tk,
-         busy: ck,
-         notice: yk,
-         analyticsClick: Uk,
-         quiet: Ak = !1,
-         startOnLargest: Ck = !1,
-         onChoose: Ek
+         areArrayBuffersEqual: mE,
+         areArraysEqual: XE,
+         areDataViewsEqual: uE,
+         areDatesEqual: OE,
+         areErrorsEqual: pE,
+         areFunctionsEqual: lE,
+         areMapsEqual: UE,
+         areNumbersEqual: DE,
+         areObjectsEqual: qE,
+         arePrimitiveWrappersEqual: CE,
+         areRegExpsEqual: IE,
+         areSetsEqual: cE,
+         areTypedArraysEqual: LE,
+         areUrlsEqual: ME,
+         unknownTagComparators: eE
```

#### 3. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L48-L72` → after: `L2576-L13386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR2576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L2576-L13386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/151.js#L2576-L13386) · [Before (L48-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/151.js#L48-L72)

```diff
-       const Lk = Ak ? Gk.d : Gk.j,
-         [Dk, bk] = (0, rk.useState)(null),
-         Bk = null !== (Rk = null !== (jk = null === Qk || void 0 === Qk ? void 0 : Qk.find((kk => kk.cores === Dk))) && void 0 !== jk ? jk : Ck ? null === Qk || void 0 === Qk ? void 0 : Qk.at(-1) : null === Qk || void 0 === Qk ? void 0 : Qk[0]) && void 0 !== Rk ? Rk : null,
-         Ik = null === Bk ? "\u2026" : (0, Kk.f)(Bk.pkg),
-         dk = null !== (Yk = null === Qk || void 0 === Qk ? void 0 : Qk.map((kk => ({
-           cores: kk.cores,
-           price: (0, Kk.f)(kk.pkg)
-         })))) && void 0 !== Yk ? Yk : wk.map((kk => ({
-           cores: kk,
-           price: null
-         })));
-       return (0, zk.jsxs)(zk.Fragment, {
-         children: [(0, zk.jsx)("div", {
-           className: "MemberCorePlans",
-           children: dk.map((kk => {
-             let {
- ... (9 more removed lines; see GitHub link above)
+       return function(EE, AE, PE) {
+         if (EE === AE) return !0;
+         if (null == EE || null == AE) return !1;
+         const oE = typeof EE;
+         if (oE !== typeof AE) return !1;
+         if ("object" !== oE) return "number" === oE ? DE(EE, AE, PE) : "function" === oE && lE(EE, AE, PE);
+         const JE = EE.constructor;
+         if (JE !== AE.constructor) return !1;
+         if (JE === Object) return qE(EE, AE, PE);
+         if (Array.isArray(EE)) return XE(EE, AE, PE);
+         if (JE === Date) return OE(EE, AE, PE);
+         if (JE === RegExp) return IE(EE, AE, PE);
+         if (JE === Map) return UE(EE, AE, PE);
+         if (JE === Set) return cE(EE, AE, PE);
+         const TE = fE.call(EE);
+         if ("[object Date]" === TE) return OE(EE, AE, PE);
+ ... (10795 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L75-L80` → after: `L15832-L18025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR15832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L15832-L18025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/151.js#L15832-L18025) · [Before (L75-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/151.js#L75-L80)

```diff
-         }), (0, zk.jsx)(Lk, {
-           className: "MemberCoresButton MemberCorePlanAction",
-           disabled: null === Bk,
-           loading: ck,
-           onClick: () => {
-             Ek(Bk)
+         }
+       })
+     };
+     var bE = function(EE) {
+       var mE = EE.width,
+         XE = EE.height,
+         uE = function(EE) {
+           return (EE % 180 + 180) % 180
+         }(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0),
+         OE = uE * Math.PI / 180,
+         pE = Math.atan(XE / mE),
+         lE = OE > pE && OE < Math.PI - pE ? XE / Math.sin(OE) : mE / Math.cos(OE);
+       return Math.abs(lE)
+     }
+   },
+   9222: (EE, mE, XE) => {
+ ... (2178 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L82-L90` → after: `L18027-L18448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR18027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L18027-L18448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/151.js#L18027-L18448) · [Before (L82-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/151.js#L82-L90)

```diff
-           analyticsClick: Uk,
-           children: (0, zk.jsx)(pk.c, {
-             label: Tk(Ik),
-             price: Ik
-           })
-         }), (0, zk.jsx)(ak.e, {
-           notice: yk,
-           className: "SmallTextBold MemberCorePlansNotice"
-         })]
+           TE = {
+             a: function(EE) {
+               return lE[EE.getUTCDay()]
+             },
+             A: function(EE) {
+               return pE[EE.getUTCDay()]
+             },
+             b: function(EE) {
+               return DE[EE.getUTCMonth()]
+             },
+             B: function(EE) {
+               return UE[EE.getUTCMonth()]
+             },
+             c: null,
+             d: hO,
+             e: hO,
+ ... (406 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L93-L130` → after: `L18451-L19492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR18451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L18451-L19492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/151.js#L18451-L19492) · [Before (L93-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/151.js#L93-L130)

```diff
-     const Hk = (0, rk.memo)((function(kk) {
-       let {
-         cores: Rk,
-         price: jk,
-         picked: rk,
-         disabled: Yk,
-         onPick: Qk
-       } = kk;
-       const {
-         t: wk
-       } = (0, Uk.D)(), Tk = null === jk ? null : {
-         price: jk,
-         label: wk("store:pricePerMonth", {
-           price: jk
-         })
-       };
- ... (22 more removed lines; see GitHub link above)
+     var el = pl((function(EE) {
+         var mE = Dl(EE, 2),
+           XE = mE[0],
+           uE = mE[1],
+           OE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
+           pE = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           lE = Math.max(OE, 2),
+           UE = Dl(Il([XE, uE]), 2),
+           DE = UE[0],
+           qE = UE[1];
+         if (DE === -1 / 0 || qE === 1 / 0) {
+           var CE = qE === 1 / 0 ? [DE].concat(Ul(ml(0, OE - 1).map((function() {
+             return 1 / 0
+           })))) : [].concat(Ul(ml(0, OE - 1).map((function() {
+             return -1 / 0
+           }))), [qE]);
+ ... (1026 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L133-L145` → after: `L19495-L19510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR19495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L19495-L19510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/151.js#L19495-L19510) · [Before (L133-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/151.js#L133-L145)

```diff
-       let {
-         retry: Rk
-       } = kk;
-       return (0, zk.jsx)("section", {
-         className: "MemberCoresSection",
-         children: (0, zk.jsx)(ak.i, {
-           messageKey: "memberCores:plansLoadFailed",
-           retry: Rk,
-           unwrapped: !0,
-           noticeClassName: "MemberCoresError",
-           buttonClassName: "MemberCoresButton MemberCorePlansRetry"
-         })
-       })
+       return uE = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(EE) {
+         return typeof EE
+       } : function(EE) {
+         return EE && "function" == typeof Symbol && EE.constructor === Symbol && EE !== Symbol.prototype ? "symbol" : typeof EE
+       }, uE(EE)
+     }
+ 
+     function OE(EE, mE) {
+       var XE = Object.keys(EE);
+       if (Object.getOwnPropertySymbols) {
+         var uE = Object.getOwnPropertySymbols(EE);
+         mE && (uE = uE.filter((function(mE) {
+           return Object.getOwnPropertyDescriptor(EE, mE).enumerable
+         }))), XE.push.apply(XE, uE)
+       }
+       return XE
```

#### 8. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L149-L181` → after: `L19514-L19533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR19514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L19514-L19533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/151.js#L19514-L19533) · [Before (L149-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/151.js#L149-L181)

```diff
-       let {
-         noneSold: Rk
-       } = kk;
-       const {
-         t: jk
-       } = (0, Uk.D)(), {
-         plans: rk,
-         loadFailed: Yk,
-         retry: Qk,
-         purchaseUnderWay: wk,
-         notice: ck,
-         subscribePlan: yk
-       } = (0, Tk.e)(lk.b);
-       return Yk ? (0, zk.jsx)(Zk, {
-         retry: Qk
-       }) : 0 === (null === rk || void 0 === rk ? void 0 : rk.length) ? Rk : (0, zk.jsxs)("section", {
- ... (17 more removed lines; see GitHub link above)
+       for (var mE = 1; mE < arguments.length; mE++) {
+         var XE = null != arguments[mE] ? arguments[mE] : {};
+         mE % 2 ? OE(Object(XE), !0).forEach((function(mE) {
+           lE(EE, mE, XE[mE])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(EE, Object.getOwnPropertyDescriptors(XE)) : OE(Object(XE)).forEach((function(mE) {
+           Object.defineProperty(EE, mE, Object.getOwnPropertyDescriptor(XE, mE))
+         }))
+       }
+       return EE
+     }
+ 
+     function lE(EE, mE, XE) {
+       return (mE = function(EE) {
+         var mE = function(EE, mE) {
+           if ("object" != uE(EE) || !EE) return EE;
+           var XE = EE[Symbol.toPrimitive];
+ ... (4 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L183-L184` → after: `L19535-L19679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR19535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L19535-L19679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/151.js#L19535-L19679) · [Before (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/151.js#L183-L184)

```diff
-         })]
-       })
+           return ("string" === mE ? String : Number)(EE)
+         }(EE, "string");
+         return "symbol" == uE(mE) ? mE : mE + ""
+       }(mE)) in EE ? Object.defineProperty(EE, mE, {
+         value: XE,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : EE[mE] = XE, EE
+     }
+     var UE = Math.PI / 180,
+       DE = function(EE) {
+         return 180 * EE / Math.PI
+       },
+       qE = function(EE, mE, XE, uE) {
+         return {
+ ... (129 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L195-L301` → after: `L19683-L19800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR19683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L19683-L19800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/151.js#L19683-L19800) · [Before (L195-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/151.js#L195-L301)

```diff
-       let {
-         management: Rk,
-         renewalMoves: jk,
-         ownedCores: Yk,
-         delegatedCores: Qk
-       } = kk;
-       const {
-         t: ck,
-         selectedLanguage: yk
-       } = (0, Uk.D)(), [Ak, Ck] = (0, rk.useState)(!1), {
-         plans: Ek,
-         loadFailed: Gk,
-         retry: Lk
-       } = (0, Tk.e)(lk.b), {
-         subscription: Dk,
-         levels: bk,
- ... (91 more removed lines; see GitHub link above)
+       return yE = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(EE) {
+         return typeof EE
+       } : function(EE) {
+         return EE && "function" == typeof Symbol && EE.constructor === Symbol && EE !== Symbol.prototype ? "symbol" : typeof EE
+       }, yE(EE)
+     }
+     var bE = {
+         click: "onClick",
+         mousedown: "onMouseDown",
+         mouseup: "onMouseUp",
+         mouseover: "onMouseOver",
+         mousemove: "onMouseMove",
+         mouseout: "onMouseOut",
+         mouseenter: "onMouseEnter",
+         mouseleave: "onMouseLeave",
+         touchcancel: "onTouchCancel",
+ ... (102 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L303-L304` → after: `L19802-L19818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR19802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L19802-L19818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/151.js#L19802-L19818) · [Before (L303-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/151.js#L303-L304)

```diff
-         })]
-       })
+         })), XE
+       },
+       xE = function(EE) {
+         var mE = EE && EE.type;
+         return mE && bE[mE] ? bE[mE] : null
+       },
+       NE = function(EE, mE) {
+         return zE(mE).indexOf(EE)
+       }
+   },
+   8501: (EE, mE, XE) => {
+     function uE(EE, mE) {
+       for (var XE in EE)
+         if ({}.hasOwnProperty.call(EE, XE) && (!{}.hasOwnProperty.call(mE, XE) || EE[XE] !== mE[XE])) return !1;
+       for (var uE in mE)
+         if ({}.hasOwnProperty.call(mE, uE) && !{}.hasOwnProperty.call(EE, uE)) return !1;
+ ... (1 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L306` → after: `L19820-L19830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR19820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L19820-L19830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/151.js#L19820-L19830) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/151.js#L306)

```diff
-     var vk = jk(4783);
+     XE.d(mE, {
+       c: () => uE
+     })
+   },
+   9299: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => CE
+     });
+     var uE = XE(9121),
+       OE = XE(9222),
+       pE = XE(8484);
```

#### 13. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L309-L344` → after: `L19833-L19848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR19833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L19833-L19848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/151.js#L19833-L19848) · [Before (L309-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/151.js#L309-L344)

```diff
-       let {
-         upgrading: Rk
-       } = kk;
-       const {
-         t: jk
-       } = (0, Uk.D)(), {
-         plans: rk,
-         loadFailed: Yk,
-         retry: Qk,
-         purchaseUnderWay: ck,
-         notice: yk,
-         changePlan: Ak
-       } = (0, Tk.e)(lk.b), Ck = null === rk ? null : (0, wk.e)(rk, Rk.levels);
-       return Yk ? (0, zk.jsx)(Zk, {
-         retry: Qk
-       }) : 0 === (null === Ck || void 0 === Ck ? void 0 : Ck.length) ? null : (0, zk.jsx)("section", {
- ... (20 more removed lines; see GitHub link above)
+       return lE = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(EE) {
+         return typeof EE
+       } : function(EE) {
+         return EE && "function" == typeof Symbol && EE.constructor === Symbol && EE !== Symbol.prototype ? "symbol" : typeof EE
+       }, lE(EE)
+     }
+ 
+     function UE(EE, mE) {
+       var XE = Object.keys(EE);
+       if (Object.getOwnPropertySymbols) {
+         var uE = Object.getOwnPropertySymbols(EE);
+         mE && (uE = uE.filter((function(mE) {
+           return Object.getOwnPropertyDescriptor(EE, mE).enumerable
+         }))), XE.push.apply(XE, uE)
+       }
+       return XE
```

#### 14. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L349-L371` → after: `L19852-L19860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR19852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L19852-L19860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/151.js#L19852-L19860) · [Before (L349-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/151.js#L349-L371)

```diff
-       var Rk;
-       let {
-         whereToLook: jk
-       } = kk;
-       const {
-         t: rk
-       } = (0, Uk.D)(), Yk = null !== (Rk = (0, Ik.h)()) && void 0 !== Rk ? Rk : [];
-       return 0 !== Yk.length || jk ? (0, zk.jsxs)("section", {
-         className: "MemberCoresSection",
-         children: [0 === Yk.length && (0, zk.jsx)("div", {
-           className: "MemberCoresNote",
-           children: rk("memberCores:emptyNote")
-         }), Yk.length > 0 && (0, zk.jsxs)(zk.Fragment, {
-           children: [(0, zk.jsx)("h2", {
-             className: "MemberCoresSectionTitle",
-             children: rk("memberCores:storePitch")
- ... (7 more removed lines; see GitHub link above)
+       for (var mE = 1; mE < arguments.length; mE++) {
+         var XE = null != arguments[mE] ? arguments[mE] : {};
+         mE % 2 ? UE(Object(XE), !0).forEach((function(mE) {
+           qE(EE, mE, XE[mE])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(EE, Object.getOwnPropertyDescriptors(XE)) : UE(Object(XE)).forEach((function(mE) {
+           Object.defineProperty(EE, mE, Object.getOwnPropertyDescriptor(XE, mE))
+         }))
+       }
+       return EE
```

#### 15. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L374-L493` → after: `L19863-L19921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR19863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L19863-L19921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/151.js#L19863-L19921) · [Before (L374-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/151.js#L374-L493)

```diff
-     function sk() {
-       var kk, Rk;
-       const {
-         t: jk
-       } = (0, Uk.D)(), {
-         isUserContextUpdating: bk
-       } = (0, Dk.d)(), {
-         data: Ik,
-         failed: lk
-       } = (0, Qk.i)(), Sk = (0, ck.b)(wk.i, !0), qk = (0, Tk.j)(Sk), nk = (0, Tk.g)(Sk), Kk = (0, ik.f)(), ak = (0, Lk.d)(null !== (kk = null === Kk || void 0 === Kk ? void 0 : Kk.gamePath) && void 0 !== kk ? kk : null), [pk, Fk] = (0, rk.useState)(!1), Hk = null !== (Rk = null = … [truncated]
-         className: "MemberCoresPageMessage",
-         children: (0, zk.jsx)("div", {
-           className: "MemberCoresPageMessageText",
-           children: jk("memberCores:noCores")
-         })
-       });
- ... (104 more removed lines; see GitHub link above)
+     function qE(EE, mE, XE) {
+       return (mE = function(EE) {
+         var mE = function(EE, mE) {
+           if ("object" != lE(EE) || !EE) return EE;
+           var XE = EE[Symbol.toPrimitive];
+           if (void 0 !== XE) {
+             var uE = XE.call(EE, mE || "default");
+             if ("object" != lE(uE)) return uE;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return ("string" === mE ? String : Number)(EE)
+         }(EE, "string");
+         return "symbol" == lE(mE) ? mE : mE + ""
+       }(mE)) in EE ? Object.defineProperty(EE, mE, {
+         value: XE,
+         enumerable: !0,
+ ... (43 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L497` → after: `L19925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR19925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L19925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/151.js#L19925) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/151.js#L497)

```diff
-   7920: (kk, Rk, jk) => {
+   9063: (EE, mE, XE) => {
```

#### 17. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L501` → after: `L19929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR19929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L19929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/151.js#L19929) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/151.js#L501)

```diff
-     var rk = jk(1383),
+     var uE = XE(9066),
```

#### 18. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L503-L509` → after: `L19931-L19948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR19931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L19931-L19948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/151.js#L19931-L19948) · [Before (L503-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/151.js#L503-L509)

```diff
-       Qk = jk(1867),
-       wk = jk(1982),
-       Tk = jk(5161),
-       ck = jk(835),
-       yk = jk(5114),
-       Uk = jk(6556),
-       Ak = jk(1413);
+       pE = XE(8328),
+       lE = XE.n(pE);
+ 
+     function UE(EE, mE, XE) {
+       return !0 === mE ? OE()(EE, XE) : lE()(mE) ? OE()(EE, mE) : EE
+     }
+   },
+   8510: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => CE,
+       h: () => qE,
+       k: () => UE,
+       o: () => IE,
+       r: () => cE
+     });
+     var uE = XE(86),
+ ... (2 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L512-L534` → after: `L19951-L19972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR19951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L19951-L19972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/151.js#L19951-L19972) · [Before (L512-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/151.js#L512-L534)

```diff
-       let {
-         game: Rk
-       } = kk;
-       const jk = (0, ck.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         rk = (0, yk.g)(Rk, jk),
-         Ck = (0, Tk.f)(rk),
-         Ek = void 0 !== Ck.blurhash;
-       return (0, Ak.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [Ck.isLoading && !Ek && (0, Ak.jsx)(wk.c, {
-           loaderType: "Secondary"
-         }), !Ck.failed && (null !== Ck.src || Ek) && (0, Ak.jsx)("div", {
-           className: Yk()("SchematicImage", Uk.g, {
-             SchematicImageFadeIn: Ck.fadeIn && !Ek
-           }),
-           style: (0, Uk.f)(Ck),
- ... (7 more removed lines; see GitHub link above)
+       return lE = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(EE) {
+         return typeof EE
+       } : function(EE) {
+         return EE && "function" == typeof Symbol && EE.constructor === Symbol && EE !== Symbol.prototype ? "symbol" : typeof EE
+       }, lE(EE)
+     }
+     var UE = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "a … [truncated]
+       DE = ["points", "pathLength"],
+       qE = {
+         svg: ["viewBox", "children"],
+         polygon: DE,
+         polyline: DE
+       },
+       CE = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus" … [truncated]
+       IE = function(EE, mE) {
+         if (!EE || "function" === typeof EE || "boolean" === typeof EE) return null;
+ ... (6 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L536-L537` → after: `L19974-L20033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR19974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L19974-L20033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/151.js#L19974-L20033) · [Before (L536-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/151.js#L536-L537)

```diff
-         })]
-       })
+         })), OE
+       },
+       cE = function(EE, mE, XE) {
+         if (!pE()(EE) || "object" !== lE(EE)) return null;
+         var uE = null;
+         return Object.keys(EE).forEach((function(OE) {
+           var pE = EE[OE];
+           CE.includes(OE) && "function" === typeof pE && (uE || (uE = {}), uE[OE] = function(EE, mE, XE) {
+             return function(uE) {
+               return EE(mE, XE, uE), null
+             }
+           }(pE, mE, XE))
+         })), uE
+       }
+   },
+   8499: (EE, mE) => {
+ ... (44 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L540` → after: `L20042-L20053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR20042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L20042-L20053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/151.js#L20042-L20053) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/151.js#L540)

```diff
-   9916: (kk, Rk, jk) => {
+   8134: (EE, mE, XE) => {
+     function uE(EE) {
+       var mE, XE, OE = "";
+       if ("string" == typeof EE || "number" == typeof EE) OE += EE;
+       else if ("object" == typeof EE)
+         if (Array.isArray(EE)) {
+           var pE = EE.length;
+           for (mE = 0; mE < pE; mE++) EE[mE] && (XE = uE(EE[mE])) && (OE && (OE += " "), OE += XE)
+         } else
+           for (XE in EE) EE[XE] && (OE && (OE += " "), OE += XE);
+       return OE
+     }
```

#### 22. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L544-L557` → after: `L20057-L20059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR20057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L20057-L20059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/151.js#L20057-L20059) · [Before (L544-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/151.js#L544-L557)

```diff
-     var rk = jk(76),
-       Yk = jk(2044),
-       Qk = jk(2604),
-       wk = jk(1386);
- 
-     function Tk() {
-       const kk = (0, Yk.v)();
-       (0, rk.useEffect)((() => {
-         Qk.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), wk.g.close({
-           gameState: "landingPage"
-         })
-       }), [kk.key])
+     const OE = function() {
+       for (var EE, mE, XE = 0, OE = "", pE = arguments.length; XE < pE; XE++)(EE = arguments[XE]) && (mE = uE(EE)) && (OE && (OE += " "), OE += mE);
+       return OE
```

#### 23. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L560` → after: `L20062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR20062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L20062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/151.js#L20062) · [Before (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/151.js#L560)

```diff
-   9907: (kk, Rk, jk) => {
+   9228: (EE, mE, XE) => {
```

#### 24. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L562` → after: `L20064-L20065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR20064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L20064-L20065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/151.js#L20064-L20065) · [Before (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/151.js#L562)

```diff
-       d: () => ck
+       d: () => pE,
+       e: () => UE
```

#### 25. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L564-L583` → after: `L20067-L20129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR20067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L20067-L20129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/151.js#L20067-L20129) · [Before (L564-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/151.js#L564-L583)

```diff
-     var rk = jk(787),
-       Yk = jk(2034),
-       Qk = jk(7022),
-       wk = jk(9916),
-       Tk = jk(1454);
- 
-     function ck() {
-       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-       const Rk = (0, Yk.useNavigatePreserveSearch)(),
-         {
-           userContext: jk
-         } = (0, Tk.d)();
-       (0, wk.e)();
-       const ck = () => {
-         const Qk = (0, Yk.getPreviousLocation)();
-         null !== kk ? Rk(Qk === kk ? -1 : kk) : null === Qk || Qk.startsWith("/play") ? Rk((0, rk.m)({
- ... (4 more removed lines; see GitHub link above)
+     var uE = XE(9232),
+       OE = XE(9239);
+ 
+     function pE() {
+       var EE, mE, XE = (0, OE.c)().unknown(void 0),
+         lE = XE.domain,
+         UE = XE.range,
+         DE = 0,
+         qE = 1,
+         CE = !1,
+         IE = 0,
+         cE = 0,
+         LE = .5;
+ 
+       function ME() {
+         var XE = lE().length,
+ ... (47 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L586` → after: `L20132-L20157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR20132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L20132-L20157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/151.js#L20132-L20157) · [Before (L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/151.js#L586)

```diff
-   9952: (kk, Rk, jk) => {
+   9232: (EE, mE, XE) => {
+     function uE(EE, mE) {
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           this.range(EE);
+           break;
+         default:
+           this.range(mE).domain(EE)
+       }
+       return this
+     }
+ 
+     function OE(EE, mE) {
+       switch (arguments.length) {
+ ... (10 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L588-L590` → after: `L20159-L20166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR20159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L20159-L20166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/151.js#L20159-L20166) · [Before (L588-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/151.js#L588-L590)

```diff
-       e: () => Ek,
-       g: () => Ak,
-       j: () => Uk
+       d: () => OE,
+       f: () => uE
+     })
+   },
+   9239: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => CE,
+       g: () => qE
```

#### 28. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L592-L596` → after: `L20168-L20194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR20168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L20168-L20194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/151.js#L20168-L20194) · [Before (L592-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/151.js#L592-L596)

```diff
-     var rk = jk(76),
-       Yk = jk(2725),
-       Qk = jk(2691),
-       wk = jk(9945),
-       Tk = jk(5277);
+     class uE extends Map {
+       constructor(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UE;
+         if (super(), Object.defineProperties(this, {
+             _intern: {
+               value: new Map
+             },
+             _key: {
+               value: mE
+             }
+           }), null != EE)
+           for (const [XE, uE] of EE) this.set(XE, uE)
+       }
+       get(EE) {
+         return super.get(OE(this, EE))
+       }
+ ... (11 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L598-L599` → after: `L20196-L20202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR20196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L20196-L20202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/151.js#L20196-L20202) · [Before (L598-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/151.js#L598-L599)

```diff
-     function ck(kk) {
-       return null !== kk && kk.info.store === (0, Qk.getBillingStore)()
+     function OE(EE, mE) {
+       let {
+         _intern: XE,
+         _key: uE
+       } = EE;
+       const OE = uE(mE);
+       return XE.has(OE) ? XE.get(OE) : mE
```

#### 30. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L602-L603` → after: `L20205-L20211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR20205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L20205-L20211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/151.js#L20205-L20211) · [Before (L602-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/151.js#L602-L603)

```diff
-     function yk(kk) {
-       return (0, rk.useMemo)((() => null === kk ? [] : (0, wk.b)(kk)), [kk])
+     function pE(EE, mE) {
+       let {
+         _intern: XE,
+         _key: uE
+       } = EE;
+       const OE = uE(mE);
+       return XE.has(OE) ? XE.get(OE) : (XE.set(OE, mE), mE)
```

#### 31. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L606` → after: `L20214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR20214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L20214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/151.js#L20214) · [Before (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/151.js#L606)

```diff
-     function Uk(kk) {
+     function lE(EE, mE) {
```

#### 32. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L608-L609` → after: `L20216-L20217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR20216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L20216-L20217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/151.js#L20216-L20217) · [Before (L608-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/151.js#L608-L609)

```diff
-         subscription: Rk,
-         reload: jk
+         _intern: XE,
+         _key: uE
```

#### 33. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L611-L615` → after: `L20219-L20241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR20219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L20219-L20241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/151.js#L20219-L20241) · [Before (L611-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/151.js#L611-L615)

```diff
-       const rk = yk(ck(Rk) ? Rk.actions.changeTo : null);
-       return null === Rk || 0 === rk.length ? null : {
-         subscription: Rk,
-         levels: rk,
-         reload: jk
+       const OE = uE(mE);
+       return XE.has(OE) && (mE = XE.get(OE), XE.delete(OE)), mE
+     }
+ 
+     function UE(EE) {
+       return null !== EE && "object" === typeof EE ? EE.valueOf() : EE
+     }
+     var DE = XE(9232);
+     const qE = Symbol("implicit");
+ 
+     function CE() {
+       var EE = new uE,
+         mE = [],
+         XE = [],
+         OE = qE;
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L620-L631` → after: `L20264-L20270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR20264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L20264-L20270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/151.js#L20264-L20270) · [Before (L620-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/151.js#L620-L631)

```diff
-       var Rk;
-       let {
-         subscription: jk
-       } = kk;
-       const rk = ck(jk),
-         Qk = yk(rk ? jk.actions.changeAtRenewalTo : null),
-         wk = rk ? jk.info.pendingProductId : null,
-         Tk = null === wk ? null : null !== (Rk = (0, Yk.n)(wk)) && void 0 !== Rk ? Rk : null;
-       return null === jk || 0 === Qk.length && null === Tk ? null : {
-         subscription: jk,
-         levels: Qk,
-         movingTo: Tk
+       return "object" === typeof EE && "length" in EE ? EE : Array.from(EE)
+     }
+   },
+   9183: (EE, mE, XE) => {
+     function uE(EE) {
+       return function() {
+         return EE
```

#### 35. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L634-L640` → after: `L20273-L20284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR20273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L20273-L20284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/151.js#L20273-L20284) · [Before (L634-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/151.js#L634-L640)

```diff
-     const Ck = {
-       placementId: Yk.r,
-       plan: {
-         item: Yk.r
-       },
-       loadPreview: null
-     };
+     XE.d(mE, {
+       d: () => uE
+     })
+   },
+   9192: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => qE
+     });
+     const uE = Math.PI,
+       OE = 2 * uE,
+       pE = 1e-6,
+       lE = OE - pE;
```

#### 36. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L643-L666` → after: `L20287-L20310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR20287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L20287-L20310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/151.js#L20287-L20310) · [Before (L643-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/151.js#L643-L666)

```diff
-       const Rk = (0, Qk.useMemberCorePlansSold)(),
-         {
-           offer: jk,
-           purchaseUnderWay: rk,
-           notice: Yk,
-           subscribeHeld: ck,
-           mountedRef: yk,
-           checkOut: Uk,
-           retry: Ak
-         } = (0, Tk.g)(Ck, kk);
-       let Ek = null;
-       return Rk && "unavailable" !== (null === jk || void 0 === jk ? void 0 : jk.kind) ? "loaded" === (null === jk || void 0 === jk ? void 0 : jk.kind) && (Ek = (0, wk.f)(jk.packages)) : Ek = [], {
-         plans: Ek,
-         loadFailed: Rk && "loadFailed" === (null === jk || void 0 === jk ? void 0 : jk.kind),
-         retry: Ak,
-         purchaseUnderWay: rk || ck,
- ... (8 more removed lines; see GitHub link above)
+       this._ += EE[0];
+       for (let mE = 1, XE = EE.length; mE < XE; ++mE) this._ += arguments[mE] + EE[mE]
+     }
+     class DE {
+       constructor(EE) {
+         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == EE ? UE : function(EE) {
+           let mE = Math.floor(EE);
+           if (!(mE >= 0)) throw new Error(`invalid digits: ${EE}`);
+           if (mE > 15) return UE;
+           const XE = 10 ** mE;
+           return function(EE) {
+             this._ += EE[0];
+             for (let mE = 1, uE = EE.length; mE < uE; ++mE) this._ += Math.round(arguments[mE] * XE) / XE + EE[mE]
+           }
+         }(EE)
+       }
+ ... (8 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L670-L671` → after: `L20376-L20390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR20376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L20376-L20390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/151.js#L20376-L20390) · [Before (L670-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/151.js#L670-L671)

```diff
-   9901: kk => {
-     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
+   9029: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => pE
+     });
+     var uE = !0,
+       OE = "Invariant failed";
+ 
+     function pE(EE, mE) {
+       if (!EE) {
+         if (uE) throw new Error(OE);
+         var XE = "function" === typeof mE ? mE() : mE,
+           pE = XE ? "".concat(OE, ": ").concat(XE) : OE;
+         throw new Error(pE)
+       }
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/152.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/152.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f)

#### 1. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/152.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/152.js#L2)

```diff
- export const ids = [152];
+ export const ids = [152, 702];
```

#### 2. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4-L17` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/152.js#L4-L5) · [Before (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/152.js#L4-L17)

```diff
-   39332: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => Dk,
-       f: () => bk,
-       g: () => ck,
-       j: () => Uk,
-       k: () => Ck,
-       o: () => Lk
-     });
-     var rk = jk(76),
-       Yk = jk(1655),
-       Qk = jk(21);
-     let wk = !1;
-     const Tk = new Yk.d;
+   8052: (EE, mE, XE) => {
+     var uE = XE(8061);
```

#### 3. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19-L23` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/152.js#L7) · [Before (L19-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/152.js#L19-L23)

```diff
-     function ck() {
-       const [kk, Rk] = (0, rk.useState)(wk);
-       return (0, rk.useEffect)((() => (Rk(wk), Tk.add(Rk))), []), kk
-     }
-     const yk = 800;
+     function OE() {}
```

#### 4. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L25-L28` → after: `L9-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/152.js#L9-L16) · [Before (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/152.js#L25-L28)

```diff
-     function Uk(kk) {
-       return Ik(kk + yk)
-     }
-     const Ak = 600;
+     function pE() {}
+     pE.resetWarningCache = OE, EE.exports = function() {
+       function EE(EE, mE, XE, OE, pE, lE) {
+         if (lE !== uE) {
+           var UE = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw UE.name = "Invariant Violation", UE
+         }
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L30-L85` → after: `L18-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L18-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/152.js#L18-L45) · [Before (L30-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/152.js#L30-L85)

```diff
-     function Ck(kk) {
-       return Ik(kk + Ak)
-     }
-     let Ek = 0,
-       Gk = 0;
- 
-     function Lk(kk) {
-       (0, rk.useEffect)((() => {
-         if (kk) return Bk(Ek + 1, Gk), () => {
-           Bk(Ek - 1, Gk)
-         }
-       }), [kk])
-     }
- 
-     function Dk(kk) {
-       (0, rk.useEffect)((() => {
- ... (40 more removed lines; see GitHub link above)
+       function mE() {
+         return EE
+       }
+       EE.isRequired = EE;
+       var XE = {
+         array: EE,
+         bigint: EE,
+         bool: EE,
+         func: EE,
+         number: EE,
+         object: EE,
+         string: EE,
+         symbol: EE,
+         any: EE,
+         arrayOf: mE,
+         element: EE,
+ ... (12 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L88-L90` → after: `L48-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L48-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/152.js#L48-L56) · [Before (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/152.js#L88-L90)

```diff
-   39308: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => Yk
+   8044: (EE, mE, XE) => {
+     EE.exports = XE(8052)()
+   },
+   8061: EE => {
+     EE.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
+   },
+   10075: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       default: () => CE
```

#### 7. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L92-L471` → after: `L58-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L58-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/152.js#L58-L64) · [Before (L92-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/152.js#L92-L471)

```diff
-     var rk = jk(39314);
- 
-     function Yk() {
-       return (0, rk.h)("Leave current game and play recording?")
-     }
-   },
-   39325: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => Qk,
-       d: () => Tk,
-       e: () => wk
-     });
-     var rk = jk(1828),
-       Yk = jk(12916);
-     const Qk = "Failed to load recording";
- 
- ... (364 more removed lines; see GitHub link above)
+     var uE = XE(2050),
+       OE = XE(1991),
+       pE = XE(1530),
+       lE = XE(10077),
+       UE = XE(10056),
+       DE = XE(7930),
+       qE = XE(1412);
```

#### 8. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L475-L516` → after: `L68-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L68-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/152.js#L68-L78) · [Before (L475-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/152.js#L475-L516)

```diff
-         websocketUrl: kk,
-         replay: Rk
-       } = rk.gameBridge.latest("connectedGame");
-       return null !== kk && !Rk
-     }
-     async function Ik(kk) {
-       (0, Tk.h)(!0), await (0, ck.e)(kk.bytes, kk.source), rk.gameBridge.send("setReplayPlaying", !0)
-     }
-   },
-   7920: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => Ck
-     });
-     var rk = jk(1383),
-       Yk = jk.n(rk),
-       Qk = jk(1867),
- ... (26 more removed lines; see GitHub link above)
+         t: EE
+       } = (0, pE.F)(), mE = (0, uE.useNavigatePreserveSearch)();
+       return (0, UE.e)(), (0, qE.jsxs)("div", {
+         className: "ShaderPackPublishPage AnimFadeIn",
+         children: [(0, qE.jsx)("div", {
+           className: "ShaderPackPublishBack",
+           children: (0, qE.jsx)(OE.d, {
+             onClick: () => {
+               mE(DE.X)
+             },
+             children: EE("shaderPackListing:backToPacks")
```

#### 9. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L518-L522` → after: `L80-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L80-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/152.js#L80-L89) · [Before (L518-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/152.js#L518-L522)

```diff
-         }), Ck.failed && (0, Ak.jsx)("div", {
-           className: "SchematicImageError",
-           children: (0, Ak.jsx)(Qk.e, {
-             name: "face-dizzy"
-           })
+         }), (0, qE.jsx)("h1", {
+           className: "ShaderPackPublishTitle",
+           children: EE("shaderPackListing:publishTitle")
+         }), (0, qE.jsx)(lE.ShaderPackPublishForm, {
+           existing: null,
+           onPublished: EE => {
+             mE((0, DE.ab)(EE.packId), {
+               replace: !0
+             })
+           }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/153.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/153.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3)

#### 1. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L4-L19360` → after: `L4-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/153.js#L4-L35) · [Before (L4-L19360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/153.js#L4-L19360)

```diff
-   42549: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => Bk,
-       c: () => qk,
-       g: () => Sk,
-       k: () => bk,
-       n: () => lk
-     });
-     var rk = jk(76),
-       Yk = jk(94),
-       Qk = jk(4076),
-       wk = jk(42097),
-       Tk = jk(12708),
-       ck = jk(2604),
-       yk = jk(4970),
-       Uk = jk(1720),
- ... (19341 more removed lines; see GitHub link above)
+   10171: (EE, mE, XE) => {
+     function uE(EE) {
+       return uE = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(EE) {
+         return typeof EE
+       } : function(EE) {
+         return EE && "function" == typeof Symbol && EE.constructor === Symbol && EE !== Symbol.prototype ? "symbol" : typeof EE
+       }, uE(EE)
+     }
+     Object.defineProperty(mE, "__esModule", {
+       value: !0
+     }), mE.default = void 0;
+     var OE = IE(XE(1392)),
+       pE = function(EE, mE) {
+         if (!mE && EE && EE.__esModule) return EE;
+         if (null === EE || "object" !== uE(EE) && "function" !== typeof EE) return {
+           default: EE
+ ... (16 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19363-L19365` → after: `L38-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L38-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/153.js#L38-L43) · [Before (L19363-L19365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/153.js#L19363-L19365)

```diff
-       (0, Yk.d)("shotDamageToShow", kk);
-       const Rk = (0, rk.l)(kk);
-       (0, Qk.e)("yourAttackHit", Rk), (0, Qk.e)("localGunHitmarker", kk), (0, Qk.e)("damagedByOtherPlayer", Rk)
+       if ("function" !== typeof WeakMap) return null;
+       var mE = new WeakMap,
+         XE = new WeakMap;
+       return (CE = function(EE) {
+         return EE ? XE : mE
+       })(EE)
```

#### 3. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19382-L19439` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/153.js#L47-L49) · [Before (L19382-L19439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/153.js#L19382-L19439)

```diff
-       let {
-         label: Rk,
-         icon: jk,
-         placeholder: Yk,
-         onSubmit: Ak
-       } = kk;
-       const Ck = (0, rk.useRef)(null),
-         [Ek, Gk] = (0, rk.useState)(""),
-         [Lk, Dk] = (0, rk.useState)("Enter"),
-         [bk, Bk] = (0, rk.useState)(null);
-       (0, rk.useEffect)((() => {
-         if ("Success" !== Lk && "Error" !== Lk) return;
-         const kk = setTimeout((() => {
-           "Success" === Lk && Ck.current && (Ck.current.value = "", Gk("")), Dk("Enter")
-         }), "Success" === Lk ? 1e3 : 4e3);
-         return () => {
- ... (42 more removed lines; see GitHub link above)
+       return EE && EE.__esModule ? EE : {
+         default: EE
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19460-L19492` → after: `L52-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L52-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/153.js#L52-L74) · [Before (L19460-L19492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/153.js#L19460-L19492)

```diff
-     function Ak(kk) {
-       let {
-         visibility: Rk,
-         onPick: jk
-       } = kk;
-       const {
-         t: Yk
-       } = (0, wk.D)(), Ak = (0, rk.useRef)([]);
-       return (0, ck.jsx)("div", {
-         className: "WorldSocialTiles",
-         role: "group",
-         "aria-label": Yk("worldSocial:whoCanJoin"),
-         children: Uk.map(((kk, rk) => {
-           const wk = kk === Rk;
-           return (0, ck.jsxs)("button", {
-             ref: kk => {
- ... (17 more removed lines; see GitHub link above)
+     function cE(EE, mE) {
+       var XE = "undefined" !== typeof Symbol && EE[Symbol.iterator] || EE["@@iterator"];
+       if (!XE) {
+         if (Array.isArray(EE) || (XE = function(EE, mE) {
+             if (!EE) return;
+             if ("string" === typeof EE) return LE(EE, mE);
+             var XE = Object.prototype.toString.call(EE).slice(8, -1);
+             "Object" === XE && EE.constructor && (XE = EE.constructor.name);
+             if ("Map" === XE || "Set" === XE) return Array.from(EE);
+             if ("Arguments" === XE || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(XE)) return LE(EE, mE)
+           }(EE)) || mE && EE && "number" === typeof EE.length) {
+           XE && (EE = XE);
+           var uE = 0,
+             OE = function() {};
+           return {
+             s: OE,
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19494-L19543` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/153.js#L76-L77) · [Before (L19494-L19543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/153.js#L19494-L19543)

```diff
-             children: [(0, ck.jsx)("span", {
-               className: "WorldSocialTileIcon",
-               children: (0, ck.jsx)(Tk.e, {
-                 name: yk[kk]
-               })
-             }), (0, ck.jsxs)("span", {
-               className: "WorldSocialTileText",
-               children: [(0, ck.jsx)("span", {
-                 className: "WorldSocialTileTitle",
-                 children: Yk(`worldSocial:${kk}`)
-               }), (0, ck.jsx)("span", {
-                 className: "WorldSocialTileDescription",
-                 children: Yk(`worldSocial:${kk}Description`)
-               })]
-             })]
-           }, kk)
- ... (34 more removed lines; see GitHub link above)
+             e: function(EE) {
+               throw EE
```

#### 6. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19545-L19617` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/153.js#L79) · [Before (L19545-L19617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/153.js#L19545-L19617)

```diff
-             children: [jk, (0, wk.jsx)("label", {
-               className: "WhitelistTickRowTick",
-               children: (0, wk.jsx)(Qk.c, {
-                 checked: Rk.on,
-                 disabled: !1,
-                 ariaLabel: ck("worldSocial:letJoin", {
-                   playerName: Tk.playerSocialPreview.name
-                 }),
-                 onChange: kk => {
-                   Rk.onChange(kk.target.checked)
-                 }
-               })
-             })]
-           })
-         })
-       })
- ... (57 more removed lines; see GitHub link above)
+             f: OE
```

#### 7. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19679-L19809` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/153.js#L84-L85) · [Before (L19679-L19809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/153.js#L19679-L19809)

```diff
-     }
- 
-     function Ck(kk) {
-       let {
-         player: Rk,
-         isFriend: jk = !1,
-         status: rk,
-         showLocation: ck = void 0 === rk,
-         vA: Ak,
-         onSendFriendRequest: Ck,
-         actions: Ek,
-         zIndex: Gk
-       } = kk;
-       const {
-         t: Lk
-       } = (0, Yk.D)();
- ... (115 more removed lines; see GitHub link above)
+       var pE, lE = !0,
+         UE = !1;
```

#### 8. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19811-L19841` → after: `L87-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L87-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/153.js#L87-L102) · [Before (L19811-L19841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/153.js#L19811-L19841)

```diff
-         settings: jk,
-         loading: ck,
-         answered: Uk,
-         retry: Bk,
-         refresh: Ik,
-         change: async function(Rk, jk) {
-           let {
-             quiet: rk = !1,
-             onAnswer: wk
-           } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-           const Tk = Ck.current;
-           if (null === Tk) return !1;
-           dk(jk(Tk)), Gk.current > 0 && (Lk.current = !0), Gk.current++;
-           const ck = await Yk.c.setSocialSettings(kk, Rk);
-           Gk.current--;
-           const yk = !("error" in ck);
- ... (15 more removed lines; see GitHub link above)
+         s: function() {
+           XE = XE.call(EE)
+         },
+         n: function() {
+           var EE = XE.next();
+           return lE = EE.done, EE
+         },
+         e: function(EE) {
+           UE = !0, pE = EE
+         },
+         f: function() {
+           try {
+             lE || null == XE.return || XE.return()
+           } finally {
+             if (UE) throw pE
+           }
```

#### 9. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19871-L19874` → after: `L107-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L107-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/153.js#L107-L109) · [Before (L19871-L19874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/153.js#L19871-L19874)

```diff
-     function Qk(kk, Rk, jk) {
-       const Yk = [],
-         Qk = kk.flatMap((kk => "here" === kk.place ? [kk.friend.name] : []));
-       for (const wk of [...Qk, ...Rk]) rk(Yk, wk) || rk(jk, wk) || Yk.push(wk);
+     function LE(EE, mE) {
+       (null == mE || mE > EE.length) && (mE = EE.length);
+       for (var XE = 0, uE = new Array(mE); XE < mE; XE++) uE[XE] = EE[XE];
```

#### 10. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19879-L19900` → after: `L114-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/153.js#L114-L116) · [Before (L19879-L19900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/153.js#L19879-L19900)

```diff
-       return null === kk || void 0 === kk || !kk.canManage || rk(kk.whitelist, Rk) ? "none" : "whitelist" === kk.visibility ? "required" : "quiet"
-     }
- 
-     function Tk(kk) {
-       if (null === kk) return !0;
-       const {
-         visibility: Rk
-       } = kk;
-       return "public" === Rk || "unlisted" === Rk || "whitelist" === Rk && kk.canManage
-     }
- 
-     function ck(kk, Rk, jk) {
-       if (jk) {
-         const jk = Rk.filter((Rk => !rk(kk.whitelist, Rk)));
-         return {
-           ...kk,
- ... (6 more removed lines; see GitHub link above)
+       for (var XE = 0; XE < mE.length; XE++) {
+         var uE = mE[XE];
+         uE.enumerable = uE.enumerable || !1, uE.configurable = !0, "value" in uE && (uE.writable = !0), Object.defineProperty(EE, uE.key, uE)
```

#### 11. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19905-L19907` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/153.js#L121-L123) · [Before (L19905-L19907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/153.js#L19905-L19907)

```diff
-       const jk = [];
-       for (let rk = 0; rk < kk.length; rk += Rk) jk.push(kk.slice(rk, rk + Rk));
-       return jk
+       return eE = Object.setPrototypeOf || function(EE, mE) {
+         return EE.__proto__ = mE, EE
+       }, eE(EE, mE)
```

#### 12. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19933-L19935` → after: `L127-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L127-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/153.js#L127-L147) · [Before (L19933-L19935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/153.js#L19933-L19935)

```diff
-       if (kk !== Yk) {
-         Yk = kk;
-         for (const kk of Qk) kk()
+       var mE = function() {
+         if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
+         if (Reflect.construct.sham) return !1;
+         if ("function" === typeof Proxy) return !0;
+         try {
+           return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
+         } catch (EE) {
+           return !1
+         }
+       }();
+       return function() {
+         var XE, OE = oE(EE);
+         if (mE) {
+           var pE = oE(this).constructor;
+           XE = Reflect.construct(OE, arguments, pE)
+         } else XE = OE.apply(this, arguments);
+ ... (5 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19940-L19943` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/153.js#L152) · [Before (L19940-L19943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/153.js#L19940-L19943)

```diff
-       Qk.push(kk)
-     }
- 
-     function ck() {
+       if (void 0 === EE) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
```

#### 14. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19953` → after: `L157-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/153.js#L157-L159) · [Before (L19953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/153.js#L19953)

```diff
-       yk.push(kk)
+       return oE = Object.setPrototypeOf ? Object.getPrototypeOf : function(EE) {
+         return EE.__proto__ || Object.getPrototypeOf(EE)
+       }, oE(EE)
```

#### 15. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19956-L19963` → after: `L162-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L162-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/153.js#L162-L446) · [Before (L19956-L19963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/153.js#L19956-L19963)

```diff
-     function Ck() {
-       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
-       return Yk || (0, rk.isTextEntry)(kk)
-     }
-   },
-   42588: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => Qk
+     function JE(EE, mE, XE) {
+       return mE in EE ? Object.defineProperty(EE, mE, {
+         value: XE,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : EE[mE] = XE, EE
+     }
+     var TE = {
+         orientation: {
+           horizontal: {
+             dimension: "width",
+             direction: "left",
+             reverseDirection: "right",
+             coordinate: "x"
+           },
+ ... (269 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19965-L19981` → after: `L448-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L448-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/153.js#L448-L465) · [Before (L19965-L19981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/153.js#L19965-L19981)

```diff
-     var rk = jk(76),
-       Yk = jk(4311);
- 
-     function Qk() {
-       const kk = (0, Yk.i)("lobbyLeaderboardInfo");
-       return (0, rk.useMemo)((() => function(kk) {
-         if (null === kk) return null;
-         const Rk = Object.entries(kk),
-           jk = Rk.filter((kk => {
-             let [, Rk] = kk;
-             return void 0 !== Rk
-           }));
-         if (jk.length === Rk.length) return kk;
-         const rk = Object.fromEntries(jk),
-           Yk = Object.keys(kk).filter((kk => !Object.hasOwn(rk, kk)));
-         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Yk.join(", ")}`), rk
- ... (1 more removed lines; see GitHub link above)
+     var bE = yE;
+     mE.default = bE
+   },
+   10162: (EE, mE, XE) => {
+     var uE;
+     mE.e = void 0;
+     var OE = ((uE = XE(10171)) && uE.__esModule ? uE : {
+       default: uE
+     }).default;
+     mE.e = OE
+   },
+   10179: (EE, mE) => {
+     Object.defineProperty(mE, "__esModule", {
+       value: !0
+     }), mE.capitalize = function(EE) {
+       return EE.charAt(0).toUpperCase() + EE.substr(1)
+ ... (2 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19984-L19992` → after: `L468-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L468-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/153.js#L468-L469) · [Before (L19984-L19992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/153.js#L19984-L19992)

```diff
-   42239: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => ck
-     });
-     var rk = jk(138),
-       Yk = jk(21),
-       Qk = jk(2663),
-       wk = jk(1787),
-       Tk = jk(2034);
+   8052: (EE, mE, XE) => {
+     var uE = XE(8061);
```

#### 18. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19994-L20003` → after: `L471-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L471-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/153.js#L471-L479) · [Before (L19994-L20003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/153.js#L19994-L20003)

```diff
-     function ck() {
-       const kk = (0, Tk.useNavigatePreserveSearch)(),
-         {
-           gameNameWithVariation: Rk,
-           review: jk
-         } = (0, Qk.i)("connectedGame");
-       return () => {
-         jk ? (0, Tk.navigateToHomePage)() : (0, wk.sb)((() => {
-           (0, Yk.m)("inGameReplay"), kk((0, rk.e)(Rk))
-         }), "video_start")
+     function OE() {}
+ 
+     function pE() {}
+     pE.resetWarningCache = OE, EE.exports = function() {
+       function EE(EE, mE, XE, OE, pE, lE) {
+         if (lE !== uE) {
+           var UE = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw UE.name = "Invariant Violation", UE
+         }
```

#### 19. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L20028-L20077` → after: `L482-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/153.js#L482-L483) · [Before (L20028-L20077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/153.js#L20028-L20077)

```diff
-     function Yk(kk, Rk, jk) {
-       const Yk = Math.abs(kk - Rk),
-         Qk = Date.now() - jk;
-       for (const wk of rk)
-         if (kk < wk.maxDist) return Yk >= wk.hardUpdateDist || Qk > wk.timeBetweenSoftChecks && Yk >= wk.softUpdateDist;
-       return !1
-     }
-   },
-   42567: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => Ak,
-       e: () => Ck
-     });
-     var rk = jk(776),
-       Yk = jk(39),
-       Qk = jk(12916);
- ... (34 more removed lines; see GitHub link above)
+       function mE() {
+         return EE
```

#### 20. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L20081-L20095` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/153.js#L512-L513) · [Before (L20081-L20095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/153.js#L20081-L20095)

```diff
-   42563: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => rk,
-       e: () => Qk,
-       i: () => Yk
-     });
-     const rk = [9];
- 
-     function Yk(kk) {
-       return rk.includes(kk)
-     }
- 
-     function Qk(kk) {
-       return null !== kk && kk >= 3 && kk < rk[0]
-     }
+   8044: (EE, mE, XE) => {
+     EE.exports = XE(8052)()
```

#### 21. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L20097-L20117` → after: `L515-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/153.js#L515-L516) · [Before (L20097-L20117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/153.js#L20097-L20117)

```diff
-   42556: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => wk,
-       e: () => Qk,
-       i: () => Yk
-     });
-     const rk = [.25, .5, 1, 2, 4, 8, 16];
- 
-     function Yk(kk, Rk) {
-       const jk = rk;
-       let Yk = jk.indexOf(kk);
-       return -1 === Yk && (Yk = jk.findIndex((Rk => Rk >= kk)), -1 === Yk && (Yk = jk.length - 1)), "up" === Rk ? jk[Math.min(Yk + 1, jk.length - 1)] : jk[Math.max(Yk - 1, 0)]
-     }
- 
-     function Qk(kk) {
-       return kk <= rk[0]
- ... (5 more removed lines; see GitHub link above)
+   8061: EE => {
+     EE.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
```

#### 22. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L20119-L20127` → after: `L518-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L518-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/153.js#L518-L520) · [Before (L20119-L20127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/153.js#L20119-L20127)

```diff
-   42042: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => Uk,
-       g: () => Qk,
-       h: () => Ck,
-       l: () => Tk,
-       p: () => ck,
-       r: () => Ek,
-       u: () => yk
+   10177: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       default: () => hE
```

#### 23. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L20129-L20132` → after: `L522-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L522-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/153.js#L522-L523) · [Before (L20129-L20132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/153.js#L20129-L20132)

```diff
-     var rk = jk(29),
-       Yk = jk(1802);
-     const Qk = "clientGameKillfeedChanged";
-     let wk = null;
+     var uE = function() {
+         if ("undefined" !== typeof Map) return Map;
```

#### 24. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L20134-L20136` → after: `L525-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L525-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/153.js#L525-L579) · [Before (L20134-L20136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/153.js#L20134-L20136)

```diff
-     function Tk() {
-       return (0, Yk.i)() ? null : wk
-     }
+         function EE(EE, mE) {
+           var XE = -1;
+           return EE.some((function(EE, uE) {
+             return EE[0] === mE && (XE = uE, !0)
+           })), XE
+         }
+         return function() {
+           function mE() {
+             this.__entries__ = []
+           }
+           return Object.defineProperty(mE.prototype, "size", {
+             get: function() {
+               return this.__entries__.length
+             },
+             enumerable: !0,
+             configurable: !0
+ ... (39 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L20138-L20140` → after: `L581-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L581-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/153.js#L581-L583) · [Before (L20138-L20140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/153.js#L20138-L20140)

```diff
-     function ck() {
-       rk.l.EA(Qk)
-     }
+             function pE() {
+               XE && (XE = !1, EE()), uE && DE()
+             }
```

#### 26. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L20142-L20148` → after: `L585-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L585-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/153.js#L585-L587) · [Before (L20142-L20148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/153.js#L20142-L20148)

```diff
-     function yk(kk) {
-       return wk = kk, ck(), () => {
-         wk === kk && (wk = null, ck())
-       }
-     }
-     const Uk = "clientGameHeldItemLabelChanged";
-     let Ak = null;
+             function UE() {
+               lE(pE)
+             }
```

#### 27. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L20150-L20152` → after: `L589-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L589-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/153.js#L589-L649) · [Before (L20150-L20152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/153.js#L20150-L20152)

```diff
-     function Ck() {
-       return (0, Yk.i)() ? null : Ak
-     }
+             function DE() {
+               var EE = Date.now();
+               if (XE) {
+                 if (EE - OE < 2) return;
+                 uE = !0
+               } else XE = !0, uE = !1, setTimeout(UE, mE);
+               OE = EE
+             }
+             return DE
+           }(this.refresh.bind(this), 20)
+         }
+         return EE.prototype.addObserver = function(EE) {
+           ~this.observers_.indexOf(EE) || this.observers_.push(EE), this.connected_ || this.connect_()
+         }, EE.prototype.removeObserver = function(EE) {
+           var mE = this.observers_,
+             XE = mE.indexOf(EE);
+ ... (45 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L20155-L20157` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/153.js#L652) · [Before (L20155-L20157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/153.js#L20155-L20157)

```diff
-       return Ak = kk, rk.l.EA(Uk), () => {
-         Ak === kk && (Ak = null, rk.l.EA(Uk))
-       }
+       return parseFloat(EE) || 0
```

#### 29. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L20207-L20222` → after: `L656-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L656-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/153.js#L656-L659) · [Before (L20207-L20222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/153.js#L20207-L20222)

```diff
-       return `team-${kk.iconName}`
-     }
-     const nk = new Map;
-     for (const [Hk, Zk] of Object.entries(lk)) {
-       const kk = qk(Zk),
-         Rk = dk.B[Hk];
-       Rk && nk.set(Rk.toLowerCase(), {
-         icon: kk,
-         mainRGB: "transparent",
-         chatTag: [],
-         nameTag: {
-           iconRGB: "white",
-           iconShadowRGB: "black"
-         },
-         visible: !0
-       })
+       for (var mE = [], XE = 1; XE < arguments.length; XE++) mE[XE - 1] = arguments[XE];
+       return mE.reduce((function(mE, XE) {
+         return mE + LE(EE["border-" + XE + "-width"])
+       }), 0)
```

#### 30. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L20228-L20232` → after: `L663-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L663-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/153.js#L663-L692) · [Before (L20228-L20232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/153.js#L20228-L20232)

```diff
-       if (kk !== Kk) {
-         Kk = kk;
-         for (const kk of ak) kk()
-       }
-     }
+       var mE = EE.clientWidth,
+         XE = EE.clientHeight;
+       if (!mE && !XE) return cE;
+       var uE = IE(EE).getComputedStyle(EE),
+         OE = function(EE) {
+           for (var mE = {}, XE = 0, uE = ["top", "right", "bottom", "left"]; XE < uE.length; XE++) {
+             var OE = uE[XE],
+               pE = EE["padding-" + OE];
+             mE[OE] = LE(pE)
+           }
+           return mE
+         }(uE),
+         pE = OE.left + OE.right,
+         lE = OE.top + OE.bottom,
+         UE = LE(uE.width),
+         DE = LE(uE.height);
+ ... (14 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L20235-L20236` → after: `L695-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L695-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/153.js#L695-L698) · [Before (L20235-L20236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/153.js#L20235-L20236)

```diff
-       var Rk;
-       return "string" === typeof kk && Kk && null !== (Rk = nk.get(kk.toLowerCase())) && void 0 !== Rk ? Rk : null
+       return OE ? AE(EE) ? function(EE) {
+         var mE = EE.getBBox();
+         return oE(0, 0, mE.width, mE.height)
+       }(EE) : eE(EE) : cE
```

#### 32. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L20239-L20241` → after: `L701-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L701-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/153.js#L701-L706) · [Before (L20239-L20241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/153.js#L20239-L20241)

```diff
-     function Fk(kk) {
-       return ak.add(kk), () => {
-         ak.delete(kk)
+     function oE(EE, mE, XE, uE) {
+       return {
+         x: EE,
+         y: mE,
+         width: XE,
+         height: uE
```

#### 33. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L20244-L20264` → after: `L709-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L709-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/153.js#L709-L799) · [Before (L20244-L20264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/153.js#L20244-L20264)

```diff
-   },
-   13934: kk => {
-     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
-   },
-   22033: kk => {
-     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm … [truncated]
-   },
-   23991: kk => {
-     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
-   },
-   24e3: kk => {
-     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
-   },
-   24007: kk => {
-     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
-   },
- ... (5 more removed lines; see GitHub link above)
+     var JE = function() {
+         function EE(EE) {
+           this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = oE(0, 0, 0, 0), this.target = EE
+         }
+         return EE.prototype.isActive = function() {
+           var EE = PE(this.target);
+           return this.contentRect_ = EE, EE.width !== this.broadcastWidth || EE.height !== this.broadcastHeight
+         }, EE.prototype.broadcastRect = function() {
+           var EE = this.contentRect_;
+           return this.broadcastWidth = EE.width, this.broadcastHeight = EE.height, EE
+         }, EE
+       }(),
+       TE = function(EE, mE) {
+         var XE = function(EE) {
+           var mE = EE.x,
+             XE = EE.y,
+ ... (75 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/154.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/154.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df)

#### 1. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L4-L62` → after: `L5-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L5-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/154.js#L5-L14) · [Before (L4-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/154.js#L4-L62)

```diff
-   39100: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => Ck
-     });
-     var rk = jk(1606),
-       Yk = jk(1383),
-       Qk = jk.n(Yk),
-       wk = jk(1995),
-       Tk = jk(1992),
-       ck = jk(2782),
-       yk = jk(2571),
-       Uk = jk(1413);
- 
-     function Ak(kk) {
-       return Array.isArray(kk) ? kk.map((kk => "object" === typeof kk && "style" in kk && kk.style ? {
-         ...kk,
- ... (43 more removed lines; see GitHub link above)
+   41179: (EE, mE) => {
+     var XE = "anchor",
+       uE = [9875],
+       OE = "f13d",
+       pE = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+     mE.b = {
+       prefix: "fas",
+       iconName: XE,
+       icon: [576, 512, uE, OE, pE]
+     }, mE.f = mE.b
```

#### 2. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L64-L66` → after: `L16-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/154.js#L16-L18) · [Before (L64-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/154.js#L64-L66)

```diff
-   7922: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => Tk
+   10471: (EE, mE) => {
+     Object.defineProperty(mE, "__esModule", {
+       value: !0
```

#### 3. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L68-L95` → after: `L20-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/154.js#L20-L28) · [Before (L68-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/154.js#L68-L95)

```diff
-     var rk = jk(76),
-       Yk = jk(1383),
-       Qk = jk.n(Yk),
-       wk = jk(1413);
- 
-     function Tk(kk) {
-       let {
-         columns: Rk,
-         rows: jk,
-         getRowKey: Yk,
-         renderRow: Tk,
-         className: ck
-       } = kk;
-       return (0, wk.jsxs)("table", {
-         className: Qk()("Table", ck),
-         children: [(0, wk.jsx)("thead", {
- ... (12 more removed lines; see GitHub link above)
+     var XE = "bolt",
+       uE = [9889, "zap"],
+       OE = "f0e7",
+       pE = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     mE.definition = {
+       prefix: "fas",
+       iconName: XE,
+       icon: [448, 512, uE, OE, pE]
+     }, mE.faBolt = mE.definition, mE.prefix = "fas", mE.iconName = XE, mE.width = 448, mE.height = 512, mE.ligatures = uE, mE.unicode = OE, mE.svgPathData = pE, mE.aliases = uE
```

#### 4. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L97-L136` → after: `L30-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L30-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/154.js#L30-L39) · [Before (L97-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/154.js#L97-L136)

```diff
-   42042: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => Uk,
-       g: () => Qk,
-       h: () => Ck,
-       l: () => Tk,
-       p: () => ck,
-       r: () => Ek,
-       u: () => yk
-     });
-     var rk = jk(29),
-       Yk = jk(1802);
-     const Qk = "clientGameKillfeedChanged";
-     let wk = null;
- 
-     function Tk() {
- ... (24 more removed lines; see GitHub link above)
+   10548: (EE, mE) => {
+     var XE = "circle",
+       uE = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
+       OE = "f111",
+       pE = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
+     mE.c = {
+       prefix: "fas",
+       iconName: XE,
+       icon: [512, 512, uE, OE, pE]
+     }, mE.d = mE.c
```

#### 5. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L138-L166` → after: `L41-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L41-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/154.js#L41-L50) · [Before (L138-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/154.js#L138-L166)

```diff
-   66241: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => Qk,
-       g: () => wk
-     });
-     var rk = jk(29),
-       Yk = jk(1894);
-     class Qk {
-       constructor(kk, Rk) {
-         this.sliceEvent = kk, this.slices = Rk, this.seq = 0
-       }
-       get(kk) {
-         return this.slices[kk]
-       }
-       set(kk, Rk) {
-         this.slices[kk] = Rk, rk.l.EA(this.sliceEvent(kk), Rk, !0)
- ... (13 more removed lines; see GitHub link above)
+   41181: (EE, mE) => {
+     var XE = "cloud",
+       uE = [9729],
+       OE = "f0c2",
+       pE = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
+     mE.d = {
+       prefix: "fas",
+       iconName: XE,
+       icon: [576, 512, uE, OE, pE]
+     }, mE.e = mE.d
```

#### 6. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L168-L197` → after: `L52-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L52-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/154.js#L52-L61) · [Before (L168-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/154.js#L168-L197)

```diff
-   66286: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => Tk
-     });
-     var rk = jk(1383),
-       Yk = jk.n(rk),
-       Qk = jk(42236),
-       wk = jk(1413);
- 
-     function Tk(kk) {
-       let {
-         place: Rk,
-         hidden: jk = !1,
-         children: rk
-       } = kk;
-       return "OverHotbar" !== Rk ? (0, wk.jsx)("div", {
- ... (14 more removed lines; see GitHub link above)
+   41183: (EE, mE) => {
+     var XE = "club",
+       uE = [9827],
+       OE = "f327",
+       pE = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
+     mE.c = {
+       prefix: "fas",
+       iconName: XE,
+       icon: [512, 512, uE, OE, pE]
+     }, mE.f = mE.c
```

#### 7. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L199-L279` → after: `L63-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L63-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/154.js#L63-L72) · [Before (L199-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/154.js#L199-L279)

```diff
-   66217: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => wk,
-       f: () => ck
-     });
-     var rk = jk(66223),
-       Yk = jk(46397),
-       Qk = jk(29);
-     const wk = "clientGame:mapVote";
-     class Tk {
-       constructor(kk, Rk) {
-         this.EA = kk, this.api = Rk, this.view = {
-           hidden: !1,
-           pending: null
-         }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = kk => {
-           this.unsent = !0, this.set({
- ... (65 more removed lines; see GitHub link above)
+   41190: (EE, mE) => {
+     var XE = "diamond",
+       uE = [9830],
+       OE = "f219",
+       pE = "M17 215L215 17C225.9 6.1 240.6 0 256 0s30.1 6.1 41 17L495 215c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41L297 495c-10.9 10.9-25.6 17-41 17s-30.1-6.1-41-17L17 297C6.1 286.1 0 271.4 0 256s6.1-30.1 17-41z";
+     mE.e = {
+       prefix: "fas",
+       iconName: XE,
+       icon: [512, 512, uE, OE, pE]
+     }, mE.g = mE.e
```

#### 8. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L281-L283` → after: `L74-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L74-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/154.js#L74-L120) · [Before (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/154.js#L281-L283)

```diff
-   66280: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => YR
+   10872: (EE, mE) => {
+     var XE = "flag",
+       uE = [127988, 61725],
+       OE = "f024",
+       pE = "M64 32C64 14.3 49.7 0 32 0S0 14.3 0 32L0 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-121.6 62.7-18.8c41.9-12.6 87.1-8.7 126.2 10.9 42.7 21.4 92.5 24 137.2 7.2l37.1-13.9c12.5-4.7 20.8-16.6 20.8-30l0-247.7c0-23-24.2-38-44.8-27.7l-11.8 5.9c-44.9 22.5-97.8 22.5-142.8 0-36.4- … [truncated]
+     mE.e = {
+       prefix: "fas",
+       iconName: XE,
+       icon: [448, 512, uE, OE, pE]
+     }, mE.h = mE.e
+   },
+   11013: (EE, mE) => {
+     var XE = "heart",
+       uE = [128153, 128154, 128155, 128156, 128420, 129293, 129294, 129505, 9829, 10084, 61578],
+       OE = "f004",
+       pE = "M241 87.1l15 20.7 15-20.7C296 52.5 336.2 32 378.9 32 452.4 32 512 91.6 512 165.1l0 2.6c0 112.2-139.9 242.5-212.9 298.2-12.4 9.4-27.6 14.1-43.1 14.1s-30.8-4.6-43.1-14.1C139.9 410.2 0 279.9 0 167.7l0-2.6C0 91.6 59.6 32 133.1 32 175.8 32 216 52.5 241 87.1z";
+ ... (31 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L285-L315` → after: `L122-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L122-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/154.js#L122-L215) · [Before (L285-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/154.js#L285-L315)

```diff
-     var rk = jk(76),
-       Yk = jk(1383),
-       Qk = jk.n(Yk),
-       wk = jk(66223),
-       Tk = jk(42236),
-       ck = jk(1867),
-       yk = jk(39100),
-       Uk = jk(2686),
-       Ak = jk(2677),
-       Ck = jk(7920),
-       Ek = jk(1606),
-       Gk = jk(4260),
-       Lk = jk(2575),
-       Dk = jk(6978),
-       bk = jk(5331),
-       Bk = jk(1963),
- ... (15 more removed lines; see GitHub link above)
+     var XE = "plus",
+       uE = [10133, 61543, "add"],
+       OE = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
+     mE.definition = {
+       prefix: "fas",
+       iconName: XE,
+       icon: [448, 512, uE, "2b", OE]
+     }, mE.faPlus = mE.definition, mE.prefix = "fas", mE.iconName = XE, mE.width = 448, mE.height = 512, mE.ligatures = uE, mE.unicode = "2b", mE.svgPathData = OE, mE.aliases = uE
+   },
+   11528: (EE, mE) => {
+     var XE = "snowflake",
+       uE = [10052, 10054],
+       OE = "f2dc",
+       pE = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
+     mE.c = {
+       prefix: "fas",
+ ... (78 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L318-L336` → after: `L218-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L218-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/154.js#L218-L294) · [Before (L318-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/154.js#L318-L336)

```diff
-     new RegExp("^[A-Za-z0-9_-]{1,64}$");
- 
-     function Hk(kk) {
-       var Rk;
-       let jk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fk;
-       return null !== (Rk = (0, zk.b)(jk, kk)) && void 0 !== Rk ? Rk : null
-     }
-     var Zk = jk(46397),
-       tk = jk(2287),
-       Xk = jk(4721);
-     var xk = jk(4277),
-       Jk = jk(2604),
-       Nk = jk(1760),
-       vk = jk(1591),
-       fk = jk(4655),
-       ik = jk(1413);
- ... (3 more removed lines; see GitHub link above)
+     var uE = (mE = EE.exports = XE).code = mE.codes = {
+         backspace: 8,
+         tab: 9,
+         enter: 13,
+         shift: 16,
+         ctrl: 17,
+         alt: 18,
+         "pause/break": 19,
+         "caps lock": 20,
+         esc: 27,
+         space: 32,
+         "page up": 33,
+         "page down": 34,
+         end: 35,
+         home: 36,
+         left: 37,
+ ... (61 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L338-L341` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/154.js#L296) · [Before (L338-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/154.js#L338-L341)

```diff
-     function Pk() {
-       var kk, Rk;
-       return null !== (kk = null === (Rk = Hk(wk.e)) || void 0 === Rk ? void 0 : Rk.price) && void 0 !== kk ? kk : null
-     }
+     function OE() {}
```

#### 12. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L343-L411` → after: `L298-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L298-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/154.js#L298-L303) · [Before (L343-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/154.js#L343-L411)

```diff
-     function mk(kk, Rk, jk, Yk) {
-       const {
-         t: Qk
-       } = (0, nk.D)(), [Tk, ck] = (0, rk.useState)(!1), [yk, Uk] = (0, rk.useState)(!1), Ak = Yk && "open" === (null === kk || void 0 === kk ? void 0 : kk[0]) ? kk[1] : null, Ck = Yk && "pending" === (null === kk || void 0 === kk ? void 0 : kk[0]);
-       (0, rk.useEffect)((() => {
-         if (!Yk) return;
-         Rk.showAddMap(!0);
-         const kk = setInterval((() => {
-           Rk.showAddMap(!0)
-         }), Vk);
-         return () => {
-           clearInterval(kk), Rk.showAddMap(!1)
-         }
-       }), [Yk, Rk]), (0, rk.useEffect)((() => {
-         if (!yk) return;
-         const kk = setTimeout((() => {
- ... (53 more removed lines; see GitHub link above)
+     function pE() {}
+     pE.resetWarningCache = OE, EE.exports = function() {
+       function EE(EE, mE, XE, OE, pE, lE) {
+         if (lE !== uE) {
+           var UE = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw UE.name = "Invariant Violation", UE
```

#### 13. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L512-L842` → after: `L307-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L307-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/154.js#L307-L334) · [Before (L512-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/154.js#L512-L842)

```diff
-     function Ok(kk) {
-       let {
-         name: Rk,
-         src: jk,
-         onPick: Yk
-       } = kk;
-       const [Qk, wk] = (0, rk.useState)(!1);
-       return (0, ik.jsxs)(Ek.b, {
-         as: "button",
-         level: 2,
-         surface: "tint",
-         type: "button",
-         className: "MapAddPickerMap",
-         ...(0, Kk.h)(Yk, "pointerup"),
-         children: [(0, ik.jsx)("span", {
-           className: "MapAddPickerMapImage",
- ... (315 more removed lines; see GitHub link above)
+       function mE() {
+         return EE
+       }
+       EE.isRequired = EE;
+       var XE = {
+         array: EE,
+         bigint: EE,
+         bool: EE,
+         func: EE,
+         number: EE,
+         object: EE,
+         string: EE,
+         symbol: EE,
+         any: EE,
+         arrayOf: mE,
+         element: EE,
+ ... (12 more added lines; see GitHub link above)
```
