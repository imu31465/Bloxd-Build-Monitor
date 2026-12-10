# Changed — Bundle Modifications Report (Part 004 / 073)

- **Updated at**: `2026-12-11T01:40 JST`
- **Part**: `4 / 73` (**257** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 003](part-003.md) · [Part 005 →](part-005.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/106.js` (usu52f.2792ba6c → u5xdw.1043d2f9 · continued)

- **File**: `bundles/bloxd.io/chunks/js/106.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e)

#### 1. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/106.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/106.js#L4)

```diff
-   6981: (ss, ws, Gs) => {
+   8986: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/106.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/106.js#L6)

```diff
-       reportCarriedGlLossWait: () => ns
+       AdinPlaySdkAdaptor: () => Ur
```

#### 3. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L8-L15` → after: `L8-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L8-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/106.js#L8-L369) · [Before (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/106.js#L8-L15)

```diff
-     var us = Gs(6172);
- 
-     function ns(ss) {
-       try {
-         (0, us.d)(ss.message, ss.code, void 0, {}, {})
-       } catch (ws) {
-         console.warn("Couldn't report the last page's WebGL context wait", ws)
-       }
+     var mr = or(1579),
+       xr = or(1310),
+       Vr = or(867),
+       Zr = or(5303),
+       dr = or(5310);
+ 
+     function Rr(rr) {
+       let Wr = 0;
+       rr("addEventListener", 2, ((rr, or) => {
+         if (!or) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
+         !1 === rr.gdprApplies && (0, Zr.noteNoGdprChoiceComing)();
+         const mr = function(rr) {
+           const Wr = "useractioncomplete" === rr.eventStatus || "tcloaded" === rr.eventStatus && !!rr.tcString;
+           return rr.gdprApplies && Wr ? dr.b.every((Wr => !0 === rr.purpose.consents[Wr])) : null
+         }(rr);
+         if (null === mr) return;
+ ... (346 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/107.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/107.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa)

#### 1. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/107.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/107.js#L2)

```diff
- export const ids = [107, 123];
+ export const ids = [107];
```

#### 2. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L4-L23` → after: `L4-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L4-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/107.js#L4-L102) · [Before (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/107.js#L4-L23)

```diff
-     7107: (ss, ws, Gs) => {
-       Gs.d(ws, {
-         d: () => Qs,
-         g: () => Ms
-       });
-       var us = Gs(1294),
-         ns = Gs.n(us),
-         cs = Gs(67),
-         Es = Gs(1389),
-         Ks = Gs(7115),
-         bs = Gs(2277),
-         os = Gs(3882),
-         Zs = Gs(7121),
-         Us = Gs(1481);
-       const Ps = new WeakMap;
-       let xs = 0;
- ... (4 more removed lines; see GitHub link above)
+   6877: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => dr,
+       f: () => Rr,
+       g: () => Sr,
+       j: () => Zr,
+       k: () => Er,
+       n: () => Br
+     });
+     var mr = or(1587),
+       xr = or(6886);
+     const Vr = "skyblock_hub";
+ 
+     function Zr() {
+       var rr;
+       const Wr = (0, mr.c)();
+ ... (83 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L26-L41` → after: `L106-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L106-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/107.js#L106-L108) · [Before (L26-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/107.js#L26-L41)

```diff
-       function ks(ss) {
-         let {
-           piece: ws
-         } = ss;
-         return "space" === ws.kind ? (0, Us.jsx)(Us.Fragment, {
-           children: ws.text
-         }) : (0, Us.jsx)("span", {
-           className: "DialogueWord",
-           style: {
-             "--word-delay": `${ws.delayMs}ms`
-           },
-           children: (0, Us.jsx)(Ks.d, {
-             text: "icon" === ws.kind ? `[[${ws.icon}]]` : ws.text
-           })
-         })
-       }
+     function nr(rr) {
+       return Xr(rr, null, "a leaderboard's rows")
+     }
```

#### 4. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L43-L66` → after: `L110-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L110-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/107.js#L110-L114) · [Before (L43-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/107.js#L43-L66)

```diff
-       function Qs(ss) {
-         let {
-           display: ws
-         } = ss;
-         const {
-           selectedLanguage: Gs
-         } = (0, Es.B)(), us = (0, cs.useMemo)((() => (0, Zs.e)((0, Zs.h)(ws).plan.pieces)), [ws, Gs.code]);
-         return (0, Us.jsxs)("div", {
-           className: ns()("Dialogue", {
-             DialogueAnimateIn: !1 !== ws.animateIn
-           }),
-           children: [ws.speakerName && (0, Us.jsx)(bs.b, {
-             text: ws.speakerName,
-             className: "DialogueSpeaker"
-           }), (0, Us.jsx)("p", {
-             className: "DialogueLine",
- ... (8 more removed lines; see GitHub link above)
+     function Sr(rr, Wr) {
+       var or, mr;
+       return null !== Wr && void 0 !== Wr ? Wr : {
+         status: null !== (or = rr.status) && void 0 !== or ? or : "loading",
+         entries: null !== (mr = rr.entries) && void 0 !== mr ? mr : []
```

#### 5. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L68-L116` → after: `L116-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L116-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/107.js#L116-L160) · [Before (L68-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/107.js#L68-L116)

```diff
-       const Ms = (0, cs.memo)((function() {
-         const ss = (0, os.i)("dialogue");
-         return (0, Us.jsx)("div", {
-           className: "DialogueAnchor",
-           "data-camera-keeper": "",
-           role: "status",
-           "aria-live": "polite",
-           "aria-atomic": "true",
-           children: ss && (0, Us.jsx)(Qs, {
-             display: ss
-           }, qs(ss))
-         })
-       }))
-     },
-     6987: (ss, ws, Gs) => {
-         Gs.r(ws), Gs.d(ws, {
- ... (33 more removed lines; see GitHub link above)
+     }
+ 
+     function Er(rr, Wr) {
+       return "number" === typeof rr && Number.isFinite(rr) && rr > 0 ? rr : Wr
+     }
+ 
+     function Br(rr, Wr) {
+       const or = Er(rr.size, 1);
+       let mr = Er(rr.width, Er(2.5 * or, 2.5)),
+         xr = Er(rr.height, Er(3.75 * or, 3.75));
+       Number.isFinite(Vr * xr / mr) && Number.isFinite(Zr * mr / xr) || (mr = 2.5, xr = 3.75);
+       const dr = xr / mr,
+         Rr = Math.max(1, Math.min(Vr, Wr / dr));
+       return {
+         width: mr,
+         height: xr,
+ ... (29 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L118-L383` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/107.js#L162) · [Before (L118-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/107.js#L118-L383)

```diff
-             }), (0, qs.jsx)("img", {
-               src: Es,
-               alt: ""
-             })]
-           }) : (0, qs.jsx)("img", {
-             className: cs()("DocsPixelIcon", us),
-             src: Es,
-             alt: "",
-             "aria-hidden": "true",
-             style: ns
-           })
-         }
-         const Ms = 1500;
- 
-         function ls() {
-           const [ss, ws] = (0, us.useState)(null);
- ... (250 more removed lines; see GitHub link above)
+               rr.fillText(Rr, or, mr)
```

#### 7. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L385-L545` → after: `L164-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L164-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/107.js#L164-L208) · [Before (L385-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/107.js#L385-L545)

```diff
-             Plugins: {
-               icon: "puzzle",
-               summary: "Reusable first-party World Code features, imported from @plugins."
-             },
-             "Building a SessionBasedGame": {
-               icon: "trophy",
-               summary: "A full team game: lobby, teams, map voting, rounds and a winner."
-             },
-             "Interactable NPCs": {
-               icon: "speech-bubble",
-               summary: "Entities players talk to or use, such as shopkeepers and guards."
-             },
-             Dialogue: {
-               icon: "volume",
-               summary: "Lines of dialogue below the crosshair, read out a syllable at a time in a voice."
-             },
- ... (145 more removed lines; see GitHub link above)
+             Qr = Wr => {
+               rr.fillStyle = pr, rr.globalAlpha = .15, rr.fillRect(24, Wr, 976, 2), rr.globalAlpha = 1
+             },
+             Fr = null === Dr ? null : (0, xr.wc)(Dr),
+             ar = rr => null !== Fr && rr.playerHash === Fr,
+             Cr = Ur(Er.entries, mr.n),
+             Ar = "ready" === Er.status && Cr.length > 0,
+             fr = null === Br ? [] : Ur(Br.entries, dr),
+             wr = Cr.some(ar),
+             Or = null === Br ? null : function(rr) {
+               const Wr = rr;
+               if (!Wr || !Number.isFinite(Wr.rank) || !Number.isFinite(Wr.tied) || !Number.isFinite(Wr.total)) return null;
+               return Wr
+             }(Br.standing),
+             kr = fr.find(ar),
+             hr = Cr.find(ar),
+ ... (29 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L547-L568` → after: `L210-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L210-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/107.js#L210-L217) · [Before (L547-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/107.js#L547-L568)

```diff
-             if (ps(ss, ns)) return {
-               page: ss,
-               anchor: ns
-             }
-           }
-           return {
-             page: us,
-             anchor: ns
-           }
-         }
-         const Ys = {
-           Examples: {
-             pageId: "snippets",
-             anchor: ""
-           },
-           Notes: {
- ... (6 more removed lines; see GitHub link above)
+           if (Ar)
+             for (const [mr, xr] of Cr.entries()) sr(xr, br[mr], 208 + (mr + .5) * ur, mr % 2 === 0);
+           else {
+             const rr = "error" === Er.status,
+               Wr = rr ? "Couldn't load leaderboard" : "ready" === Er.status ? "No scores yet" : "Loading leaderboard\u2026",
+               or = rr ? "Trying again shortly" : "ready" === Er.status ? "Be the first on the board!" : "Fetching the top players",
+               mr = (208 + Tr) / 2;
+             lr(Wr, 512, mr - 28, 40, rr ? xr.E.redUiText : pr, 960, "center"), lr(or, 512, mr + 27, 30, Kr, 960, "center")
```

#### 9. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L570-L601` → after: `L219-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L219-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/107.js#L219-L226) · [Before (L570-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/107.js#L570-L601)

```diff
-         };
- 
-         function as(ss, ws) {
-           let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
-           const us = ws.slug ? `${ss}/${ws.slug}` : ss;
-           return Gs ? `${us}#${Gs}` : us
-         }
-         var fs = Gs(7039);
-         const Ns = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
-           Xs = new Set(["GameApi", "Console", "_TypeOf"]),
-           As = 4;
- 
-         function ds(ss) {
-           let ws = ss.length;
-           for (; ws > 0 && "" === ss[ws - 1].trim();) ws--;
-           return ss.slice(0, ws)
- ... (16 more removed lines; see GitHub link above)
+           const yr = Tr + gr * ur / 2;
+           if (null === er) Qr(yr);
+           else {
+             const Wr = null === Or ? 0 : Or.tied - 1,
+               or = `YOUR RANK #${Rr.format(er)}${null===Or?"":` of ${Rr.format(Or.total)}`}`;
+             rr.font = "bold 36px 'Jetbrains Mono', monospace";
+             const mr = Math.max(20, Math.min(36, Math.floor(34560 / rr.measureText(or).width)));
+             lr(or, 512, yr - (Wr > 0 ? 15 : 0), mr, Lr, 960, "center"), Wr > 0 && lr(`Tied with ${Rr.format(Wr)} other${1===Wr?"":"s"}`, 512, yr + 24, 24, Kr, 960, "center")
```

#### 10. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L603-L687` → after: `L228-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L228-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/107.js#L228-L314) · [Before (L603-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/107.js#L603-L687)

```diff
-         }
- 
-         function sw(ss) {
-           var ws;
-           const Gs = ss.split("\n"),
-             us = Gs.flatMap(((ss, ws) => Ns.test(ss) ? [ws] : []));
-           let ns = is(Gs.slice(0, null !== (ws = us[0]) && void 0 !== ws ? ws : Gs.length)).doc;
-           return us.map(((ss, ws) => {
-             var cs;
-             const Es = is(Gs.slice(ss, null !== (cs = us[ws + 1]) && void 0 !== cs ? cs : Gs.length)),
-               Ks = {
-                 name: Gs[ss].match(Ns)[1],
-                 doc: ns,
-                 lines: Es.lines
-               };
-             return ns = Es.doc, Ks
- ... (69 more removed lines; see GitHub link above)
+           if (null === Br) return;
+           const ir = Yr + dr * ur / 2;
+           if (wr) lr(`You're in the top ${mr.n}!`, 512, ir, 40, Lr, 960, "center");
+           else if (0 === fr.length) lr("You're not on this board yet", 512, ir, 34, Kr, 960, "center");
+           else
+             for (const [mr, xr] of fr.entries()) sr(xr, Gr[mr], Yr + (mr + .5) * ur, mr % 2 === 0)
+         }(rr, Xr, nr, Zr.layoutHeight)
+     }
+ 
+     function Ur(rr, Wr) {
+       return Array.isArray(rr) ? rr.slice(0, Wr).filter((rr => rr && Number.isFinite(rr.rank) && Number.isFinite(rr.value))) : []
+     }
+ 
+     function zr(rr, Wr) {
+       const or = [];
+       let mr = !1;
+ ... (71 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L689-L741` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/107.js#L316-L317) · [Before (L689-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/107.js#L689-L741)

```diff
-               };
-               for (const cs of Gs.lines.slice(1, -1)) {
-                 const ss = cs.match(/^\t([\w$]+): (.+)$/);
-                 ss ? (ns(), us = {
-                   name: ss[1],
-                   lines: [ss[2]]
-                 }) : us && us.lines.push(cs.replace(/^\t/, ""))
-               }
-               return ns(), ws
-             }(ws),
-             us = new Map;
-           for (const ns of ws) Xs.has(ns.name) || us.has(ns.name) || us.set(ns.name, nw(ns, Gs));
-           return us
-         }
-         let Jw, Kw, jw;
- 
- ... (37 more removed lines; see GitHub link above)
+               });
+               continue
```

#### 12. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L743` → after: `L319-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L319-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/107.js#L319-L338) · [Before (L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/107.js#L743)

```diff
-             for (const [ss, ws] of(Jw ??= Ew(fs.default), Jw)) jw.has(ss) || jw.set(ss, ws)
+             if (0 === Vr.text.length) continue;
+             const rr = mr[mr.length - 1].items.reduce(((rr, Wr) => rr + ("text" === Wr.content.kind ? Rr(Wr.content.text) : Wr.chars)), 0);
+             gr(Vr.text, rr).forEach(((rr, Wr) => {
+               Wr > 0 && mr.push({
+                 width: 0,
+                 height: 0,
+                 y: 0,
+                 items: []
+               }), rr.length > 0 && mr[mr.length - 1].items.push({
+                 content: {
+                   ...Vr,
+                   text: rr
+                 },
+                 chars: rr.length,
+                 size: {
+                   x: 0,
+ ... (4 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L745-L774` → after: `L340-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L340-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/107.js#L340-L350) · [Before (L745-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/107.js#L745-L774)

```diff
-           return jw
-         }
-         const Zw = {
-           BlockName: "blockNames",
-           BlockNameOrId: "blockNames",
-           ItemName: "itemNames",
-           Song: "sounds",
-           ParticlePresetId: "particles",
-           PlayerPose: "skins",
-           IngameIconName: "icons",
-           ClientOptions: "clientOptions",
-           ClientOption: "clientOptions",
-           OtherEntitySettings: "entitySettings",
-           OtherEntitySetting: "entitySettings",
-           MobSettings: "mobSettings",
-           MobSetting: "mobSettings",
- ... (14 more removed lines; see GitHub link above)
+           let xr = Xr.b.VERTICAL_PADDING / 2;
+           for (const Vr of mr) {
+             if (0 === Vr.items.length) continue;
+             const {
+               width: rr,
+               height: mr,
+               sizes: Zr
+             } = (0, Xr.d)(Vr.items.map((rr => rr.content)), Wr, or);
+             Vr.items.forEach(((rr, Wr) => {
+               rr.size = Zr[Wr]
+             })), Vr.width = rr, Vr.height = mr, Vr.y = xr, xr += mr + Xr.b.LINE_SPACING
```

#### 14. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L777-L807` → after: `L353-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L353-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/107.js#L353-L366) · [Before (L777-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/107.js#L777-L807)

```diff
-         }
- 
-         function xw(ss) {
-           const ws = ss.trim().match(/^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/);
-           return ws ? Pw().get(ws[1]) : void 0
-         }
-         var qw = Gs(1477);
-         const kw = (0, us.createContext)("/docs"),
-           Qw = (0, us.createContext)(null),
-           Mw = (0, us.createContext)(!1),
-           lw = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;
- 
-         function Cw(ss) {
-           const ws = ss.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
-           return ws ? ws[1] : null
-         }
- ... (15 more removed lines; see GitHub link above)
+         }(mr.content, Wr, or);
+       let Vr = 0,
+         Zr = Xr.b.VERTICAL_PADDING,
+         dr = 0;
+       for (const Rr of xr) {
+         Vr = Math.max(Vr, Rr.width + 2 * Xr.b.HORIZONTAL_PADDING), Zr += Rr.height + Xr.b.LINE_SPACING;
+         for (const rr of Rr.items) dr += rr.chars
+       }
+       const nr = "string" === typeof mr.backgroundColor ? mr.backgroundColor : "#22283b";
+       return {
+         width: Vr,
+         height: Zr,
+         chars: dr,
+         draw: (rr, Wr) => {
```

#### 15. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L809-L867` → after: `L368-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L368-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/107.js#L368-L381) · [Before (L809-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/107.js#L809-L867)

```diff
-           let Gs = 0;
-           for (const us of ss.matchAll(lw)) ws.push(ss.slice(Gs, us.index), (0, qs.jsx)(mw, {
-             colour: us[0]
-           }), us[0]), Gs = us.index + us[0].length;
-           return ws.push(ss.slice(Gs)), ws
-         }
- 
-         function rw(ss) {
-           let {
-             href: ws,
-             children: Gs
-           } = ss;
-           const ns = (0, us.useContext)(kw);
-           if (ws.startsWith("#")) {
-             const ss = vs(ws);
-             if (ss) return (0, qs.jsx)(Es.e, {
- ... (43 more removed lines; see GitHub link above)
+           if (rr.fillStyle = nr, rr.fillRect(0, 0, Vr, Zr), null === Wr)
+             for (const Vr of xr) Vr.items.length > 0 && (0, Xr.m)(Vr.items.map((rr => rr.content)), 0, Vr.y, Vr.height, rr, or, mr);
+           else {
+             let Vr = 0;
+             for (const Zr of xr)
+               for (const xr of Zr.items) {
+                 if (Vr >= Wr) break;
+                 const dr = "text" === xr.content.kind ? {
+                   ...xr.content,
+                   text: xr.content.text.substring(0, Wr - Vr)
+                 } : xr.content;
+                 (0, Xr.i)(dr, xr.size.x, Zr.y, Zr.height, rr, or, mr, xr.size.width), Vr += xr.chars
+               }
+           }(0, Xr.h)(mr, rr)
```

#### 16. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L869-L888` → after: `L383-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L383-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/107.js#L383-L437) · [Before (L869-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/107.js#L869-L888)

```diff
- 
-         function yw(ss) {
-           let {
-             text: ws
-           } = ss;
-           const Gs = [];
-           let ns = 0;
-           for (const us of ws.matchAll(ys.d)) {
-             us.index > ns && Gs.push(...gw(ws.slice(ns, us.index)));
-             const [, ss, cs, Es, Ks, bs] = us;
-             ss ? Gs.push((0, qs.jsx)(Dw, {
-               code: (0, ys.n)(ss, cs)
-             })) : Es ? Gs.push((0, qs.jsx)("strong", {
-               children: (0, qs.jsx)(yw, {
-                 text: Es
-               })
- ... (4 more removed lines; see GitHub link above)
+       }
+     }
+     var Sr = or(39619),
+       Er = or(400);
+ 
+     function Br(rr) {
+       const Wr = /(\d*\.?\d+)px/.exec(rr);
+       return Wr ? Number(Wr[1]) : null
+     }
+ 
+     function Nr(rr) {
+       return rr.split(/[\s,]+/).pop()
+     }
+     let Ur = !1;
+     const zr = {
+         debug: !1,
+ ... (39 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L890-L966` → after: `L439-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L439-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/107.js#L439-L447) · [Before (L890-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/107.js#L890-L966)

```diff
-             })), ns = us.index + us[0].length
-           }
-           return ns < ws.length && Gs.push(...gw(ws.slice(ns))), (0, qs.jsx)(qs.Fragment, {
-             children: Gs.map(((ss, ws) => (0, qs.jsx)(us.Fragment, {
-               children: ss
-             }, ws)))
-           })
-         }
-         const Fw = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
-           zw = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);
- 
-         function Ow(ss) {
-           let {
-             type: ws
-           } = ss;
-           const Gs = ow(),
- ... (61 more removed lines; see GitHub link above)
+             })).catch((() => {})))
+           }(Sr, zr, Dr);
+           const pr = Br(rr.font);
+           if (null === Dr && null !== pr && pr > 0) {
+             const or = Xr / pr;
+             rr.save();
+             try {
+               return rr.scale(or, or), {
+                 height: this.drawLines(rr, Wr, mr / or, xr / or, Vr / or, Zr / or, pr).height * or
```

#### 18. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L968-L970` → after: `L449-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/107.js#L449-L450) · [Before (L968-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/107.js#L968-L970)

```diff
-             };
-             return document.addEventListener("keydown", ss), () => {
-               document.removeEventListener("keydown", ss)
+             } finally {
+               rr.restore()
```

#### 19. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1115-L1319` → after: `L453-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L453-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/107.js#L453-L461) · [Before (L1115-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/107.js#L1115-L1319)

```diff
-         };
-         var Ww = Gs(405),
-           Vw = Gs(2289);
- 
-         function Lw(ss) {
-           return ss.startsWith("fa-")
-         }
-         const pw = {
-             text: "Text",
-             icon: "Icon",
-             progressBar: "Progress bar",
-             keyBinding: "Key binding",
-             other: "Other"
-           },
-           vw = {
-             text: "Text",
- ... (189 more removed lines; see GitHub link above)
+           return this.drawLines(rr, Wr, mr, xr, Vr, Zr, Xr)
+         },
+         drawLines: function(rr, Wr, or, mr, xr, Vr, Zr) {
+           const dr = or + xr,
+             Rr = mr + Vr;
+           let gr, Xr = mr + Vr / 2 + Zr / 2;
+           "right" === this.align ? (gr = dr, rr.textAlign = "right") : "left" === this.align ? (gr = or, rr.textAlign = "left") : (gr = or + xr / 2, rr.textAlign = "center");
+           for (const Er of Wr) {
+             rr.measureText(Er).width >= xr && (Wr = Wr.replace(Er, ""))
```

#### 20. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1321-L1355` → after: `L463-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L463-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/107.js#L463-L469) · [Before (L1321-L1355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/107.js#L1321-L1355)

```diff
-         }
-         const sG = /^[A-Za-z_$][\w$]*$/;
- 
-         function wG(ss) {
-           if (Array.isArray(ss)) return `[${ss.map(wG).join(", ")}]`;
-           if (ss && "object" === typeof ss) {
-             const ws = Object.entries(ss).map((ss => {
-               let [ws, Gs] = ss;
-               return `${sG.test(ws)?ws:JSON.stringify(ws)}: ${wG(Gs)}`
-             }));
-             return 0 === ws.length ? "{}" : `{ ${ws.join(", ")} }`
-           }
-           return JSON.stringify(ss)
-         }
- 
-         function GG(ss) {
- ... (19 more removed lines; see GitHub link above)
+           Wr = (0, Er.G)(Wr);
+           const nr = [],
+             Sr = Wr.split("\n"),
+             Br = this.justify ? rr.measureText("\u200a").width : 0;
+           Sr.forEach((Wr => {
+             let or = rr.measureText(Wr).width;
+             if (or <= xr) nr.push(Wr);
```

#### 21. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1357-L1393` → after: `L471-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L471-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/107.js#L471-L481) · [Before (L1357-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/107.js#L1357-L1393)

```diff
-               var us;
-               ws += null !== (us = uG[cs]) && void 0 !== us ? us : cs
-             }
-           }
-           return `"${ws}"`
-         }
- 
-         function cG(ss) {
-           if ("string" === typeof ss) return !0;
-           if (!ss || "object" !== typeof ss || Array.isArray(ss)) return !1;
-           const ws = ss;
-           return "ProgressBar" === ws.type ? "number" === typeof ws.progress : "StyledKeyBinding" === ws.type ? Vw.k.includes(ws.action) : "string" === typeof ws.icon || "string" === typeof ws.str || "string" === typeof ws.entityName || "string" === typeof ws.translationKey
-         }
- 
-         function EG(ss) {
-           let ws;
- ... (21 more removed lines; see GitHub link above)
+               let mr = Wr;
+               const Vr = xr;
+               let Zr, dr, Rr;
+               for (or = rr.measureText(mr).width; or > Vr;) {
+                 for (Zr = 0, dr = 0, Rr = ""; dr < Vr;) Zr++, Rr = mr.substr(0, Zr), dr = rr.measureText(Rr).width;
+                 Zr--, Rr = Rr.substr(0, Zr);
+                 const Wr = Zr;
+                 if (" " !== mr.substr(Zr, 1)) {
+                   for (;
+                     " " !== mr.substr(Zr, 1) && 0 !== Zr;) Zr--;
+                   0 === Zr && (Zr = Wr), Rr = mr.substr(0, Zr)
```

#### 22. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1395-L1400` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/107.js#L483) · [Before (L1395-L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/107.js#L1395-L1400)

```diff
-                 if (ns(), "`" === Ks) throw new Error("Use quotes rather than template strings.");
-                 let bs = Es + 1;
-                 for (; bs < ss.length && ss[bs] !== Ks;) bs += "\\" === ss[bs] ? 2 : 1;
-                 if (bs >= ss.length) throw new Error("A string is missing its closing quote.");
-                 const os = ss.slice(Es + 1, bs);
-                 ws += nG(os), us = bs + 1
+                 Rr = this.justify ? this.justifyLine(rr, Rr, Br, "\u200a", xr) : Rr, mr = mr.substr(Zr), or = rr.measureText(mr).width, nr.push(Rr)
```

#### 23. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1402-L1407` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/107.js#L485) · [Before (L1402-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/107.js#L1402-L1407)

```diff
-               return ns(), JSON.parse(ws)
-             }(ss.trim())
-           } catch (us) {
-             return {
-               parts: null,
-               error: us instanceof SyntaxError ? "This isn't a valid array yet." : us.message
+               or > 0 && nr.push(mr)
```

#### 24. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1410-L1420` → after: `L498-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L498-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/107.js#L498-L631) · [Before (L1410-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/107.js#L1410-L1420)

```diff
-           if (!Array.isArray(ws)) return {
-             parts: null,
-             error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
-           };
-           const Gs = ws.findIndex((ss => !cG(ss)));
-           return -1 !== Gs ? {
-             parts: null,
-             error: `Part ${Gs+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
-           } : {
-             parts: ws,
-             error: null
+         },
+         getTextHeight: function(rr, Wr) {
+           const or = rr.textBaseline;
+           rr.textBaseline = "bottom";
+           const {
+             actualBoundingBoxAscent: mr
+           } = rr.measureText(Wr);
+           return rr.textBaseline = or, mr
+         },
+         justifyLine: function(rr, Wr, or, mr, xr) {
+           const Vr = Wr.trim(),
+             Zr = rr.measureText(Vr).width,
+             dr = Vr.split(/\s+/).length - 1,
+             Rr = Math.floor((xr - Zr) / or);
+           if (dr <= 0 || Rr <= 0) return Vr;
+           const gr = Math.floor(Rr / dr);
+ ... (118 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1423-L1430` → after: `L634-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L634-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/107.js#L634-L671) · [Before (L1423-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/107.js#L1423-L1430)

```diff
-         const JG = 1 / Tw.i.clientTicksPerSecond,
-           KG = 700,
-           jG = {
-             type: null,
-             parameters: null,
-             state: null,
-             isActive: !1
-           },
+       }
+       if (rr === Fr.e.Board) return function(rr, Wr) {
+         var or;
+         if (!Wr.canSeePlayerWrittenText) return null;
+         const {
+           shared: xr,
+           w: Vr = 0,
+           h: Zr = 0
+         } = rr, dr = !Vr;
+         let Rr;
+         if (dr) {
+           var gr, Xr;
+           Rr = null !== (gr = null === xr || void 0 === xr || null === (Xr = xr.text) || void 0 === Xr ? void 0 : Xr.toString()) && void 0 !== gr ? gr : ""
+         } else {
+           if ("string" !== typeof(null === xr || void 0 === xr ? void 0 : xr.text)) return null;
+           Rr = xr.text
+ ... (22 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1432-L1493` → after: `L673-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L673-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/107.js#L673-L676) · [Before (L1432-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/107.js#L1432-L1493)

```diff
-             progressBar: Rw.progressBar.Sn,
-             timedClick: Rw.timedClick.icon,
-             gravityBar: Rw.gravityBar.icon,
-             precisionBar: Rw.precisionBar.icon,
-             rhythmClick: Rw.rhythmClick.icon
-           };
- 
-         function oG(ss) {
-           let {
-             type: ws
-           } = ss;
-           const [Gs, ns] = (0, us.useState)("ready"), [Es, Ks] = (0, us.useState)(1), [bs, os] = (0, us.useState)(!0), Zs = (0, us.useRef)(null), Us = (0, us.useRef)(null), Ps = (0, us.useRef)(null), xs = (0, us.useRef)(new Set), ks = (0, us.useRef)(!1), Ms = bG[ws], ls = (0, us. … [truncated]
-             getState: () => {
-               var ss, ws;
-               return null !== (ss = null === (ws = Ps.current) || void 0 === ws ? void 0 : ws.getState()) && void 0 !== ss ? ss : jG
-             },
- ... (46 more removed lines; see GitHub link above)
+             top: (0, Lr.h)(xr, (0, Lr.m)(rr.top)),
+             around: null !== (mr = rr.around) && void 0 !== mr ? mr : null,
+             showPlayerText: Wr.canSeePlayerWrittenText,
+             localPlayerDbId: Wr.localPlayerDbId
```

#### 27. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1495-L1568` → after: `L678-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L678-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/107.js#L678-L687) · [Before (L1495-L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/107.js#L1495-L1568)

```diff
-           return (0, qs.jsxs)("div", {
-             className: "DocsQteDemo",
-             children: [(0, qs.jsxs)("div", {
-               ref: Zs,
-               className: cs()("DocsQteStage", {
-                 Playing: "playing" === Gs
-               }),
-               tabIndex: "playing" === Gs ? 0 : -1,
-               role: "playing" === Gs ? "button" : void 0,
-               "aria-label": "playing" === Gs ? `${ws} quick time event: click or press Space` : void 0,
-               onPointerDown: ss => {
-                 0 === ss.button && Cs(!0)
-               },
-               onPointerUp: () => {
-                 Cs(!1)
-               },
- ... (58 more removed lines; see GitHub link above)
+         return {
+           width: Vr.pixelWidth,
+           height: Vr.pixelHeight,
+           draw: rr => {
+             const {
+               a: Wr,
+               d: or
+             } = rr.getTransform();
+             (0, Lr.c)(rr, Math.round(Vr.pixelWidth * Wr), Math.round(Vr.pixelHeight * or), Vr, xr, Zr)
+           }
```

#### 28. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1570-L7385` → after: `L689-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L689-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/107.js#L689-L881) · [Before (L1570-L7385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/107.js#L1570-L7385)

```diff
- 
-         function ZG(ss) {
-           let {
-             level: ws,
-             text: Gs,
-             anchor: us,
-             className: ns
-           } = ss;
-           const Es = `h${Math.min(ws,6)}`;
-           return (0, qs.jsxs)(Es, {
-                 id: us,
-                 className: cs()("DocsHeading", ns),
-                 children: [(0, qs.jsx)(yw, {
-                       text: Gs
-                     }), (0, qs.jsx)("a", {
-                         className: "DocsHeadingAnchor",
- ... (5800 more removed lines; see GitHub link above)
+       }(JSON.parse(Wr), kr, ar);
+       throw new Error(`unknown text plane kind ${rr}`)
+     }
+ 
+     function Yr(rr, Wr) {
+       Gr < Ar && (Gr++, console.warn(`[bloxd-wasm-client] ${rr}`, Wr))
+     }
+     const sr = 2 ** Math.floor(Math.log2(ar));
+ 
+     function yr(rr, Wr) {
+       let or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         mr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       try {
+         if (rr.length < 2) return [0, 0];
+         const Rr = (0, Zr.d)(Wr);
+         if (!Rr) return [0, 0];
+ ... (177 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/108.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/108.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141)

#### 1. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4-L332` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/108.js#L4-L6) · [Before (L4-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/108.js#L4-L332)

```diff
-   6995: ss => {
-     function ws(ss) {
-       return ss instanceof Map ? ss.clear = ss.delete = ss.set = function() {
-         throw new Error("map is read-only")
-       } : ss instanceof Set && (ss.add = ss.clear = ss.delete = function() {
-         throw new Error("set is read-only")
-       }), Object.freeze(ss), Object.getOwnPropertyNames(ss).forEach((Gs => {
-         const us = ss[Gs],
-           ns = typeof us;
-         "object" !== ns && "function" !== ns || Object.isFrozen(us) || ws(us)
-       })), ss
-     }
-     class Gs {
-       constructor(ss) {
-         void 0 === ss.data && (ss.data = {}), this.data = ss.data, this.isMatchIgnored = !1
-       }
- ... (313 more removed lines; see GitHub link above)
+   6894: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       reportCarriedGlLossWait: () => xr
```

#### 2. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L334-L450` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/108.js#L8) · [Before (L334-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/108.js#L334-L450)

```diff
- 
-     function Ls(ss, ws) {
-       "." === ss.input[ss.index - 1] && ws.ignoreMatch()
-     }
- 
-     function ps(ss, ws) {
-       void 0 !== ss.className && (ss.scope = ss.className, delete ss.className)
-     }
- 
-     function vs(ss, ws) {
-       ws && ss.beginKeywords && (ss.Io = "\\b(" + ss.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", ss.__beforeBegin = Ls, ss.keywords = ss.keywords || ss.beginKeywords, delete ss.beginKeywords, void 0 === ss.relevance && (ss.relevance = 0))
-     }
- 
-     function Ys(ss, ws) {
-       Array.isArray(ss.illegal) && (ss.illegal = ks(...ss.illegal))
-     }
- ... (101 more removed lines; see GitHub link above)
+     var mr = or(6197);
```

#### 3. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L453-L477` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/108.js#L11-L14) · [Before (L453-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/108.js#L453-L477)

```diff
-       function ws(ws, Gs) {
-         return new RegExp(Zs(ws), "m" + (ss.case_insensitive ? "i" : "") + (ss.unicodeRegex ? "u" : "") + (Gs ? "g" : ""))
-       }
-       class Gs {
-         constructor() {
-           this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
-         }
-         addRule(ss, ws) {
-           ws.position = this.position++, this.matchIndexes[this.matchAt] = ws, this.regexes.push([ws, ss]), this.matchAt += Qs(ss) + 1
-         }
-         compile() {
-           0 === this.regexes.length && (this.exec = () => null);
-           const ss = this.regexes.map((ss => ss[1]));
-           this.matcherRe = ws(ls(ss, {
-             joinWith: "|"
-           }), !0), this.lastIndex = 0
- ... (9 more removed lines; see GitHub link above)
+       try {
+         (0, mr.b)(rr.message, rr.code, void 0, {}, {})
+       } catch (Wr) {
+         console.warn("Couldn't report the last page's WebGL context wait", Wr)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/109.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/109.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df)

#### 1. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/109.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/109.js#L2)

```diff
- export const ids = [109];
+ export const ids = [109, 127];
```

#### 2. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L4-L116` → after: `L4-L6966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L4-L6966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/109.js#L4-L6966) · [Before (L4-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/109.js#L4-L116)

```diff
-   7005: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => ks
-     });
-     const us = '# Callbacks\n\nPlayers can use World Code in custom worlds get functions they\'ve written to run when game events happen. These special functions are called callbacks. The world code can be viewed by pressing F8 by default. Initially the world code will have this  … [truncated]
-       ns = '# Client Options\n\nA player\'s "Client Options" impact what they are capable of doing in the world. For example you can give them a double jump by setting the player\'s `airJumpCount` to `1`. Alternatively their health bar can be increased by setting their `maxHealth … [truncated]
-       cs = '# Entity Settings\n\nAn "Entity Setting" impacts how a player sees or interacts with another player or entity.\nE.g. Player 1 could have an otherEntitySetting for entity 2 as opacity set to 0.5. This means player 1 sees entity 2 as partly see-through. Player1 is the r … [truncated]
-       Es = '# Mob Settings\n\nThese impact the behaviour of mobs, what they look like, and how they sound. These can either be set on a per-mob basis or the default can be set for all mobs of a particular type.\nThese API methods allow you to modify mob settings:\n\n```js\n/**\n  … [truncated]
-       Ks = '# Vehicle Settings\n\nA vehicle is something you get into and ride, like a boat or a kart. A physics type is a list of settings describing how something moves - its weight, speed, steering, and so on. The two are separate: riding a vehicle normally changes your physic … [truncated]
-       bs = "# API Reference\n\n## addCustomKillfeedMessage\nAdd a custom killfeed message to the killfeed\n\n### Parameters:\n| Parameter | Type | Description |\n|-----------|------|-------------|\n| killer | ` { eId: EntityId } \\| { name: string; colour: string } ` | The entity … [truncated]
-     var os = Gs(7014),
-       Zs = Gs(7022);
-     const Us = '# How-Tos\n\nThis contains a quick list of tutorials for some features that may be harder to understand on first glance.\n\n## Variations\n\nCustom games now support *variations*, which allow you to create your own alterations of gameplay.\n\n### Custom Games\n\nI … [truncated]
-       Ps = '# Snippets\n\nShort pieces of code to copy into a code block and change to suit your world. In a code block or board, `myId` is the player who ran it. In World Code, use the player ID a callback is given instead.\n\n## Make the player jump\n\nSets the player\'s veloci … [truncated]
- 
-     function xs(ss) {
- ... (97 more removed lines; see GitHub link above)
+     6899: (rr, Wr, or) => {
+         or.r(Wr), or.d(Wr, {
+           default: () => WZ
+         });
+         var mr = or(68),
+           xr = or(1247),
+           Vr = or.n(xr),
+           Zr = or(1813),
+           dr = or(1820),
+           Rr = or(20),
+           gr = or(79),
+           Xr = or(6901),
+           nr = or(6916),
+           Sr = or(6920),
+           Er = or(4904),
+           Br = or(1425);
+ ... (6947 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/110.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/110.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a)

#### 1. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L4-L5` → after: `L4-L1724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4-L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/110.js#L4-L1724) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/110.js#L4-L5)

```diff
-   7014: ss => {
-     ss.exports = '# Block Names (1590 blocks)\n#\n# Each block name listed below is the ROOT block - use it exactly as shown (no suffix).\n# Some blocks also have meta variants, indicated by codes in brackets.\n#\n# ROOT BLOCK: Use the block name exactly as listed (e.g. "Maple Do … [truncated]
+   6910: rr => {
+     function Wr(rr) {
+       return rr instanceof Map ? rr.clear = rr.delete = rr.set = function() {
+         throw new Error("map is read-only")
+       } : rr instanceof Set && (rr.add = rr.clear = rr.delete = function() {
+         throw new Error("set is read-only")
+       }), Object.freeze(rr), Object.getOwnPropertyNames(rr).forEach((or => {
+         const mr = rr[or],
+           xr = typeof mr;
+         "object" !== xr && "function" !== xr || Object.isFrozen(mr) || Wr(mr)
+       })), rr
+     }
+     class or {
+       constructor(rr) {
+         void 0 === rr.data && (rr.data = {}), this.data = rr.data, this.isMatchIgnored = !1
+       }
+ ... (1705 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/111.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/111.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4)

#### 1. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L4-L5` → after: `L4-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L4-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/111.js#L4-L112) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/111.js#L4-L5)

```diff
-   7022: ss => {
-     ss.exports = "# Item Names (1571 items)\n\nWood Pickaxe\nStone Pickaxe\nIron Pickaxe\nGold Pickaxe\nDiamond Pickaxe\nMoonstone Pickaxe\nGolem Pickaxe\nWood Axe\nStone Axe\nIron Axe\nGold Axe\nDiamond Axe\nMoonstone Axe\nArtisan Axe\nWood Spade\nStone Spade\nIron Spade\nGold S … [truncated]
+   6925: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => Nr
+     });
+     const mr = '# Callbacks\n\nPlayers can use World Code in custom worlds get functions they\'ve written to run when game events happen. These special functions are called callbacks. The world code can be viewed by pressing F8 by default. Initially the world code will have this  … [truncated]
+       xr = '# Client Options\n\nA player\'s "Client Options" impact what they are capable of doing in the world. For example you can give them a double jump by setting the player\'s `airJumpCount` to `1`. Alternatively their health bar can be increased by setting their `maxHealth … [truncated]
+       Vr = '# Entity Settings\n\nAn "Entity Setting" impacts how a player sees or interacts with another player or entity.\nE.g. Player 1 could have an otherEntitySetting for entity 2 as opacity set to 0.5. This means player 1 sees entity 2 as partly see-through. Player1 is the r … [truncated]
+       Zr = '# Mob Settings\n\nThese impact the behaviour of mobs, what they look like, and how they sound. These can either be set on a per-mob basis or the default can be set for all mobs of a particular type.\nThese API methods allow you to modify mob settings:\n\n```js\n/**\n  … [truncated]
+       dr = '# Vehicle Settings\n\nA vehicle is something you get into and ride, like a boat or a kart. A physics type is a list of settings describing how something moves - its weight, speed, steering, and so on. The two are separate: riding a vehicle normally changes your physic … [truncated]
+       Rr = "# API Reference\n\n## addCustomKillfeedMessage\nAdd a custom killfeed message to the killfeed\n\n### Parameters:\n| Parameter | Type | Description |\n|-----------|------|-------------|\n| killer | ` { eId: EntityId } \\| { name: string; colour: string } ` | The entity … [truncated]
+     var gr = or(6933),
+       Xr = or(6937);
+     const nr = '# How-Tos\n\nThis contains a quick list of tutorials for some features that may be harder to understand on first glance.\n\n## Variations\n\nCustom games now support *variations*, which allow you to create your own alterations of gameplay.\n\n### Custom Games\n\nI … [truncated]
+       Sr = '# Snippets\n\nShort pieces of code to copy into a code block and change to suit your world. In a code block or board, `myId` is the player who ran it. In World Code, use the player ID a callback is given instead.\n\n## Make the player jump\n\nSets the player\'s veloci … [truncated]
+ 
+     function Er(rr) {
+ ... (93 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/112.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/112.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e)

#### 1. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/112.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/112.js#L2)

```diff
- export const ids = [112, 760];
+ export const ids = [112];
```

#### 2. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4-L2129` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/112.js#L4-L5) · [Before (L4-L2129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/112.js#L4-L2129)

```diff
-   57348: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => xs,
-       g: () => Ps,
-       j: () => Us,
-       n: () => os,
-       q: () => Es,
-       t: () => Zs,
-       w: () => Ks
-     });
-     var us = Gs(67),
-       ns = Gs(57310),
-       cs = Gs(57321);
-     const Es = new class {
-       constructor() {
-         this.status = null, this.listeners = new Set, this.statusRequest = new ns.ServerBotStatusRequest("/ai-helper/bot-xd/status", "Bot.xd", (ss => {
- ... (2110 more removed lines; see GitHub link above)
+   6933: rr => {
+     rr.exports = '# Block Names (1590 blocks)\n#\n# Each block name listed below is the ROOT block - use it exactly as shown (no suffix).\n# Some blocks also have meta variants, indicated by codes in brackets.\n#\n# ROOT BLOCK: Use the block name exactly as listed (e.g. "Maple Do … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/113.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/113.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787)

#### 1. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L4-L32851` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/113.js#L4-L9) · [Before (L4-L32851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/113.js#L4-L32851)

```diff
-     8740: (ss, ws, Gs) => {
-       Gs.d(ws, {
-         b: () => ls
-       });
-       var us = Gs(67),
-         ns = Gs(1733),
-         cs = Gs(1798),
-         Es = Gs(2643),
-         Ks = Gs(1311),
-         bs = Gs(1749),
-         os = Gs(1629),
-         Zs = Gs(1656),
-         Us = Gs(1294),
-         Ps = Gs.n(Us),
-         xs = Gs(8732),
-         qs = Gs(1481);
- ... (32832 more removed lines; see GitHub link above)
+   6937: rr => {
+     rr.exports = "# Item Names (1571 items)\n\nWood Pickaxe\nStone Pickaxe\nIron Pickaxe\nGold Pickaxe\nDiamond Pickaxe\nMoonstone Pickaxe\nGolem Pickaxe\nWood Axe\nStone Axe\nIron Axe\nGold Axe\nDiamond Axe\nMoonstone Axe\nArtisan Axe\nWood Spade\nStone Spade\nIron Spade\nGold S … [truncated]
+   }
+ };
+ Object.freeze(modules);
+ for (const rr in modules) Object.freeze(modules[rr]);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/114.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/114.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731)

#### 1. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/114.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/114.js#L2)

```diff
- export const ids = [114];
+ export const ids = [114, 681];
```

#### 2. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L4` → after: `L4-L1418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L4-L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/114.js#L4-L1418) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/114.js#L4)

```diff
-   7039: (ss, ws, Gs) => {
+   53571: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => Er,
+       i: () => Sr,
+       m: () => nr,
+       o: () => gr,
+       r: () => Zr,
+       s: () => Xr,
+       v: () => dr
+     });
+     var mr = or(68),
+       xr = or(53526),
+       Vr = or(53541);
+     const Zr = new class {
+       constructor() {
+         this.status = null, this.listeners = new Set, this.statusRequest = new xr.ServerBotStatusRequest("/ai-helper/bot-xd/status", "Bot.xd", (rr => {
+ ... (1399 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L8-L2827` → after: `L1423-L5031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1423-L5031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/114.js#L1423-L5031) · [Before (L8-L2827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/114.js#L8-L2827)

```diff
-     const us = String.raw`export interface GameApi {
- 		/** The ID of the player running the code.
- 		 *
- 		 * Lobby code usually has nobody running it, so this is null.
- 		 */
- 		myId: string | null
- 		/** The position of the code block or press to code board */
- 		thisPos: [number, number, number]
- 		/** The owner of the current custom lobby */
- 		lobbyOwnerId: string | null
- 		/**
-  * Get position of a player / entity.
-  * @param entityId
-  */
- getPosition(entityId: EntityId): Pos
- /**
- ... (2804 more removed lines; see GitHub link above)
+     var mr = or(68),
+       xr = or(1247),
+       Vr = or.n(xr),
+       Zr = or(1425);
+ 
+     function dr(rr) {
+       let {
+         title: Wr,
+         summary: or,
+         children: xr,
+         isCalm: dr = !1,
+         isElsewhere: Rr = !1,
+         defaultOpen: gr = !1,
+         isOpen: Xr,
+         onToggle: nr,
+         className: Sr
+ ... (3593 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L2829-L2835` → after: `L5033-L5051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R5033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L5033-L5051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/114.js#L5033-L5051) · [Before (L2829-L2835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/114.js#L2829-L2835)

```diff
- export type TempParticleSystemOpts = ParticleSystemOpts & {
- 	dir1: number[]
- 	dir2: number[]
- 	pos1: number[]
- 	pos2: number[]
- 	manualEmitCount: number
- 	hideDist: number
+ function nx(rr) {
+   return rr ? "direct" : "offer"
+ }
+ const Sx = ["Reading your code", "Writing", "Safety check"];
+ const Ex = {
+   sexual: "aiHelperRefusal:sexual",
+   hate_and_discrimination: "aiHelperRefusal:hate",
+   violence_and_threats: "aiHelperRefusal:violence",
+   dangerous: "aiHelperRefusal:dangerous",
+   criminal: "aiHelperRefusal:criminal",
+   health: "aiHelperRefusal:health",
+   financial: "aiHelperRefusal:financial",
+   law: "aiHelperRefusal:law",
+   pii: "aiHelperRefusal:personalInfo",
+   jailbreaking: "aiHelperRefusal:jailbreaking"
+ };
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L2838-L2841` → after: `L5054-L5058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R5054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L5054-L5058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/114.js#L5054-L5058) · [Before (L2838-L2841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/114.js#L2838-L2841)

```diff
- export type ParticlePresetOpts = {
- 	presetId: ParticlePresetId
- 	pos1: number[]
- 	pos2: number[]
+ function Nx(rr, Wr) {
+   return Wr.map((Wr => {
+     const or = (0, Dr.d)(Ex, Wr);
+     return void 0 === or ? Wr.replaceAll("_", " ") : rr(or)
+   })).join(", ")
```

#### 6. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L2844-L2871` → after: `L5061-L5070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R5061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L5061-L5070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/114.js#L5061-L5070) · [Before (L2844-L2871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/114.js#L2844-L2871)

```diff
- export type ParticleSystemOpts = {
- 	texture: string
- 	minLifeTime: number
- 	maxLifeTime: number
- 	minEmitPower: number
- 	maxEmitPower: number
- 	minSize: number
- 	maxSize: number
- 	gravity: number[]
- 	velocityGradients: VelocityGradient[]
- 	colorGradients: TimeColorGradient[] | RandomColorGradient[]
- 	blendMode: ParticleSystemBlendMode
- }
- 
- export type VelocityGradient = {
- 	timeFraction: number
- ... (12 more removed lines; see GitHub link above)
+ function Ux(rr, Wr) {
+   let {
+     safety: or,
+     categories: mr
+   } = Wr;
+   if (Bx(mr)) return rr("unsafeContext" === or ? "aiHelperRefusal:codeRefused" : "aiHelperRefusal:questionRefused");
+   const xr = {
+     categories: Nx(rr, mr)
+   };
+   return rr("unsafeContext" === or ? "aiHelperRefusal:codeFlagged" : "personalInfo" === or ? "aiHelperRefusal:questionFlaggedPersonalInfo" : "aiHelperRefusal:questionFlagged", xr)
```

#### 7. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L2874` → after: `L5073-L5092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R5073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L5073-L5092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/114.js#L5073-L5092) · [Before (L2874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/114.js#L2874)

```diff
- export type ParticlePresetId = keyof _TypeOf["particlePresets"]
+ function zx(rr, Wr) {
+   return Wr.length > 0 && !Bx(Wr) ? rr("aiHelperRefusal:answerFlagged", {
+     categories: Nx(rr, Wr)
+   }) : rr("aiHelperRefusal:answerFailedCheck")
+ }
+ const Dx = "findahelpline.com";
+ var px = or(2026),
+   Kx = or(8762);
+ 
+ function Lx() {
+   const {
+     t: rr
+   } = (0, Qo.v)(), [Wr, or] = (0, px.e)(rr, "aiHelperRefusal:helpline", "site");
+   return (0, Zr.jsxs)("p", {
+     children: [Wr, (0, Zr.jsx)(Kx.c, {
+       href: `https://${Dx}`,
+ ... (4 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L2876-L2880` → after: `L5094-L5107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R5094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L5094-L5107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/114.js#L5094-L5107) · [Before (L2876-L2880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/114.js#L2876-L2880)

```diff
- export type AnimationSchema = Readonly<{
- 	animationDurationMs: number
- 	loop?: LoopModeSchema
- 	nodeAnimations?: NodeSkeletonAnimationSchema
- }>
+ function lx(rr) {
+   const Wr = [];
+   return Cx(rr, 0, !1, Wr), Wr.map((rr => rr.trim())).filter((rr => "" !== rr))
+ }
+ const Qx = new Set(["return", "typeof", "case", "do", "else", "in", "of", "new", "delete", "void", "throw", "instanceof", "yield", "await"]);
+ 
+ function Fx(rr, Wr) {
+   let or = Wr - 1;
+   for (; or >= 0 && /\s/.test(rr[or]);) or--;
+   if (or < 0 || /[(,=:[!&|?{};+\-*%<>~^]/.test(rr[or])) return !0;
+   let mr = or;
+   for (; mr > 0 && /[\w$]/.test(rr[mr - 1]);) mr--;
+   return Qx.has(rr.slice(mr, or + 1))
+ }
```

#### 9. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L2882-L2886` → after: `L5109-L5122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R5109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L5109-L5122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/114.js#L5109-L5122) · [Before (L2882-L2886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/114.js#L2882-L2886)

```diff
- export type BlockbenchAnimationSchema = Readonly<{
- 	animation_length: number // The duration of the animation in seconds.
- 	loop?: BlockbenchLoopModeSchema
- 	bones?: BlockbenchBonesAnimationSchema
- }>
+ function ax(rr, Wr) {
+   let or = !1;
+   for (let mr = Wr + 1; mr < rr.length; mr++) {
+     const Wr = rr[mr];
+     if ("\\" === Wr) mr++;
+     else {
+       if ("\n" === Wr) break;
+       if (or) or = "]" !== Wr;
+       else if ("[" === Wr) or = !0;
+       else if ("/" === Wr) return mr + 1
+     }
+   }
+   return Wr + 1
+ }
```

#### 10. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L2888` → after: `L5124-L5153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R5124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L5124-L5153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/114.js#L5124-L5153) · [Before (L2888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/114.js#L2888)

```diff
- export type LoopModeSchema = boolean | "hold-on-last-frame"
+ function Cx(rr, Wr, or, mr) {
+   let xr = Wr,
+     Vr = 0;
+   for (; xr < rr.length;) {
+     const Wr = rr[xr],
+       Zr = rr[xr + 1];
+     if ("/" === Wr && "/" === Zr) {
+       const Wr = rr.indexOf("\n", xr);
+       mr.push(rr.slice(xr + 2, -1 === Wr ? rr.length : Wr)), xr = -1 === Wr ? rr.length : Wr
+     } else if ("/" === Wr && "*" === Zr) {
+       const Wr = rr.indexOf("*/", xr + 2);
+       mr.push(rr.slice(xr + 2, -1 === Wr ? rr.length : Wr)), xr = -1 === Wr ? rr.length : Wr + 2
+     } else if ("/" === Wr && Fx(rr, xr)) xr = ax(rr, xr);
+     else if ('"' === Wr || "'" === Wr || "`" === Wr) {
+       const or = mr.length;
+       mr.push("");
+ ... (14 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L2890` → after: `L5155-L5199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R5155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L5155-L5199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/114.js#L5155-L5199) · [Before (L2890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/114.js#L2890)

```diff
- export type AnimationTimelineSchema = readonly KeyframeSchema[]
+ function Ax(rr, Wr) {
+   const or = new Map;
+   for (const xr of lx(rr)) {
+     var mr;
+     or.set(xr, (null !== (mr = or.get(xr)) && void 0 !== mr ? mr : 0) + 1)
+   }
+   return lx(Wr).filter((rr => {
+     var Wr;
+     const mr = null !== (Wr = or.get(rr)) && void 0 !== Wr ? Wr : 0;
+     return or.set(rr, mr - 1), mr <= 0
+   }))
+ }
+ async function fx(rr, Wr, or, mr) {
+   try {
+     return await (0, WW.postToGameServer)(rr, Wr, mr)
+   } catch (xr) {
+ ... (29 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L2892-L2897` → after: `L5201-L5382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R5201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L5201-L5382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/114.js#L5201-L5382) · [Before (L2892-L2897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/114.js#L2892-L2897)

```diff
- export type KeyframeSchema = Readonly<{
- 	timeFraction: number
- 	rotation?: LerpPointSchema // Rotations are assumed to be in radians.
- 	position?: LerpPointSchema // Position offsets in mesh-local units; (0, 0, 0) means the node's rest pose.
- 	scale?: LerpPointSchema // Multipliers of the node's own scale, clamped to -16..16; (1, 1, 1) leaves it as it is.
- }>
+ function hx(rr, Wr) {
+   var or;
+   const mr = Wr && null !== (or = rr[Wr]) && void 0 !== or ? or : [],
+     xr = mr.length >= 2 ? mr : Object.values(rr).flat();
+   return xr.length < 2 ? "Usually under a minute." : `Usually ${function(rr){const Wr=Math.max(5,5*Math.round(rr/5e3));if(Wr<60)return`about ${Wr} seconds`;const or=10*Math.round(rr/1e4),mr=Math.floor(or/60),xr=or%60,Vr=`${mr} ${1===mr?"minute":"minutes"}`;return 0===xr?`about ${ … [truncated]
+ }
+ var cx = or(1776),
+   bx = or(7032),
+   Gx = or(53487),
+   tx = or(53504);
+ var ex = or(40698);
+ const Ix = "aiHelperChatGptNotice",
+   vx = new ex.e((() => {
+     To.g.setItem(Ix, !0)
+   }), {
+     title: "aiHelperChatGpt:title",
+ ... (166 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L2899-L2909` → after: `L5384-L5389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R5384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L5384-L5389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/114.js#L5384-L5389) · [Before (L2899-L2909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/114.js#L2899-L2909)

```diff
- export type LerpPointSchema =
- 	| Point
- 	| Readonly<{
- 			lerpMode?: LerpModeSchema
- 			point: Point
- 	  }>
- 	| Readonly<{
- 			lerpMode?: LerpModeSchema
- 			pre: Point // When lerping towards a point, we lerp towards its pre.
- 			post: Point // When lerping away from a point, we lerp away from its post.
- 	  }>
+ function Tx(rr, Wr) {
+   return rr.filter((rr => rr.path !== Wr)).map((rr => ({
+     path: rr.path,
+     line: ux(rr.before, rr.after)
+   })))
+ }
```

#### 14. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L2911` → after: `L5391-L5393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R5391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L5391-L5393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/114.js#L5391-L5393) · [Before (L2911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/114.js#L2911)

```diff
- export type Point = Readonly<Vec3>
+ function Yx(rr) {
+   return `Moving to ${rr} code\u2026`
+ }
```

#### 15. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L2913` → after: `L5395-L5397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R5395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L5395-L5397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/114.js#L5395-L5397) · [Before (L2913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/114.js#L2913)

```diff
- export type LerpModeSchema = "linear" | "catmull-rom-spline"
+ function sx(rr) {
+   return rr.fromLine === rr.toLine ? `line ${rr.fromLine}` : `lines ${rr.fromLine}-${rr.toLine}`
+ }
```

#### 16. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L2915` → after: `L5399-L5402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R5399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L5399-L5402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/114.js#L5399-L5402) · [Before (L2915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/114.js#L2915)

```diff
- export type BlockbenchLoopModeSchema = boolean | "hold_on_last_frame"
+ function yx(rr) {
+   const Wr = rr.text.length > 4e3 ? `${rr.text.slice(0,4e3)}\n...` : rr.text;
+   return `The part I picked (${rr.path}, ${sx(rr)}):\n\`\`\`\n${Wr}\n\`\`\``
+ }
```

#### 17. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L2917` → after: `L5404-L5414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R5404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L5404-L5414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/114.js#L5404-L5414) · [Before (L2917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/114.js#L2917)

```diff
- export type BlockbenchAnimationTimelineSchema<P = Point> = P | Readonly<Record<TimestampString, BlockbenchAnimationFrameSchema<P>>>
+ function ix(rr) {
+   let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+   switch (rr.action) {
+     case "explain":
+       return `Explain what this part of my code does, in 2 or 3 short sentences. Don't change any code.\n\n${yx(rr)}`;
+     case "fix":
+       return `Fix what is wrong in this part of my code. Change only what it needs.\n\n${yx(rr)}`;
+     case "change":
+       return `${Wr.trim()}\n\nChange only this part of my code, unless more is needed for it to work.\n\n${yx(rr)}`
+   }
+ }
```

#### 18. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L2919` → after: `L5416-L5475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R5416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L5416-L5475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/114.js#L5416-L5475) · [Before (L2919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/114.js#L2919)

```diff
- export type TimestampString = string
+ function Px(rr) {
+   let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+   const or = sx(rr);
+   switch (rr.action) {
+     case "explain":
+       return `Explain ${or}`;
+     case "fix":
+       return `Fix ${or}`;
+     case "change":
+       return `${Wr.trim()} (${or})`
+   }
+ }
+ var jx = or(53497),
+   rV = or(53300),
+   WV = or(6953),
+   oV = or(53290),
+ ... (44 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L2921-L2927` → after: `L5477-L5483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R5477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L5477-L5483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/114.js#L5477-L5483) · [Before (L2921-L2927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/114.js#L2921-L2927)

```diff
- export type BlockbenchAnimationFrameSchema<P = Point> =
- 	| P
- 	| Readonly<{
- 			lerp_mode?: BlockbenchLerpModeSchema
- 			pre?: P // When lerping towards a point, we lerp towards its pre.
- 			post: P // When lerping away from a point, we lerp away from its post.
- 	  }>
+ function SV(rr, Wr, or) {
+   let mr;
+   const xr = Vr => {
+     Wr < Vr.getStart(rr) || Wr >= Vr.getEnd() || (IW().isFunctionLike(Vr) && Wr > Vr.getStart(rr) && (mr = void 0), IW().isCallExpression(Vr) && (Wr >= Vr.expression.getEnd() || or <= Vr.expression.getEnd()) && (mr = Vr), IW().forEachChild(Vr, xr))
+   };
+   return xr(rr), mr && (0, VV.g)(mr, rr) ? mr : void 0
+ }
```

#### 20. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L2929` → after: `L5485-L5491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R5485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L5485-L5491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/114.js#L5485-L5491) · [Before (L2929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/114.js#L2929)

```diff
- export type BlockbenchLerpModeSchema = "linear" | "catmullrom"
+ function EV(rr, Wr, or) {
+   let mr;
+   const xr = Vr => {
+     Wr < Vr.getStart(rr) || or > Vr.getEnd() || (mr = Vr, IW().forEachChild(Vr, xr))
+   };
+   return xr(rr), mr
+ }
```

#### 21. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L2931` → after: `L5493-L5495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R5493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L5493-L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/114.js#L5493-L5495) · [Before (L2931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/114.js#L2931)

```diff
- export type NodeSkeletonAnimationSchema = Readonly<Record<NodeName, NodeAnimationSchema>>
+ function BV(rr) {
+   return rr.toLowerCase().replace(/[^a-z0-9]/g, "")
+ }
```

#### 22. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L2933` → after: `L5497-L5517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R5497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L5497-L5517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/114.js#L5497-L5517) · [Before (L2933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/114.js#L2933)

```diff
- export type NodeName = string
+ function NV(rr, Wr) {
+   const or = BV(rr);
+   if (!or) return;
+   const mr = Wr.find((rr => BV(rr) === or));
+   if (mr) return `"${mr}"`;
+   const xr = Wr.filter((rr => {
+     const Wr = BV(rr);
+     return Wr.includes(or) || or.includes(Wr)
+   })).sort(((rr, Wr) => rr.length - Wr.length));
+   if (xr.length > 0) return xr.slice(0, 2).map((rr => `"${rr}"`)).join(" or ");
+   const Vr = new Set(rr.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean));
+   let Zr;
+   for (const dr of Wr) {
+     const rr = dr.toLowerCase().split(/[^a-z0-9]+/).filter((rr => Vr.has(rr))).length;
+     rr > 0 && (!Zr || rr > Zr.shared) && (Zr = {
+       option: dr,
+ ... (5 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L2935-L2937` → after: `L5519-L5525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R5519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L5519-L5525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/114.js#L5519-L5525) · [Before (L2935-L2937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/114.js#L2935-L2937)

```diff
- export type NodeAnimationSchema = Readonly<{
- 	timeline: AnimationTimelineSchema
- }>
+ function UV(rr) {
+   for (let Wr = rr; Wr && !IW().isSourceFile(Wr); Wr = Wr.parent)
+     if (IW().isExpressionWithTypeArguments(Wr)) {
+       if (IW().isHeritageClause(Wr.parent) && Wr.parent.token === IW().SyntaxKind.ImplementsKeyword) return !0
+     } else if (IW().isTypeNode(Wr)) return !0;
+   return !1
+ }
```

#### 24. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L2939` → after: `L5527-L5679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R5527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L5527-L5679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/114.js#L5527-L5679) · [Before (L2939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/114.js#L2939)

```diff
- export type BlockbenchBonesAnimationSchema = Readonly<Record<NodeName, BlockbenchBoneAnimationSchema>>
+ function zV(rr) {
+   var Wr;
+   let or = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+     mr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+   const xr = ZV(mr && !or),
+     Vr = nV(or, mr);
+   Vr.updateFile(xr, rr || "\n");
+   const Zr = Vr.getSourceFile(xr),
+     dr = null === (Wr = Vr.languageService.getProgram()) || void 0 === Wr ? void 0 : Wr.getTypeChecker();
+   if (!Zr || !dr) return [];
+   const Rr = new Set,
+     gr = Vr.languageService.getSyntacticDiagnostics(xr)[0];
+   if (void 0 !== (null === gr || void 0 === gr ? void 0 : gr.start)) {
+     var Xr, nr;
+     const Wr = Zr.getLineAndCharacterOfPosition(gr.start).line,
+       or = null !== (Xr = null === (nr = rr.split("\n")[Wr]) || void 0 === nr ? void 0 : nr.trim()) && void 0 !== Xr ? Xr : "",
+ ... (137 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L2941-L2947` → after: `L5681-L5683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R5681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L5681-L5683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/114.js#L5681-L5683) · [Before (L2941-L2947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/114.js#L2941-L2947)

```diff
- export type BlockbenchBoneAnimationSchema = Readonly<{
- 	rotation?: BlockbenchAnimationTimelineSchema // Blockbench rotations are in degrees.
- 	position?: BlockbenchAnimationTimelineSchema // Blockbench position offsets in mesh-local units; rest pose is (0, 0, 0).
- 	// Multipliers of the node's own scale, clamped to -16..16; (1, 1, 1) leaves it as it is. A number scales every axis
- 	// alike, as Blockbench writes a uniform scale.
- 	scale?: BlockbenchAnimationTimelineSchema<Point | number>
- }>
+ function DV(rr) {
+   return rr.replace(/^Line \d+ /, "")
+ }
```

#### 26. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L2949` → after: `L5685-L5698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R5685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L5685-L5698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/114.js#L5685-L5698) · [Before (L2949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/114.js#L2949)

```diff
- export type MobId = LifeformId
+ function pV(rr) {
+   const Wr = new Map;
+   for (const xr of rr.split("\n")) {
+     var or;
+     const rr = /^(?:async\s+)?function\s*\*?\s*(\w+)\s*\(|^(\w+)\s*=\s*(?:async\s*)?(?:\([^()]*\)\s*=>|function\b|\w+\s*=>)/.exec(xr),
+       Vr = null !== (or = null === rr || void 0 === rr ? void 0 : rr[1]) && void 0 !== or ? or : null === rr || void 0 === rr ? void 0 : rr[2];
+     var mr;
+     if (Vr) Wr.set(Vr, (null !== (mr = Wr.get(Vr)) && void 0 !== mr ? mr : 0) + 1)
+   }
+   return [...Wr].flatMap((rr => {
+     let [Wr, or] = rr;
+     return or > 1 ? [`${Wr} is in the code ${or} times, so only the last one runs. Put them together in one ${Wr}.`] : []
+   }))
+ }
```

#### 27. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L2951` → after: `L5700-L5726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R5700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L5700-L5726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/114.js#L5700-L5726) · [Before (L2951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/114.js#L2951)

```diff
- export type MobDbId = string
+ function KV(rr, Wr) {
+   var or, mr, xr, Vr;
+   const Zr = Wr.after.split("\n"),
+     dr = rr => {
+       var Wr, or;
+       const mr = null !== (Wr = null === (or = Zr[rr]) || void 0 === or ? void 0 : or.trim()) && void 0 !== Wr ? Wr : "";
+       return "" === mr ? void 0 : {
+         line: rr + 1,
+         text: mr.length > 50 ? `${mr.slice(0,47)}...` : mr
+       }
+     },
+     Rr = /^Line (\d+) /.exec(rr);
+   if (Rr) return dr(Number(Rr[1]) - 1);
+   const gr = /^([\w$]+) is in the code \d+ times\b/.exec(rr);
+   if (gr) {
+     const rr = gr[1].replaceAll("$", "\\$"),
+ ... (11 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L2953` → after: `L5728-L5730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R5728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L5728-L5730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/114.js#L5728-L5730) · [Before (L2953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/114.js#L2953)

```diff
- export type BlockName = string
+ function LV(rr) {
+   return /^Line \d+ stops all of this code from running: "/.test(rr)
+ }
```

#### 29. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L2955` → after: `L5732-L5734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R5732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L5732-L5734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/114.js#L5732-L5734) · [Before (L2955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/114.js#L2955)

```diff
- export type BlockId = number
+ function lV(rr) {
+   return /^Line \d+ (?:stops all of this code from running|never runs): "/.test(rr)
+ }
```

#### 30. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L2957-L2962` → after: `L5736-L5770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R5736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L5736-L5770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/114.js#L5736-L5770) · [Before (L2957-L2962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/114.js#L2957-L2962)

```diff
- export type WorldBlockChangedInfo = {
- 	cause: WorldBlockChangedCause | null
- 	/** Cause FluidFlow: the cell the fluid flows in from, so a claim can let its own water flow within it */
- 	flowFrom?: readonly [number, number, number]
- 	/** Cause StemFruit or Sapling: the stem or sapling growing the block, so a claim lets what grows inside it grow within it */
- 	growFrom?: readonly [number, number, number]
+ function QV(rr) {
+   return rr.replace(/^Line \d+ (\w)/, ((rr, Wr) => Wr.toUpperCase()))
+ }
+ const FV = new Set([IW().SyntaxKind.EqualsToken, IW().SyntaxKind.QuestionQuestionEqualsToken, IW().SyntaxKind.BarBarEqualsToken]);
+ 
+ function aV(rr) {
+   const Wr = IW().createSourceFile("worldCode.js", rr, IW().ScriptTarget.Latest, !0, IW().ScriptKind.JS),
+     or = Wr.statements.flatMap((rr => IW().isVariableStatement(rr) ? rr.declarationList.declarations.filter((rr => IW().isIdentifier(rr.name) && "CONFIG" === rr.name.text)) : [])),
+     mr = 1 === or.length ? or[0].initializer : void 0;
+   if (!mr || !IW().isObjectLiteralExpression(mr)) return [];
+   const xr = new Set;
+   for (const Rr of mr.properties) {
+     if (!IW().isPropertyAssignment(Rr) && !IW().isShorthandPropertyAssignment(Rr) && !IW().isMethodDeclaration(Rr)) return [];
+     if (IW().isComputedPropertyName(Rr.name)) return [];
+     xr.add(Rr.name.text)
+   }
+ ... (19 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L2965` → after: `L5773-L5811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R5773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L5773-L5811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/114.js#L5773-L5811) · [Before (L2965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/114.js#L2965)

```diff
- export type WorldBlockChangedCause = "Paintball" | "FloorCreator" | "Sapling" | "StemFruit" | "MeltingIce" | "Explosion" | "AutoShape" | "FluidFlow"
+ function CV(rr, Wr) {
+   var or;
+   const mr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] && !(void 0 !== Wr.path && (0, Ur.e)(Wr.path)),
+     xr = !0 === (null === (or = Wr.path) || void 0 === or ? void 0 : or.endsWith(".ts")),
+     Vr = Wr => [...rr.codeWarnings(Wr, mr), ...zV(Wr, mr, xr), ...pV(Wr), ...aV(Wr)],
+     Zr = Vr(Wr.before),
+     dr = new Set(Zr.map(DV)),
+     Rr = Zr.some(LV) ? function(rr, Wr) {
+       const or = function(rr, Wr) {
+           const or = (0, vW.n)(rr, Wr),
+             mr = new Set,
+             xr = rr => {
+               (IW().isVariableDeclaration(rr) || IW().isParameter(rr) || IW().isBindingElement(rr) || IW().isFunctionDeclaration(rr) || IW().isFunctionExpression(rr) || IW().isClassDeclaration(rr) || IW().isClassExpression(rr)) && rr.name && IW().isIdentifier(rr.name) ? mr.add(rr … [truncated]
+             };
+           return xr(or), mr
+         }(rr.before, Wr),
+ ... (23 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L2967-L4572` → after: `L5813-L17876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R5813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L5813-L17876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/114.js#L5813-L17876) · [Before (L2967-L4572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/114.js#L2967-L4572)

```diff
- export type GameChunk = {
- 	blockData: any
- 	extraInfo: PersistedExtraInfo
- }
- 
- export type PersistedExtraInfo = {
- 	specialBlocks: any[]
- 	entities: any[]
- 	// We allow games and plugins to store custom metadata in the chunk,
- 	// but that metadata should be:
- 	// - minimal, to avoid issues where the chunk is too large to store;
- 	// - updated infrequently, to avoid excessive writes to the DB.
- 	customMetadata: any
- }
- 
- export type StairsCorner = (_TypeOf["stairsCorners"])[number]
- ... (1590 more removed lines; see GitHub link above)
+ function wV(rr) {
+   return {
+     ...rr,
+     call: void 0
+   }
+ }
+ const OV = 15e3,
+   kV = new Map;
+ const hV = function(rr) {
+     let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "bloxd_worldCodeAi";
+     if ("undefined" === typeof indexedDB) return rr;
+     let or = "unknown",
+       mr = null;
+     const xr = () => (mr ??= new Promise(((rr, or) => {
+         const xr = indexedDB.open(Wr, 1);
+         xr.onupgradeneeded = () => {
+ ... (12048 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/115.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/115.js` (422 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387)

#### 1. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L4-L61` → after: `L4-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4-L63) · [Before (L4-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L4-L61)

```diff
-   40468: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => ds
-     });
-     var us = Gs(67),
-       ns = Gs(2309),
-       cs = Gs(40475),
-       Es = Gs.n(cs),
-       Ks = Gs(6342),
-       bs = Gs(2277),
-       os = Gs(1730),
-       Zs = Gs(100),
-       Us = Gs(750),
-       Ps = Gs(418),
-       xs = Gs(1294),
-       qs = Gs.n(xs),
- ... (42 more removed lines; see GitHub link above)
+     8713: (rr, Wr, or) => {
+       or.d(Wr, {
+         c: () => Dr
+       });
+       var mr = or(68),
+         xr = or(1733),
+         Vr = or(1793),
+         Zr = or(2635),
+         dr = or(1267),
+         Rr = or(1743),
+         gr = or(1618),
+         Xr = or(1644),
+         nr = or(1247),
+         Sr = or.n(nr),
+         Er = or(8709),
+         Br = or(1425);
+ ... (44 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L63-L64` → after: `L65-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L65-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L65-L76) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L63-L64)

```diff
-       keyboardSettled() {
-         this.saved && (this.settled = !0, this.putBack())
+       var Ur = or(1329),
+         zr = or(1604);
+ 
+       function Dr(rr) {
+         zr.NotificationProvider.showCustomPopup({
+           body: () => (0, Br.jsx)(pr, {
+             ...rr
+           }),
+           middleScreenPopupClassName: "ApprovalInfoPopup",
+           onClose: () => {},
+           unlockPointerKey: "approvalInfoPopup"
+         })
```

#### 3. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L66-L69` → after: `L78-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L78-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L78-L84) · [Before (L66-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L66-L69)

```diff
-       putBack() {
-         if (!this.saved) return;
-         if (this.touchesDown > 0) return void(this.due = !0);
-         this.due = !1;
+ 
+       function pr(rr) {
+         let {
+           schematicId: Wr,
+           canOverride: or,
+           onApprovalChanged: nr
+         } = rr;
```

#### 4. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L71-L99` → after: `L86-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L86-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L86-L98) · [Before (L71-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L71-L99)

```diff
-           x: ss,
-           y: ws,
-           viewportTop: Gs,
-           viewportLeft: us
-         } = this.saved, ns = window.visualViewport;
-         if (window.scrollX === ss && window.scrollY === ws && ns.offsetTop === Gs && ns.offsetLeft === us || window.scrollTo(ss, ws), this.settled) {
-           this.saved = null, this.settled = !1;
-           for (const ss of hs) window.removeEventListener(ss, this.countTouches, {
-             capture: !0
-           })
-         }
-       }
-     };
-     Hs.d.onRelease((() => {
-       Ss.keyboardSettled()
-     }));
- ... (13 more removed lines; see GitHub link above)
+           t: Sr
+         } = (0, Ur.v)(), {
+           userContext: Er
+         } = (0, dr.d)(), zr = (0, Zr.d)(), [Dr, pr] = (0, mr.useState)(null), [Kr, Lr] = (0, mr.useState)(null), [lr, Qr] = (0, mr.useState)(!1), Fr = (0, mr.useCallback)((() => {
+           Lr(null), Vr.e.getGameApprovalInfo(Er, Wr).then((rr => {
+             zr.current && pr(rr)
+           })).catch((rr => {
+             console.error("Failed to get game approval info", rr), zr.current && Lr(Sr("studio:approvalLoadFailed"))
+           }))
+         }), [Er, Wr, zr, Sr]);
+         (0, mr.useEffect)((() => {
+           Fr()
+         }), [Fr]);
```

#### 5. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L101-L134` → after: `L100-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L100-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L100-L106) · [Before (L101-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L101-L134)

```diff
-           var ws;
-           ss.target instanceof Node && null !== (ws = bs.current) && void 0 !== ws && ws.contains(ss.target) || Gs(!1)
-         };
-         return document.addEventListener("pointerdown", ss, {
-           capture: !0,
-           passive: !0
-         }), () => {
-           document.removeEventListener("pointerdown", ss, {
-             capture: !0
-           })
-         }
-       }), [ws]), (0, us.useEffect)((() => {
-         const ss = ns - performance.now();
-         if (!ws || ss <= 0) return;
-         const Gs = setTimeout((() => {
-           cs(0)
- ... (18 more removed lines; see GitHub link above)
+           lr || (Qr(!0), Vr.e.setGameApproval(Er, Wr, rr).then((() => {
+             null === nr || void 0 === nr || nr(), zr.current && Fr()
+           })).catch((rr => {
+             console.error("Failed to set game approval", rr)
+           })).finally((() => {
+             zr.current && Qr(!1)
+           })))
```

#### 6. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L136-L247` → after: `L108-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L108-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L108-L186) · [Before (L136-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L136-L247)

```diff
-         ns();
-         const cs = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(ns);
-         null === cs || void 0 === cs || cs.observe(null !== (ss = us.closest(".Chat")) && void 0 !== ss ? ss : us);
-         const Es = (0, Ws.r)(ns);
-         return () => {
-           null === cs || void 0 === cs || cs.disconnect(), Es()
-         }
-       }), [ws]);
-       const Us = ns > performance.now();
-       return (0, Vs.jsxs)("div", {
-         ref: bs,
-         className: "QuickChat",
-         children: [(0, Vs.jsx)("button", {
-           type: "button",
-           className: qs()("QuickChatIconWrapper SmallTextLight", {
-             Open: ws
- ... (96 more removed lines; see GitHub link above)
+         return (0, Br.jsxs)("div", {
+           className: "ApprovalInfoPopupBody",
+           children: [(0, Br.jsx)("h1", {
+             className: "ApprovalInfoPopupTitle",
+             children: Sr("studio:approvalTitle")
+           }), !Dr && !Kr && (0, Br.jsx)("div", {
+             className: "ApprovalInfoPopupLoader",
+             children: (0, Br.jsx)(Rr.d, {})
+           }), Kr && (0, Br.jsx)("div", {
+             className: "ApprovalInfoPopupError",
+             children: Kr
+           }), Dr && (0, Br.jsxs)(Br.Fragment, {
+             children: [(0, Br.jsx)(Nr, {
+               info: Dr
+             }), or && (0, Br.jsxs)("div", {
+               className: "ApprovalInfoPopupActions",
+ ... (63 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L250` → after: `L189-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L189-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L189-L247) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L250)

```diff
-         hs.current = !1, rs(!1), ow.current.blur()
+         const {
+           t: rr,
+           selectedLanguage: Wr
+         } = (0, xr.v)();
+         return {
+           statusText: Wr => rr(Vr[Wr]),
+           rowText: or => {
+             const Vr = (rr, or) => (0, mr.hb)((0, xr.l)(Wr.code, rr), 0, or),
+               Zr = (Wr, or) => null === or ? Wr : rr("studio:approvalWithMinDays", {
+                 value: Wr,
+                 days: or
+               });
+             switch (or.kind) {
+               case "ownerAccountAge": {
+                 const Wr = or.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
+                 return {
+ ... (43 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L254-L255` → after: `L251-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L251-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L251-L264) · [Before (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L254-L255)

```diff
-         Jw.current = ss, uw(ss)
-       }
+         return null === rr.manualOverride && rr.rows.some((rr => "reportHold" === rr.kind && !rr.passed))
+       }
+     },
+     8686: (rr, Wr, or) => {
+       or.d(Wr, {
+         c: () => nr,
+         e: () => Zr,
+         i: () => dr
+       });
+       or(8677);
+       var mr = or(68),
+         xr = or(6944),
+         Vr = or(1425);
+       const Zr = /\[([^\][\n]{1,200})\]\(([^)\s]{1,500})\)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*\s][^*]*)\*|`([^`]+)`/g;
```

#### 9. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L257-L259` → after: `L266-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L266-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L266-L267) · [Before (L257-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L257-L259)

```diff
-       function kw() {
-         const ss = ow.current.value;
-         ow.current.value = "", Qw(ss)
+       function dr(rr, Wr) {
+         return rr === Wr ? rr : `${rr} (${Wr})`
```

#### 10. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L263` → after: `L271-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L271-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L271-L284) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L263)

```diff
-         (0, ys.g)(ss), (0, as.i)(), ps.current = 0, qw(!1)
+         const Wr = [];
+         let or = 0;
+         for (const mr of rr.matchAll(Zr)) {
+           mr.index > or && Wr.push(rr.slice(or, mr.index));
+           const [, xr, Zr, Rr, gr, Xr, nr] = mr;
+           void 0 !== xr ? Wr.push(dr(xr, Zr)) : void 0 !== Rr || void 0 !== gr ? Wr.push((0, Vr.jsx)("strong", {
+             children: null !== Rr && void 0 !== Rr ? Rr : gr
+           }, mr.index)) : void 0 !== Xr ? Wr.push((0, Vr.jsx)("em", {
+             children: Xr
+           }, mr.index)) : Wr.push((0, Vr.jsx)("code", {
+             children: nr
+           }, mr.index)), or = mr.index + mr[0].length
+         }
+         return or < rr.length && Wr.push(rr.slice(or)), Wr
```

#### 11. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L267-L271` → after: `L288-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L288-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L288-L297) · [Before (L267-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L267-L271)

```diff
-         0 === ps.current && (ds.current = ow.current.value);
-         const Gs = (0, ys.e)(ps.current + ss, ws);
-         ps.current = Gs.stepsBack, ow.current.value = 0 === Gs.stepsBack ? ds.current : Gs.text, setTimeout((() => {
-           ow.current && ow.current.setSelectionRange(-1, -1)
-         }), 0)
+         let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+         const mr = rr.map(((rr, Wr) => (0, Vr.jsxs)("li", {
+           children: [Rr(rr.text), rr.children.length > 0 && gr(rr.children, !1)]
+         }, Wr)));
+         return Wr ? (0, Vr.jsx)("ol", {
+           start: or,
+           children: mr
+         }) : (0, Vr.jsx)("ul", {
+           children: mr
+         })
```

#### 12. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L274-L276` → after: `L300-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L300-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L300-L344) · [Before (L274-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L274-L276)

```diff
-       function lw() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         sw.current && (!ss && Jw.current || (sw.current.scrollTop = 1e5))
+       function Xr(rr, Wr) {
+         switch (rr.kind) {
+           case "heading":
+             return rr.level <= 2 ? (0, Vr.jsx)("h3", {
+               children: Rr(rr.text)
+             }, Wr) : (0, Vr.jsx)("h4", {
+               children: Rr(rr.text)
+             }, Wr);
+           case "paragraph":
+             return (0, Vr.jsx)("p", {
+               children: Rr(rr.text)
+             }, Wr);
+           case "list":
+             return (0, Vr.jsx)(mr.Fragment, {
+               children: gr(rr.items, rr.ordered)
+             }, Wr);
+ ... (29 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L278-L409` → after: `L346-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L346-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L346-L411) · [Before (L278-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L278-L409)

```diff
-       return (0, Ks.d)(!0, gs, "ChatComponent", !0), (0, us.useEffect)((() => ((0, as.p)(gs), () => {
-           (0, as.p)(!1)
-         })), [gs]), (0, fs.f)(), (0, os.i)("appManagerUpdated|openEverythingMenuName", (() => {
-           (0, Ms.m)() && rs(!1)
-         })), (0, us.useEffect)((() => {
-           ow.current.addEventListener("blur", (ss => {
-             if (null === ow.current) return;
-             Array.from(document.querySelectorAll(":hover")).some((ss => ss.classList.contains("ChatInputChannel") || ss.classList.contains("ChatMsgSelectWrapper"))) || ((0, Zs.isMobile)() && hs.current && "" !== ow.current.value && Uw.current(), rs(!1))
-           }));
-           const ss = ss => {
-             ts.current.contains(ss.target) || (0, Cs.l)(ss.target) || rs(!1)
-           };
-           document.addEventListener("touchstart", ss, {
-             capture: !0
-           });
-           const ws = ss => {
- ... (116 more removed lines; see GitHub link above)
+ 
+       function nr(rr) {
+         let {
+           markdown: Wr
+         } = rr, or = 0;
+         return (0, Vr.jsx)("div", {
+           className: "StudioAiAnswerText",
+           children: (0, xr.A)(Wr).map(((rr, Wr) => {
+             if ("list" !== rr.kind || !rr.ordered) return or = 0, Xr(rr, Wr);
+             const xr = or + 1;
+             return or += rr.items.length, (0, Vr.jsx)(mr.Fragment, {
+               children: gr(rr.items, !0, xr)
+             }, Wr)
+           }))
+         })
+       }
+ ... (50 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L411-L419` → after: `L413-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L413-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L413-L418) · [Before (L411-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L411-L419)

```diff
-           }), [ss, ws])
-         }(ts, gs && ws), (0, Vs.jsx)(Vs.Fragment, {
-           children: (0, Vs.jsxs)("div", {
-             ref: ts,
-             className: qs()("Chat", {
-               Chatting: gs,
-               UnderTouchInventory: xs
-             }),
-             "data-camera-keeper": gs ? "" : void 0,
+           }(or.review)), [Rr, gr] = (0, mr.useState)(""), [Xr, nr] = (0, mr.useState)(null), Sr = null !== or.policyId && null !== or.at ? xr("creatorModeration:bannerTitle", {
+             date: new Date(or.at).toLocaleDateString(),
+             policyName: (0, fr.i)(xr, or.policyId)
+           }) : xr("creatorModeration:bannerTitleLegacy");
+           return (0, wr.jsxs)("div", {
+             className: "ManageWarningBanner StudioTakedownBanner",
```

#### 15. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L421-L428` → after: `L420-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L420-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L420-L424) · [Before (L421-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L421-L428)

```diff
-               ref: sw,
-               className: qs()("ChatMessages", {
-                 HideScrollbar: !Gw && !gs,
-                 NoScrolling: !(0, Zs.isMobile)() && nw
-               }),
-               children: (0, Vs.jsx)(Fs.d, {
-                 messages: Rs,
-                 reportedPlayers: Ws
+               className: "StudioTakedownBannerTitle",
+               children: Sr
+             }), null !== or.reason && (0, wr.jsx)("div", {
+               children: xr("creatorModeration:moderatorNote", {
+                 reason: or.reason
```

#### 16. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L430-L448` → after: `L426-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L426-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L426-L437) · [Before (L430-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L430-L448)

```diff
-             }), (ws || Gs) && !gs && !xs && (0, Vs.jsxs)("div", {
-               className: "ChatIcons",
-               children: [(0, Vs.jsx)("button", {
-                 type: "button",
-                 className: "ChatIconWrapper SmallTextLight",
-                 "aria-label": ss("general:chat"),
-                 ...(0, Os.f)((() => {
-                   rs(!0), Zw.current.style.display = "flex", (0, Zs.isIOS)() && ow.current.focus()
-                 }), "pointerup"),
-                 children: (0, Vs.jsx)(Qs.e, {
-                   name: "comment-dots",
-                   className: "ChatIcon"
-                 })
-               }), ws && (0, Vs.jsx)(vs, {})]
-             }), (0, Vs.jsxs)("div", {
-               ref: Zw,
- ... (3 more removed lines; see GitHub link above)
+             }), (0, wr.jsx)("div", {
+               children: (0, fr.e)(xr, or.policyId)
+             }), 1 === or.recentStrikeCount && (0, wr.jsx)("div", {
+               children: xr("creatorModeration:strikeOne")
+             }), or.recentStrikeCount > 1 && (0, wr.jsx)("div", {
+               children: xr("creatorModeration:strikeMany", {
+                 count: or.recentStrikeCount
+               })
+             }), "closed" === Zr && (0, wr.jsx)(pr.e, {
+               className: "StudioTakedownBannerAction",
+               onClick: () => {
+                 dr("writing")
```

#### 17. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L450-L457` → after: `L439-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L439-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L439-L456) · [Before (L450-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L450-L457)

```diff
-               children: [Ls && (0, Vs.jsx)("button", {
-                 type: "button",
-                 className: "ChatInputChannel",
-                 style: {
-                   backgroundColor: Ls.elementBgColor
-                 },
-                 onClick: ss => {
-                   ys.b.selectNextChannel(), ow.current.focus()
+               children: xr("creatorModeration:askForReview")
+             }), ("writing" === Zr || "sending" === Zr) && (0, wr.jsxs)("div", {
+               className: "StudioTakedownBannerReview",
+               children: [(0, wr.jsx)(Ar.e, {
+                 useTextarea: !0,
+                 placeholderText: xr("creatorModeration:reviewNotePlaceholder"),
+                 maxLength: Cr.Q,
+                 onValueChange: gr,
+                 stopPropagation: !0
+               }), (0, wr.jsx)(pr.e, {
+                 onClick: () => {
+                   dr("sending"), nr(null), Ur.e.askForTakedownReview(Vr, Wr, Rr.trim()).then((() => {
+                     dr("sent")
+                   })).catch((rr => {
+                     console.error("Failed to ask for a takedown review", rr);
+                     const Wr = null === rr || void 0 === rr ? void 0 : rr.errorMessageForUser;
+ ... (2 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L459-L473` → after: `L458-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L458-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L458-L459) · [Before (L459-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L459-L473)

```diff
-                 children: (0, Vs.jsx)("span", {
-                   className: "SmallTextBold",
-                   children: (0, Vs.jsx)(bs.b, {
-                     text: Ls.elementContent
-                   })
-                 })
-               }), Ls && ms && (0, Vs.jsx)(As, {}), (0, Vs.jsx)("input", {
-                 className: "ChatInput",
-                 maxLength: Ps.sd,
-                 ref: ow,
-                 spellCheck: "false",
-                 autoComplete: "off",
-                 autoCorrect: "off",
-                 "aria-label": ss("general:chat"),
-                 placeholder: Ls ? `${Ls.channelName} Chat${"touchOnly"===(0,Us.b)()||ms?"":" [Tab]"}` : ""
+                 disabled: "sending" === Zr || "" === Rr.trim(),
+                 children: xr("creatorModeration:sendReview")
```

#### 19. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L572-L581` → after: `L469-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L469-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L469-L482) · [Before (L572-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L572-L581)

```diff
-       }), null !== hs && Ls.push({
-         icon: "flag",
-         text: Vs ? "general:reportGameMessage" : "general:report",
-         onClick: () => {
-           Ks.j.bo("OpenReportMenu", {
-             playerEId: null,
-             playerName: void 0,
-             Go: {
-               text: (0, Es.c)(Gs.content),
-               hiddenFromReplay: Gs.hiddenFromReplay
+         var kr = or(1806),
+           hr = or(6303),
+           cr = or(4145);
+         const br = ["1h", "24h", "7d", "30d"];
+         const Gr = {
+             "1h": 60,
+             "24h": 1440,
+             "7d": 10080,
+             "30d": 43200
+           },
+           tr = {
+             minute: {
+               stepMinutes: 1,
+               untilMinutes: 20
```

#### 20. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L583-L623` → after: `L484-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L484-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L484-L486) · [Before (L583-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L583-L623)

```diff
-             serverChatMsgId: hs
-           })
-         }
-       });
-       const ps = Ts && void 0 !== es ? (0, Cs.c)(Rs, es, ts) : [];
-       return (0, Ds.jsxs)("div", {
-         ref: Fs,
-         className: cs()("MessageWrapper", {
-           ChatMsgSelectWrapper: Is,
-           Still: zs
-         }),
-         "data-replay-hidden": Gs.hiddenFromReplay ? "" : void 0,
-         onContextMenu: Ss ? ss => {
-           (0, Qs.e)(Fs, ss, {
-             ...(0, ks.h)(Is, es),
-             showLocation: !1,
- ... (25 more removed lines; see GitHub link above)
+             fiveMinutes: {
+               stepMinutes: 5,
+               untilMinutes: 60
```

#### 21. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L625-L715` → after: `L488-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L488-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L488-L530) · [Before (L625-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L625-L715)

```diff
-           })), ...ps, {
-             icon: "user-plus",
-             text: "socialBar:sendFriendRequest",
-             onPointerDown: ss => {
-               (0, bs.j)(es, "chat")
-             },
-             analyticsClick: {
-               id: "social.add_friend",
-               value: "chat"
-             },
-             show: Ss && "blocked" !== Rs
-           }]
-         }), (0, Ds.jsx)(Ps.b, {
-           text: Gs.content,
-           friendBadgeFor: Bs ? es : void 0
-         }, Gs.clientChatMsgId)]
- ... (75 more removed lines; see GitHub link above)
+           };
+ 
+         function er(rr, Wr) {
+           const or = or => rr.percentiles[Wr.indexOf(or)];
+           return {
+             count: rr.count,
+             playerCount: rr.playerCount,
+             sum: rr.sum,
+             min: rr.min,
+             max: rr.max,
+             p25: or(.25),
+             median: or(.5),
+             p75: or(.75),
+             p90: or(.9)
+           }
+         }
+ ... (27 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L717-L898` → after: `L532-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L532-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L532-L534) · [Before (L717-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L717-L898)

```diff
-           onPointerMove: ss => {
-             const Gs = ls.current;
-             if (!Gs) return;
-             const us = "right" === ws || "bottom" === ws ? Gs.start - ms(ss) : ms(ss) - Gs.start;
-             ks(Math.min(Gs.maxSize, Math.max(Gs.minSize, Gs.startSize + us)))
-           },
-           onPointerUp: gs,
-           onPointerCancel: gs,
-           onLostPointerCapture: gs
-         }), Zs && (0, Ks.jsx)(Es.n, {
-           className: "ResizableSidePanelClose",
-           onClick: Zs
-         })]
-       })
-     }
-   },
- ... (166 more removed lines; see GitHub link above)
+           mW = .14;
+         var xW = or(7255);
+         const VW = /^[=+\-@\t\r]/;
```

#### 23. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L900-L938` → after: `L536-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L536-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L536-L540) · [Before (L900-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L900-L938)

```diff
-     function os(ss) {
-       return {
-         answer: ss.get(),
-         hasPlayer: null !== ss.getPlayer()
-       }
-     }
- 
-     function Zs(ss) {
-       const [ws, Gs] = (0, us.useState)((() => os(ss)));
-       return (0, us.useEffect)((() => {
-         const ws = ss.subscribe((() => {
-           Gs(os(ss))
-         }));
-         return ss.refresh(), ws
-       }), [ss]), ws
-     }
- ... (23 more removed lines; see GitHub link above)
+         function ZW(rr) {
+           if (null === rr) return "";
+           if ("number" === typeof rr) return Number.isFinite(rr) ? String(rr) : "";
+           const Wr = VW.test(rr) ? `'${rr}` : rr;
+           return /[",\r\n]/.test(Wr) ? `"${Wr.replace(/"/g,'""')}"` : Wr
```

#### 24. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L940-L943` → after: `L542-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L542-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L542-L545) · [Before (L940-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L940-L943)

```diff
-       }
-       subscribe(ss) {
-         return this.listeners.add(ss), () => {
-           this.listeners.delete(ss)
+ 
+         function dW(rr, Wr) {
+           const or = new Date(rr).toISOString();
+           return "1d" === Wr ? or.slice(0, 10) : or.replace(/\.\d{3}Z$/, "Z")
```

#### 25. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L945-L1226` → after: `L547-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L547-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L547-L550) · [Before (L945-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L945-L1226)

```diff
-       }
-     }
- 
-     function Ks(ss) {
-       return "boolean" === typeof ss ? ss : null
-     }
-     const bs = new Es("codeEditorLightMode", !1, Ks),
-       os = new Es("codeEditorAiHints", !0, Ks),
-       Zs = new Es("codeEditorAiKeySafetyCheck", !0, Ks, cs.featureFlags.isOwnTopLevelSite);
- 
-     function Us(ss) {
-       const [ws, Gs] = (0, us.useState)(ss.get);
-       return (0, us.useEffect)((() => {
-         const ws = ss.subscribe(Gs);
-         return Gs(ss.get()), ws
-       }), [ss]), [ws, ss.set]
- ... (266 more removed lines; see GitHub link above)
+         const RW = /[\\/:*?"<>|\u0000-\u001f]/g;
+ 
+         function gW(rr) {
+           return rr.replace(RW, "").replace(/ {2,}/g, " ").trim()
```

#### 26. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1228-L1832` → after: `L552-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L552-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L552-L554) · [Before (L1228-L1832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L1228-L1832)

```diff
-         await zs(ss, ws)
-       }
-     }
-     async function es(ss) {
-       if (ss.size > 64) return Ks;
-       const ws = await ss.text();
-       return Array.from(ws).some((ss => {
-         const ws = ss.charCodeAt(0);
-         return ws < 9 || ws > 13 && ws < 32 || 65533 === ws
-       })) ? Ks : ws
-     }
-     async function Bs(ss, ws) {
-       try {
-         const {
-           dir: Gs,
-           fileName: us
- ... (589 more removed lines; see GitHub link above)
+         var XW = or(2083);
+ 
+         function nW(rr) {
```

#### 27. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1835-L1837` → after: `L557-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L557-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L557-L561) · [Before (L1835-L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L1835-L1837)

```diff
-             text: Gs,
-             onPointerDown: us,
-             analyticsClick: ns
+             label: or,
+             onClick: mr,
+             disabled: xr = !1,
+             active: Vr = !1,
+             small: Zr = !1
```

#### 28. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1839-L2005` → after: `L563-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L563-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L563-L571) · [Before (L1839-L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L1839-L2005)

```diff
-           return (0, qs.jsxs)("div", {
-             className: "FloatingAction",
-             "data-pad-focusable": !0,
-             onPointerUp: ss => {
-               void 0 !== ns && (0, Us.reportAnalyticsClick)(ns), us(ss), ls(!1), ss.stopPropagation()
-             },
-             children: [(0, qs.jsx)(os.e, {
-               name: ws
-             }), (0, qs.jsx)("div", {
-               children: Qs(Gs)
-             })]
-           }, Gs)
-         }))
-       }), function() {
-         var ss;
-         return null !== (ss = document.querySelector(".WholeAppWrapperInner")) && void 0 !== ss ? ss : document.body
- ... (151 more removed lines; see GitHub link above)
+           return (0, wr.jsx)(Mr.e, {
+             tooltipInner: or,
+             placement: "top",
+             delayShow: 0,
+             children: (0, wr.jsxs)(pr.cb, {
+               className: Zr ? "StudioSmallIconButton" : void 0,
+               active: Vr,
+               disabled: xr,
+               onClick: mr,
```

#### 29. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2007-L2227` → after: `L573-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L573-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L573-L576) · [Before (L2007-L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L2007-L2227)

```diff
-                 name: ws.icon,
-                 className: "3x UiCurrencyIcon RewardIcon",
-                 style: {
-                   color: ws.iconColour
-                 }
-               }), (0, Zs.jsx)("div", {
-                 className: "RewardAmountText",
-                 children: "animStart" === Es ? 0 : us[ss]
-               })]
-             }, ss)
-           })) : null
-         }), "animStart" === Es ? (0, Zs.jsx)(ms, {}) : null, (0, Zs.jsx)("div", {
-           className: "ChestsLeft",
-           children: ws.rewards.length
-         })]
-       })
- ... (205 more removed lines; see GitHub link above)
+                 name: Wr
+               }), (0, wr.jsx)("span", {
+                 className: "VisuallyHidden",
+                 children: or
```

#### 30. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2231-L2267` → after: `L580-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L580-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L580-L605) · [Before (L2231-L2267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L2231-L2267)

```diff
-         })]
-       }) : (0, Zs.jsxs)("div", {
-         className: "LBLoginDiv",
-         children: [(0, Zs.jsx)("div", {
-           className: "LBLoginInfo",
-           children: "Login to see the leaderboard"
-         }), (0, Zs.jsx)("div", {
-           className: "LBLoginInfo",
-           children: "You can login from the top left homescreen"
-         })]
-       })
-     }
-     var Bs = Gs(4504),
-       Hs = Gs(100),
-       Ts = Gs(41),
-       hs = Gs(5740),
- ... (21 more removed lines; see GitHub link above)
+         }
+         const SW = String.fromCharCode(65279);
+ 
+         function EW(rr) {
+           let {
+             fileNameParts: Wr,
+             getTable: or,
+             disabled: mr = !1
+           } = rr;
+           const {
+             t: xr
+           } = (0, Br.v)();
+           return (0, wr.jsx)(nW, {
+             small: !0,
+             icon: "download",
+             label: xr("Export Data"),
+ ... (10 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2269-L2275` → after: `L607-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L607-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L607-L619) · [Before (L2269-L2275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L2269-L2275)

```diff
-         },
-         leaderboard: {
-           Title: "Leaderboard",
-           getIsDefined: () => (null === cs || void 0 === cs ? void 0 : cs.length) > 0,
-           content: (0, Zs.jsx)(es, {
-             lbStats: cs,
-             storedState: Ps.leaderboard
+         }
+         const BW = {
+           hour: "2-digit",
+           minute: "2-digit",
+           hourCycle: "h23"
+         };
+ 
+         function NW(rr) {
+           let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           return new Date(rr).toLocaleDateString(void 0, {
+             day: "numeric",
+             month: "short",
+             timeZone: Wr ? "UTC" : void 0
```

#### 32. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2280-L2285` → after: `L623-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L623-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L623-L626) · [Before (L2280-L2285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L2280-L2285)

```diff
-       function qs() {
-         for (const ss in xs)
-           if (xs[ss].getIsDefined()) return ss;
-         return null
-       }
-       const [ks, Qs] = (0, ns.useState)(qs());
+         function UW(rr) {
+           return new Date(rr).toLocaleTimeString(void 0, BW)
+         }
+         const zW = 864e5;
```

#### 33. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2287-L2334` → after: `L628-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L628-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L628-L654) · [Before (L2287-L2334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L2287-L2334)

```diff
-       function ls() {
-         Us({
-           ...us
-         }), Gs()
-       }(0, ns.useEffect)((() => {
-         ks || Qs(qs())
-       }), [qs()]), (0, Ks.d)(!0, ks && ws), (0, ns.useEffect)((() => {
-         ws && !ks && (console.log("CLOSE"), ls())
-       }), [ws, ks]);
-       const [Cs, ms] = (0, ns.useState)(!1);
-       return (0, ns.useEffect)((() => {
-         ws && ks && !Cs && ms(!0)
-       }), [ws, Cs, ks]), (0, ns.useEffect)((() => {
-         !Cs && us && "tasks" !== ks && Qs("tasks")
-       }), [Cs, us, ks]), (0, Zs.jsx)(Zs.Fragment, {
-         children: ks ? (0, Zs.jsx)(hs.b, {
- ... (32 more removed lines; see GitHub link above)
+         function DW(rr, Wr) {
+           return "1d" === Wr ? NW(rr, !0) : `${NW(rr)}, ${UW(rr)}`
+         }
+ 
+         function pW(rr) {
+           let {
+             point: Wr,
+             label: or,
+             formatValue: mr,
+             noDataLabel: xr
+           } = rr;
+           const {
+             t: Vr
+           } = (0, Br.v)(), Zr = rr => null === rr || void 0 === rr ? xr : mr(rr), dr = Wr.comparisonBand;
+           return dr ? (0, wr.jsxs)(wr.Fragment, {
+             children: [(0, wr.jsx)("div", {
+ ... (11 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2337-L2375` → after: `L660-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L660-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L660-L709) · [Before (L2337-L2375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L2337-L2375)

```diff
-         }) : null
-       })
-     }));
- 
-     function Rs(ss) {
-       let {
-         selectedCat: ws,
-         setCategory: Gs,
-         menuCategories: us
-       } = ss;
-       return (0, Zs.jsx)("div", {
-         className: "MenuHeader",
-         children: Object.keys(us).map((ss => us[ss].getIsDefined() ? (0, Zs.jsx)("div", {
-           className: "MenuHeaderCategory " + (ss === ws ? "SelectedHeaderCat" : "UnselectedHeaderCat"),
-           onClick: () => {
-             Gs(ss)
- ... (23 more removed lines; see GitHub link above)
+         }
+ 
+         function KW(rr, Wr, or) {
+           return or ? [`${Wr}: ${rr("studio:comparisonPercentile20")}`, `${Wr}: ${rr("studio:comparisonPercentile50")}`, `${Wr}: ${rr("studio:comparisonPercentile80")}`] : [Wr]
+         }
+ 
+         function LW(rr, Wr) {
+           var or, mr, xr, Vr, Zr, dr;
+           return Wr ? [null !== (or = null === (mr = rr.comparisonBand) || void 0 === mr ? void 0 : mr[0]) && void 0 !== or ? or : null, null !== (xr = rr.comparisonValue) && void 0 !== xr ? xr : null, null !== (Vr = null === (Zr = rr.comparisonBand) || void 0 === Zr ? void 0 : Z … [truncated]
+         }
+ 
+         function lW(rr) {
+           let {
+             active: Wr,
+             payload: or,
+             label: mr,
+ ... (34 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2399-L2452` → after: `L712-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L712-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L712-L725) · [Before (L2399-L2452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L2399-L2452)

```diff
-         },
-         children: [(0, Zs.jsx)(Qs.e, {
-           name: "discord",
-           kit: "brands",
-           className: "DiscordButton"
-         }), (0, Zs.jsx)(cs.d, {})]
-       })
-     }
-     var Ls = Gs(22),
-       ps = Gs(1935),
-       vs = Gs(37129),
-       Ys = Gs(37171),
-       as = Gs(6450),
-       fs = Gs(676),
-       Ns = Gs(1414),
-       Xs = Gs(1629),
- ... (38 more removed lines; see GitHub link above)
+         }
+         const QW = .6;
+ 
+         function FW(rr, Wr, or, mr) {
+           if (!rr || 0 === or.length || mr <= 0) return null;
+           const xr = "1d" === Wr ? function(rr) {
+               const Wr = new Date(rr);
+               return Wr.setUTCHours(0, 0, 0, 0), Wr.getTime()
+             }(rr.dateMs) : rr.dateMs,
+             Vr = (xr - or[0].dateMs) / mr;
+           return Vr < 0 || Vr > 1 ? null : {
+             dateMs: xr,
+             label: rr.label,
+             alignLeft: Vr > QW
```

#### 36. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2454-L2461` → after: `L727-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L727-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L727-L729) · [Before (L2454-L2461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L2454-L2461)

```diff
-         }, cs("worldSocial:playedWithYou"));
-       const Ps = ss => {
-         bs((ws => [...ws, ss])), us(ss).finally((() => {
-           bs((ws => ws.filter((ws => ws !== ss))))
-         }))
-       };
-       return (0, Zs.jsx)(Zs.Fragment, {
-         children: os.map(((ss, ws) => {
+         }
+ 
+         function aW(rr) {
```

#### 37. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2463-L2464` → after: `L731-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L731-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L731-L733) · [Before (L2463-L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L2463-L2464)

```diff
-             player: Gs,
-             status: us
+             viewBox: Wr,
+             text: or,
+             alignLeft: mr
```

#### 38. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2466-L2636` → after: `L735-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L735-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L735-L768) · [Before (L2466-L2636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L2466-L2636)

```diff
-           return (0, Zs.jsx)(Zw.f, {
-             zIndex: os.length - ws,
-             player: Gs,
-             status: us,
-             onSendFriendRequest: () => {
-               Ps(Gs.name)
-             },
-             actions: (0, Zs.jsx)(Xs.e, {
-               tooltipInner: (0, Zs.jsx)(Zs.Fragment, {
-                 children: cs("recentPlayers:addFriend")
-               }),
-               delayShow: 0,
-               hoverOnly: !0,
-               children: (0, Zs.jsx)(xs.h, {
-                 className: "FriendRequestButton",
-                 disabled: Ks.includes(Gs.name),
- ... (155 more removed lines; see GitHub link above)
+           return void 0 === (null === Wr || void 0 === Wr ? void 0 : Wr.x) || void 0 === Wr.y ? null : (0, wr.jsx)("text", {
+             className: "StudioStatsChartMarkerLabel",
+             x: Wr.x + (mr ? -5 : 5),
+             y: Wr.y + 10,
+             textAnchor: mr ? "end" : "start",
+             children: or
+           })
+         }
+ 
+         function CW(rr) {
+           const Wr = new Set;
+           return rr.forEach(((or, mr) => {
+             if (null === or) return;
+             [rr[mr - 1], rr[mr + 1]].some((rr => void 0 !== rr && null !== rr)) || Wr.add(mr)
+           })), Wr
+         }
+ ... (18 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2638-L2725` → after: `L770-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L770-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L770-L779) · [Before (L2638-L2725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L2638-L2725)

```diff
-                 whitelistRemove: ss
-               }, (Gs => (0, jw.n)(Gs, [ss], ws)))
-             }
-           }
-         }, yw = async (ss, ws) => {
-           (0, Jw.reportAnalyticsClick)({
-             id: "world_social.add_friend",
-             value: ws
-           });
-           const Gs = await (0, Gw.h)(ss, "world_social");
-           return (0, Gw.c)(Gs, ss, {
-             announceSent: !1
-           }), "failed" !== Gs.kind && ("sent" === Gs.kind && ms((ws => (0, jw.g)(ws, ss) ? ws : [...ws, ss])), Rs && await gw([ss]), !0)
-         };
-       return (0, Zs.jsxs)("div", {
-         ref: Ks,
- ... (72 more removed lines; see GitHub link above)
+                 color: or
+               }
+             }), xr, void 0 !== Vr && (0, wr.jsx)("span", {
+               ...(0, pr.lb)(),
+               className: "StudioStatsChartLegendRemove",
+               title: dr("general:remove"),
+               "aria-label": dr("general:remove"),
+               onClick: Vr,
+               children: (0, wr.jsx)(Kr.e, {
+                 name: "x"
```

#### 40. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2727-L2777` → after: `L781-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L781-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L781-L813) · [Before (L2727-L2777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L2727-L2777)

```diff
-             }), (0, Zs.jsx)("div", {
-               className: "PlayerRows",
-               children: mw.map(((ss, ws) => (0, Zs.jsx)(Zw.f, {
-                 zIndex: mw.length - ws,
-                 player: ss,
-                 actions: (0, Zs.jsxs)(Zs.Fragment, {
-                   children: [(0, Zs.jsx)(Xs.e, {
-                     tooltipInner: (0, Zs.jsx)(Zs.Fragment, {
-                       children: Es("general:accept")
-                     }),
-                     delayShow: 0,
-                     hoverOnly: !0,
-                     children: (0, Zs.jsx)(xs.h, {
-                       className: "FriendRequestButton",
-                       ariaLabel: `${Es("general:accept")} ${ss.name}`,
-                       analyticsClick: {
- ... (35 more removed lines; see GitHub link above)
+             })]
+           })
+         }
+ 
+         function fW(rr) {
+           let {
+             seriesLabel: Wr,
+             seriesColour: or,
+             comparisonLabel: mr,
+             comparisonIsBand: xr,
+             lines: Vr
+           } = rr;
+           const {
+             t: Zr
+           } = (0, Br.v)();
+           return (0, wr.jsxs)("div", {
+ ... (17 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2779` → after: `L815-L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L815-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L815-L825) · [Before (L2779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L2779)

```diff
-               }, `incoming:${ss.name}`)))
+               }), (0, wr.jsx)(AW, {
+                 swatchClassName: "StudioStatsChartLegendSwatchComparison",
+                 colour: oW.comparison,
+                 isFill: !1,
+                 label: Zr("studio:comparisonLegendMedian")
+               })]
+             }), void 0 !== mr && !xr && (0, wr.jsx)(AW, {
+               swatchClassName: "StudioStatsChartLegendSwatchComparison",
+               colour: oW.comparison,
+               isFill: !1,
+               label: mr
```

#### 42. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2781-L2803` → after: `L827-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L827-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L827-L854) · [Before (L2781-L2803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L2781-L2803)

```diff
-           }), (0, Zs.jsxs)("div", {
-             className: "WorldSocialSection",
-             children: [(0, Zs.jsx)(As.e, {
-               label: (0, Zs.jsxs)(Zs.Fragment, {
-                 children: [(0, Zs.jsx)(Qs.e, {
-                   name: nw.c
-                 }), " ", Es("socialBar:friends")]
-               }),
-               meta: ks.loaded && !Ws ? ks.friends.length : void 0
-             }), (0, Zs.jsx)(xw.d, {
-               label: Es("socialBar:sendRequest"),
-               icon: "user-plus",
-               placeholder: Es("worldSocial:addFriendPlaceholder"),
-               onSubmit: async ss => await yw(ss, "field") ? {
-                 ok: !0
-               } : {
- ... (7 more removed lines; see GitHub link above)
+           })
+         }
+ 
+         function wW(rr) {
+           let {
+             title: Wr,
+             hoverInfo: or,
+             anchorId: mr,
+             status: xr,
+             hasData: Vr,
+             headerActions: dr,
+             filters: Rr,
+             legend: gr,
+             csvExport: Xr,
+             footerActions: nr,
+             className: Sr,
+ ... (12 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2805-L2841` → after: `L856-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L856-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L856-L885) · [Before (L2805-L2841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L2805-L2841)

```diff
-                 className: "PlayerRows",
-                 children: [Mw.map(((ss, ws) => (0, Zs.jsx)(Zw.f, {
-                   zIndex: Cw - ws,
-                   player: (0, Zw.i)(ss, null),
-                   status: Es("worldSocial:requestSent"),
-                   vo: Dw(ss)
-                 }, `request:${ss}`))), !Ws && Bs.map(((ss, ws) => (0, Zs.jsx)(Zw.c, {
-                   zIndex: lw - ws,
-                   row: ss,
-                   vo: Dw(ss.friend.name),
-                   canInvite: (0, jw.b)(bs) && "here" !== ss.place,
-                   invited: gs.includes(ss.friend.name),
-                   onInvite: () => {
-                     (async ss => {
-                       (0, Jw.reportAnalyticsClick)({
-                         id: "world_social.invite",
- ... (21 more removed lines; see GitHub link above)
+                 className: "StudioStatsChartTitle",
+                 children: [Wr, (0, wr.jsx)(Mr.c, {
+                   hoverInfo: or,
+                   placement: "top"
+                 })]
+               }), void 0 !== dr && (0, wr.jsx)("div", {
+                 className: "StudioStatsChartHeaderActions",
+                 children: dr
+               })]
+             }), void 0 !== Rr && (0, wr.jsx)("div", {
+               className: "StudioStatsChartFilters",
+               children: Rr
+             }), "loading" === xr && (0, wr.jsx)("div", {
+               className: "StudioStatsChartPlaceholder",
+               children: (0, wr.jsx)(Lr.d, {})
+             }), "error" === xr && (0, wr.jsx)("div", {
+ ... (14 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2848-L3048` → after: `L889-L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L889-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L889-L890) · [Before (L2848-L3048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L2848-L3048)

```diff
-           })]
-         }), Is && (0, Zs.jsxs)(xs.cb, {
-           className: "WorldSocialManageLobby SmallTextLight",
-           onClick: () => {
-             (0, Iw.e)({
-               page: "players",
-               source: "invite_popup"
-             }), cs()
-           },
-           children: [(0, Zs.jsx)(Qs.e, {
-             name: "users-gear"
-           }), " ", Es("lobbyManageEntry:manageLobby")]
-         })]
-       })
-     }
-     var Hw = Gs(3938),
- ... (185 more removed lines; see GitHub link above)
+           })
+         }
```

#### 45. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L3050-L3070` → after: `L892-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L892-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L892-L1111) · [Before (L3050-L3070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L3050-L3070)

```diff
-     function wG(ss) {
-       return 1.3 * ss
-     }
-     var GG = Gs(2042);
-     const uG = (0, ns.memo)((function(ss) {
-         let {
-           show: ws,
-           onOpen: Gs,
-           onClose: us
-         } = ss;
-         const [cs, Ks] = (0, ns.useState)(null), [bs, Us] = (0, ns.useState)(""), [Ps, qs] = (0, ns.useState)(0), [ks, Qs] = (0, ns.useState)(null), [Ms, ls] = (0, ns.useState)({
-           text: "",
-           textSize: 0
-         }), Cs = (ss, ws) => ks ? (0, aw.k)(ss, ws, ks.width, ks.height) : (0, aw.f)(ss, ws), ms = ss => {
-           Us(Cs(bs, ss)), qs(ss), Ts.f.setItem("lastBoardTextSize", ss)
-         }, gs = () => {
- ... (5 more removed lines; see GitHub link above)
+         function OW(rr) {
+           let {
+             title: Wr,
+             hoverInfo: or,
+             anchorId: mr,
+             status: xr,
+             points: Vr,
+             interval: Zr,
+             colour: dr,
+             formatValue: Rr,
+             headerActions: gr,
+             markers: Xr,
+             comparisonLabel: nr,
+             seriesLabel: Sr,
+             allowDecimals: Er = !1,
+             lines: Nr,
+ ... (204 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L3072-L3073` → after: `L1113-L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1113-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1113-L1167) · [Before (L3072-L3073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L3072-L3073)

```diff
-         };
-         (0, zs.b)("boardEditRequested", (ss => {
+         }
+ 
+         function kW(rr) {
+           return Array.isArray(rr.labels) && Array.isArray(rr.values)
+         }
+         const hW = 11,
+           cW = 6,
+           bW = 2,
+           GW = 30,
+           tW = 6,
+           eW = 18,
+           IW = 140,
+           vW = 4,
+           MW = {
+             top: 8,
+             right: 8,
+ ... (39 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L3075-L3080` → after: `L1169-L1176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1169-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1169-L1176) · [Before (L3075-L3080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L3075-L3080)

```diff
-           if (!Hs.featureFlags.canSeePlayerWrittenText) return;
-           if (null === ss) return Ks(null), void(ws && us());
-           const {
-             pos: Es,
-             noticeboardSpan: bs,
-             text: os
+           let {
+             x: mr = 0,
+             y: xr = 0,
+             index: Vr = 0,
+             fill: Zr,
+             layout: dr,
+             labels: Rr,
+             openedIndex: gr
```

#### 48. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L3082-L3186` → after: `L1178-L1189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1178-L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1178-L1189) · [Before (L3082-L3186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L3082-L3186)

```diff
-           Ks(Es), Qs(bs), Us(os);
-           const Zs = null !== (ns = null !== (cs = ss.textSize) && void 0 !== cs ? cs : Ts.f.getItem("lastBoardTextSize")) && void 0 !== ns ? ns : 0;
-           qs(Zs), ls({
-             text: os,
-             textSize: Zs
-           }), Ts.f.setItem("lastBoardTextSize", Zs), Gs()
-         }));
-         const rs = (0, ns.useRef)(null);
-         iw(rs, ws), (0, GG.u)(rs, {
-           kind: "sign",
-           submit: gs
-         });
-         const Ds = function(ss, ws) {
-             const Gs = aw.c[ss];
-             if (!ws) return Gs.uiFontSize;
-             const {
- ... (89 more removed lines; see GitHub link above)
+           const Xr = null !== (Wr = dr.texts[Vr]) && void 0 !== Wr ? Wr : "",
+             nr = null !== (or = Rr[Vr]) && void 0 !== or ? or : "",
+             Sr = Vr === gr ? "bold" : void 0,
+             Er = Xr !== nr ? (0, wr.jsx)("title", {
+               children: nr
+             }) : null;
+           return dr.rotated ? (0, wr.jsx)("g", {
+             transform: `translate(${mr},${xr})`,
+             children: (0, wr.jsxs)("text", {
+               transform: "rotate(-90)",
+               textAnchor: "end",
+               dominantBaseline: "central",
```

#### 49. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L3188-L3189` → after: `L1191-L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1191-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1191-L1193) · [Before (L3188-L3189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L3188-L3189)

```diff
-               lineHeight: qs,
-               currText: cs
+               fontWeight: Sr,
+               fill: Zr,
+               children: [Er, Xr]
```

#### 50. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L3191-L3228` → after: `L1195-L1203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1195-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1195-L1203) · [Before (L3191-L3228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L3191-L3228)

```diff
-           }), (0, Zs.jsx)(xs.h, {
-             onClick: bs,
-             className: "WriteOnNameTagCloseButton",
-             children: "Finish"
-           })]
-         })
-       }));
-     var cG = Gs(20751);
-     const EG = (0, ns.memo)((function(ss) {
-       let {
-         show: ws,
-         onOpen: Gs,
-         onClose: us
-       } = ss;
-       const [cs, Ks] = (0, ns.useState)(""), [bs, Us] = (0, ns.useState)(0), [Ps, qs] = (0, ns.useState)(!1), [ks, Qs] = (0, ns.useState)(["", "", "", "", "", "", "", "", "", ""]), [Ms, ls] = (0, ns.useState)("Title"), [Cs, ms] = (0, ns.useState)(!0), [gs, rs] = (0, ns.useState)( … [truncated]
-       (0, ys.i)("EditBook", (ss => {
- ... (22 more removed lines; see GitHub link above)
+           }) : (0, wr.jsxs)("text", {
+             x: mr,
+             y: xr,
+             dy: "0.71em",
+             textAnchor: "middle",
+             fontSize: hW,
+             fontWeight: Sr,
+             fill: Zr,
+             children: [Er, Xr]
```

#### 51. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L3230-L3300` → after: `L1205-L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1205-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1205-L1233) · [Before (L3230-L3300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L3230-L3300)

```diff
-         },
-         es = ss => {
-           Ps && (ks[bs] = cs, qs(!1)), Ks(ks[ss]), Us(ss)
-         };
-       return (0, Zs.jsxs)(Es.b, {
-         className: "WriteOnBoardBg",
-         close: () => {
-           us(), ks[bs] = cs, Is()
-         },
-         escDoesExit: !0,
-         show: ws,
-         togglePointerLock: !1,
-         globallyUniqueKey: "WriteOnBookComp",
-         children: [(0, Zs.jsxs)("div", {
-           className: "WriteOnBookWrapper",
-           children: [(0, Zs.jsx)("textarea", {
- ... (55 more removed lines; see GitHub link above)
+         }
+ 
+         function TW(rr) {
+           var Wr, or;
+           let {
+             points: xr,
+             colour: Vr,
+             formatValue: Zr,
+             allowDecimals: dr,
+             yAxisWidth: Rr,
+             yAxisTicks: gr,
+             openedLabel: Xr,
+             openedId: nr
+           } = rr;
+           const Sr = (0, mr.useRef)(null),
+             [Er, Br] = (0, mr.useState)(null),
+ ... (13 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L3302-L3309` → after: `L1235-L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1235-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1235-L1253) · [Before (L3302-L3309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L3302-L3309)

```diff
-           }), (0, Zs.jsx)(xs.h, {
-             disabled: 9 === bs,
-             onClick: () => {
-               es(bs + 1)
-             },
-             className: "BookNavButton",
-             children: ">"
-           }), (0, Zs.jsx)("div", {
+           }), [Nr]);
+           const Ur = Rr + MW.left + MW.right,
+             zr = Ur + xr.length * eW,
+             Dr = Math.max(null !== (Wr = null === Er || void 0 === Er ? void 0 : Er.width) && void 0 !== Wr ? Wr : 0, zr),
+             pr = (0, mr.useMemo)((() => xr.map((rr => rr.label))), [xr]),
+             Kr = (0, mr.useMemo)((() => null === Er || null === Sr.current ? null : HW(pr, Dr - Ur, Sr.current)), [pr, Er, Dr, Ur]),
+             Lr = (null !== (or = null === Kr || void 0 === Kr ? void 0 : Kr.xAxisHeight) && void 0 !== or ? or : GW) - GW,
+             lr = null !== Er && zr > Er.width,
+             Qr = null === Xr ? -1 : xr.findIndex((rr => rr.raw === Xr)),
+             Fr = (0, mr.useRef)(null);
+           return (0, mr.useLayoutEffect)((() => {
+             const rr = Sr.current;
+             if (null === rr || !lr || -1 === Qr || Fr.current === nr) return;
+             Fr.current = nr;
+             const Wr = (Dr - Ur) / pr.length;
+             rr.scrollLeft = Rr + MW.left + (Qr + .5) * Wr - rr.clientWidth / 2
+ ... (3 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L3311-L3357` → after: `L1255-L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1255-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1255-L1256) · [Before (L3311-L3357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L3311-L3357)

```diff
-               width: "2rem"
-             }
-           }), (0, Zs.jsx)(xs.h, {
-             onClick: () => {
-               ms(!Cs), rs(!0)
-             },
-             className: "BookNavButton",
-             children: Cs ? "Publish" : "Edit"
-           })]
-         })]
-       })
-     }));
-     var JG = Gs(3932),
-       KG = Gs(11212),
-       jG = Gs(1675),
-       bG = Gs(2437);
- ... (31 more removed lines; see GitHub link above)
+               height: `calc(var(--studio-chart-height, 14rem) + ${Lr}px)`,
+               overflowX: lr ? "auto" : "hidden"
```

#### 54. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L3359-L3371` → after: `L1258-L1304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1258-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1258-L1304) · [Before (L3359-L3371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L3359-L3371)

```diff
-             ariaLabel: ss.iconOnly ? ws : void 0,
-             title: ss.iconOnly ? ws : void 0,
-             children: [ss.icon && (0, Zs.jsxs)("div", {
-               className: "ClientGameInventoryButtonIcon",
-               children: ["item" === ss.icon.kind && (0, Zs.jsx)(bG.e, {
-                 itemName: ss.icon.name,
-                 amount: 0
-               }), "image" === ss.icon.kind && (0, Zs.jsx)("img", {
-                 src: ss.icon.src,
-                 alt: "",
-                 draggable: !1
-               }), "icon" === ss.icon.kind && (0, Zs.jsx)(Qs.e, {
-                 name: ss.icon.name
+             children: null !== Kr && null !== Er && (0, wr.jsxs)(jr.e, {
+               width: Dr,
+               height: Er.height,
+               data: xr,
+               margin: MW,
+               barCategoryGap: "12%",
+               children: [(0, wr.jsx)(Hr.e, {
+                 stroke: oW.grid,
+                 strokeOpacity: .3,
+                 strokeDasharray: "3 3",
+                 vertical: !1
+               }), (0, wr.jsx)(ur.e, {
+                 dataKey: "label",
+                 stroke: oW.axis,
+                 interval: 0,
+                 height: Kr.xAxisHeight,
+ ... (31 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L3373-L3431` → after: `L1306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1306) · [Before (L3373-L3431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L3373-L3431)

```diff
-             }), !ss.iconOnly && ws]
-           }, ss.id)
-         }))
-       })
-     }
-     var ZG = Gs(37460),
-       UG = Gs(5796),
-       PG = Gs(40176),
-       xG = Gs(5097),
-       qG = Gs(37326),
-       kG = Gs(40454),
-       QG = Gs(40437),
-       MG = Gs(1610);
-     let lG = null;
-     window.setShowInventoryAdsOverride = ss => {
-       lG = ss
- ... (43 more removed lines; see GitHub link above)
+             })
```

#### 56. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L3433-L3533` → after: `L1308-L1326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1308-L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1308-L1326) · [Before (L3433-L3533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L3433-L3533)

```diff
-         })]
-       })
-     }
- 
-     function DG(ss) {
-       let {
-         info: ws,
-         draggedInfo: Gs
-       } = ss;
-       const us = (0, ns.useRef)(null);
-       return (0, ns.useLayoutEffect)((() => {
-         const ss = us.current,
-           {
-             left: Gs,
-             top: ns
-           } = function(ss, ws, Gs, us) {
- ... (85 more removed lines; see GitHub link above)
+         }
+ 
+         function YW(rr) {
+           let {
+             active: Wr,
+             payload: or,
+             formatValue: mr
+           } = rr;
+           if (!Wr || !or || 0 === or.length) return null;
+           const xr = or[0].payload;
+           return (0, wr.jsxs)("div", {
+             className: "StudioStatsChartTooltip",
+             children: [(0, wr.jsx)("div", {
+               className: "StudioStatsChartTooltipTitle SmallTextLight",
+               children: xr.label
+             }), (0, wr.jsx)("div", {
+ ... (3 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L3535-L3590` → after: `L1328-L1340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1328-L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1328-L1340) · [Before (L3535-L3590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L3535-L3590)

```diff
-         })
-       })
-     }));
- 
-     function IG(ss) {
-       let {
-         className: ws = "",
-         mj: Gs,
-         onPasskeyUpdated: us,
-         confirmText: ns,
-         onConfirm: cs
-       } = ss;
-       const {
-         t: Es
-       } = (0, ds.B)();
-       return (0, Zs.jsxs)("div", {
- ... (40 more removed lines; see GitHub link above)
+         }
+ 
+         function sW(rr) {
+           if (!(rr.target instanceof Element)) return;
+           const Wr = rr.target.closest(".Dropdown-root");
+           if (!(Wr instanceof HTMLElement)) return;
+           let or = 0;
+           const mr = Wr.closest(".StudioStatsChart");
+           null !== mr && (or = mr.getBoundingClientRect().left + parseFloat(getComputedStyle(mr).paddingLeft)), Wr.style.setProperty("--studio-filter-menu-max-width", Wr.getBoundingClientRect().right - or + "px")
+         }
+ 
+         function yW(rr) {
+           let {
```

#### 58. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L3592-L3629` → after: `L1342-L1351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1342-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1342-L1351) · [Before (L3592-L3629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L3592-L3629)

```diff
-           }), (0, Zs.jsx)(xs.q, {
-             className: "IronChestPasskeyChangeDigitButton",
-             onClick: () => {
-               Gs(Fs.b.mod(ws - 1, 10))
-             },
-             children: (0, Zs.jsx)(Qs.e, {
-               name: "angle-down"
-             })
-           })]
-         })
-       })
-     }
-     var BG = Gs(40770),
-       HG = Gs(37319),
-       TG = Gs(40772),
-       hG = Gs(40428);
- ... (22 more removed lines; see GitHub link above)
+           } = rr;
+           return (0, wr.jsx)("div", {
+             className: "StudioStatsBarChartFilters",
+             onMouseDownCapture: sW,
+             onTouchEndCapture: sW,
+             children: Wr
+           })
+         }
+ 
+         function iW(rr) {
```

#### 59. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L3631-L3632` → after: `L1353-L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1353-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1353-L1365) · [Before (L3631-L3632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L3631-L3632)

```diff
-             perks: cs,
-             options: Es
+             title: Wr,
+             hoverInfo: or,
+             anchorId: xr,
+             status: Vr,
+             filters: Zr,
+             data: dr,
+             colour: Rr,
+             formatValue: gr,
+             allowDecimals: Xr = !1,
+             pickedValues: nr,
+             onPickedValuesChange: Sr,
+             openedLabel: Er = null,
+             openedId: Nr = 0
```

#### 60. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L3634-L3645` → after: `L1367-L1388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1367-L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1367-L1388) · [Before (L3634-L3645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L3634-L3645)

```diff
-           if (!ss) return;
-           const Ks = {
-             isEnchantable: cs.length > 0,
-             possibleEnchantments: cs,
-             options: Es.map((ss => {
-               let {
-                 level: ws,
-                 odds: Gs
-               } = ss;
-               return {
-                 level: ws,
-                 possibilities: Object.fromEntries(Gs.map(((ss, ws) => [`Tier ${ws+1}`, ss])))
+           const {
+             t: Ur
+           } = (0, Br.v)(), [zr, Dr] = (0, mr.useState)(""), pr = (0, mr.useMemo)((() => Zr.map((rr => function(rr, Wr) {
+             return rr.map((rr => "" === rr.label ? {
+               value: rr.value,
+               label: Wr
+             } : rr))
+           }(rr, Ur("general:default"))))), [Zr, Ur]), Kr = pr.map(((rr, Wr) => {
+             var or;
+             return function(rr, Wr) {
+               var or;
+               const mr = rr.find((rr => rr.value === Wr));
+               return null !== (or = null !== mr && void 0 !== mr ? mr : rr[0]) && void 0 !== or ? or : null
+             }(rr, null !== (or = nr[Wr]) && void 0 !== or ? or : null)
+           })), Lr = [];
+           for (const mr of Kr) null !== mr && Lr.push(mr.value);
+ ... (6 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L3647-L3657` → after: `L1390-L1392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1390-L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1390-L1392) · [Before (L3647-L3657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L3647-L3657)

```diff
-             })),
-             isAlreadyEnchanted: cs.length > 0 && void 0 !== (null === (us = ws.attributes) || void 0 === us || null === (ns = us.customAttributes) || void 0 === ns ? void 0 : ns.enchantmentTier)
-           };
-           qs(Ks), (ss => {
-             const ws = ss.options.map((ss => Object.entries(ss.possibilities).map((ss => {
-               let [ws, Gs] = ss;
-               return {
-                 str: `${ws}: ${Gs>0?Gs<.01?Gs.toPrecision(1):Gs.toFixed(2):0}%\n`,
-                 style: {
-                   color: Fs.wb[ws]
-                 }
+               if (void 0 !== or) {
+                 if (kW(or)) return or;
+                 console.warn(`StudioStatsBarChart got ${Wr.length} filters for data nested more deeply`)
```

#### 62. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L3659-L3888` → after: `L1394-L1453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1394-L1453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1394-L1453) · [Before (L3659-L3888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L3659-L3888)

```diff
-             }))));
-             Qs(ws)
-           })(Ks)
-         })), () => {
-           ss = !1
-         }
-       }), [ws, Es, Ks]);
-       const Cs = [];
-       for (let ns = 0; ns < TG.e; ns++) {
-         const ss = null === Ps || void 0 === Ps ? void 0 : Ps.options[ns],
-           us = !ss || null === ls || ss.level > ls;
-         Cs.push((0, Zs.jsx)(xs.h, {
-           className: "EnchantmentButton",
-           onPointerEnter: ss ? ss => null === Gs || void 0 === Gs ? void 0 : Gs()(!0, {
-             name: "",
-             desc: ks[ns]
- ... (214 more removed lines; see GitHub link above)
+             }(dr, Lr) : void 0,
+             Qr = Ur("general:default"),
+             Fr = (0, mr.useMemo)((() => void 0 === lr ? [] : function(rr, Wr) {
+               rr.labels.length !== rr.values.length && console.warn(`StudioStatsBarChart got ${rr.labels.length} labels for ${rr.values.length} values, drawing the shorter`);
+               const or = Math.min(rr.labels.length, rr.values.length);
+               return rr.labels.slice(0, or).map(((or, mr) => ({
+                 label: "" === or ? Wr : or,
+                 raw: or,
+                 value: rr.values[mr]
+               }))).filter((rr => 0 !== rr.value))
+             }(lr, Qr)), [lr, Qr]),
+             ar = (0, mr.useMemo)((() => function(rr, Wr) {
+               const or = Wr.trim().toLowerCase();
+               return "" === or ? rr : rr.filter((rr => rr.label.toLowerCase().includes(or)))
+             }(Fr, zr)), [Fr, zr]),
+             {
+ ... (44 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L3890-L3897` → after: `L1455-L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1455-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1455-L1467) · [Before (L3890-L3897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L3890-L3897)

```diff
-                     }, ws)
-                   }))
-                 })]
-               }) : (0, Zs.jsx)("div", {
-                 className: "SalvageButtonText",
-                 children: (0, Zs.jsx)("div", {
-                   className: "SalvageText Error",
-                   children: bs("salvagingTable:unsalvageable")
+                     }
+                   }), (0, wr.jsx)(nW, {
+                     small: !0,
+                     icon: "plus",
+                     label: or("Zoom In"),
+                     disabled: !Rr,
+                     onClick: () => {
+                       Vr({
+                         points: rr,
+                         level: 2 * Zr
+                       })
+                     }
+                   })]
```

#### 64. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L3899` → after: `L1469-L1519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1469-L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1469-L1519) · [Before (L3899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L3899)

```diff
-               }) : (0, Zs.jsx)(Zs.Fragment, {})
+               }
+             }(ar, Xr),
+             Or = void 0 === Cr ? (0, xW.G)(ar.map((rr => ({
+               dateMs: 0,
+               value: rr.value
+             }))), gr, Xr) : (0, xW.F)(Cr, gr),
+             kr = (0, wr.jsxs)(yW, {
+               children: [(0, wr.jsx)(Ar.e, {
+                 className: "StudioStatsBarChartNameFilter",
+                 placeholderText: Ur("Filter by name"),
+                 onValueChange: Dr
+               }), pr.map(((rr, Wr) => function(rr) {
+                 return rr.length > 0
+               }(rr) ? (0, wr.jsx)(Pr.e, {
+                 options: rr,
+                 value: Kr[Wr],
+ ... (35 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L3901-L3954` → after: `L1521-L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1521-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1521-L1525) · [Before (L3901-L3954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L3901-L3954)

```diff
-           })]
-         })]
-       })
-     }
-     var WG = Gs(129),
-       VG = Gs(11861),
-       LG = Gs(4930),
-       pG = Gs(2034),
-       vG = Gs(11218),
-       YG = Gs(11215),
-       aG = Gs(2016),
-       fG = Gs(2294),
-       NG = Gs(1690),
-       XG = Gs(2524);
- 
-     function AG(ss, ws, Gs) {
- ... (38 more removed lines; see GitHub link above)
+           })
+         }
+         const PW = 48,
+           jW = 22,
+           ro = 14;
```

#### 66. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L3956-L4069` → after: `L1527-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1527-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1527-L1529) · [Before (L3956-L4069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L3956-L4069)

```diff
-     function cu(ss, ws, Gs) {
-       var us, ns;
-       const cs = (0, qG.w)(ws, ss);
-       let Es = null === (us = ws[ss]) || void 0 === us ? void 0 : us.description;
-       if (Gs && (null === (ns = (0, su.g)().get(ss)) || void 0 === ns || !ns.hideIngredients)) {
-         Es ? (Es = (0, Fs.Ab)(Es), Es.push({
-           str: "\n"
-         })) : Es = [], Es.push({
-           str: "\n"
-         }), Es.push({
-           str: "Can be crafted from:\n"
-         });
-         for (const ss of Gs) "string" === typeof ss && (Es.push({
-           icon: ss,
-           style: {
-             fontSize: "1.5em"
- ... (98 more removed lines; see GitHub link above)
+         function Wo(rr, Wr) {
+           const or = rr.filter((rr => Math.round(rr.position) === Wr)).map((rr => Number.isInteger(rr.position) ? rr.key : `${rr.key} (${rr.position})`));
+           return or.length > 0 ? or.join("; ") : null
```

#### 67. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L4071-L4124` → after: `L1531-L1539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1531-L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1531-L1539) · [Before (L4071-L4124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L4071-L4124)

```diff
-       });
-       const Us = Gs.need > 0 ? Math.min(Gs.have / Gs.need, 1) : 1;
-       return (0, Zs.jsxs)("div", {
-         ref: os,
-         className: FG()("CupTile", {
-           Short: Gs.missing > 0
-         }),
-         style: {
-           width: cs,
-           height: cs
-         },
-         "data-craft-ingredient": ws,
-         onPointerEnter: Es,
-         onPointerLeave: Ks,
-         children: [(0, Zs.jsx)("div", {
-           className: "CupFill",
- ... (38 more removed lines; see GitHub link above)
+ 
+         function oo(rr) {
+           const Wr = new Map;
+           return null === rr || void 0 === rr || rr.points.forEach((rr => {
+             Wr.set(rr.minute, rr)
+           })), Wr
+         }
+ 
+         function mo(rr) {
```

#### 68. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L4126-L4179` → after: `L1541-L1589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1541-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1541-L1589) · [Before (L4126-L4179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L4126-L4179)

```diff
-             items: Gs,
-             amt: us
-           } = ss, ns = 0;
-           const cs = [];
-           for (const Es of Gs) {
-             const ss = ws(Es);
-             ns += ss, ss > 0 && cs.push(Es)
-           }
-           return 0 === cs.length && cs.push(Gs[0]), {
-             shownItems: cs,
-             need: us,
-             have: ns,
-             missing: Math.max(us - ns, 0)
-           }
-         }))
-       }(Ps, (ss => {
- ... (38 more removed lines; see GitHub link above)
+             active: Wr,
+             payload: or,
+             maxBucketMinute: mr,
+             totalSessions: xr,
+             comparisonLabel: Vr,
+             clickable: Zr,
+             lines: dr
+           } = rr;
+           const {
+             t: gr
+           } = (0, Br.v)();
+           if (!Wr || !or || 0 === or.length) return null;
+           const Xr = or[0].payload;
+           return (0, wr.jsxs)("div", {
+             className: "StudioStatsChartTooltip",
+             children: [(0, wr.jsx)("div", {
+ ... (33 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L4182-L4222` → after: `L1592-L1620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1592-L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1592-L1620) · [Before (L4182-L4222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L4182-L4222)

```diff
-       }), [gs]);
-       const ts = (ss, ws, Gs) => {
-           var us;
-           if ((0, su.g)().has(bs)) return void(Gs && clearInterval(Rs.current));
-           const ns = null !== (us = null === ks || void 0 === ks ? void 0 : ks.resultStackable) && void 0 !== us && us,
-             cs = dG(os.gameBridge.latest("inventory").player),
-             {
-               uj: Es,
-               Yb: Ks,
-               amountAddedToSlot: Zs
-             } = os.gameBridge.send("craftRecipe", {
-               name: bs,
-               Gj: Us,
-               times: ws || ss && ns ? null : 1
-             });
-           if (Es > 0) {
- ... (25 more removed lines; see GitHub link above)
+ 
+         function xo(rr) {
+           var Wr, or;
+           let {
+             title: xr,
+             hoverInfo: Vr,
+             anchorId: Zr,
+             status: dr,
+             curve: Rr,
+             headerActions: gr,
+             comparisonCurve: Xr,
+             comparisonLabel: nr,
+             seriesLabel: Sr,
+             onMinuteClick: Er,
+             verticalLabelFilters: Nr = [],
+             verticalLabels: Ur = [],
+ ... (13 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L4224-L4241` → after: `L1622-L1632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1622-L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1622-L1632) · [Before (L4224-L4241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L4224-L4241)

```diff
-               const Gs = Ps.findIndex((ws => {
-                   let {
-                     items: Gs
-                   } = ws;
-                   return Gs.includes(ss.itemName)
-                 })),
-                 us = null === (xs = Ts.current) || void 0 === xs ? void 0 : xs.querySelector(`[data-craft-ingredient="${Gs}"]`),
-                 ns = (0, qG.e)(ss.idx);
-               us && ns && ws.push({
-                 kind: "ingredient",
-                 itemName: ss.itemName,
-                 amount: ss.amount,
-                 Yb: ss.idx,
-                 from: ns,
-                 to: (0, qG.e)(us),
-                 delayMs: Math.round(ws.length * Us),
- ... (2 more removed lines; see GitHub link above)
+               const mr = rr.find((rr => rr.value === Wr));
+               return null !== (or = null !== mr && void 0 !== mr ? mr : rr[0]) && void 0 !== or ? or : null
+             }(rr, null !== (or = Kr[Wr]) && void 0 !== or ? or : null)
+           })), ar = [];
+           for (const mr of Fr) null !== mr && ar.push(mr.value);
+           const Cr = ar.length === Fr.length ? function(rr, Wr) {
+             let or = rr;
+             for (const mr of Wr) {
+               if (void 0 === or) return [];
+               if (Array.isArray(or)) return console.warn(`StudioDropoffChart got ${Wr.length} filters for vertical labels nested less deeply`), [];
+               or = or[mr]
```

#### 71. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L4243-L4251` → after: `L1634-L1645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1634-L1645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1634-L1645) · [Before (L4243-L4251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L4243-L4251)

```diff
-             let ks;
-             if (null !== Ks && Zs > 0 && hs.current) {
-               const ss = ws.length > 0 ? ws[ws.length - 1].delayMs + .6 * qs : 0;
-               ks = {
-                 itemName: bs,
-                 amount: Zs,
-                 Yb: Ks,
-                 from: (0, qG.e)(hs.current),
-                 delayMs: Math.round(ss)
+             return void 0 === or ? [] : Array.isArray(or) ? or : (console.warn(`StudioDropoffChart got ${Wr.length} filters for vertical labels nested more deeply`), [])
+           }(Ur, ar) : [];
+           let Ar;
+           Qr.some((rr => rr.length > 0)) && (Ar = (0, wr.jsx)(yW, {
+             children: Qr.map(((rr, Wr) => 0 === rr.length ? null : (0, wr.jsx)(Pr.e, {
+               options: rr,
+               value: Fr[Wr],
+               onChange: rr => {
+                 Lr((or => {
+                   const mr = [...or];
+                   return mr[Wr] = rr.value, mr
+                 }))
```

#### 72. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L4253-L4290` → after: `L1647-L1848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1647-L1848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1647-L1848) · [Before (L4253-L4290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L4253-L4290)

```diff
-             }
-             Qs(ks, ss && !ns ? Ks : null, ws), PG.c.play("wood1", .5).rate(1.75)
-           }
-         },
-         Rs = (0, ns.useRef)(null);
-       (0, ns.useEffect)((() => () => {
-         clearInterval(Rs.current)
-       }), []);
-       const Ws = (ss, ws) => {
-           ts(ss, !1, !1), clearInterval(Rs.current), ws && (Rs.current = setTimeout((() => {
-             Rs.current = setInterval((() => {
-               ts(ss, !1, !0)
-             }), ws.intervalMs)
-           }), ws.initialDelayMs))
-         },
-         Vs = () => {
- ... (22 more removed lines; see GitHub link above)
+             }, Wr)))
+           }));
+           let fr = null !== gr && void 0 !== gr ? gr : Ar;
+           void 0 !== gr && void 0 !== Ar && (fr = (0, wr.jsxs)(wr.Fragment, {
+             children: [gr, Ar]
+           }));
+           const Or = oW.dropoff,
+             kr = zr.reduce(((rr, Wr) => {
+               var or, mr;
+               return Math.max(rr, null !== (or = null === (mr = Wr.curve) || void 0 === mr ? void 0 : mr.maxBucketMinute) && void 0 !== or ? or : 0)
+             }), null !== (Wr = null === Rr || void 0 === Rr ? void 0 : Rr.maxBucketMinute) && void 0 !== Wr ? Wr : 0),
+             hr = function(rr, Wr, or, mr) {
+               if ([rr, ...or.map((rr => rr.curve))].every((rr => null === rr))) return [];
+               const xr = new Map;
+               null === Wr || void 0 === Wr || Wr.survivalPercents.forEach(((rr, Wr) => {
+                 xr.set(Wr, rr)
+ ... (186 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L4292-L4301` → after: `L1850-L1859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1850-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1850-L1859) · [Before (L4292-L4301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L4292-L4301)

```diff
-       });
-       const [fs, Ns] = (0, ns.useState)(0), [Xs, As] = (0, ns.useState)(null);
-       (0, ns.useEffect)((() => {
-         if (!0 === Ks) {
-           Ns(0);
-           const ss = setInterval((() => {
-             Ns((ss => ss + 1))
-           }), 1e3);
-           return () => {
-             clearInterval(ss)
+ 
+         function Vo(rr, Wr) {
+           return "customGamePercentiles" === rr.type || "customGamePercentiles" === Wr.type ? rr.type === Wr.type : rr.gameAnalyticsId === Wr.gameAnalyticsId
+         }
+ 
+         function Zo(rr) {
+           return {
+             p20: null,
+             p50: rr,
+             p80: null
```

#### 74. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L4304-L4339` → after: `L1862-L1865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1862-L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1862-L1865) · [Before (L4304-L4339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L4304-L4339)

```diff
-         return () => {}
-       }), [Ks]);
-       const is = null === ks || void 0 === ks ? void 0 : ks.ingredientsCraftedFrom,
-         sw = (0, ns.useRef)(Ms);
-       (0, ns.useEffect)((() => {
-         sw.current = Ms
-       }), [Ms]);
-       const ww = !(null === rs || void 0 === rs || !rs.hideIngredients);
-       (0, ns.useEffect)((() => {
-         var ss, ws;
-         if (!Xs) return;
-         if (ww) return As(null), void(null === (ws = sw.current) || void 0 === ws || ws.call(sw, !1));
-         const Gs = Xs[fs % Xs.length];
-         null === (ss = sw.current) || void 0 === ss || ss.call(sw, !0, cu(Gs, ys, null === is || void 0 === is ? void 0 : is[Gs]))
-       }), [Xs, fs, ys, is, ww]);
-       const Gw = !!rs,
- ... (20 more removed lines; see GitHub link above)
+         const Ro = {
+             p20: null,
+             p50: null,
+             p80: null
```

#### 75. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L4341-L4370` → after: `L1867-L1879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1867-L1879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1867-L1879) · [Before (L4341-L4370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L4341-L4370)

```diff
-           children: Is.map(((ss, ws) => {
-             const Gs = ss.shownItems[fs % ss.shownItems.length];
-             return (0, Zs.jsx)(Ku, {
-               idx: ws,
-               status: ss,
-               shownItem: Gs,
-               dim: es,
-               onHoverStart: () => {
-                 As(ss.shownItems)
-               },
-               onHoverEnd: () => {
-                 As(null), null === Ms || void 0 === Ms || Ms(!1)
-               },
-               onPadBack: Cs
-             }, ws)
-           }))
- ... (14 more removed lines; see GitHub link above)
+           go = 864e5;
+ 
+         function Xo(rr) {
+           const Wr = (0, xW.O)(rr.rankingWindow),
+             or = rr.sessionDurationHistogram ? (0, xW.W)(rr.sessionDurationHistogram.sessionCounts, rr.sessionDurationHistogram.maxBucketMinute) : null;
+           return {
+             endDay: rr.endDay,
+             kind: "game",
+             points: (0, xW.Z)(rr).map(no),
+             ranking: {
+               avgDailyPlays: Zo(Wr.avgDailyPlays),
+               avgSessionMs: Zo(Wr.avgSessionMs),
+               sessionsPerPlayer: Zo(Wr.sessionsPerPlayer)
```

#### 76. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L4372-L4396` → after: `L1881-L1883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1881-L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1881-L1883) · [Before (L4372-L4396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L4372-L4396)

```diff
-             onPointerUp: Vs,
-             onPointerLeave: Vs,
-             disabled: Ls,
-             children: [ms && Ys && !Ls && !vs && (0, Zs.jsx)(fG.d, {
-               className: "CraftShortcutGlyph",
-               glyph: Ys
-             }), (0, Zs.jsx)("div", {
-               ref: hs,
-               className: "DoCraftItem",
-               onPointerEnter: () => {
-                 uw.current = !0, null === Ms || void 0 === Ms || Ms(!0, cu(bs, ys))
-               },
-               onPointerLeave: () => {
-                 uw.current = !1, null === Ms || void 0 === Ms || Ms(!1)
-               },
-               children: (0, Zs.jsx)(bG.e, {
- ... (9 more removed lines; see GitHub link above)
+             dropoffCurve: null === or ? null : {
+               maxBucketMinute: or.maxBucketMinute,
+               survivalPercents: or.points.map((rr => Zo(rr.percent)))
```

#### 77. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L4398-L4553` → after: `L1885-L1886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1885-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1885-L1886) · [Before (L4398-L4553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L4398-L4553)

```diff
-             disabled: Ls,
-             children: [(0, Zs.jsx)("span", {
-               className: "CraftAllLabel",
-               children: Fs("general:craftAll")
-             }), Os > 0 && (0, Zs.jsxs)("span", {
-               className: "CraftAllCount",
-               children: ["x", iG(Os)]
-             })]
-           })]
-         })]
-       })
-     }
- 
-     function bu(ss) {
-       let {
-         selectedIdx: ws,
- ... (140 more removed lines; see GitHub link above)
+             scope: null
+           }
```

#### 78. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L4555-L4564` → after: `L1888-L1896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1888-L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1888-L1896) · [Before (L4555-L4564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L4555-L4564)

```diff
-         ss.sort(((ss, ws) => ss.rank - ws.rank)), Ws = ss.map((ss => {
-           let {
-             item: ws
-           } = ss;
-           return ws
-         }))
-       } else {
-         if (Rs && Rs.size > 0) {
-           const ss = Bs.recipes.filter((ss => !ss.listed && Rs.has(Eu(ss))));
-           Ws = Ws.concat(ss)
+ 
+         function no(rr) {
+           return {
+             dateMs: rr.dateMs,
+             plays: Zo(rr.plays),
+             uniquePlayers: Zo(rr.uniquePlayers),
+             avgSessionMs: Zo(rr.avgSessionMs),
+             sessionsPerPlayer: Zo(rr.sessionsPerPlayer)
+           }
```

#### 79. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L4566-L4608` → after: `L1898-L1909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1898-L1909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1898-L1909) · [Before (L4566-L4608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L4566-L4608)

```diff
-         Ws = (0, su.l)(Ws, hs, Ss, ts), Rs && (Ws = (0, su.h)(Ws, Rs, Eu))
-       }
-       const Ls = ss => Ws.find((ws => Eu(ws) === ss)),
-         ps = `${Us}|${qs}`,
-         [vs, Ys] = (0, ns.useState)(null),
-         as = (null === vs || void 0 === vs ? void 0 : vs.context) === ps ? vs.key : null,
-         fs = bs ? Eu(bs) : null,
-         Ns = null !== (Gs = null !== (us = Ls(fs)) && void 0 !== us ? us : Ls(as)) && void 0 !== Gs ? Gs : Ws[0],
-         Xs = Ns ? Eu(Ns) : null,
-         As = Ns ? {
-           name: Ns.name,
-           Gj: Ns.Gj
-         } : null;
-       cs && es({
-         station: Os,
-         recipe: As
- ... (27 more removed lines; see GitHub link above)
+ 
+         function So(rr) {
+           const Wr = rr.plays.data.length,
+             or = Date.parse(`${rr.endDay}T00:00:00Z`),
+             mr = rr.plays.data.map(((mr, xr) => ({
+               dateMs: or - (Wr - 1 - xr) * go,
+               plays: mr,
+               uniquePlayers: rr.uniquePlayers.data[xr],
+               avgSessionMs: rr.sessionMs.data[xr],
+               sessionsPerPlayer: rr.rankingWindow.sessionsPerPlayer
+             }))),
+             xr = rr.dropoffCurve;
```

#### 80. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L4610-L4619` → after: `L1911-L1917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1911-L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1911-L1917) · [Before (L4610-L4619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L4610-L4619)

```diff
-             choose: () => {
-               Ks(ws), (0, KG.o)(gs.current)
-             },
-             craft: () => {
-               var ss, Gs;
-               return Ks(ws), Eu(ws) !== Eu(Ns) ? (uw.current = {
-                 key: Eu(ws),
-                 held: !0,
-                 afterRender: nw.current
-               }, !0) : null !== (ss = null === (Gs = Gw()) || void 0 === Gs ? void 0 : Gs.press("primary")) && void 0 !== ss && ss
+             endDay: rr.endDay,
+             kind: "percentiles",
+             points: mr,
+             ranking: {
+               avgDailyPlays: rr.rankingWindow.dailyPlays,
+               avgSessionMs: rr.rankingWindow.sessionMs,
+               sessionsPerPlayer: rr.rankingWindow.sessionsPerPlayer
```

#### 81. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L4621-L4623` → after: `L1919-L1921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1919-L1921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1919-L1921) · [Before (L4621-L4623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L4621-L4623)

```diff
-             stopCraft: () => {
-               var ss, ws;
-               uw.current ? uw.current.held = !1 : null === (ss = Gw()) || void 0 === ss || null === (ws = ss.release) || void 0 === ws || ws.call(ss)
+             dropoffCurve: null === xr ? null : {
+               maxBucketMinute: xr.maxBucketMinute,
+               survivalPercents: xr.survivalPercents
```

#### 82. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L4625-L4627` → after: `L1923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1923) · [Before (L4625-L4627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L4625-L4627)

```diff
-             refuse: () => {
-               Eu(ws) !== Eu(Ns) && Ks(ws), Fs((ss => ss + 1))
-             }
+             scope: rr.scope
```

#### 83. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L4884-L4910` → after: `L1927-L1933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1927-L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1927-L1933) · [Before (L4884-L4910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L4884-L4910)

```diff
-       function Bs(ss) {
-         xs(ss), ws.current.scrollTop = 0
-       }
-       const Hs = [null, ...Ds],
-         {
-           isTouchScreen: Ts
-         } = (0, Ls.t)(["isTouchScreen"]),
-         hs = !Ts,
-         Ss = (0, ns.useRef)(null),
-         [ts, Rs] = (0, ns.useState)(0);
-       (0, ns.useEffect)((() => {
-         const ss = Ss.current;
-         if (!ss) return;
-         const ws = new ResizeObserver((ss => {
-           Rs(ss[0].contentRect.height)
-         }));
- ... (11 more removed lines; see GitHub link above)
+         function Eo(rr) {
+           const Wr = (0, xW.c)(rr.ccu.data.length, rr);
+           return rr.ccu.data.map(((rr, or) => ({
+             dateMs: Wr[or],
+             band: rr
+           })))
+         }
```

#### 84. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L4912-L5039` → after: `L1935-L1969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1935-L1969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1935-L1969) · [Before (L4912-L5039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L4912-L5039)

```diff
-       function vs() {
-         Ws.current = null
-       }
-       const Ys = (0, ns.useRef)({
-         creativeSearchVal: Ks,
-         setCreativeSearchVal: Us
-       });
-       Ys.current = {
-         creativeSearchVal: Ks,
-         setCreativeSearchVal: Us
-       };
-       const [as] = (0, ns.useState)((() => new Mu((ss => {
-         Ys.current.setCreativeSearchVal(ss)
-       }), 250, jG.n))), fs = ss => {
-         var Gs;
-         null === (Gs = ws.current) || void 0 === Gs || Gs.classList.toggle("CreativeItemSlotsStale", ss)
- ... (112 more removed lines; see GitHub link above)
+         function Bo(rr) {
+           const Wr = (0, xW.c)(rr.ccu.data.length, rr);
+           return rr.ccu.data.map(((rr, or) => ({
+             dateMs: Wr[or],
+             band: Zo(rr)
+           })))
+         }
+ 
+         function No(rr) {
+           return null === rr.p20 || null === rr.p80 ? null : [rr.p20, rr.p80]
+         }
+ 
+         function Uo(rr, Wr) {
+           if (null === Wr) return rr;
+           const or = new Map;
+           for (const mr of Wr) or.set(mr.dateMs, mr.band);
+ ... (19 more added lines; see GitHub link above)
```

#### 85. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L5041-L5140` → after: `L1971-L1984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1971-L1984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1971-L1984) · [Before (L5041-L5140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L5041-L5140)

```diff
-           const cs = Es[ss];
-           return !(0, xu.itemIsDisabled)(cs, us, null === (ws = ns[yu(cs)]) || void 0 === ws || ws, Gs)
-         };
-       if ("" === cs) return Es.map(((ss, ws) => ws)).filter((ss => !(0, xu.showOnlyInCreativeSearch)(Es[ss]))).filter(Ks);
-       const bs = function(ss, ws) {
-         const Gs = [],
-           us = [],
-           ns = [];
-         for (const [cs, Es] of ss.entries()) Es === ws ? Gs.push(cs) : lu(Es, ws) ? us.push(cs) : Es.includes(ws) && ns.push(cs);
-         return [...Gs, ...us, ...ns]
-       }(Es.map((ss => yu(ss).toLowerCase())), cs);
-       for (const [os, Zs] of(0, xu.creativeAltNames)())
-         for (const ss of Zs)
-           if (ss.toLowerCase().includes(cs)) {
-             const ss = Es.indexOf(os);
-             bs.includes(ss) || bs.push(ss)
- ... (84 more removed lines; see GitHub link above)
+           return null !== (or = rr.survivalPercents[Wr]) && void 0 !== or ? or : Ro
+         }
+ 
+         function po(rr) {
+           const Wr = (0, xW.W)(rr.survivalPercents.map(((Wr, or) => {
+             var mr, xr;
+             const Vr = Wr.p50,
+               Zr = null !== (mr = null === (xr = rr.survivalPercents[or + 1]) || void 0 === xr ? void 0 : xr.p50) && void 0 !== mr ? mr : 0;
+             return null === Vr ? 0 : Math.max(0, Vr - Zr)
+           })), rr.maxBucketMinute);
+           return {
+             percentStayedSessions: Do(rr, xW.l),
+             percentLongSessions: Do(rr, xW.g),
+             medianMinute: null === Wr ? null : (0, xW.h)(Wr).medianMinute
```

#### 86. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L5142-L5865` → after: `L1986-L2013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1986-L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L1986-L2013) · [Before (L5142-L5865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L5142-L5865)

```diff
-         })]
-       })
-     }
- 
-     function Tu(ss, ws) {
-       return "Iron" === ss.type && ss.ironChest.ownerDbId === ws
-     }
- 
-     function hu(ss) {
-       let {
-         variation: ws,
-         canCraft: Gs,
-         show: us,
-         creativeMounted: ns,
-         specialItemRef: cs,
-         draggedInfo: Es,
- ... (708 more removed lines; see GitHub link above)
+         }
+ 
+         function Ko(rr, Wr) {
+           const {
+             p20: or,
+             p50: mr,
+             p80: xr
+           } = Wr;
+           return null === rr || null === or || null === mr || null === xr ? null : rr >= xr ? "topFifth" : rr >= mr ? "aboveMedian" : rr >= or ? "belowMedian" : "bottomFifth"
+         }
+         const Lo = {
+             currentPlayers: "studio-current-players",
+             playersOverTime: "studio-players-over-time",
+             ranks: "studio-ranks",
+             rankingMetrics: "studio-ranking-metrics",
+             historicalMetrics: "studio-historical-metrics",
+ ... (12 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L5867-L5963` → after: `L2015-L2158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2015-L2158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2015-L2158) · [Before (L5867-L5963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L5867-L5963)

```diff
-           ns = "function" === typeof window.requestIdleCallback,
-           cs = ns ? window.requestIdleCallback(us, {
-             timeout: 2e3
-           }) : void 0,
-           Es = setTimeout(us, ns ? 2e3 : 1e3);
-         return () => {
-           ss = !1, clearTimeout(Es), void 0 !== cs && window.cancelIdleCallback(cs)
-         }
-       }), [ws]), ws
-     }
-     var Kn = Gs(5346),
-       jn = Gs(81),
-       bn = Gs(743),
-       Zn = Gs(4176),
-       Un = Gs(37396),
-       Pn = Gs(39585),
- ... (81 more removed lines; see GitHub link above)
+           Qo = [{
+             key: "currentPlayers",
+             tab: "metrics",
+             anchorId: Lo.currentPlayers,
+             label: "Current Players",
+             labelKey: "studio:sectionCurrentPlayers",
+             icon: "user-group",
+             shows: "players on at once on the last day listed, on average and at the busiest",
+             needs: "daily"
+           }, {
+             key: "playersOverTime",
+             tab: "metrics",
+             anchorId: Lo.playersOverTime,
+             label: "Players Over Time",
+             labelKey: "studio:chartCcu",
+             icon: "user-friends",
+ ... (128 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L5965-L6112` → after: `L2160-L2163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2160-L2163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2160-L2163) · [Before (L5965-L6112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L5965-L6112)

```diff
-           const Es = (0, ns.useRef)(null),
-             [Ks, bs] = (0, ns.useState)(!1),
-             [Zs, Us] = (0, ns.useState)(!1),
-             Ps = (0, Tw.m)(),
-             {
-               userContext: xs
-             } = (0, rs.d)(),
-             qs = (0, zs.e)("players", (ss => {
-               var ws, Gs;
-               const us = null === ss.localId ? null : null !== (ws = null === (Gs = ss.byId[ss.localId]) || void 0 === Gs ? void 0 : Gs.cosmetics) && void 0 !== ws ? ws : null;
-               return null === us ? null : JSON.stringify(us)
-             })),
-             ks = (0, ns.useMemo)((() => ({
-               ...null === qs ? xs.getPlayerCosmetics() : JSON.parse(qs),
-               ...gn.wear
-             })), [qs, xs]),
- ... (132 more removed lines; see GitHub link above)
+           return null !== (Wr = Qo.find((Wr => Wr.key === rr))) && void 0 !== Wr ? Wr : null
+         }
+ 
+         function fo(rr) {
```

#### 89. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L6114-L6260` → after: `L2165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2165) · [Before (L6114-L6260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L6114-L6260)

```diff
-           const ss = null !== (ns = Gs[cs]) && void 0 !== ns ? ns : null,
-             Es = null === ss ? void 0 : ws(ss.name);
-           void 0 !== Es && (us[cs] = Es | mn(ss) << 16)
-         }
-         return us
-       }(ss, qu.c)
-     }
-     var On = Gs(987);
-     const In = new URLSearchParams(window.location.search).has("inventoryCharacter"),
-       en = On.B && (In || "beside" === lw.b.inventory_character_v1);
-     const Bn = (0, ns.memo)((function(ss) {
-       var ws;
-       let {
-         show: Gs,
-         onOpen: us,
-         onClose: cs,
- ... (131 more removed lines; see GitHub link above)
+           return null !== (Wr = Co.get(ao(rr))) && void 0 !== Wr ? Wr : null
```

#### 90. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L6262-L6281` → after: `L2167-L2169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2167-L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2167-L2169) · [Before (L6262-L6281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L6262-L6281)

```diff
-       };
-       (0, zs.b)("inventoryDropRequested", (ss => {
-         Gs && Ns !== QG.d && ow(Ns, ss)
-       }));
-       const Zw = (ss, ws) => {
-         if (!Ss) return;
-         let Gs = ws;
-         if (ws === QG.d) {
-           if (!Ys.current) return;
-           Gs = Ys.current.idx
-         }
-         const us = Gw(ss, Gs);
-         if (us && vs.current && (vs.current.idx === Gs ? vs.current.idx = ss : vs.current.idx === ss && (vs.current.idx = Gs)), us && ws === QG.d) {
-           const ss = (0, qG.j)(os.gameBridge.latest("inventory"), Gs);
-           Ys.current = ss ? {
-             idx: Gs,
- ... (4 more removed lines; see GitHub link above)
+ 
+         function wo(rr, Wr) {
+           return rr.label.replace("{{days}}", String(Wr))
```

#### 91. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L6283-L6465` → after: `L2171-L2197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2171-L2197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2171-L2197) · [Before (L6283-L6465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L6283-L6465)

```diff
-         ds()
-       };
-       (0, zs.b)("numberKeyPressed", (ss => {
-         null !== Ns && Gs && Zw(ss - 1, Ns)
-       })), (0, ns.useEffect)((() => {
-         Gs || (Ys.current = null, is(), Jw(null))
-       }), [Gs, is, Jw, Ys]), (0, ns.useEffect)((() => {
-         Ts && (Ys.current = null, is())
-       }), [Ts, is, Ys]);
-       const Uw = Ys.current;
-       (0, ns.useEffect)((() => {
-         Ns === QG.d && Ew(QG.d)(!0)
-       }), [Uw, Ns, Ew]);
-       const Pw = () => {
-         sw(), ww(), ds()
-       };
- ... (167 more removed lines; see GitHub link above)
+         const Oo = /^[.,;:!?]+/,
+           ko = /(?:^|\s)(?:and|or|with|to|for|of|in|on|by|at|from|than|the|a|an|your)$/i;
+ 
+         function ho(rr) {
+           return "game" === rr.type ? rr.gameAnalyticsId : null
+         }
+         const co = (0, mr.createContext)(null);
+         var bo = or(8621),
+           Go = or(840);
+         const to = {
+           all: "studio:deviceAll",
+           mobile: "studio:deviceMobile",
+           tablet: "studio:deviceTablet",
+           desktop: "studio:deviceDesktop"
+         };
+ 
+ ... (11 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L6683-L6694` → after: `L2201-L2203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2201-L2203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2201-L2203) · [Before (L6683-L6694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L6683-L6694)

```diff
-       }, ls = {
-         kind: "player",
-         shownPlayerName: (0, Ew.g)(cs, Qs),
-         onSubmit: (ss, ws) => {
-           us(), (0, Sn.d)({
-             playerId: bs,
-             playerName: cs,
-             chatMsgId: qs,
-             policyId: ss,
-             details: ws,
-             onAccepted: vn(cs, Qs)
-           })
+ 
+         function vo(rr, Wr) {
+           return Wr(to[rr])
```

#### 93. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L6696-L6750` → after: `L2205-L2284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2205-L2284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2205-L2284) · [Before (L6696-L6750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L6696-L6750)

```diff
-       };
-       return (0, ys.i)("OpenReportMenu", (ss => {
-         let {
-           playerEId: ws,
-           playerName: us,
-           Go: ns,
-           serverChatMsgId: cs
-         } = ss;
-         Us(ws), Ks(us), xs(ns), ks(cs), Gs()
-       })), (0, Zs.jsx)(Es.b, {
-         show: ws,
-         close: us,
-         padShowsHud: !0,
-         togglePointerLock: !1,
-         escDoesExit: !0,
-         className: "ReportBackgroundScreen",
- ... (39 more removed lines; see GitHub link above)
+         const Mo = [7, 30, 90, 365],
+           Jo = 7,
+           qo = "24h",
+           Ho = {
+             "1h": "studio:ccuPeriod1h",
+             "24h": "studio:ccuPeriod24h",
+             "7d": "studio:ccuPeriod7d",
+             "30d": "studio:ccuPeriod30d"
+           },
+           uo = 7;
+ 
+         function To(rr) {
+           let {
+             title: Wr,
+             id: or,
+             children: mr
+ ... (64 more added lines; see GitHub link above)
```

#### 94. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L6756-L6802` → after: `L2287-L2292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2287-L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2287-L2292) · [Before (L6756-L6802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L6756-L6802)

```diff
-         }), [Qs]);
-         const Ms = null !== (ws = null === Us || void 0 === Us ? void 0 : Us.hG) && void 0 !== ws ? ws : null,
-           ls = null !== (Gs = null === Us || void 0 === Us ? void 0 : Us.SG) && void 0 !== Gs ? Gs : null;
-         return (0, Zs.jsx)(Es.b, {
-           show: us,
-           close: Ks,
-           padShowsHud: !0,
-           togglePointerLock: !1,
-           escDoesExit: !0,
-           className: "ReportBackgroundScreen",
-           globallyUniqueKey: "MakeDiscordReportComponent",
-           children: (0, Zs.jsx)("div", {
-             className: "ReportPanel",
-             children: (0, Zs.jsxs)(Wn.g, {
-               className: "ReportKeyBox",
-               title: "report:discordReportTitle",
- ... (31 more removed lines; see GitHub link above)
+           const xr = Wr.change;
+           if (null === xr || "unchanged" === xr.direction) return (0, wr.jsx)("div", {
+             className: "StudioMetricCardComparison",
+             children: or("studio:metricVsComparison", {
+               label: Wr.label,
+               value: Wr.formattedValue
```

#### 95. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L6871-L6881` → after: `L2310-L2311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2310-L2311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2310-L2311) · [Before (L6871-L6881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L6871-L6881)

```diff
-       },
-       sc = (0, ns.memo)((function(ss) {
-         let {
-           show: ws,
-           onOpen: Gs,
-           onClose: us
-         } = ss;
-         const [cs, Ks] = (0, ns.useState)(null), bs = (0, ns.useRef)(0), Us = (0, ns.useRef)(null), {
-           t: Ps
-         } = (0, ds.B)();
-         (0, ys.i)("EditCustomLobbyBlock", (ss => {
+ 
+         function io(rr) {
```

#### 96. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L6883` → after: `L2313-L2321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2313-L2321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2313-L2321) · [Before (L6883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L6883)

```diff
-             pos: ws
+             icon: Wr,
+             iconImage: or,
+             className: mr,
+             label: xr,
+             value: Vr,
+             hoverInfo: dr,
+             change: Rr,
+             comparison: gr,
+             isPlaceholder: Xr = !1
```

#### 97. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L6885-L6938` → after: `L2323-L2344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2323-L2344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2323-L2344) · [Before (L6885-L6938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L6885-L6938)

```diff
-           Ks(ws), null !== ws && Gs(), Us.current.scrollTo(0, bs.current)
-         }));
-         const xs = ss => {
-           os.gameBridge.send("setCustomLobbyBlock", {
-             pos: cs,
-             blockName: ss
-           }), us()
-         };
-         return (0, Zs.jsx)(Es.b, {
-           className: "CustomLobbyBlockEditorOuter",
-           close: us,
-           escDoesExit: !0,
-           show: ws,
-           togglePointerLock: !1,
-           globallyUniqueKey: "CustomLobbyBlockEditor",
-           children: (0, Zs.jsx)("div", {
- ... (38 more removed lines; see GitHub link above)
+           return (0, wr.jsxs)("div", {
+             className: Zr()("StudioMetricCard", mr, {
+               StudioMetricCardPlaceholder: Xr
+             }),
+             children: [void 0 !== gr && (0, wr.jsx)(yo, {
+               comparison: gr
+             }), (0, wr.jsxs)("div", {
+               className: "StudioMetricCardBody",
+               children: [void 0 !== or && (0, wr.jsx)("img", {
+                 className: "StudioMetricCardIcon StudioMetricCardIconImage",
+                 src: or,
+                 alt: ""
+               }), void 0 === or && (0, wr.jsx)(Kr.e, {
+                 name: Wr,
+                 className: "StudioMetricCardIcon"
+               }), (0, wr.jsxs)("div", {
+ ... (6 more added lines; see GitHub link above)
```

#### 98. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L6940-L6967` → after: `L2346-L2352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2346-L2352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2346-L2352) · [Before (L6940-L6967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L6940-L6967)

```diff
-                 }, ws)
-               }))
-             })
-           })
-         })
-       })),
-       wc = (0, ns.memo)((function(ss) {
-         var ws;
-         let {
-           blockName: Gs,
-           selectBlock: us
-         } = ss;
-         const ns = (0, qu.c)(Gs),
-           cs = null !== (ws = void 0 === ns ? void 0 : (0, xu.displayNameOf)(ns)) && void 0 !== ws ? ws : Gs,
-           Es = void 0 === ns ? void 0 : (0, xu.descriptionOf)(ns);
-         return (0, Zs.jsx)(Xs.e, {
- ... (12 more removed lines; see GitHub link above)
+                 }), (0, wr.jsx)("div", {
+                   className: "StudioMetricCardValue",
+                   children: Vr
+                 }), void 0 !== Rr && (0, wr.jsx)(Yo, {
+                   change: Rr
+                 })]
+               })]
```

#### 99. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L6993-L7023` → after: `L2356-L2396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2356-L2396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2356-L2396) · [Before (L6993-L7023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L6993-L7023)

```diff
-       }(ss)), [ss])
-     }
-     const cc = (0, ns.memo)((function(ss) {
-         var ws, Gs, us, cs, Ks, bs, os, Us, Ps, xs, qs, ks, Ms, ls, Cs, ms, gs, rs, Ds, Fs, zs, Os, Is;
-         let {
-           togglePointerLock: es,
-           show: Bs,
-           onOpen: Hs,
-           onClose: Ts
-         } = ss;
-         const {
-           t: hs
-         } = (0, ds.B)(), Ss = nc(), ts = (0, ns.useRef)(null), Rs = (0, ns.useRef)(uc.b.MobHungerLevel.Hungry), Ws = (0, ns.useRef)(null), Vs = (0, Gc.d)(), Ls = (0, ns.useRef)(null), ps = (0, ns.useRef)(null), vs = ts.current;
-         (0, ns.useEffect)((() => {
-           if (!Bs) return;
-           const ss = Un.i.openPet(Ls.current);
- ... (15 more removed lines; see GitHub link above)
+ 
+         function Po(rr) {
+           var Wr, or, xr, Vr, Zr, dr, Xr, Sr, Er, Ur, zr, Dr, Lr, lr, Qr, Fr;
+           let {
+             game: ar,
+             comparisonSelection: Cr,
+             comparisonStats: Ar,
+             platformScope: fr
+           } = rr;
+           const {
+             t: Or
+           } = (0, Br.v)(), kr = rr => function(rr, Wr, or) {
+             return "all" === Wr ? rr : or("studio:titleWithDevice", {
+               title: rr,
+               device: vo(Wr, or)
+             })
+ ... (25 more added lines; see GitHub link above)
```

#### 100. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L7025-L7030` → after: `L2398-L2491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2398-L2491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2398-L2491) · [Before (L7025-L7030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L7025-L7030)

```diff
-           }(vs))
-         }), [Bs, vs]), (0, ns.useEffect)((() => {
-           const ss = () => {
-             var ss;
-             const ws = uc.b.getMobHungerLevel(null === (ss = ts.current) || void 0 === ss ? void 0 : ss.mobSettings.petInfo.lastFedAt);
-             if (ws !== Rs.current && (Rs.current = ws, Vs()), Ws.current) {
+           }), [cr, ar.gameAnalyticsId, fr, Yr, hr, Or]), (0, mr.useEffect)((() => {
+             if (cr) return;
+             let rr = !1;
+             return Jr({
+               status: "loading"
+             }), vr.c.getGameCcu(hr, ar.gameAnalyticsId, ur, fr).then((Wr => {
+               rr || Jr({
+                 status: "loaded",
+                 ccuStats: Wr
+               })
+             })).catch((Wr => {
+               console.error("Failed to load studio game ccu", Wr), rr || Jr({
+                 status: "error"
+               })
+             })), () => {
+               rr = !0
+ ... (78 more added lines; see GitHub link above)
```

#### 101. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L7032-L7037` → after: `L2493-L2511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2493-L2511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2493-L2511) · [Before (L7032-L7037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L7032-L7037)

```diff
-               const ss = Date.now(),
-                 ws = uc.b.getNextStateAt(null === (Gs = ts.current) || void 0 === Gs ? void 0 : Gs.mobSettings.petInfo.lastFedAt);
-               let us = Math.floor((ws - ss) / 1e3),
-                 ns = "";
-               if (us > 3600) {
-                 ns += Math.floor(us / 60 / 60).toString().padStart(2, "0"), ns += ":", us %= 3600
+               if ("all" === rr) return null;
+               let mr = null;
+               for (let xr = Wr.length - 1; xr >= 0 && null !== Wr[xr].value; xr--) mr = Wr[xr].dateMs;
+               return mr === (null === (or = Wr[0]) || void 0 === or ? void 0 : or.dateMs) ? null : mr
+             }(fr, WW),
+             AW = "all" === fr ? ar.ranks : null !== (Ur = ar.ranksByPlatform[fr]) && void 0 !== Ur ? Ur : null,
+             fW = "customGamePercentiles" === Cr.type ? Or("studio:comparisonCustomGamePercentiles") : Cr.name,
+             wW = null === jr ? void 0 : fW;
+           let kW = wW;
+           void 0 !== wW && "percentiles" === (null === jr || void 0 === jr ? void 0 : jr.kind) && (kW = Or("studio:comparisonCurrentWindow", {
+             label: fW,
+             days: zW
+           }));
+           const hW = (rr, Wr, or) => {
+               if (null !== Wr && null !== Wr.p50) return {
+                 label: fW,
+ ... (3 more added lines; see GitHub link above)
```

#### 102. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L7039-L7070` → after: `L2513-L2519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2513-L2519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2513-L2519) · [Before (L7039-L7070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L7039-L7070)

```diff
-               const cs = us % 60;
-               ns += Math.floor(us / 60).toString().padStart(2, "0"), ns += ":", ns += cs.toString().padStart(2, "0"), Ws.current.textContent = ns
-             }
-           };
-           ss();
-           const ws = setInterval(ss, 250);
-           return () => {
-             clearInterval(ws)
-           }
-         }), [vs, Vs]), (0, ys.i)("showPetUi", (ss => {
-           let {
-             mobType: ws,
-             mobSettings: Gs
-           } = ss;
-           ts.current = {
-             mobType: ws,
- ... (16 more removed lines; see GitHub link above)
+             },
+             cW = (rr, Wr) => {
+               var or, mr;
+               return hW(null !== (or = null === RW || void 0 === RW ? void 0 : RW[rr]) && void 0 !== or ? or : null, null !== (mr = null === jr || void 0 === jr ? void 0 : jr.ranking[rr]) && void 0 !== mr ? mr : null, Wr)
+             };
+           return (0, wr.jsx)("div", {
+             className: "StudioMetricsTab AnimFadeIn",
```

#### 103. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L7072-L7077` → after: `L2521-L2529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2521-L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2521-L2529) · [Before (L7072-L7077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L7072-L7077)

```diff
-               className: "PetUIContainer",
-               children: [(0, Zs.jsxs)("div", {
-                 className: "PetUILeftSideContainer",
-                 children: [(0, Zs.jsx)("div", {
-                   className: "PetUITitle",
-                   children: null !== (Ks = null === (bs = ts.current) || void 0 === bs ? void 0 : bs.mobSettings.name) && void 0 !== Ks ? Ks : "Your Pet"
+               className: "StudioMetricsTabBody",
+               children: [(0, wr.jsxs)(To, {
+                 title: kr(Or("studio:sectionCurrentPlayers")),
+                 id: Lo.currentPlayers,
+                 children: [null !== CW && (0, wr.jsx)("div", {
+                   className: "StudioMetricsBanner",
+                   children: (0, wr.jsx)("div", {
+                     children: Io(CW, Or)
+                   })
```

#### 104. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L7079-L7080` → after: `L2531-L2551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2531-L2551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2531-L2551) · [Before (L7079-L7080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L7079-L7080)

```diff
-                   className: "PetUICanvasContainer",
-                   ref: Ls
+                   className: "StudioMetricsCharts",
+                   children: (0, wr.jsx)(OW, {
+                     title: kr(Or("studio:chartCcu")),
+                     anchorId: Lo.playersOverTime,
+                     hoverInfo: Or("studio:chartCcuInfo"),
+                     status: EW,
+                     points: WW,
+                     interval: "1m",
+                     colour: oW.ccu,
+                     formatValue: xW.n,
+                     markers: XW,
+                     seriesLabel: ar.name,
+                     comparisonLabel: null === yr.ccuPoints ? void 0 : fW,
+                     headerActions: br.map((rr => (0, wr.jsx)(pr.cb, {
+                       active: ur === rr,
+                       onClick: () => {
+ ... (5 more added lines; see GitHub link above)
```

#### 105. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L7082-L7085` → after: `L2553-L2564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2553-L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2553-L2564) · [Before (L7082-L7085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L7082-L7085)

```diff
-               }), (0, Zs.jsxs)("div", {
-                 className: "PetUIInformation",
-                 children: [!(0, Ou.H)(null === (os = ts.current) || void 0 === os ? void 0 : os.mobSettings.petInfo.friendshipPoints) && (0, Zs.jsxs)("div", {
-                   className: "PetUIFriendshipPoints",
+               }), null !== ar.ranks && ar.ranks.length > 0 && (0, wr.jsxs)(To, {
+                 title: kr(Or("studio:sectionRanks")),
+                 id: Lo.ranks,
+                 children: [null === AW && (0, wr.jsx)("div", {
+                   className: "StudioMetricsBanner",
+                   children: (0, wr.jsx)("div", {
+                     children: Or("studio:notRankedOnDevice", {
+                       device: vo(fr, Or),
+                       days: BW
+                     })
+                   })
+                 }), null !== AW && (0, wr.jsxs)(wr.Fragment, {
```

#### 106. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L7087-L7095` → after: `L2566-L2569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2566-L2569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2566-L2569) · [Before (L7087-L7095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L7087-L7095)

```diff
-                     className: "PetUIFriendshipPointsTitle",
-                     children: hs("mobAiPlugin:friendshipTitle")
-                   }), (0, Zs.jsx)("div", {
-                     className: "PetUIFriendshipHearts",
-                     children: uc.b.getIconsFromFriendshipPoints(null !== (Us = ts.current.mobSettings.petInfo.friendshipPoints) && void 0 !== Us ? Us : 0).map(((ss, ws) => (0, Zs.jsx)("div", {
-                       className: "PetUIFriendshipHeart",
-                       children: (0, Zs.jsx)(bG.e, {
-                         itemName: ss,
-                         amount: 1
+                     className: "StudioMetricsBanner",
+                     children: (0, wr.jsx)("div", {
+                       children: Or("studio:rankingMetricsBanner", {
+                         range: NW
```

#### 107. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L7120-L7137` → after: `L2573-L2594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2573-L2594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2573-L2594) · [Before (L7120-L7137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L7120-L7137)

```diff
-                     className: "PetUIHungryCurrent",
-                     children: uc.b.hungerLevelIcons[Rs.current].map(((ss, ws) => (0, Zs.jsx)("div", {
-                       className: "PetUIHungryIcon",
-                       children: (0, Zs.jsx)(bG.e, {
-                         itemName: ss,
-                         amount: 1
-                       })
-                     }, ws)))
-                   }), (0, Zs.jsxs)("div", {
-                     className: "PetUIHungryLevel",
-                     children: [hs(uc.b.hungerLevelTranslations[Rs.current].translationKey), Rs.current !== uc.b.MobHungerLevel.Starving && !(0, Ou.H)(null === (Ps = ts.current) || void 0 === Ps ? void 0 : Ps.mobSettings.petInfo.lastFedAt) && (0, Zs.jsxs)("div", {
-                       className: "PetUIHungryNext",
-                       children: [hs("mobAiPlugin:nextFeedIn", {
-                         state: hs(uc.b.hungerLevelTranslations[Rs.current + 1].translationKey)
-                       }), ":", " ", (0, Zs.jsx)("span", {
-                         ref: Ws
- ... (2 more removed lines; see GitHub link above)
+                     className: "StudioMetricsGrid",
+                     children: AW.map((rr => {
+                       let {
+                         rankCategory: Wr,
+                         rank: or
+                       } = rr;
+                       const mr = function(rr, Wr) {
+                           return "bloxd" === rr ? Wr("studio:rankCategoryAllGames") : "playerSchematic" === rr ? Wr("studio:rankCategoryCustomGames") : (0, gr.Z)(rr)
+                         }(Wr, Or),
+                         xr = null === or ? void 0 : bo.e[or];
+                       return (0, wr.jsx)(io, {
+                         icon: "trophy",
+                         iconImage: xr,
+                         className: void 0 !== xr ? `StudioMetricCardTopRank StudioMetricCardTopRank${or}` : void 0,
+                         label: mr,
+                         value: null !== or ? `#${(0,Rr.D)(or)}` : Or("studio:unranked"),
+ ... (6 more added lines; see GitHub link above)
```

#### 108. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L7139-L7148` → after: `L2596-L2609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2596-L2609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2596-L2609) · [Before (L7139-L7148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L7139-L7148)

```diff
-                 }), (0, Zs.jsx)(Xs.e, {
-                   delayShow: 0,
-                   delayHide: 0,
-                   tooltipInner: (0, Zs.jsx)("div", {
-                     className: "PetUIQuickStatsTooltip",
-                     children: hs("mobAiPlugin:healthTooltip")
-                   }),
-                   children: (0, Zs.jsxs)("div", {
-                     className: FG()("PetUIQuickStatsItem", {
-                       Disabled: (0, Ou.H)(Ys) || (0, Ou.H)(as)
+                 })]
+               }), (0, wr.jsx)(To, {
+                 title: kr(Or("studio:sectionRankingMetrics", {
+                   days: BW
+                 })),
+                 id: Lo.rankingMetrics,
+                 children: (0, wr.jsxs)("div", {
+                   className: "StudioMetricsGrid",
+                   children: [(0, wr.jsx)(io, {
+                     icon: "joystick",
+                     label: Or("studio:metricAvgDailyPlays"),
+                     value: RW && null !== RW.avgDailyPlays ? (0, Rr.D)(Math.round(RW.avgDailyPlays)) : "-",
+                     hoverInfo: Or("studio:metricAvgDailyPlaysInfo", {
+                       range: NW
```

#### 109. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L7150-L7175` → after: `L2611-L2619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2611-L2619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2611-L2619) · [Before (L7150-L7175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L7150-L7175)

```diff
-                     children: [(0, Zs.jsx)("div", {
-                       className: "PetUIQuickStatsIcon",
-                       children: (0, Zs.jsx)(bG.e, {
-                         itemName: "Health",
-                         amount: 1
-                       })
-                     }), (0, Zs.jsx)("div", {
-                       className: "PetUIQuickStatsValue",
-                       children: (0, Ou.H)(Ys) || (0, Ou.H)(as) ? "" : (0, Zs.jsxs)(Zs.Fragment, {
-                         children: [Math.ceil(Ys), (0, Zs.jsxs)("span", {
-                           className: "PetUIQuickStatsValueMax",
-                           children: ["/", Math.ceil(as)]
-                         })]
-                       })
-                     })]
-                   })
- ... (10 more removed lines; see GitHub link above)
+                     change: QW("avgDailyPlays"),
+                     comparison: cW("avgDailyPlays", (rr => (0, Rr.D)(Math.round(rr)))),
+                     isPlaceholder: !RW || null === RW.avgDailyPlays
+                   }), (0, wr.jsx)(io, {
+                     icon: "hourglass-clock",
+                     label: Or("studio:metricAvgSession"),
+                     value: RW && null !== RW.avgSessionMs ? (0, xW.u)(RW.avgSessionMs) : "-",
+                     hoverInfo: Or("studio:metricAvgSessionInfo", {
+                       range: NW
```

#### 110. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L7177-L7197` → after: `L2621-L2629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2621-L2629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2621-L2629) · [Before (L7177-L7197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L7177-L7197)

```diff
-                     children: [(0, Zs.jsx)("div", {
-                       className: "PetUIQuickStatsIcon",
-                       children: (0, Zs.jsx)(bG.e, {
-                         itemName: "Iron Sword",
-                         amount: 1
-                       })
-                     }), (0, Zs.jsx)("div", {
-                       className: "PetUIQuickStatsValue",
-                       children: (null === (qs = ts.current) || void 0 === qs ? void 0 : qs.mobSettings.attackDamage) || ""
-                     })]
-                   })
-                 }), (0, Zs.jsx)(Xs.e, {
-                   delayShow: 0,
-                   delayHide: 0,
-                   tooltipInner: (0, Zs.jsx)("div", {
-                     className: "PetUIQuickStatsTooltip",
- ... (5 more removed lines; see GitHub link above)
+                     change: QW("avgSessionMs"),
+                     comparison: cW("avgSessionMs", xW.u),
+                     isPlaceholder: !RW || null === RW.avgSessionMs
+                   }), (0, wr.jsx)(io, {
+                     icon: "clock-rotate-left",
+                     label: Or("studio:metricSessionsPerPlayer"),
+                     value: RW && null !== RW.sessionsPerPlayer ? (0, Ir.i)(RW.sessionsPerPlayer) : "-",
+                     hoverInfo: Or("studio:metricSessionsPerPlayerInfo", {
+                       range: NW
```

#### 111. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L7199-L7208` → after: `L2631-L2653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2631-L2653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2631-L2653) · [Before (L7199-L7208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L7199-L7208)

```diff
-                     children: [(0, Zs.jsx)("div", {
-                       className: "PetUIQuickStatsIcon",
-                       children: (0, Zs.jsx)(bG.e, {
-                         itemName: "Stone Crossbow",
-                         amount: 1
-                       })
-                     }), (0, Zs.jsx)("div", {
-                       className: "PetUIQuickStatsValue",
-                       children: (null === (Ms = ts.current) || void 0 === Ms ? void 0 : Ms.mobSettings.secondaryAttackDamage) || ""
-                     })]
+                     change: QW("sessionsPerPlayer"),
+                     comparison: cW("sessionsPerPlayer", Ir.i),
+                     isPlaceholder: !RW || null === RW.sessionsPerPlayer
+                   })]
+                 })
+               }), (0, wr.jsxs)(To, {
+                 title: kr(Or("studio:sectionHistoricalMetrics")),
+                 id: Lo.historicalMetrics,
+                 children: [(0, wr.jsx)("div", {
+                   className: "StudioMetricsRangeTabs",
+                   children: Mo.map((rr => (0, wr.jsx)(pr.cb, {
+                     active: qr === rr,
+                     onClick: () => {
+                       Hr(rr)
+                     },
+                     children: Or("studio:lastNDays", {
+ ... (7 more added lines; see GitHub link above)
```

#### 112. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L7210-L7219` → after: `L2655-L2696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2655-L2696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2655-L2696) · [Before (L7210-L7219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L7210-L7219)

```diff
-                 }), (0, Zs.jsx)(Xs.e, {
-                   delayShow: 0,
-                   delayHide: 0,
-                   tooltipInner: (0, Zs.jsx)("div", {
-                     className: "PetUIQuickStatsTooltip",
-                     children: hs("mobAiPlugin:speedTooltip")
-                   }),
-                   children: (0, Zs.jsxs)("div", {
-                     className: FG()("PetUIQuickStatsItem", {
-                       Disabled: (0, Ou.H)(null === (ls = ts.current) || void 0 === ls ? void 0 : ls.mobSettings.baseRunningSpeed)
+                 }), "error" === tr.status && (0, wr.jsxs)("div", {
+                   className: "StudioMetricsChartsError",
+                   children: [(0, wr.jsx)(Kr.e, {
+                     name: "face-dizzy"
+                   }), (0, wr.jsx)("div", {
+                     children: tr.message
+                   }), (0, wr.jsx)(pr.e, {
+                     onClick: () => {
+                       sr((rr => rr + 1))
+                     },
+                     children: Or("general:tryAgain")
+                   })]
+                 }), (0, wr.jsxs)("div", {
+                   className: "StudioMetricsCharts",
+                   children: [(0, wr.jsx)(OW, {
+                     title: kr(Or("studio:metricTotalPlays")),
+ ... (26 more added lines; see GitHub link above)
```

#### 113. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L7221-L7230` → after: `L2698-L2718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2698-L2718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2698-L2718) · [Before (L7221-L7230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L7221-L7230)

```diff
-                     children: [(0, Zs.jsx)("div", {
-                       className: "PetUIQuickStatsIcon",
-                       children: (0, Zs.jsx)(bG.e, {
-                         itemName: "Speed",
-                         amount: 1
-                       })
-                     }), (0, Zs.jsx)("div", {
-                       className: "PetUIQuickStatsValue",
-                       children: null !== (Cs = null === (ms = ts.current) || void 0 === ms || null === (gs = ms.mobSettings.baseRunningSpeed) || void 0 === gs ? void 0 : gs.toFixed(2)) && void 0 !== Cs ? Cs : ""
-                     })]
+                     anchorId: Lo.sessionsPerPlayer,
+                     status: nW,
+                     points: rW.sessionsPerPlayer,
+                     interval: "1d",
+                     colour: oW.sessionsPerPlayer,
+                     formatValue: Ir.i,
+                     allowDecimals: !0,
+                     markers: XW,
+                     seriesLabel: ar.name,
+                     comparisonLabel: kW
+                   })]
+                 })]
+               }), (0, wr.jsxs)(To, {
+                 title: kr(Or("studio:sectionSessionDropoff")),
+                 id: Lo.sessionDropoff,
+                 children: [(0, wr.jsx)("div", {
+ ... (5 more added lines; see GitHub link above)
```

#### 114. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L7232-L7241` → after: `L2720-L2725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2720-L2725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2720-L2725) · [Before (L7232-L7241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L7232-L7241)

```diff
-                 }), (0, Zs.jsx)(Xs.e, {
-                   delayShow: 0,
-                   delayHide: 0,
-                   tooltipInner: (0, Zs.jsx)("div", {
-                     className: "PetUIQuickStatsTooltip",
-                     children: hs("mobAiPlugin:saddledTooltip")
-                   }),
-                   children: (0, Zs.jsxs)("div", {
-                     className: FG()("PetUIQuickStatsItem", {
-                       Disabled: "Saddled" !== (null === (rs = ts.current) || void 0 === rs ? void 0 : rs.mobSettings.metaInfo)
+                 }), (0, wr.jsxs)("div", {
+                   className: "StudioMetricsGrid",
+                   children: [(0, wr.jsx)(io, {
+                     icon: "door-open",
+                     label: Or("studio:metricStayedSessions", {
+                       minutes: xW.l
```

#### 115. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L7243-L7380` → after: `L2727-L2757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2727-L2757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2727-L2757) · [Before (L7243-L7380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L7243-L7380)

```diff
-                     children: [(0, Zs.jsx)("div", {
-                       className: "PetUIQuickStatsIcon",
-                       children: (0, Zs.jsx)(bG.e, {
-                         itemName: "Saddle",
-                         amount: 1
-                       })
-                     }), (0, Zs.jsx)("div", {
-                       className: "PetUIQuickStatsValue",
-                       children: "Saddled" === (null === (Ds = ts.current) || void 0 === Ds ? void 0 : Ds.mobSettings.metaInfo) ? (0, Zs.jsx)(Qs.e, {
-                         name: "check"
-                       }) : ""
-                     })]
-                   })
-                 }), !(0, Ou.H)(null === (Fs = ts.current) || void 0 === Fs ? void 0 : Fs.mobSettings.tameInfo) && (0, Zs.jsxs)(Zs.Fragment, {
-                   children: [(0, Zs.jsxs)("div", {
-                     className: "PetUIFood",
- ... (122 more removed lines; see GitHub link above)
+                     value: null === DW ? "-" : (0, xW.q)(DW),
+                     hoverInfo: Or("studio:metricStayedSessionsInfo", {
+                       minutes: xW.l,
+                       range: UW
+                     }),
+                     comparison: hW(DW, null !== (zr = null === dW || void 0 === dW ? void 0 : dW.percentStayedSessions) && void 0 !== zr ? zr : null, xW.q),
+                     isPlaceholder: null === DW
+                   }), (0, wr.jsx)(io, {
+                     icon: "hourglass",
+                     label: Or("studio:metricMedianSession"),
+                     value: null === ZW ? "-" : (0, xW.x)(ZW.medianMinute, null !== (Dr = null === VW || void 0 === VW ? void 0 : VW.maxBucketMinute) && void 0 !== Dr ? Dr : 0),
+                     hoverInfo: Or("studio:metricMedianSessionInfo", {
+                       range: UW
+                     }),
+                     comparison: hW(null !== (Lr = null === ZW || void 0 === ZW ? void 0 : ZW.medianMinute) && void 0 !== Lr ? Lr : null, Zo(null !== (lr = null === dW || void 0 === dW ? void 0 : dW.medianMinute) && void 0 !== lr ? lr : null), (rr => {
+                       var Wr, or;
+ ... (15 more added lines; see GitHub link above)
```

#### 116. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L7950-L8032` → after: `L2781-L2782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2781-L2782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2781-L2782) · [Before (L7950-L8032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L7950-L8032)

```diff
-     function Hc(ss, ws) {
-       var Gs;
-       const us = {
-           ...ss
-         },
-         ns = (0, Zc.c)(ws),
-         cs = (0, Zc.c)(us);
-       if (bn.i in us && bn.k in us) {
-         const ss = null !== ns && void 0 !== ns ? ns : bn.k,
-           Gs = ss === bn.i ? bn.k : bn.i;
-         var Es;
-         if (!(ss in us)) us[ss] = null !== (Es = ws[ss]) && void 0 !== Es ? Es : "";
-         return delete us[Gs], us
-       }
-       var Ks;
-       return ns && !(ns in us) ? (cs || (us[ns] = null !== (Ks = ws[ns]) && void 0 !== Ks ? Ks : ""), us) : (cs || ns || (us[bn.i] = null !== (Gs = us[bn.i]) && void 0 !== Gs ? Gs : "", delete us[bn.k]), us)
- ... (67 more removed lines; see GitHub link above)
+         function jo(rr, Wr) {
+           const or = new Map(Wr.map((rr => {
```

#### 117. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L8034-L8035` → after: `L2784-L2785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2784-L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2784-L2785) · [Before (L8034-L8035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L8034-L8035)

```diff
-               path: ws,
-               text: us
+               rankCategory: Wr,
+               rank: or
```

#### 118. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L8037-L8043` → after: `L2787-L2793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2787-L2793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2787-L2793) · [Before (L8037-L8043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L8037-L8043)

```diff
-             return (0, aw.h)(us, (0, Zc.r)(Gs, ws)) === us
-           }))) return !1;
-         const us = [];
-         try {
-           for (const {
-               path: ws,
-               text: Gs
+             return [Wr, or]
+           })));
+           return rr.map((rr => {
+             var Wr;
+             return {
+               rankCategory: rr,
+               rank: null !== (Wr = or.get(rr)) && void 0 !== Wr ? Wr : null
```

#### 119. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L8045-L8125` → after: `L2795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2795) · [Before (L8045-L8125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L8045-L8125)

```diff
-             of ss) us.push(ws), ws in this.bridge.getLobbyFiles() || (this.bridge.createFile(ws, {
-             focus: !1
-           }), await this.bridge.waitForLobbyPath(ws, !0)), await hc(this.bridge, ws, Gs)
-         } catch (ns) {
-           for (const ss of us) ss in ws ? await hc(this.bridge, ss, ws[ss]).catch((ws => {
-             console.error("World Code AI: couldn't put back", ss, ws)
-           })) : this.bridge.deleteFile(ss);
-           throw ns
-         }
-         return !0
-       }
-       isLinked() {
-         return this.linked
-       }
-       async linkFolder() {
-         if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), !1;
- ... (65 more removed lines; see GitHub link above)
+           }))
```

#### 120. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L8127-L8139` → after: `L2797-L2808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2797-L2808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2797-L2808) · [Before (L8127-L8139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L8127-L8139)

```diff
-       }
-       settleAfterApplying() {
-         this.flushDocTextToDisk(), this.recheckDiskFiles()
-       }
-       async recheckDiskFiles() {
-         if (this.running && this.handle && !this.applying && !this.recheckingDisk) {
-           this.recheckingDisk = !0;
-           try {
-             await this.onDiskFilesChanged(await (0, Ic.q)(this.handle))
-           } catch (ss) {
-             console.error("[WorldCodeDirectorySync] Failed to re-check disk after sync", ss)
-           } finally {
-             this.recheckingDisk = !1
+ 
+         function rm(rr, Wr) {
+           var or;
+           const mr = {};
+           for (const Vr of Go.e) {
+             var xr;
+             const or = null === (xr = Wr.rankCategoriesByPlatform) || void 0 === xr ? void 0 : xr[Vr];
+             void 0 !== or && (mr[Vr] = jo(rr, or))
+           }
+           return {
+             ranks: jo(rr, null !== (or = Wr.rankCategories) && void 0 !== or ? or : []),
+             ranksByPlatform: mr
```

#### 121. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L8142-L8181` → after: `L2811-L2835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2811-L2835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2811-L2835) · [Before (L8142-L8181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L8142-L8181)

```diff
-       }
-       async runInitialReconcileAndSync() {
-         if (this.handle && !this.reconcileInFlight) {
-           this.reconcileInFlight = !0;
-           try {
-             if (!await (0, Ic.g)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
-             await this.bridge.pullLobbyFiles();
-             const ws = this.bridge.getLobbyFiles(),
-               Gs = await (0, Ic.q)(this.handle);
-             for (const ss of Object.keys(ws).filter(Mc.e)) {
-               if (Gs[ss] === Ic.k) return void this.bridge.setMessage(`Move ${ss} outside the linked folder before syncing its placeholder.`, "warning");
-               Gs[ss] = Mc.n
-             }
-             if (ec(Gs, ws)) {
-               for (const ss of Object.keys(ws).filter(Mc.e)) await (0, Ic.C)(this.handle, ss, Mc.n);
-               return this.lastSynced = {
- ... (24 more removed lines; see GitHub link above)
+         const Wm = "_bloxd",
+           om = {
+             eventsPerPlayerPerMinute: 20,
+             positionsPerPlayerPerMinute: 120,
+             maxEventTypeLength: 64,
+             maxEventValueLength: 128,
+             maxGameCategoryIdLength: 128,
+             maxGameCategories: 20,
+             maxEventTypesPerCategory: 20,
+             maxEventValuesPerType: 50,
+             maxGameDistinctPositions: 1e5,
+             maxRoomDistinctPositions: 2e4
+           };
+ 
+         function mm(rr) {
+           const Wr = 6e4 * rr.bucketMinutes,
+ ... (9 more added lines; see GitHub link above)
```

#### 122. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L8188-L8265` → after: `L2840-L2849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2840-L2849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2840-L2849) · [Before (L8188-L8265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L8188-L8265)

```diff
-       }
-       async promptReconcile(ss) {
-         return await new Promise((ws => {
-           const Gs = [{
-               choice: "local",
-               Button: xs.h,
-               labelKey: "directorySyncUseLocal",
-               descriptionKey: "directorySyncUseLocalDescription"
-             }, {
-               choice: "live",
-               Button: xs.h,
-               labelKey: "directorySyncUseLive",
-               descriptionKey: "directorySyncUseLiveDescription"
-             }, {
-               choice: "unlink",
-               Button: xs.h,
- ... (62 more removed lines; see GitHub link above)
+ 
+         function xm(rr) {
+           const Wr = 6e4 * rr.bucketMinutes,
+             or = Math.round(Gr[rr.period] / rr.bucketMinutes);
+           return Array.from({
+             length: or
+           }, ((mr, xr) => ({
+             minuteMs: rr.eventCountEndBucketMs - (or - 1 - xr) * Wr,
+             eventCount: 0
+           })))
```

#### 123. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L8267-L8283` → after: `L2851-L2888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2851-L2888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2851-L2888) · [Before (L8267-L8283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L8267-L8283)

```diff
-       }
-       async onDiskFilesChanged(ss) {
-         if (!this.running || !this.handle || this.applying) return;
-         if (!this.bridge.canEditCode()) return;
-         const ws = this.bridge.getLobbyFiles();
-         let Gs = Hc(ss, this.lastSynced);
-         for (const cs in ws)
-           if ((0, Mc.e)(cs) && Gs[cs] === Ic.k) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
-         const us = Object.keys(Gs).filter((ss => (0, Mc.e)(ss) && !(ss in ws)));
-         us.length > 0 && this.bridge.setMessage("Add or rename schematics in the Code Editor. Unknown local schematic files are not uploaded.", "warning");
-         for (const cs of Object.keys(ws).filter(Mc.e))(cs in Gs || us.length > 0 || !(cs in this.lastSynced)) && (Gs[cs] = Mc.n);
-         if (!ec(Gs, ss)) {
-           this.applying = !0;
-           try {
-             await this.persistEntryRepair(ss, Gs), Gs = Hc(await (0, Ic.q)(this.handle), this.lastSynced)
-           } finally {
- ... (1 more removed lines; see GitHub link above)
+ 
+         function Vm(rr, Wr) {
+           let {
+             excludedEventType: or,
+             categoryLabelOf: mr
+           } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+           const xr = (rr, Wr) => [...rr].sort().map((rr => {
+               var or;
+               return {
+                 value: rr,
+                 label: null !== (or = null === Wr || void 0 === Wr ? void 0 : Wr(rr)) && void 0 !== or ? or : rr
+               }
+             })),
+             Vr = Object.keys(rr),
+             Zr = [...new Set(Object.values(rr).flatMap((rr => Object.keys(rr))))].filter((rr => rr !== or)),
+             dr = Object.fromEntries(Object.entries(rr).map((rr => {
+ ... (22 more added lines; see GitHub link above)
```

#### 124. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L8286-L8293` → after: `L2891-L2911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2891-L2911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2891-L2911) · [Before (L8286-L8293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L8286-L8293)

```diff
-         if (!ec(Gs, this.lastSynced)) {
-           this.applying = !0;
-           try {
-             const ss = Bc(this.lastSynced, Gs);
-             if (await this.pushDiskDeltaToLobby(Gs, ws), null !== this.lastLobbySeen)
-               for (const Gs of [...ss.creates, ...ss.updates, ...ss.deletes])(0, Mc.e)(Gs) || (Gs in ws ? this.lastLobbySeen[Gs] = ws[Gs] : delete this.lastLobbySeen[Gs]);
-             this.lastSynced = {
-               ...Gs
+ 
+         function Zm(rr, Wr, or, xr) {
+           const [Vr, Zr] = (0, mr.useState)({
+             status: "loading"
+           });
+           return (0, mr.useEffect)((() => {
+             if (!or) return;
+             let Wr = !1;
+             return Zr({
+               status: "loading"
+             }), rr().then((rr => {
+               Wr || Zr({
+                 status: "loaded",
+                 data: rr
+               })
+             })).catch((rr => {
+ ... (5 more added lines; see GitHub link above)
```

#### 125. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L8295-L8299` → after: `L2913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2913) · [Before (L8295-L8299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L8295-L8299)

```diff
-           } catch (ns) {
-             console.error("[WorldCodeDirectorySync] Disk\u2192lobby sync failed", ns), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
-           } finally {
-             this.applying = !1, this.settleAfterApplying()
-           }
+           }), [or, ...Wr]), Vr
```

#### 126. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L8301-L8305` → after: `L2915-L2918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2915-L2918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2915-L2918) · [Before (L8301-L8305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L8301-L8305)

```diff
-       }
-       async persistEntryRepair(ss, ws) {
-         if (this.handle) {
-           for (const Gs of Object.keys(ss)) Gs in ws || await (0, Ic.r)(this.handle, Gs);
-           for (const [Gs, us] of Object.entries(ws)) ss[Gs] !== us && await (0, Ic.C)(this.handle, Gs, us)
+ 
+         function dm() {
+           for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
+           return Wr.some((rr => "error" === rr.status)) ? "error" : Wr.some((rr => "loading" === rr.status)) ? "loading" : "ready"
```

#### 127. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L8307-L8343` → after: `L2920-L2923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2920-L2923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2920-L2923) · [Before (L8307-L8343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L8307-L8343)

```diff
-       }
-       async applyRemoteTreeToDisk(ss) {
-         if (!this.handle) return;
-         const ws = this.lastLobbySeen;
-         if (null === ws) return void(this.lastLobbySeen = {
-           ...ss
-         });
-         const Gs = Object.keys(ss).filter((Gs => ws[Gs] !== ss[Gs])),
-           us = Object.keys(ws).filter((ws => !(ws in ss)));
-         if (0 !== Gs.length || 0 !== us.length) {
-           this.applying = !0;
-           try {
-             for (const ws of [...us, ...Gs]) try {
-               if (ws in ss) await (0, Ic.C)(this.handle, ws, ss[ws]), this.lastSynced = {
-                 ...this.lastSynced,
-                 [ws]: ss[ws]
- ... (21 more removed lines; see GitHub link above)
+         const Rm = .8;
+ 
+         function gm(rr, Wr) {
+           return rr > Wr ? "reached" : rr >= Wr * Rm ? "near" : null
```

#### 128. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L8345-L8375` → after: `L2925-L2927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2925-L2927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2925-L2927) · [Before (L8345-L8375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L8345-L8375)

```diff
-       }
-       async renameLobbyEntryIfSwitched(ss, ws) {
-         const Gs = function(ss, ws) {
-           const Gs = (0, Zc.c)(ss),
-             us = (0, Zc.c)(ws);
-           return Gs && us && Gs !== us ? {
-             from: Gs,
-             to: us
-           } : null
-         }(ss, ws);
-         return !!Gs && (this.bridge.renameFile(Gs.from, Gs.to), await this.bridge.waitForLobbyPath(Gs.to, !0), !0)
-       }
-       async applyLocalTreeToLobby(ss) {
-         var ws;
-         const Gs = this.bridge.getActivePath();
-         await this.renameLobbyEntryIfSwitched(this.bridge.getLobbyFiles(), ss);
- ... (15 more removed lines; see GitHub link above)
+ 
+         function Xm(rr, Wr) {
+           return "reached" === rr || "reached" === Wr ? "reached" : null !== rr && void 0 !== rr ? rr : Wr
```

#### 129. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L8377-L8627` → after: `L2929-L2950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2929-L2950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2929-L2950) · [Before (L8377-L8627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L8377-L8627)

```diff
-         const Es = this.bridge.getLobbyFiles();
-         for (const os of Object.keys(ss))(0, Mc.e)(os) || Es[os] !== ss[os] && await hc(this.bridge, os, ss[os]);
-         const Ks = this.bridge.getLobbyFiles(),
-           bs = Gs in Ks ? Gs : null !== (ws = (0, Zc.c)(Ks)) && void 0 !== ws ? ws : bn.i;
-         await this.bridge.ensureJoined(bs)
-       }
-       async pushDiskDeltaToLobby(ss, ws) {
-         const Gs = this.bridge.getActivePath(),
-           us = await this.renameLobbyEntryIfSwitched(ws, ss) ? this.bridge.getLobbyFiles() : ws,
-           ns = Bc(this.lastSynced, ss),
-           cs = Tc(ns.deletes, us).filter((ss => ss in us));
-         for (const Es of ns.creates)(0, Mc.e)(Es) || (Es in this.bridge.getLobbyFiles() || (this.bridge.createFile(Es, {
-           focus: !1
-         }), await this.bridge.waitForLobbyPath(Es, !0)), await hc(this.bridge, Es, ss[Es]));
-         for (const Es of cs)(0, Mc.e)(Es) ? await this.bridge.deleteSchematic(Es) : (this.bridge.deleteFile(Es), await this.bridge.waitForLobbyPath(Es, !1));
-         for (const Es of ns.updates)(0, Mc.e)(Es) || await hc(this.bridge, Es, ss[Es]);
- ... (235 more removed lines; see GitHub link above)
+ 
+         function nm(rr) {
+           let {
+             gameAnalyticsId: Wr
+           } = rr;
+           const {
+             t: or
+           } = (0, Br.v)(), {
+             userContext: mr,
+             isUserContextUpdating: xr
+           } = (0, Nr.d)(), Vr = function(rr) {
+             return null !== (0, dr.g)(rr)
+           }(Wr), Rr = Zm((() => vr.c.getGameAnalyticsLimits(mr, Wr)), [Wr], Vr && !xr, "Failed to load game analytics limits");
+           if ("loaded" !== Rr.status) return null;
+           const gr = function(rr) {
+               const Wr = new Map;
+ ... (6 more added lines; see GitHub link above)
```

#### 130. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L8629-L8643` → after: `L2952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2952) · [Before (L8629-L8643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L8629-L8643)

```diff
-                 const Gs = null === (ws = ss.target.files) || void 0 === ws ? void 0 : ws[0];
-                 if (ss.target.value = "", !Gs) return;
-                 if (Gs.size > Mc.j) return void rs("The schematic file is too large.");
-                 const us = Is;
-                 ms(!0);
-                 const ns = new FileReader;
-                 ns.onload = () => {
-                   Ts({
-                     action: "upload",
-                     path: us,
-                     base64: String(ns.result).split(",")[1]
-                   })
-                 }, ns.onerror = () => {
-                   console.error("Could not read schematic file", ns.error), Fs.current && (ms(!1), rs("Could not read the selected file."))
-                 }, ns.readAsDataURL(Gs)
+                 Wr.set(xr, (null !== (mr = Wr.get(xr)) && void 0 !== mr ? mr : 0) + 1), or = Xm(or, gm(Vr, om.maxEventValuesPerType))
```

#### 131. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L8645-L8878` → after: `L2954-L2971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2954-L2971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2954-L2971) · [Before (L8645-L8878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L8645-L8878)

```diff
-             })]
-           }) : zs ? (0, Zs.jsxs)(Zs.Fragment, {
-             children: [!Ps && (0, Zs.jsx)(Lc, {
-               path: Gs,
-               revision: Ks.revision
-             }), !Ps && (0, Zs.jsxs)("p", {
-               className: "SchematicDetails SmallTextLight",
-               children: [Math.ceil(zs.byteSize / 1024), " KB \xb7 ", zs.dimensions.join(" \xd7 "), " blocks"]
-             }), (0, Zs.jsx)("div", {
-               className: "InputGenericPopupButtons",
-               children: Ps ? (0, Zs.jsxs)(Zs.Fragment, {
-                 children: [(0, Zs.jsx)(xs.h, {
-                   className: "InputGenericPopupButton",
-                   disabled: Hs || !Bs,
-                   onClick: () => {
-                     Ts({
- ... (218 more removed lines; see GitHub link above)
+               or = Xm(or, gm(Wr.size, om.maxGameCategories));
+               for (const xr of Wr.values()) or = Xm(or, gm(xr, om.maxEventTypesPerCategory));
+               return {
+                 events: or,
+                 positions: gm(rr.distinctPositions, om.maxGameDistinctPositions)
+               }
+             }(Rr.data),
+             Xr = [{
+               key: "events",
+               level: gr.events
+             }, {
+               key: "positions",
+               level: gr.positions
+             }].filter((rr => {
+               let {
+                 level: Wr
+ ... (2 more added lines; see GitHub link above)
```

#### 132. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L8880-L9072` → after: `L2973-L2992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2973-L2992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2973-L2992) · [Before (L8880-L9072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L8880-L9072)

```diff
-           return [Gs, ns]
-         })));
-       for (const us of uE) ws.has(us) || Gs[jE(JE, us)].push(EE(us));
-       return Gs
-     }));
- 
-     function QE(ss) {
-       kE.set(PE(kE.get(), ss))
-     }
-     const ME = {
-       chat: "comment-dots",
-       worldView: "globe",
-       docs: "file-lines",
-       ai: "sparkle"
-     };
- 
- ... (177 more removed lines; see GitHub link above)
+           return (0, wr.jsx)(wr.Fragment, {
+             children: Xr.map((rr => {
+               let {
+                 key: Wr,
+                 level: mr
+               } = rr;
+               const xr = "reached" === mr;
+               return (0, wr.jsxs)("div", {
+                 className: Zr()("StudioMetricsBanner", xr ? "StudioMetricsBannerError" : "StudioMetricsBannerWarning"),
+                 children: [(0, wr.jsx)(Kr.e, {
+                   name: "triangle-exclamation"
+                 }), or(`studioAnalyticsLimits:${Wr}${xr?"Reached":"Near"}`)]
+               }, Wr)
+             }))
+           })
+         }
+ ... (4 more added lines; see GitHub link above)
```

#### 133. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9074-L9119` → after: `L2994-L2995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2994-L2995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2994-L2995) · [Before (L9074-L9119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L9074-L9119)

```diff
-     function zE(ss) {
-       return [ss.left + ss.width / 2, ss.top + ss.height / 2]
-     }
- 
-     function OE(ss) {
-       const [ws, Gs] = zE(ss);
-       return {
-         left: ws - 70,
-         top: Gs - 70,
-         width: 140,
-         height: 140
-       }
-     }
- 
-     function IE(ss, ws) {
-       const {
- ... (30 more removed lines; see GitHub link above)
+         function Um(rr) {
+           return JSON.stringify([rr.game_category_id, rr.event_type, rr.event_value])
```

#### 134. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9121-L9143` → after: `L2997-L3017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2997-L3017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L2997-L3017) · [Before (L9121-L9143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L9121-L9143)

```diff
-       }
-       const ns = .3 * us.height;
-       return {
-         left: us.left,
-         top: "top" === ss ? us.top : us.top + us.height - ns,
-         width: us.width,
-         height: ns
-       }
-     }
- 
-     function BE(ss, ws, Gs, us) {
-       return KE(ss) ? Gs.codeWidth + us - ws.width < 280 : Gs.code.height + us - ws.height < 160
-     }
- 
-     function HE(ss, ws, Gs) {
-       const [us, ns] = zE(ws), cs = ss.filter((ss => "worldView" !== ss));
- ... (7 more removed lines; see GitHub link above)
+ 
+         function zm(rr, Wr) {
+           const or = new Map,
+             mr = new Map;
+           rr.forEach((rr => {
+             or.set(rr, 0), mr.set(rr, [])
+           })), Wr.forEach((rr => {
+             var Wr, xr;
+             or.set(rr.toKey, (null !== (Wr = or.get(rr.toKey)) && void 0 !== Wr ? Wr : 0) + 1), null === (xr = mr.get(rr.fromKey)) || void 0 === xr || xr.push(rr.toKey)
+           }));
+           const xr = rr.filter((rr => 0 === or.get(rr))),
+             Vr = [];
+           for (let dr = 0; dr < xr.length; dr++) {
+             var Zr;
+             const rr = xr[dr];
+             Vr.push(rr), null === (Zr = mr.get(rr)) || void 0 === Zr || Zr.forEach((rr => {
+ ... (5 more added lines; see GitHub link above)
```

#### 135. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9145-L9232` → after: `L3019-L3027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R3019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L3019-L3027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L3019-L3027) · [Before (L9145-L9232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L9145-L9232)

```diff
-       }
-       return Es
-     }
- 
-     function TE(ss, ws, Gs, us) {
-       const ns = xE(ss, ws),
-         cs = cE.flatMap((ss => ns[ss].filter((ss => !ss.ids.includes(Gs))).map((ss => ss.active)))),
-         Es = ss => ns[ss].filter((ss => ss.ids.some((ss => ss !== Gs)))).length + 1,
-         Ks = jE(ss, Gs),
-         bs = 1 === ns[Ks].length && 1 === ns[Ks][0].ids.length && !!us.docks[Ks],
-         os = ss => bs && KE(ss) === KE(Ks) ? KE(ss) ? us.docks[Ks].width : us.docks[Ks].height : 0,
-         Zs = ns[Ks].some((ss => 1 === ss.ids.length && ss.ids[0] === Gs)),
-         Us = ss => {
-           const ws = us.docks[ss];
-           if (!ws || ss === Ks && Zs) return !1;
-           const cs = ((ss, ws) => {
- ... (72 more removed lines; see GitHub link above)
+ 
+         function Dm(rr) {
+           let Wr = 3735928559,
+             or = 1103547991;
+           for (let mr = 0; mr < rr.length; mr++) {
+             const xr = rr.charCodeAt(mr);
+             Wr = Math.imul(Wr ^ xr, 2654435761), or = Math.imul(or ^ xr, 1597334677)
+           }
+           return Wr = Math.imul(Wr ^ Wr >>> 16, 2246822507) ^ Math.imul(or ^ or >>> 13, 3266489909), or = Math.imul(or ^ or >>> 16, 2246822507) ^ Math.imul(Wr ^ Wr >>> 13, 3266489909), (4294967296 * (2097151 & or) + (Wr >>> 0)).toString(36)
```

#### 136. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9234-L9236` → after: `L3029-L3034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R3029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L3029-L3034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L3029-L3034) · [Before (L9234-L9236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L9234-L9236)

```diff
-       }
-       return Ps
-     }
+         var pm = or(1604),
+           Km = or(6137),
+           Lm = or(1718),
+           lm = or(5465),
+           Qm = or(8640),
+           Fm = or(8644);
```

#### 137. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9238-L9519` → after: `L3036-L3037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R3036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L3036-L3037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L3036-L3037) · [Before (L9238-L9519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L9238-L9519)

```diff
-     function hE(ss, ws, Gs) {
-       var us, ns;
-       return null !== (us = null !== (ns = ss.find((ss => Math.abs(ws - ss.x) <= 20 && Math.abs(Gs - ss.y) <= 20))) && void 0 !== ns ? ns : ss.find((ss => "tab" === ss.kind && (ss => {
-         let {
-           left: us,
-           top: ns,
-           width: cs,
-           height: Es
-         } = ss;
-         return ws >= us && ws <= us + cs && Gs >= ns && Gs <= ns + Es
-       })(ss.preview)))) && void 0 !== us ? us : null
-     }
-     const SE = {
-       left: {
-         name: "arrow-left"
-       },
- ... (266 more removed lines; see GitHub link above)
+         function am(rr) {
+           return Um(rr)
```

#### 138. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9521-L9600` → after: `L3039-L3044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R3039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L3039-L3044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L3039-L3044) · [Before (L9521-L9600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L9521-L9600)

```diff
-       }(xs.values())), (0, ns.useLayoutEffect)((() => {
-         var ss;
-         qs.current = Ks, null === (ss = ks.current) || void 0 === ss || ss.call(ks), ks.current = null
-       }), [Ks]);
-       const [Qs, Ms] = (0, ns.useState)(null);
-       (0, ns.useEffect)((() => {
-         if (!Qs) return;
-         const ss = setTimeout((() => {
-           Ms(null)
-         }), 5e3);
-         return () => {
-           clearTimeout(ss)
-         }
-       }), [Qs]);
-       const ls = (0, ns.useCallback)(((ss, ws) => {
-           Ms({
- ... (64 more removed lines; see GitHub link above)
+ 
+         function Cm(rr, Wr) {
+           return am(rr) === am(Wr)
+         }
+ 
+         function Am(rr) {
```

#### 139. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9602-L9605` → after: `L3046-L3048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R3046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L3046-L3048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L3046-L3048) · [Before (L9602-L9605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L9602-L9605)

```diff
-             left: Gs("left"),
-             right: us ? `min(${Gs("right")}, calc(70% - ${Gs("left")}))` : Gs("right"),
-             top: gE(ws("top")),
-             bottom: gE(ws("bottom"))
+             game_category_id: rr.game_category_id,
+             event_type: rr.event_type,
+             event_value: rr.event_value
```

#### 140. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9607-L9671` → after: `L3050-L3067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R3050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L3050-L3067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L3050-L3067) · [Before (L9607-L9671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L9607-L9671)

```diff
-         }(es),
-         Ts = ss => es[ss].length > 0 && (0, Zs.jsx)(DE, {
-           dock: ss,
-           groups: es[ss],
-           groupKey: Bs,
-           size: Hs[ss],
-           hostFor: ys,
-           closers: Is,
-           worldExpanded: Gs,
-           movable: os,
-           onPress: gs,
-           consumeClick: rs,
-           activate: QE,
-           hint: Qs
-         });
-       return (0, Zs.jsxs)(Zs.Fragment, {
- ... (49 more removed lines; see GitHub link above)
+         }
+ 
+         function fm(rr) {
+           return "" === rr.event_value ? rr.event_type : `${rr.event_type}: ${rr.event_value}`
+         }
+ 
+         function wm(rr) {
+           var Wr;
+           return null !== (Wr = rr.alias) && void 0 !== Wr ? Wr : fm(rr)
+         }
+ 
+         function Om(rr, Wr) {
+           return null === zm(rr, Wr)
+         }
+         const km = {
+             name: {
+ ... (2 more added lines; see GitHub link above)
```

#### 141. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9673-L9786` → after: `L3069-L3071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R3069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L3069-L3071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L3069-L3071) · [Before (L9673-L9786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L9673-L9786)

```diff
-             disabled: !1
-           })
-         })]
-       })
-     }
- 
-     function AE() {
-       const {
-         t: ss
-       } = (0, ds.B)(), {
-         reset: ws
-       } = YE();
-       return ws ? (0, Zs.jsxs)("div", {
-         className: "CodeEditorMoreOptionsRow",
-         children: [(0, Zs.jsx)(NE, {
-           label: ss("codeEditorPanels:panelLayout"),
- ... (98 more removed lines; see GitHub link above)
+             detail: {
+               fontSize: 11,
+               fontWeight: 400
```

#### 142. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9788-L9959` → after: `L3073-L3075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R3073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L3073-L3075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L3073-L3075) · [Before (L9788-L9959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L9788-L9959)

```diff
-             children: ss.name
-           }, ss.tutorial)))
-         })]
-       })
-     }
- 
-     function GJ() {
-       const {
-         t: ss
-       } = (0, ds.B)();
-       return (0, Zs.jsxs)("div", {
-         className: "WinterGameJamDescription",
-         children: [(0, Zs.jsx)("p", {
-           children: ss("winterGameJam:enter")
-         }), (0, Zs.jsx)("p", {
-           children: ss("winterGameJam:prize")
- ... (156 more removed lines; see GitHub link above)
+             value: {
+               fontSize: 11,
+               fontWeight: 400
```

#### 143. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9962-L10205` → after: `L3078-L3127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R3078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L3078-L3127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L3078-L3127) · [Before (L9962-L10205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L9962-L10205)

```diff
-           maxLength: Fs.sd,
-           rows: 1,
-           placeholder: Es ? Gs("touchOnly" === (0, EJ.b)() ? "codeEditorChat:channelPlaceholderTouch" : "codeEditorChat:channelPlaceholder", {
-             channel: Es.channelName
-           }) : Gs("codeEditorChat:placeholder"),
-           before: Es && (0, Zs.jsx)("button", {
-             type: "button",
-             className: "CodeEditorChatChannel",
-             style: {
-               backgroundColor: Es.elementBgColor
-             },
-             onClick: () => {
-               KJ.b.selectNextChannel(), ws.current.focus()
-             },
-             children: (0, Zs.jsx)(Ds.b, {
-               text: Es.elementContent
- ... (228 more removed lines; see GitHub link above)
+           hm = 3,
+           cm = 10,
+           bm = 8,
+           Gm = 64,
+           tm = 200,
+           em = 11,
+           Im = 700,
+           Mm = 6,
+           Jm = 18,
+           qm = 3,
+           Hm = 2,
+           um = 14,
+           Tm = 3,
+           Ym = 8,
+           sm = 2 * Tm + 2,
+           ym = 8,
+ ... (34 more added lines; see GitHub link above)
```

#### 144. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10207-L10277` → after: `L3129-L3132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R3129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L3129-L3132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L3129-L3132) · [Before (L10207-L10277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L10207-L10277)

```diff
-           return document.addEventListener("focusin", ss), () => {
-             document.removeEventListener("focusin", ss)
-           }
-         }), [ws, bs]), (0, ns.useEffect)((() => (document.addEventListener("pointerlockerror", bs), () => {
-           document.removeEventListener("pointerlockerror", bs)
-         })), [bs]), (0, ns.useEffect)((() => () => {
-           "none" !== us.current && null !== Ls.e.get("openInGameMenuName") && (0, An.x)(An.e)
-         }), []), {
-           control: ws,
-           take: os,
-           release: bs,
-           blocked: cs
-         }
-       }(Us), Cs = (0, wE.p)(GE.f);
-       (0, ns.useEffect)((() => {
-         "touch" !== Ps || "shown" !== ws || Cs ? "none" === Ps && "expanded" === ws && us("shown") : us("expanded")
- ... (55 more removed lines; see GitHub link above)
+           return [...mr(wm(rr), "name"), ...void 0 === rr.alias ? [] : mr(fm(rr), "detail"), ..."" === rr.game_category_id ? [] : mr(rr.game_category_id, "detail"), {
+             text: Wr,
+             kind: "value"
+           }]
```

#### 145. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10541-L10544` → after: `L3136-L3259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R3136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L3136-L3259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L3136-L3259) · [Before (L10541-L10544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L10541-L10544)

```diff
-           ms(ss), clearTimeout(ew.current), ew.current = setTimeout((() => {
-             ms({
-               message: null,
-               type: null
+           if (0 === rr.length) return 0;
+           return rr.reduce(((rr, Wr) => rr + Wr), 0) + sm * (rr.length - 1)
+         }
+ 
+         function mx(rr, Wr, or, mr) {
+           const xr = (rr + or) / 2;
+           return ` C ${xr} ${Wr} ${xr} ${mr} ${or} ${mr}`
+         }
+ 
+         function xx(rr) {
+           const {
+             tipX: Wr,
+             tipY: or
+           } = rr, mr = Wr - Ym, xr = rr.strokeWidth / 2 + Tm;
+           return `${Wr},${or} ${mr},${or-xr} ${mr},${or+xr}`
+         }
+ ... (108 more added lines; see GitHub link above)
```

#### 146. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10546-L10612` → after: `L3261-L3294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R3261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L3261-L3294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L3261-L3294) · [Before (L10546-L10612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L10546-L10612)

```diff
-           }), 3e3)
-         }
-         const DG = (0, ns.useCallback)((function() {
-             let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-             JG.current && KG.current && (os.gameBridge.send("sendCodeCollab", {
-               jn: oc.c.Leave,
-               bn: (0, oc.w)(KG.current),
-               FE: !!ss || null
-             }), JG.current = !1, KG.current = null), Lw(null)
-           }), []),
-           yG = (0, ns.useCallback)((ss => {
-             const ws = {
-               kind: "lobby",
-               path: ss
-             };
-             KG.current = ws, GG(ss), Ps.current = "", os.gameBridge.send("sendCodeCollab", {
- ... (51 more removed lines; see GitHub link above)
+           }));
+           const Nr = Vr.map((rr => {
+             let {
+               edge: Wr
+             } = rr;
+             return Wr.labelText
+           }));
+           Vr.forEach(((rr, Wr) => {
+             let {
+               fromKey: or,
+               toKey: xr
+             } = rr;
+             Er.setEdge(or, xr, {
+               width: Math.ceil(mr(Nr[Wr], em, Im)) + 2 * Mm,
+               height: Math.max(Jm, dr[Wr] + 2 * qm),
+               labelpos: "c"
+ ... (18 more added lines; see GitHub link above)
```

#### 147. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10614-L10622` → after: `L3296-L3297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R3296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L3296-L3297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L3296-L3297) · [Before (L10614-L10622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L10614-L10622)

```diff
-             }
-           }), []),
-           eG = (0, ns.useCallback)((ss => {
-             Ns.current = null, nG(null), EG(null), !Us || ss === jG.current && JG.current || (DG(!0), yG(ss))
-           }), [Us, DG, yG]),
-           BG = (0, ns.useCallback)(((ss, ws) => {
-             const Gs = kc.e[ss],
-               us = Gs && ws in Gs.files ? ws : "index.ts";
-             if (ss !== bG.current || us !== UG.current) {
+             })),
+             pr = Dr.map((rr => {
```

#### 148. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10624-L10639` → after: `L3299-L3303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R3299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L3299-L3303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L3299-L3303) · [Before (L10624-L10639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L10624-L10639)

```diff
-               if (ss !== bG.current) null === (ns = CG.current) || void 0 === ns || ns.stopContinuousSync(), DG(!0);
-               nG(ss), EG(us)
-             }
-           }), [DG]),
-           HG = (0, ns.useCallback)((ss => {
-             var ws;
-             const Gs = jG.current,
-               us = PG.current[Gs],
-               ns = JG.current && !bG.current && Gs in ss && void 0 !== us ? {
-                 ...ss,
-                 [Gs]: us
-               } : ss;
-             vw(ns);
-             const cs = xG.current;
-             if (cs && cs in ss) xG.current = null, cs !== jG.current && eG(cs);
-             else if (!(jG.current in ss) && JG.current && !bG.current) {
+               return (null !== (Wr = rr.points) && void 0 !== Wr ? Wr : []).slice(1, -1)
+             })),
+             Kr = new Map,
+             Lr = rr => Math.round(10 * rr),
+             lr = (rr, Wr) => {
```

#### 149. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10641-L10727` → after: `L3305-L3380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R3305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L3305-L3380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L3305-L3380) · [Before (L10641-L10727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L10641-L10727)

```diff
-               eG(null !== (Es = (0, Zc.c)(ss)) && void 0 !== Es ? Es : bn.i)
-             }
-             null === (ws = CG.current) || void 0 === ws || ws.onLobbyFilesChanged({
-               ...ns,
-               ...(0, Mc.l)(iw.current.assets)
-             })
-           }), [eG]),
-           TG = (0, ns.useCallback)((() => hJ(jG.current).then((async ss => {
-             if (!JG.current || !ss.files) return null;
-             HG(ss.files);
-             const ws = await Wc({
-               action: "state"
-             });
-             return sG(ws), {
-               ...ss.files,
-               ...(0, Mc.l)(ws.assets)
- ... (71 more removed lines; see GitHub link above)
+               const mr = Lr(rr);
+               Kr.set(mr, Math.max(null !== (or = Kr.get(mr)) && void 0 !== or ? or : 0, Wr))
+             },
+             Qr = rr => {
+               var Wr;
+               return null !== (Wr = Kr.get(Lr(rr))) && void 0 !== Wr ? Wr : 0
+             };
+           Br.forEach((rr => {
+             lr(rr.centreX, rr.width / 2)
+           })), Dr.forEach(((rr, Wr) => {
+             var or, mr;
+             lr(null !== (or = rr.x) && void 0 !== or ? or : 0, (null !== (mr = rr.width) && void 0 !== mr ? mr : 0) / 2), pr[Wr].forEach((rr => {
+               lr(rr.x, 0)
+             }))
+           }));
+           const Fr = [],
+ ... (60 more added lines; see GitHub link above)
```

#### 150. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10729-L10733` → after: `L3382-L3398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R3382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L3382-L3398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L3382-L3398) · [Before (L10729-L10733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L10729-L10733)

```diff
-               Ps.current = ss, Pw(ss)
-             }
-           }), [lw, Us]);
-         (0, ys.i)("EditLobbyCode", (ss => {
-           var ws;
+             })),
+             fr = Er.graph();
+           return {
+             nodes: Br,
+             nodesByKey: Ur,
+             edges: Ar,
+             width: null !== (Wr = fr.width) && void 0 !== Wr ? Wr : 0,
+             height: null !== (or = fr.height) && void 0 !== or ? or : 0
+           }
+         }
+         const Zx = {
+           name: "StudioEventGraphNodeName",
+           detail: "StudioEventGraphNodeDetail",
+           value: "StudioEventGraphNodeValue"
+         };
+ 
+ ... (1 more added lines; see GitHub link above)
```

#### 151. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10735-L10736` → after: `L3400-L3408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R3400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L3400-L3408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L3400-L3408) · [Before (L10735-L10736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L10735-L10736)

```diff
-             pos: Gs,
-             source: us
+             layout: Wr,
+             view: or,
+             hover: mr,
+             edgeDraftFromKey: xr,
+             draftPath: Vr,
+             draftTarget: dr,
+             isDraftTargetValid: Rr,
+             onItemPointerEnter: gr,
+             onItemPointerLeave: Xr
```

#### 152. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10738-L10741` → after: `L3410-L3530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R3410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L3410-L3530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L3410-L3530) · [Before (L10738-L10741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L10738-L10741)

```diff
-           Hs.featureFlags.canSeePlayerWrittenText && Us && (DG(), Ms(Gs), Ps.current = "", vw({
-             [bn.i]: ""
-           }), tw(null), GG(bn.i), nG(null), EG(null), xG.current = null, qG.current = null, null === (ws = CG.current) || void 0 === ws || ws.stopContinuousSync(), cs(), SJ(us, "lobbyCodeEditor"), yG(bn.i))
-         })), (0, ys.i)("EditCodeBlock", (ss => {
+           const nr = (rr, Wr) => null !== mr && ("node" === mr.kind ? rr.fromKey === mr.key || rr.toKey === mr.key : mr.edgeIndex === Wr),
+             Sr = rr => {
+               if (null === mr) return !1;
+               if ("node" === mr.kind) return mr.key === rr.key;
+               const or = Wr.edges[mr.edgeIndex];
+               return void 0 !== or && (or.fromKey === rr.key || or.toKey === rr.key)
+             };
+           return (0, wr.jsxs)("g", {
+             transform: `translate(${or.x} ${or.y}) scale(${or.scale})`,
+             children: [Wr.edges.map(((rr, Wr) => {
+               const or = nr(rr, Wr),
+                 xr = function(rr) {
+                   let Wr = "";
+                   return rr.forEach(((or, mr) => {
+                     const xr = rr[mr - 1];
+                     Wr += void 0 === xr ? `M ${or.x1} ${or.y}` : mx(xr.x2, xr.y, or.x1, or.y), Wr += ` H ${or.x2}`
+ ... (105 more added lines; see GitHub link above)
```

#### 153. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10743-L10745` → after: `L3532-L3533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R3532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L3532-L3533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L3532-L3533) · [Before (L10743-L10745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L10743-L10745)

```diff
-             pos: ws,
-             canChangePos: Gs,
-             source: ns
+             isFullscreen: Wr,
+             onClick: or
```

#### 154. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10747-L10805` → after: `L3535-L3543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R3535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L3535-L3543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L3535-L3543) · [Before (L10747-L10805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L10747-L10805)

```diff
-           if (Hs.featureFlags.canSeePlayerWrittenText && !Us)
-             if (DG(), null !== ws && (ws = [...ws]), Ms(ws), ls.current = Gs, null !== ws) {
-               Ps.current = "", Pw(""), cs(), SJ(ns, "codeEditor");
-               const ss = {
-                   kind: "codeBlock",
-                   pos: ws
-                 },
-                 us = (0, oc.w)(ss);
-               xw.current !== us && (xw.current = us, Kw([]), Zw(jw)), Qw((0, OJ.e)(us, [ws[0], ws[1], ws[2]], !!Gs)), KG.current = ss, os.gameBridge.send("sendCodeCollab", {
-                 jn: oc.c.Join,
-                 bn: (0, oc.w)(ss)
-               }), JG.current = !0
-             } else us && Ks()
-         })), (0, ys.i)("codeCollabRejoin", (ss => {
-           const ws = KG.current ? (0, oc.w)(KG.current) : null;
-           ws && ss.docKey === ws && (Ps.current = ss.doc, Us || Pw(ss.doc), Lw((ws => ws ? {
- ... (43 more removed lines; see GitHub link above)
+           const {
+             t: mr
+           } = (0, Br.v)();
+           return (0, Lm.k)() ? (0, wr.jsx)(nW, {
+             icon: Wr ? "compress" : "expand",
+             label: mr(Wr ? "Exit Fullscreen" : "Fullscreen"),
+             onClick: or
+           }) : null
+         }
```

#### 155. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10807-L10867` → after: `L3545-L3550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R3545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L3545-L3550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L3545-L3550) · [Before (L10807-L10867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L10807-L10867)

```diff
-                   function ys(ws) {
-                     var Gs, us;
-                     if (ws.schematicId && fw(ws.schematicId), !JG.current) return;
-                     const ns = null !== (Gs = ws.code) && void 0 !== Gs ? Gs : "",
-                       cs = null !== (us = ws.collabVersion) && void 0 !== us ? us : 0;
-                     Ps.current = ns, Us || Pw(ns), Us && ws.files ? vw(ws.files) : Us && vw((ss => ({
-                       ...ss,
-                       [jG.current]: ns
-                     })));
-                     const Es = {
-                       doc: ns,
-                       version: cs,
-                       clientID: Qs,
-                       docKey: Ds,
-                       peers: Zs,
-                       editorCount: ss.editorCount,
- ... (45 more removed lines; see GitHub link above)
+         function gx(rr, Wr, or) {
+           return rr + (Wr - rr) * or
+         }
+ 
+         function Xx(rr, Wr, or) {
+           const mr = Wr.nodes.map((Wr => {
```

#### 156. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10869-L10910` → after: `L3552-L3634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R3552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L3552-L3634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L3552-L3634) · [Before (L10869-L10910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L10869-L10910)

```diff
-               if (!Gs) return;
-               us && Us && "keptOpen" === ss.updates && qs.j.bo("CodeEditorKeepEdits");
-               const zs = KG.current;
-               JG.current = !1, KG.current = null, Lw(null);
-               if (!Us || "close" === ss.updates) return (0, zJ.g)(), void(us && Ks());
-               if (!us) return;
-               const Os = PG.current,
-                 Is = qG.current;
-               qG.current = null;
-               const es = "lobby" === (null === zs || void 0 === zs ? void 0 : zs.kind) && zs.path === (null === Is || void 0 === Is ? void 0 : Is.fromPath),
-                 Bs = Is && (es || Is.toPath in Os || (0, Zc.g)(Is.toPath)) ? Is.toPath : jG.current in Os ? jG.current : null !== (bs = (0, Zc.c)(Os)) && void 0 !== bs ? bs : bn.i;
-               yG(Bs)
-             }
-         })), (0, ys.i)("WorldLinkedSchematic", (ss => {
-           fw(ss)
-         })), (0, ys.i)("refetchCode", (() => {
- ... (26 more removed lines; see GitHub link above)
+               const xr = null !== (mr = rr.nodesByKey.get(Wr.key)) && void 0 !== mr ? mr : Wr;
+               return {
+                 ...Wr,
+                 centreX: gx(xr.centreX, Wr.centreX, or),
+                 centreY: gx(xr.centreY, Wr.centreY, or),
+                 width: gx(xr.width, Wr.width, or),
+                 height: gx(xr.height, Wr.height, or)
+               }
+             })),
+             xr = rr => JSON.stringify([rr.fromKey, rr.toKey]),
+             Vr = new Map(rr.edges.map((rr => [xr(rr), rr]))),
+             Zr = Wr.edges.map((mr => {
+               var Zr;
+               const dr = null !== (Zr = Vr.get(xr(mr))) && void 0 !== Zr ? Zr : function(rr, Wr, or) {
+                   var mr, xr;
+                   const Vr = Wr.nodesByKey.get(rr.fromKey),
+ ... (67 more added lines; see GitHub link above)
```

#### 157. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10912-L10914` → after: `L3636-L3647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R3636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L3636-L3647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L3636-L3647) · [Before (L10912-L10914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L10912-L10914)

```diff
-         }), [us, lw, Us]), (0, ns.useEffect)((() => {
-           if (us) return () => {
-             Ow.current ? Ow.current = !1 : (0, sJ.w)()
+         }
+         const nx = 12,
+           Sx = 4,
+           Ex = 500;
+ 
+         function Bx(rr, Wr, or, mr, xr) {
+           const Vr = Math.min(Sx, Math.max(xr, rr.scale * Wr)),
+             Zr = Vr / rr.scale;
+           return {
+             x: or - (or - rr.x) * Zr,
+             y: mr - (mr - rr.y) * Zr,
+             scale: Vr
```

#### 158. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10916-L11028` → after: `L3649-L3654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R3649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L3649-L3654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L3649-L3654) · [Before (L10916-L11028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L10916-L11028)

```diff
-         }), [us]), (0, ns.useEffect)((() => {
-           (0, sJ.D)("exportButton", !!Cw)
-         }), [Cw]);
-         const {
-           t: YG
-         } = (0, ds.B)(), aG = !Gw && jw > ow, fG = aG ? xs.X : xs.G, NG = (0, ns.useCallback)(((ss, ws) => {
-           qs.j.bo("CodeEditorGoToLine", {
-             path: ss,
-             line: ws
-           }), eG(ss)
-         }), [eG]), XG = (0, ns.useCallback)((ss => {
-           gG.current = ss
-         }), []), AG = function(ss, ws) {
-           const [Gs, us] = (0, ns.useState)(null);
-           return (0, ns.useEffect)((() => {
-             if (!ws) return void us(null);
- ... (97 more removed lines; see GitHub link above)
+         }
+ 
+         function Nx(rr, Wr) {
+           return {
+             x: (rr.x - Wr.x) / Wr.scale,
+             y: (rr.y - Wr.y) / Wr.scale
```

#### 159. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11030-L11042` → after: `L3656-L3664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R3656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L3656-L3664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L3656-L3664) · [Before (L11030-L11042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L11030-L11042)

```diff
-         }));
-         const dG = (0, ns.useCallback)((async ss => {
-             const ws = CG.current;
-             if (!ws) return !1;
-             try {
-               return await ws.writeLobbyFiles(ss)
-             } catch (Gs) {
-               return console.error("World Code AI: couldn't write the change", Gs), !1
-             }
-           }), []),
-           iG = (0, ns.useCallback)((async ss => {
-             var ws, Gs;
-             const us = null === (ws = ss.find((ss => ss.path === FJ.c))) || void 0 === ws ? void 0 : ws.text,
+         }
+ 
+         function Ux(rr, Wr) {
+           const [or, xr] = (0, mr.useState)(null), [Vr, Zr] = (0, mr.useState)(null), [dr, Rr] = (0, mr.useState)(1), gr = (0, mr.useRef)(null), Xr = (0, mr.useRef)({
+             layout: null,
+             view: null
+           });
+           (0, mr.useLayoutEffect)((() => {
+             const Wr = Xr.current,
```

#### 160. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11044-L11051` → after: `L3666-L3713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R3666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L3666-L3713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L3666-L3713) · [Before (L11044-L11051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L11044-L11051)

```diff
-             return void 0 !== us && "codeBlock" === (null === ns || void 0 === ns ? void 0 : ns.kind) && (!(null === (Gs = gG.current) || void 0 === Gs || !Gs.call(gG, (0, oc.w)(ns), us)) && (Ps.current = us, Pw(us), !0))
-           }), []),
-           su = (0, ns.useCallback)((async () => {
-             try {
-               var ss, ws;
-               const Gs = await hJ(bn.i);
-               return !1 === Gs.canSeeCode ? null : null !== (ss = Gs.files) && void 0 !== ss ? ss : {
-                 [bn.i]: null !== (ws = Gs.code) && void 0 !== ws ? ws : ""
+             if (gr.current = null, null === Wr.layout || null === Wr.view || null === rr || ! function(rr, Wr) {
+                 return Wr.nodes.some((Wr => rr.nodesByKey.has(Wr.key)))
+               }(Wr.layout, rr)) return xr(null), void Zr(null);
+             const mr = null === or ? void 0 : Wr.layout.nodesByKey.get(or),
+               Vr = null === or ? void 0 : rr.nodesByKey.get(or);
+             let dr = Wr.view;
+             void 0 !== mr && void 0 !== Vr && (dr = {
+               scale: Wr.view.scale,
+               x: Wr.view.x + (mr.centreX - Vr.centreX) * Wr.view.scale,
+               y: Wr.view.y + (mr.centreY - Vr.centreY) * Wr.view.scale
+             });
+             const nr = Wr.layout,
+               Sr = rr.nodes.length === nr.nodes.length && rr.nodes.every((rr => nr.nodesByKey.has(rr.key)));
+             xr((rr => null === rr && null === or && Sr ? null : dr)), Zr({
+               from: Wr.layout,
+               fromView: Wr.view,
+ ... (32 more added lines; see GitHub link above)
```

#### 161. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11053-L11054` → after: `L3715-L3719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R3715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L3715-L3719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L3715-L3719) · [Before (L11053-L11054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L11053-L11054)

```diff
-             } catch (Gs) {
-               return console.error("World Code AI: couldn't read World Code for a code block", Gs), null
+             }(Vr.fromView, Sr, Br) : Sr;
+           return (0, mr.useLayoutEffect)((() => {
+             Xr.current = {
+               layout: Ur,
+               view: zr
```

#### 162. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11056-L11069` → after: `L3721-L3808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R3721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L3721-L3808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L3721-L3808) · [Before (L11056-L11069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L11056-L11069)

```diff
-           }), []),
-           wu = (0, ns.useMemo)((() => ({
-             [FJ.c]: Uw
-           })), [Uw]),
-           Gu = (0, ns.useCallback)(((ss, ws) => {
-             qs.j.bo("CodeEditorGoToLine", {
-               path: FJ.c,
-               line: ws
-             })
-           }), []);
-         (0, ns.useEffect)((() => {
-           Gw && us && Zw(jw)
-         }), [Gw, us, jw]);
-         const uu = (0, ns.useCallback)((() => {
+           })), {
+             view: Sr,
+             minScale: Er,
+             isFitted: null === or,
+             drawnLayout: Ur,
+             drawnView: zr,
+             moveView: xr,
+             fitView: () => {
+               xr(null)
+             },
+             zoomAboutCentre: rr => {
+               null !== Sr && xr(Bx(Sr, rr, Wr.width / 2, Wr.height / 2, Er))
+             },
+             editAnchorKey: gr
+           }
+         }
+ ... (72 more added lines; see GitHub link above)
```

#### 163. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11071-L11078` → after: `L3810-L3862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R3810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L3810-L3862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L3810-L3862) · [Before (L11071-L11078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L11071-L11078)

```diff
-             SG();
-             const Gs = (0, Hs.isTouchscreen)() ? "open World Code again" : `press ${null!==(ss=null===(ws=Nw.q.OpenCodeEditor)||void 0===ws?void 0:ws[0])&&void 0!==ss?ss:"F8"}`,
-               us = Us ? `\ud83e\udd16 Try out your change, then ${Gs} to tell the AI Helper how it went.` : "\ud83e\udd16 Click the code block to try your change, then open it again to tell the AI Helper how it went.";
-             qs.j.bo("chat", {
-               content: [{
-                 str: us,
-                 style: {
-                   color: Fs.L.cyanUiText
+             lr.current.delete(rr.pointerId);
+             const Vr = (null === (mr = Fr.current) || void 0 === mr ? void 0 : mr.pointerId) === rr.pointerId ? null === or || void 0 === or ? void 0 : or.nodesByKey.get(Fr.current.key) : void 0;
+             if ((null === (xr = Fr.current) || void 0 === xr ? void 0 : xr.pointerId) === rr.pointerId && (Fr.current = null), Wr && void 0 !== Vr && null !== or && (Nr.current = function(rr, Wr) {
+                 var or;
+                 const mr = rr.edges.find((rr => rr.toKey === Wr));
+                 if (void 0 !== mr) return mr.fromKey;
+                 const xr = rr.edges.find((rr => rr.fromKey === Wr));
+                 return null !== (or = null === xr || void 0 === xr ? void 0 : xr.toKey) && void 0 !== or ? or : null
+               }(or, Vr.key), null === gr || void 0 === gr || gr(Am(Vr.node))), null !== Kr && Kr.pointerId === rr.pointerId) {
+               const rr = null === or || void 0 === or ? void 0 : or.nodesByKey.get(Kr.fromKey);
+               return Wr && br && void 0 !== rr && null !== cr && (Nr.current = rr.key, null === dr || void 0 === dr || dr(Am(rr.node), Am(cr.node))), void Lr(null)
+             }
+             const Zr = Qr.current;
+             null !== Zr && Zr.pointerId === rr.pointerId && (Qr.current = null, Wr && (Nr.current = am(Zr.from), null === Rr || void 0 === Rr || Rr(Am(Zr.from), Am(Zr.to)))), 0 === lr.current.size && pr(!1)
+           };
+           return {
+ ... (37 more added lines; see GitHub link above)
```

#### 164. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11080-L11092` → after: `L3864-L3900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R3864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L3864-L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L3864-L3900) · [Before (L11080-L11092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L11080-L11092)

```diff
-               }]
-             })
-           }), [SG, Us]),
-           nu = (0, ns.useCallback)((ss => {
-             const ws = ks,
-               Gs = ls.current;
-             Us || !ws || os.gameBridge.lookup("codeBlockClickable", ws) ? (0, zJ.k)(ss, {
-               submit: () => {
-                 SG(), qs.j.bo("chat", {
-                   content: [{
-                     str: "\ud83e\udd16 Testing your change. The AI Helper comes back in a moment.",
-                     style: {
-                       color: Fs.L.cyanUiText
+                 const Xr = null !== (xr = null === (Vr = Zr.closest("[data-edge-index]")) || void 0 === Vr ? void 0 : Vr.getAttribute("data-edge-index")) && void 0 !== xr ? xr : null,
+                   nr = null === Xr || null === or || void 0 === or ? void 0 : or.edges[Number(Xr)];
+                 Rr && Cr && void 0 !== nr && (Qr.current = {
+                   pointerId: rr.pointerId,
+                   from: nr.edge.from,
+                   to: nr.edge.to,
+                   ...dr
+                 }), pr(!0)
+               },
+               onPointerMove: rr => {
+                 const Wr = kr(rr),
+                   or = or => null !== or && or.pointerId === rr.pointerId && Math.hypot(Wr.x - or.x, Wr.y - or.y) > Dx;
+                 if (or(Qr.current) && (Qr.current = null), or(Fr.current) && (Fr.current = null), null !== Kr && Kr.pointerId === rr.pointerId && null !== Er) {
+                   lr.current.set(rr.pointerId, Wr);
+                   const or = Nx(Wr, Er);
+                   return void Lr({
+ ... (21 more added lines; see GitHub link above)
```

#### 165. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11094-L11097` → after: `L3902-L3904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R3902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L3902-L3904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L3902-L3904) · [Before (L11094-L11097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L11094-L11097)

```diff
-                   }]
-                 }), !Us && ws && setTimeout((() => {
-                   os.gameBridge.send("clickCodeBlock", ws)
-                 }), 1e3)
+                   }
+                   mr.set(rr.pointerId, Wr)
+                 }
```

#### 166. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11099-L11168` → after: `L3906-L3913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R3906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L3906-L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L3906-L3913) · [Before (L11099-L11168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L11099-L11168)

```diff
-               reopen: () => {
-                 (0, ps.j)() || (Us ? qs.j.bo("EditLobbyCode", {
-                   pos: ws
-                 }) : qs.j.bo("EditCodeBlock", {
-                   pos: ws,
-                   canChangePos: Gs
-                 }))
-               }
-             }) : uu()
-           }), [SG, Us, ks, uu]),
-           cu = (0, ns.useCallback)((() => {
-             uw(!1)
-           }), [uw]),
-           Eu = (0, ns.useRef)(hG);
-         Eu.current = hG;
-         const Ju = (0, ns.useCallback)((function(ss) {
- ... (54 more removed lines; see GitHub link above)
+               onPointerUp: rr => {
+                 er(rr, !0)
+               },
+               onPointerCancel: rr => {
+                 er(rr, !1)
+               },
+               onPointerLeave: () => {
+                 0 === lr.current.size && zr(null)
```

#### 167. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11179-L11202` → after: `L3916-L3920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R3916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L3916-L3920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L3916-L3920) · [Before (L11179-L11202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L11179-L11202)

```diff
-           }({
-             showAi: Gw,
-             showDocs: ts,
-             showChat: Ws,
-             hideOtherRightPanels: ou
-           }),
-           xu = (0, ns.useCallback)((() => {
-             Uu("hidden")
-           }), [Uu]),
-           qu = (0, ns.useCallback)((() => {
-             Vs(!1)
-           }), []),
-           ku = Gw && null !== qw && Mw,
-           Qu = (0, ns.useCallback)((() => {
-             Ew(null)
-           }), []),
- ... (8 more removed lines; see GitHub link above)
+           }
+         }
+         const Kx = 1.4;
+ 
+         function Lx(rr) {
```

#### 168. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11204` → after: `L3922-L3936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R3922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L3922-L3936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L3922-L3936) · [Before (L11204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L11204)

```diff
-             content: ws
+             title: Wr,
+             hoverInfo: or,
+             status: xr,
+             graph: Vr,
+             headerActions: dr,
+             filters: Rr,
+             onAddEdge: gr,
+             onRemoveEdge: Xr,
+             onRemoveNode: nr,
+             emptyMessage: Sr,
+             emptyEditingMessage: Er = Sr,
+             editFilters: Nr,
+             onExport: Ur,
+             onImport: zr,
+             csvExport: Dr
```

#### 169. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11206-L11241` → after: `L3938-L3966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R3938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L3938-L3966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L3938-L3966) · [Before (L11206-L11241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L11206-L11241)

```diff
-           if (!Us && null === xw.current) return;
-           const Gs = Array.isArray(ws) ? ws : [ws],
-             us = Gs.some((ss => {
-               var ws;
-               return (null === ss || void 0 === ss || null === (ws = ss.style) || void 0 === ws ? void 0 : ws.color) === Fs.L.redUiText
-             })),
-             ns = Gs.map((ss => {
-               var ws;
-               const Gs = null !== (ws = null === ss || void 0 === ss ? void 0 : ss.str) && void 0 !== ws ? ws : ss;
-               return "string" === typeof Gs ? Gs : ""
-             })).join("");
-           us && /world code|error/i.test(ns) && (Kw((ss => [...ss, ns].slice(-10))), bw((ss => ss + 1)), (0, zJ.c)(ns))
-         })), (0, ns.useEffect)((() => {
-           if (!us || !Us || !MG) return;
-           let ss = !1;
-           return (async (ws, Gs) => {
- ... (20 more removed lines; see GitHub link above)
+           const {
+             t: pr
+           } = (0, Br.v)(), Lr = (0, mr.useMemo)((() => null === Vr || 0 === Vr.nodes.length ? null : Vx(Vr)), [Vr]), [lr, Qr] = (0, mr.useState)(null), [Fr, ar] = (0, mr.useState)(null), [Cr, Ar] = (0, mr.useState)({
+             width: 0,
+             height: 0
+           }), [fr, Or] = (0, mr.useState)(!1), [kr, hr] = (0, mr.useState)(null), cr = (0, mr.useRef)(null), br = (0, Lm.E)(), Gr = Ux(Lr, Cr), {
+             drawnLayout: tr,
+             drawnView: er
+           } = Gr, Ir = px({
+             layout: Lr,
+             viewState: Gr,
+             svgElement: Fr,
+             isEditing: fr,
+             onAddEdge: gr,
+             onRemoveEdge: Xr,
+             onRemoveNode: nr
+ ... (13 more added lines; see GitHub link above)
```

#### 170. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11244-L11293` → after: `L3972-L3981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R3972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L3972-L3981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L3972-L3981) · [Before (L11244-L11293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L11244-L11293)

```diff
-           }), [MG, YG]),
-           gu = (0, ns.useCallback)((async () => {
-             CG.current && await CG.current.unlinkFolder()
-           }), []),
-           ru = (0, ns.useCallback)((() => {
-             MG ? kG ? gu() : mu() : tn.NotificationProvider.showAlertPopup({
-               title: "codeEditor:directorySyncUnsupported",
-               subtitle: "codeEditor:directorySyncUnsupportedBody",
-               confirmText: "general:ok",
-               middleScreenPopupContainerClassName: mc.d
-             })
-           }), [MG, kG, mu, gu]),
-           Du = {
-             chat: Ws && as,
-             worldView: "hidden" !== Zu,
-             docs: ts,
- ... (34 more removed lines; see GitHub link above)
+           }), [lr]);
+           const Jr = void 0 !== Sr && null !== Vr && 0 === Vr.nodes.length,
+             qr = void 0 !== gr || void 0 !== Xr || void 0 !== nr || void 0 !== Nr,
+             Hr = qr && (0, wr.jsx)(nW, {
+               icon: "pen",
+               label: pr("Edit Graph"),
+               active: fr,
+               onClick: () => {
+                 Or(!fr), Ir.cancelGesture()
+               }
```

#### 171. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11295-L11353` → after: `L3983-L4010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R3983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L3983-L4010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L3983-L4010) · [Before (L11295-L11353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L11295-L11353)

```diff
-             children: (0, Zs.jsx)(BJ, {
-               target: qw,
-               chatKey: `${Rw.gameNameWithVariation}/${Rw.lobbyName}/aiHelper`,
-               historyKey: `${Rw.gameNameWithVariation}/${Rw.lobbyName}/${qw.key}`,
-               schematicId: Yw,
-               files: qw.codeBlock ? wu : pw,
-               activePath: qw.codeBlock ? FJ.c : wG,
-               canEdit: !!lw && (qw.codeBlock ? !!ls.current : !uG),
-               isLoaded: null !== Vw,
-               errors: Jw,
-               errorCount: jw,
-               applyFiles: qw.codeBlock ? iG : dG,
-               submit: uu,
-               testRun: nu,
-               close: cu,
-               goToLine: qw.codeBlock ? Gu : NG,
- ... (43 more removed lines; see GitHub link above)
+             ur = (0, wr.jsxs)(wr.Fragment, {
+               children: [void 0 !== Ur && (0, wr.jsx)(nW, {
+                 icon: "download",
+                 label: pr("Download Flow"),
+                 disabled: null === Vr || 0 === Vr.nodes.length,
+                 onClick: Ur
+               }), void 0 !== zr && (0, wr.jsxs)(wr.Fragment, {
+                 children: [(0, wr.jsx)("input", {
+                   ref: cr,
+                   type: "file",
+                   accept: ".json,application/json",
+                   hidden: !0,
+                   onChange: rr => {
+                     var Wr;
+                     const or = rr.currentTarget,
+                       mr = null === (Wr = or.files) || void 0 === Wr ? void 0 : Wr[0];
+ ... (12 more added lines; see GitHub link above)
```

#### 172. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11357-L11385` → after: `L4014-L4020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4014-L4020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4014-L4020) · [Before (L11357-L11385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L11357-L11385)

```diff
-             enabled: !!lw && Us
-           }), (0, Zs.jsx)("div", {
-             className: "CodeEditorTitle",
-             children: Us ? "World Code" : "Code Block"
-           }), (0, Zs.jsxs)("div", {
-             className: "CodeEditorTopBar",
-             children: [(0, Zs.jsxs)("div", {
-               className: "CodeEditorTopLeft",
-               children: [(0, Zs.jsx)(Xs.e, {
-                 tooltipInner: YG(Cw ? "codeEditor:exportTooltip" : "codeEditor:exportOwnerOnly"),
-                 delayShow: Cw ? void 0 : 0,
-                 hideTooltip: "exportButton" === mw,
-                 children: (0, Zs.jsx)(iE.h, {
-                   tutorial: "welcome",
-                   step: "exportButton",
-                   text: YG("codeEditor:tutorialExport"),
- ... (13 more removed lines; see GitHub link above)
+             Tr = null !== Lr && (0, wr.jsxs)(wr.Fragment, {
+               children: [(0, wr.jsx)(nW, {
+                 icon: "minus",
+                 label: pr("Zoom Out"),
+                 onClick: () => {
+                   Gr.zoomAboutCentre(1 / Kx)
+                 }
```

#### 173. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11387-L11433` → after: `L4022-L4031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4022-L4031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4022-L4031) · [Before (L11387-L11433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L11387-L11433)

```diff
-                 Xo: Zu,
-                 setWorld: Uu,
-                 toggleWorld: Pu,
-                 aiShown: ku,
-                 closeAi: cu
-               })]
-             }), (0, Zs.jsxs)("div", {
-               className: "CodeEditorTopRight",
-               children: [lw && (0, Zs.jsx)(Xs.e, {
-                 tooltipInner: YG("codeEditor:helpTooltip"),
-                 hideTooltip: "helpButton" === mw,
-                 children: (0, Zs.jsx)(iE.h, {
-                   tutorial: "welcome",
-                   step: "helpButton",
-                   text: YG("codeEditor:tutorialHelpButton"),
-                   placement: "bottom",
- ... (31 more removed lines; see GitHub link above)
+                 icon: "plus",
+                 label: pr("Zoom In"),
+                 onClick: () => {
+                   Gr.zoomAboutCentre(Kx)
+                 }
+               }), (0, wr.jsx)(nW, {
+                 icon: "eye",
+                 label: pr("Reset View"),
+                 active: Gr.isFitted,
+                 onClick: Gr.fitView
```

#### 174. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11443-L11531` → after: `L4034-L4078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4034-L4078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4034-L4078) · [Before (L11443-L11531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L11443-L11531)

```diff
-             children: [(0, Zs.jsxs)(fE, {
-               panels: {
-                 chat: Du.chat && {
-                   content: (0, Zs.jsx)(bJ, {
-                     inputRef: vs
-                   }),
-                   close: qu
-                 },
-                 worldView: Du.worldView && {
-                   content: Hu,
-                   close: xu
-                 },
-                 docs: Du.docs && {
-                   content: Tu,
-                   close: ju ? void 0 : pG
-                 },
- ... (73 more removed lines; see GitHub link above)
+             Yr = null !== Lr || Jr && (qr || void 0 !== Ur || void 0 !== zr);
+           let sr = dr;
+           (Yr || br.isFullscreen) && (sr = (0, wr.jsxs)(wr.Fragment, {
+             children: [dr, Yr && (0, wr.jsxs)(wr.Fragment, {
+               children: [ur, Hr, Tr]
+             }), (0, wr.jsx)(Rx, {
+               isFullscreen: br.isFullscreen,
+               onClick: br.toggleElementFullscreen
+             })]
+           }));
+           const yr = fr ? Nr : void 0;
+           let ir = Rr;
+           return void 0 === yr && null === kr || (ir = (0, wr.jsxs)(wr.Fragment, {
+             children: [Rr, yr, null !== kr && (0, wr.jsxs)("div", {
+               className: "SmallTextLight",
+               children: [(0, wr.jsx)(Kr.e, {
+ ... (29 more added lines; see GitHub link above)
```

#### 175. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11534-L11557` → after: `L4082-L4090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4082-L4090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4082-L4090) · [Before (L11534-L11557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L11534-L11557)

```diff
-                   isLobbyCode: Us,
-                   code: Vw ? Vw.doc : Ps.current,
-                   files: Us ? pw : void 0,
-                   activePath: Us ? wG : void 0,
-                   pluginName: uG,
-                   pluginFile: cG,
-                   pluginSource: uG && cG ? null === (Gs = kc.e[uG]) || void 0 === Gs ? void 0 : Gs.files[cG] : void 0,
-                   onChange: VG,
-                   canEditCode: lw,
-                   setTemporaryMessage: rG,
-                   close: hG,
-                   showTooltips: Is,
-                   lightMode: Bs,
-                   collabState: Vw,
-                   setActiveDocReplacer: XG,
-                   showAiHints: Mw && hs,
- ... (8 more removed lines; see GitHub link above)
+                   layout: tr,
+                   view: er,
+                   hover: vr,
+                   edgeDraftFromKey: Ir.edgeDraftFromKey,
+                   draftPath: Ir.draftPath,
+                   draftTarget: Ir.draftTarget,
+                   isDraftTargetValid: Ir.isDraftTargetValid,
+                   onItemPointerEnter: Ir.onItemPointerEnter,
+                   onItemPointerLeave: Ir.onItemPointerLeave
```

#### 176. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12246-L12325` → after: `L4096-L4098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4096-L4098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4096-L4098) · [Before (L12246-L12325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L12246-L12325)

```diff
-         return cs ? (0, Zs.jsxs)("div", {
-           className: "TopRightHelperBox",
-           style: {
-             ...ws
-           },
-           children: [(0, Zs.jsx)("div", {
-             className: "LeftSide",
-             style: Gs,
-             children: (0, Zs.jsx)(Rs.e, {
-               name: this.currMessage.icon,
-               className: `fa-${this.currMessage.iconSizeMult||3}x HelperIcon`
-             })
-           }), (0, Zs.jsx)("div", {
-             className: "RightSide",
-             style: us,
-             children: (0, Zs.jsx)("div", {
- ... (64 more removed lines; see GitHub link above)
+         const lx = {
+           nodes: [],
+           edges: []
```

#### 177. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12327-L12512` → after: `L4100-L4102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4100-L4102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4100-L4102) · [Before (L12327-L12512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L12327-L12512)

```diff
-         cs();
-         const Es = (0, ds.i)((() => {
-           null === ns && (ns = setTimeout(cs, Math.max(0, us + 500 - ws())))
-         }));
-         return () => {
-           Es(), null !== ns && (clearTimeout(ns), ns = null)
-         }
-       }((ss => {
-         qs.gameBridge.send("setServerCookie", {
-           key: Xs.c,
-           value: ss
-         })
-       }))), [])
-     }
-     var sw = Gs(40468),
-       ww = Gs(2365),
- ... (170 more removed lines; see GitHub link above)
+ 
+         function Qx(rr, Wr) {
+           return rr.nodes.length < Em && !Fx(Wr) && !rr.nodes.some((rr => Cm(rr, Wr)))
```

#### 178. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12514-L12555` → after: `L4104-L4106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4104-L4106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4104-L4106) · [Before (L12514-L12555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L12514-L12555)

```diff
-       }), [ss]), (0, ww.b)("localPlayerAliveSet", (() => {
-         us.current && Gs.current({
-           cause: "aliveSet"
-         })
-       }))
-     }
- 
-     function rw(ss, ws) {
-       const Gs = (0, ns.useRef)(null),
-         us = (0, ns.useRef)(ws);
-       return us.current = ws, (0, ns.useEffect)((() => {
-         if (!ss) return;
-         const {
-           create: ws,
-           elementRef: ns,
-           ringRef: cs,
- ... (26 more removed lines; see GitHub link above)
+ 
+         function Fx(rr) {
+           return [rr.game_category_id, rr.event_type, rr.event_value].some((rr => rr.length > Nm))
```

#### 179. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12557-L12636` → after: `L4108-L4116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4108-L4116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4108-L4116) · [Before (L12557-L12636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L12557-L12636)

```diff
-       }), [ss]), gw(ss, (ss => {
-         const ws = Gs.current;
-         if (null === ws) return;
-         const {
-           keptBehindMovementPanels: ns,
-           resizeEnds: cs
-         } = us.current;
-         "unlock" === ss.cause && ss.keepsMovement && ns || "resize" === ss.cause && !(cs && ss.widthChanged) ? ws.suspendArming() : ws.suspend()
-       })), Gs
-     }
-     var Dw = Gs(1768);
-     const yw = "data-joystick-tap";
- 
-     function Fw(ss) {
-       var ws, Gs;
-       const us = null === (ws = (Gs = ss).closest) || void 0 === ws ? void 0 : ws.call(Gs, `[${yw}]`);
- ... (64 more removed lines; see GitHub link above)
+ 
+         function ax(rr, Wr) {
+           let or = rr;
+           return Wr.forEach((rr => {
+             Qx(or, rr) && (or = {
+               ...or,
+               nodes: [...or.nodes, rr]
+             })
+           })), or
```

#### 180. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12820-L12823` → after: `L4119-L4121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4119-L4121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4119-L4121) · [Before (L12820-L12823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L12820-L12823)

```diff
-       function ts() {
-         const ss = os.current.getBoundingClientRect();
-         ls.current = bw(Ms.current, ss, 80, ow(`.TouchInventoryKey, .TouchSprintKey, ${Bw.e}`)), Cs.current = null !== ls.current && Zw(gs.current, ls.current)
-       }
+         function Cx(rr) {
+           return rr.nodes.filter((Wr => !rr.edges.some((rr => Cm(rr.from, Wr) || Cm(rr.to, Wr)))))
+         }
```

#### 181. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12825-L12832` → after: `L4123-L4128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4123-L4128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4123-L4128) · [Before (L12825-L12832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L12825-L12832)

```diff
-       function Ws() {
-         const {
-           innerWidth: ss,
-           innerHeight: ws
-         } = window, Gs = (0, Bw.J)(Ts, ss, ws, (0, Bw.N)(Fs, ss, ws), Os.current);
-         return {
-           left: Gs[3],
-           bottom: Gs[2]
+         function Ax(rr) {
+           const Wr = Cx(rr);
+           return {
+             ...rr,
+             nodes: rr.nodes.filter((rr => !Wr.includes(rr)))
+           }
```

#### 182. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12836-L12843` → after: `L4131-L4142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4131-L4142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4131-L4142) · [Before (L12836-L12843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L12836-L12843)

```diff
-       function Vs() {
-         const {
-           innerWidth: ss,
-           innerHeight: ws
-         } = window, Gs = Ws(), us = zs * ss / 100 + Gs.left, ns = Ks.current.offsetHeight || ws, cs = ((0, Iw.i)(ss, ws) ? Vw.h : Vw.g) + Gs.bottom;
-         return {
-           x: Math.min(ss - hs, Math.max(hs, us + Vw.i + es * ss)),
-           y: Math.min(ns - hs, Math.max(hs, ns - cs + Bs * ns))
+         function fx(rr) {
+           if ("object" !== typeof rr || null === rr) return null;
+           const {
+             game_category_id: Wr,
+             event_type: or,
+             event_value: mr
+           } = rr;
+           return "string" !== typeof Wr || "string" !== typeof or || "string" !== typeof mr ? null : {
+             game_category_id: Wr,
+             event_type: or,
+             event_value: mr
+           }
```

#### 183. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12847-L12894` → after: `L4145-L4154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4145-L4154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4145-L4154) · [Before (L12847-L12894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L12847-L12894)

```diff
-       function Ls(ss) {
-         os.current.style.transform = `translate(${ss.x-hs}px, ${ss.y-hs}px)`
-       }
- 
-       function ps(ss) {
-         const ws = os.current;
-         ws.classList.add("Resting"), ws.classList.remove("AutorunHome"), ws.classList.toggle("Returning", ss), ws.style.display = "fixed_hidden" === Gs ? "none" : "block", Ls(Vs())
-       }
- 
-       function vs() {
-         var ss;
-         if (null !== (ss = Ss.current) && void 0 !== ss && ss.locked) {
-           const ss = os.current;
-           ss.classList.remove("Resting", "Returning"), ss.classList.add("AutorunHome"), ss.style.display = "block", Ls(Vs())
-         } else ps(!1)
-       }
- ... (32 more removed lines; see GitHub link above)
+         function wx(rr, Wr) {
+           const or = rr => ({
+             shape: null,
+             error: rr
+           });
+           let mr;
+           try {
+             mr = JSON.parse(rr)
+           } catch {
+             return or(Wr("This file isn't an event flow layout: it isn't valid JSON."))
```

#### 184. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12896-L13024` → after: `L4156-L4162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4156-L4162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4156-L4162) · [Before (L12896-L13024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L12896-L13024)

```diff
-         } else {
-           Ps.current = {
-             x: ss.clientX,
-             y: ss.clientY
-           }, os.current.classList.remove("Resting", "Returning", "AutorunHome"), os.current.style.display = "block";
-           const ws = Ks.current.getBoundingClientRect();
-           Ls({
-             x: ss.clientX - ws.left,
-             y: ss.clientY - ws.top
-           }), cs && (gs.current = {
-             clientX: ss.clientX,
-             clientY: ss.clientY
-           }, ts())
-         }
-       }
- 
- ... (113 more removed lines; see GitHub link above)
+           const {
+             nodes: xr,
+             edges: Vr
+           } = "object" === typeof mr && null !== mr ? mr : {};
+           if (!Array.isArray(xr) || !Array.isArray(Vr)) return or(Wr("This file isn't an event flow layout: it has no events or arrows."));
+           const Zr = [],
+             dr = new Set;
```
