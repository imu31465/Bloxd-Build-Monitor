# Changed — Bundle Modifications Report (Part 055 / 119)

- **Updated at**: `2026-12-14T23:24 JST`
- **Part**: `55 / 119` (**272** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 054](part-054.md) · [Part 056 →](part-056.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/328.js` (bvbs3a.145410a6 → li2brt.08939313 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/328.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9)

#### 35. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L707-L714` → after: `L1459-L1488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1459-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L1459-L1488) · [Before (L707-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L707-L714)

```diff
-     function Vx(xx, Ex, Hx) {
-       if (0 == Hx.length) return;
-       let Kx = Ex.length - 2 >> 1;
-       if (Kx < xx.length) xx[xx.length - 1] = xx[xx.length - 1].append(Hx);
-       else {
-         for (; xx.length < Kx;) xx.push(jx.empty);
-         xx.push(Hx)
-       }
+     function hT(TT) {
+       let {
+         snapshot: wT,
+         claims: NT,
+         className: dT,
+         failedClassName: xT
+       } = TT;
+       const {
+         t: YT,
+         selectedLanguage: VT
+       } = (0, yT.G)(), hT = oT("all"), mT = wT.claimable.length;
+       return 0 === mT ? null : (0, GT.jsxs)(GT.Fragment, {
+         children: [(0, GT.jsx)(rT.m, {
+           className: dT,
+           disabled: hT.claiming,
+           analyticsClick: {
+ ... (14 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L717-L730` → after: `L1508-L1516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1508-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L1508-L1516) · [Before (L717-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L717-L730)

```diff
-     function Ix(xx, Ex, Hx) {
-       let Kx = xx.inserted;
-       for (let rx = 0, vx = 0, Bx = 0; Bx < xx.sections.length;) {
-         let ox = xx.sections[Bx++],
-           fx = xx.sections[Bx++];
-         if (fx < 0) rx += ox, vx += ox;
-         else {
-           let cx = rx,
-             Tx = vx,
-             px = jx.empty;
-           for (; cx += ox, Tx += fx, fx && Kx && (px = px.append(Kx[Bx - 2 >> 1])), !(Hx || Bx == xx.sections.length || xx.sections[Bx + 1] < 0);) ox = xx.sections[Bx++], fx = xx.sections[Bx++];
-           Ex(rx, cx, vx, Tx, px), rx = cx, vx = Tx
-         }
-       }
+     function WT() {
+       const {
+         t: TT
+       } = (0, xT.G)();
+       return (0, mT.jsx)("span", {
+         className: "AchievementUnverifiedBadge",
+         title: TT("achievements:unverifiedHint"),
+         children: TT("achievements:unverified")
+       })
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L733-L767` → after: `L1519-L1666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1519-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L1519-L1666) · [Before (L733-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L733-L767)

```diff
-     function lx(xx, Ex, Hx) {
-       let Kx = [],
-         rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
-         vx = new Ux(xx),
-         Bx = new Ux(Ex),
-         ox = 0;
-       for (let fx = -1;;) {
-         if (++ox > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
-         if (vx.done && Bx.len || Bx.done && vx.len) throw new Error("Mismatched change set lengths");
-         if (-1 == vx.ins && -1 == Bx.ins) {
-           let xx = Math.min(vx.len, Bx.len);
-           gx(Kx, xx, -1), vx.forward(xx), Bx.forward(xx)
-         } else if (Bx.ins >= 0 && (vx.ins < 0 || fx == vx.i || 0 == vx.off && (Bx.len < vx.len || Bx.len == vx.len && !Hx))) {
-           let xx = Bx.len;
-           for (gx(Kx, Bx.ins, -1); xx;) {
-             if (++ox > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
- ... (19 more removed lines; see GitHub link above)
+     function BT(TT) {
+       let {
+         snapshot: wT
+       } = TT;
+       const {
+         t: NT,
+         selectedLanguage: dT
+       } = (0, xT.G)(), yT = dT.code, YT = (0, hT.h)(wT);
+       return (0, mT.jsxs)("div", {
+         className: "AchievementCreatorGames",
+         children: [(0, mT.jsx)("p", {
+           className: "AchievementCreatorGamesNotice",
+           children: 0 === YT.length ? NT("achievements:creatorGamesEmpty") : NT("achievements:creatorGamesNotice")
+         }), YT.map((TT => (0, mT.jsxs)("section", {
+           className: rT()("AchievementCreatorGame", {
+             Current: TT.current
+ ... (132 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L769-L770` → after: `L1668-L1703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1668-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L1668-L1703) · [Before (L769-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L769-L770)

```diff
-             }
-             gx(Kx, xx, fx < vx.i ? vx.ins : 0), rx && fx < vx.i && Vx(rx, Kx, vx.text), fx = vx.i, vx.forward(vx.len - Ex)
+             })
+           }), void 0 !== BT && (0, oT.jsx)("span", {
+             className: "AchievementLevelChipText",
+             children: BT
+           })]
+         })]
+       })
+     }
+   },
+   42368: (TT, wT, NT) => {
+     NT.d(wT, {
+       b: () => GT
+     });
+     const dT = 64;
+     var yT = NT(1876),
+       rT = NT(1345),
+ ... (20 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L776-L966` → after: `L1724-L1726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1724-L1726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L1724-L1726) · [Before (L776-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L776-L966)

```diff
-     function yx(xx, Ex) {
-       let Hx = [],
-         Kx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
-         rx = new Ux(xx),
-         vx = new Ux(Ex),
-         Bx = 0;
-       for (let ox = !1;;) {
-         if (++Bx > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
-         if (rx.done && vx.done) return Kx ? qx.createSet(Hx, Kx) : Xx.create(Hx);
-         if (0 == rx.ins) gx(Hx, rx.len, 0, ox), rx.next();
-         else if (0 != vx.len || vx.done) {
-           if (rx.done || vx.done) throw new Error("Mismatched change set lengths");
-           {
-             let xx = Math.min(rx.len2, vx.len),
-               Ex = Hx.length;
-             if (-1 == rx.ins) {
- ... (175 more removed lines; see GitHub link above)
+     function oT(TT) {
+       YT = TT;
+       for (const wT of GT) wT()
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L969-L971` → after: `L1729-L1738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1729-L1738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L1729-L1738) · [Before (L969-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L969-L971)

```diff
-     function Jx(xx, Ex) {
-       for (let Hx of xx.Ph)
-         if (Hx.to > Ex) throw new RangeError("Selection points outside of document")
+     function VT() {
+       const [TT, wT] = (0, dT.useState)(YT > 0);
+       return (0, dT.useEffect)((() => {
+         const TT = () => {
+           wT(YT > 0)
+         };
+         return TT(), GT.add(TT), () => {
+           GT.delete(TT)
+         }
+       }), []), TT
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L973-L997` → after: `L1740-L1751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1740-L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L1740-L1751) · [Before (L973-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L973-L997)

```diff
-     let ex = 0;
-     class mx {
-       constructor(xx, Ex, Hx, Kx, rx) {
-         this.combine = xx, this.compareInput = Ex, this.compare = Hx, this.isStatic = Kx, this.id = ex++, this.default = xx([]), this.extensions = "function" == typeof rx ? rx(this) : rx
-       }
-       get reader() {
-         return this
-       }
-       static define() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         return new mx(xx.combine || (xx => xx), xx.compareInput || ((xx, Ex) => xx === Ex), xx.compare || (xx.combine ? (xx, Ex) => xx === Ex : Lx), !!xx.static, xx.enables)
-       }
-       of(xx) {
-         return new Ox([], this, 0, xx)
-       }
-       compute(xx, Ex) {
- ... (9 more removed lines; see GitHub link above)
+     async function hT(TT) {
+       oT(YT + 1);
+       try {
+         const wT = {
+             achKeys: [...TT]
+           },
+           NT = await yT.e.makeSocialApiRequest("/social/set-achievement-showcase", await rT.userContextManager.getCurrentUserContext(), wT, {
+             retries: 0
+           });
+         return (0, xT.e)(), NT.achShowcase
+       } finally {
+         oT(YT - 1)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1002-L1008` → after: `L1763-L1764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1763-L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L1763-L1764) · [Before (L1002-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L1002-L1008)

```diff
-       return xx == Ex || xx.length == Ex.length && xx.every(((xx, Hx) => xx === Ex[Hx]))
-     }
-     class Ox {
-       constructor(xx, Ex, Hx, Kx) {
-         this.dependencies = xx, this.facet = Ex, this.type = Hx, this.value = Kx, this.id = ex++
-       }
-       dynamicSlot(xx) {
+       let NT = 0;
+       for (const rT in TT.unlocks) {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1010-L1036` → after: `L1766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L1766) · [Before (L1010-L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L1010-L1036)

```diff
-         let Hx = this.value,
-           Kx = this.facet.compareInput,
-           rx = this.id,
-           vx = xx[rx] >> 1,
-           Bx = 2 == this.type,
-           ox = !1,
-           fx = !1,
-           cx = [];
-         for (let Tx of this.dependencies) "doc" == Tx ? ox = !0 : "selection" == Tx ? fx = !0 : 0 == (1 & (null !== (Ex = xx[Tx.id]) && void 0 !== Ex ? Ex : 1)) && cx.push(xx[Tx.id]);
-         return {
-           create: xx => (xx.values[vx] = Hx(xx), 1),
-           update(xx, Ex) {
-             if (ox && Ex.docChanged || fx && (Ex.docChanged || Ex.selection) || ix(xx, cx)) {
-               let Ex = Hx(xx);
-               if (Bx ? !Wx(Ex, xx.values[vx], Kx) : !Kx(Ex, xx.values[vx])) return xx.values[vx] = Ex, 1
-             }
- ... (11 more removed lines; see GitHub link above)
+         (null === (yT = (0, dT.l)(rT)) || void 0 === yT ? void 0 : yT.scope) === wT && NT++
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1136-L1232` → after: `L1772-L1793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1772-L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L1772-L1793) · [Before (L1136-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L1136-L1232)

```diff
-       return Ex => new vE(Ex, xx)
-     }
-     const rE = {
-       highest: KE(0),
-       high: KE(HE),
-       default: KE(EE),
-       low: KE(xE),
-       lowest: KE(sx)
-     };
-     class vE {
-       constructor(xx, Ex) {
-         this.inner = xx, this.prec = Ex
-       }
-     }
-     class BE {
-       of(xx) {
- ... (81 more removed lines; see GitHub link above)
+       const {
+         creatorSet: wT
+       } = TT, NT = [];
+       if (wT) {
+         const {
+           scope: rT,
+           name: xT
+         } = wT.game, YT = wT.achievements.map((wT => {
+           const NT = (0, dT.f)(rT, wT.id),
+             yT = Object.hasOwn(TT.unlocks, NT) ? TT.unlocks[NT] : null,
+             xT = Object.hasOwn(TT.counters, NT) ? TT.counters[NT] : 0;
+           return {
+             key: NT,
+             scope: rT,
+             id: wT.id,
+             title: wT.title,
+ ... (6 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1234-L1236` → after: `L1795-L1803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1795-L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L1795-L1803) · [Before (L1234-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L1234-L1236)

```diff
-         }
-         let Tx = fx.map((xx => xx(Bx)));
-         return new fE(xx, vx, Tx, Bx, ox, rx)
+         }));
+         NT.push({
+           scope: rT,
+           name: xT,
+           current: !0,
+           unlocked: yT(TT, rT),
+           total: YT.length,
+           achievements: [...YT.filter((TT => null !== TT.unlockedAt)), ...YT.filter((TT => null === TT.unlockedAt))]
+         })
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1238-L1267` → after: `L1805-L1811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1805-L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L1805-L1811) · [Before (L1238-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L1238-L1267)

```diff
-     }
- 
-     function cE(xx, Ex) {
-       if (1 & Ex) return 2;
-       let Hx = Ex >> 1,
-         Kx = xx.status[Hx];
-       if (4 == Kx) throw new Error("Cyclic dependency between fields and/or facets");
-       if (2 & Kx) return Kx;
-       xx.status[Hx] = 4;
-       let rx = xx.computeSlot(xx, xx.config.dynamicSlots[Hx]);
-       return xx.status[Hx] = 2 | rx
-     }
- 
-     function TE(xx, Ex) {
-       return 1 & Ex ? xx.config.staticValues[Ex >> 1] : xx.values[Ex >> 1]
-     }
- ... (14 more removed lines; see GitHub link above)
+       for (const dT of TT.creatorGames) dT.scope !== (null === wT || void 0 === wT ? void 0 : wT.game.scope) && NT.push({
+         scope: dT.scope,
+         name: dT.name,
+         current: !1,
+         unlocked: yT(TT, dT.scope),
+         total: null,
+         achievements: []
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1269-L1344` → after: `L1813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L1813) · [Before (L1269-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L1269-L1344)

```diff
-     class dE {
-       constructor(xx, Ex) {
-         this.type = xx, this.value = Ex
-       }
-       static define() {
-         return new GE
-       }
-     }
-     class GE {
-       of(xx) {
-         return new dE(this, xx)
-       }
-     }
-     class uE {
-       constructor(xx) {
-         this.map = xx
- ... (60 more removed lines; see GitHub link above)
+       return NT
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1348-L1442` → after: `L1817-L1835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1817-L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L1817-L1835) · [Before (L1348-L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L1348-L1442)

```diff
-       let Hx = [];
-       for (let Kx = 0, rx = 0;;) {
-         let vx, Bx;
-         if (Kx < xx.length && (rx == Ex.length || Ex[rx] >= xx[Kx])) vx = xx[Kx++], Bx = xx[Kx++];
-         else {
-           if (!(rx < Ex.length)) return Hx;
-           vx = Ex[rx++], Bx = Ex[rx++]
-         }!Hx.length || Hx[Hx.length - 1] < vx ? Hx.push(vx, Bx) : Hx[Hx.length - 1] < Bx && (Hx[Hx.length - 1] = Bx)
-       }
-     }
- 
-     function AE(xx, Ex, Hx) {
-       var Kx;
-       let rx, vx, Bx;
-       return Hx ? (rx = Ex.changes, vx = qx.empty(Ex.changes.length), Bx = xx.changes.compose(Ex.changes)) : (rx = Ex.changes.map(xx.changes), vx = xx.changes.mapDesc(Ex.changes, !0), Bx = xx.changes.compose(rx)), {
-         changes: Bx,
- ... (79 more removed lines; see GitHub link above)
+       const NT = (0, dT.l)(wT);
+       if (!NT || !(0, dT.h)(NT.scope)) return null;
+       const [yT] = rT(TT), xT = null !== yT && void 0 !== yT && yT.current && yT.scope === NT.scope ? yT.achievements.find((TT => TT.key === wT)) : void 0;
+       return xT ? {
+         ...xT,
+         gameName: yT.name
+       } : null
+     }
+   },
+   42321: (TT, wT, NT) => {
+     NT.d(wT, {
+       e: () => VT,
+       g: () => GT
+     });
+     var dT = NT(78),
+       yT = NT(1876),
+ ... (3 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1444-L1544` → after: `L1837-L1863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1837-L1863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L1837-L1863) · [Before (L1444-L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L1444-L1544)

```diff
-     function qE(xx) {
-       return Ex => {
-         if (!/\S/.test(Ex)) return DE.Space;
-         if (function(xx) {
-             if (XE) return XE.test(xx);
-             for (let Ex = 0; Ex < xx.length; Ex++) {
-               let Hx = xx[Ex];
-               if (/\w/.test(Hx) || Hx > "\x80" && (Hx.toUpperCase() != Hx.toLowerCase() || FE.test(Hx))) return !0
-             }
-             return !1
-           }(Ex)) return DE.Word;
-         for (let Hx = 0; Hx < xx.length; Hx++)
-           if (Ex.indexOf(xx[Hx]) > -1) return DE.Word;
-         return DE.Other
-       }
-     }
- ... (85 more removed lines; see GitHub link above)
+     function GT() {
+       const {
+         userContext: TT,
+         isUserContextUpdating: wT
+       } = (0, rT.b)(), [NT, GT] = (0, dT.useState)(null);
+       return (0, dT.useEffect)((() => {
+         if (wT) return;
+         let NT = !0;
+         return GT(null),
+           function(TT, wT) {
+             var NT;
+             if ((null === (NT = YT) || void 0 === NT ? void 0 : NT.userContext) === TT && wT - YT.requestedAtMs < xT) return YT.response;
+             const dT = yT.e.makeSocialApiRequest("/social/get-friends-achievements", TT, {}),
+               rT = {
+                 userContext: TT,
+                 response: dT,
+ ... (11 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1546-L1621` → after: `L1865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L1865) · [Before (L1546-L1621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L1546-L1621)

```diff
-         return Ex
-       }
-       static fromJSON(xx) {
-         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-           Hx = arguments.length > 2 ? arguments[2] : void 0;
-         if (!xx || "string" != typeof xx.doc) throw new RangeError("Invalid JSON representation for EditorState");
-         let Kx = [];
-         if (Hx)
-           for (let rx in Hx)
-             if (Object.prototype.hasOwnProperty.call(xx, rx)) {
-               let Ex = Hx[rx],
-                 vx = xx[rx];
-               Kx.push(Ex.init((xx => Ex.spec.fromJSON(vx, xx))))
-             } return gE.create({
-           doc: xx.doc,
-           selection: Mx.fromJSON(xx.selection),
- ... (60 more removed lines; see GitHub link above)
+       }), [wT, TT]), NT
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1625-L1671` → after: `L1870-L1895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1870-L1895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L1870-L1895) · [Before (L1625-L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L1625-L1671)

```diff
-       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
-         Kx = {};
-       for (let rx of xx)
-         for (let xx of Object.keys(rx)) {
-           let Ex = rx[xx],
-             vx = Kx[xx];
-           if (void 0 === vx) Kx[xx] = Ex;
-           else if (vx === Ex || void 0 === Ex);
-           else {
-             if (!Object.hasOwnProperty.call(Hx, xx)) throw new Error("Config merge conflict for field " + xx);
-             Kx[xx] = Hx[xx](vx, Ex)
-           }
-         }
-       for (let rx in Ex) void 0 === Kx[rx] && (Kx[rx] = Ex[rx]);
-       return Kx
-     }
- ... (31 more removed lines; see GitHub link above)
+       if (oT) return oT(wT);
+       const NT = {
+         achKey: wT
+       };
+       return yT.e.makeSocialApiRequest("/social/get-achievement-friends", TT, NT).then((TT => TT.achFriends))
+     }
+   },
+   42364: (TT, wT, NT) => {
+     NT.d(wT, {
+       b: () => oT,
+       f: () => VT,
+       h: () => hT
+     });
+     var dT = NT(78),
+       yT = NT(40043),
+       rT = NT(42263),
+ ... (10 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1674-L1999` → after: `L1898-L1927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1898-L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L1898-L1927) · [Before (L1674-L1999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L1674-L1999)

```diff
-       return xx.from - Ex.from || xx.value.startSide - Ex.value.startSide
-     }
-     class kE {
-       constructor(xx, Ex, Hx, Kx) {
-         this.from = xx, this.to = Ex, this.value = Hx, this.pHx = Kx
-       }
-       get length() {
-         return this.to[this.to.length - 1]
-       }
-       findIndex(xx, Ex, Hx) {
-         let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           rx = Hx ? this.to : this.from;
-         for (let vx = Kx, Bx = rx.length;;) {
-           if (vx == Bx) return vx;
-           let Kx = vx + Bx >> 1,
-             ox = rx[Kx] - xx || (Hx ? this.value[Kx].endSide : this.value[Kx].startSide) - Ex;
- ... (310 more removed lines; see GitHub link above)
+       const [NT, xT] = (0, dT.useState)(null), YT = (0, dT.useRef)(TT);
+       (0, dT.useEffect)((() => {
+         YT.current = TT
+       }), [TT]);
+       const oT = (0, dT.useMemo)((() => {
+         var wT;
+         if (null === TT || void 0 === TT || !TT.achView || !TT.achAll) return null;
+         const dT = (null === NT || void 0 === NT ? void 0 : NT.over) === TT ? NT : null,
+           xT = null === (wT = TT.achOwnClaimable) || void 0 === wT ? void 0 : wT.filter((TT => !(null !== dT && void 0 !== dT && dT.claimed.includes(TT))));
+         let YT;
+         if (xT && TT.achOwnAll) YT = function(TT, wT, NT) {
+           var dT;
+           const yT = {
+             ...wT.achClaims
+           };
+           for (const rT of Object.keys(wT.achUnlocks)) Object.hasOwn(yT, rT) || NT.includes(rT) || (yT[rT] = 0);
+ ... (14 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L2001-L2057` → after: `L1929-L1941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1929-L1941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L1929-L1941) · [Before (L2001-L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L2001-L2057)

```diff
-           let xx = this.heap[0];
-           this.from = xx.from, this.to = xx.to, this.value = xx.value, this.rank = xx.rank, xx.value && xx.next(), OE(this.heap, 0)
-         }
-       }
-     }
- 
-     function OE(xx, Ex) {
-       for (let Hx = xx[Ex];;) {
-         let Kx = 1 + (Ex << 1);
-         if (Kx >= xx.length) break;
-         let rx = xx[Kx];
-         if (Kx + 1 < xx.length && rx.compare(xx[Kx + 1]) >= 0 && (rx = xx[Kx + 1], Kx++), Hx.compare(rx) < 0) break;
-         xx[Kx] = Hx, xx[Ex] = rx, Ex = Kx
-       }
-     }
-     class WE {
- ... (41 more removed lines; see GitHub link above)
+           const wT = (0, GT.b)(TT.achView, TT.achAll, TT.achReleasedScopes);
+           YT = xT ? function(TT, wT) {
+             const NT = {
+               ...TT.claims
+             };
+             for (const yT of wT) delete NT[yT];
+             const dT = wT.filter((TT => yT.f.isClaimableIn(TT, [])));
+             return {
+               ...TT,
+               hasRecord: TT.xp > 0 || Object.keys(TT.unlocks).length > 0,
+               claims: NT,
+               unclaimed: wT,
+               claimable: dT
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L2059-L2072` → after: `L1943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L1943) · [Before (L2059-L2072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L2059-L2072)

```diff
-             if (this.cursor.from > xx) {
-               this.to = this.cursor.from, this.endSide = this.cursor.startSide;
-               break
-             } {
-               let xx = this.cursor.value;
-               if (xx.point) {
-                 if (!(Ex && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
-                   this.point = xx, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = xx.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
-                   break
-                 }
-                 this.cursor.next()
-               } else this.addActive(Hx), this.cursor.next()
-             }
-           }
+           }(wT, xT) : wT
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L2074-L2076` → after: `L1945-L1986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1945-L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L1945-L1986) · [Before (L2074-L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L2074-L2076)

```diff
-         if (Hx) {
-           this.openStart = 0;
-           for (let Ex = Hx.length - 1; Ex >= 0 && Hx[Ex] < xx; Ex--) this.openStart++
+         return null !== dT && void 0 !== dT && dT.showcase ? {
+           ...YT,
+           showcase: dT.showcase
+         } : YT
+       }), [TT, NT]);
+       if (!wT) return {
+         snapshot: oT,
+         saveShowcase: null,
+         claims: null
+       };
+       const VT = TT => {
+           const wT = YT.current;
+           wT && xT((NT => TT((null === NT || void 0 === NT ? void 0 : NT.over) === wT ? NT : {
+             over: wT,
+             showcase: null,
+             claimed: []
+ ... (26 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/329.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/329.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe)

#### 1. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L4-L24` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/329.js#L4-L6) · [Before (L4-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/329.js#L4-L24)

```diff
-   53509: xx => {
-     function Ex(xx) {
-       var Ex = new Error("Cannot find module '" + xx + "'");
-       throw Ex.code = "MODULE_NOT_FOUND", Ex
-     }
-     Ex.keys = () => [], Ex.resolve = Ex, Ex.id = 53509, xx.exports = Ex
-   },
-   53575: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => Kx,
-       f: () => rx
-     });
-     const Kx = "Sends one question to the AI",
-       rx = {
-         title: Kx,
-         "data-asks-ai": !0
- ... (5 more removed lines; see GitHub link above)
+   42373: (TT, wT, NT) => {
+     NT.r(wT), NT.d(wT, {
+       BloxdInformation: () => WT
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L26-L4081` → after: `L8-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L8-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/329.js#L8-L81) · [Before (L26-L4081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/329.js#L26-L4081)

```diff
-     const Kx = String.raw`
- 	/** The ID of the player running the code.
- 	 *
- 	 * Lobby code usually has nobody running it, so this is null.
- 	 */
- 	declare const myId: string | null
- 	/** The position of the code block or press to code board */
- 	declare const thisPos: [number, number, number]
- 	/** The owner of the current custom lobby */
- 	declare const lobbyOwnerId: string | null
- 
- 	interface Console {
- 		/** Log a message to chat. */
- 		log(message: any): void
- 	}
- 	declare const console: Console
- ... (4040 more removed lines; see GitHub link above)
+     var dT = NT(1414),
+       yT = NT(78),
+       rT = NT(120),
+       xT = NT(1828),
+       YT = NT(792),
+       GT = NT(1763),
+       oT = NT(1513);
+     const VT = (0, yT.lazy)((() => Promise.all([NT.e(163), NT.e(695)]).then((() => NT(8944))))),
+       hT = (0, yT.lazy)((() => NT.e(166).then((() => NT(8963)))));
+ 
+     function mT() {
+       return (0, oT.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, oT.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: "Security Exploit Bounty Program"
+ ... (58 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L4083-L4337` → after: `L83-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L83-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/329.js#L83-L151) · [Before (L4083-L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/329.js#L4083-L4337)

```diff
- type ClientOptions = {
- 		canChange: boolean
- 		/** How far, in blocks from the eye, the player can break, place and use blocks. 0 to 20. */
- 		blockReach: number
- 		ezBridging: boolean
- 		/** How long an ez bridging block grows before it is solid. 0 places it instantly. Null uses 900ms, or instant in creative. */
- 		ezBridgingGrowMs: number
- 		ezTowering: boolean
- 		/** How long an ez towering block grows before it is solid. 0 places it instantly. Null uses 900ms, or instant in creative. */
- 		ezToweringGrowMs: number
- 		speedMultiplier: number
- 		crouchingSpeed: number
- 		/** you should probably use speed multiplier - this doesn't make much sense on phone */
- 		walkingSpeed: number
- 		/** you should probably use speed multiplier - this doesn't make much sense on phone */
- 		runningSpeed: number
- ... (239 more removed lines; see GitHub link above)
+     function WT() {
+       const {
+         t: TT
+       } = (0, dT.G)(), [wT, NT] = (0, yT.useState)("partnersAndCredits"), WT = {
+         partnersAndCredits: {
+           title: rT.featureFlags.usePartnerLinks ? TT("homePage:partnersAndCredits") : TT("homePage:credits"),
+           content: (0, oT.jsxs)(oT.Fragment, {
+             children: [(0, oT.jsx)("div", {
+               className: "BloxdInformationHeader FullyFancyText",
+               children: rT.featureFlags.usePartnerLinks ? TT("homePage:partnersAndCredits") : TT("homePage:credits")
+             }), rT.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
+           })
+         },
+         bloxdIngameRules: {
+           title: TT("homePage:bloxdIngameRules"),
+           content: (0, oT.jsxs)(oT.Fragment, {
+ ... (53 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L4339-L4348` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/329.js#L153) · [Before (L4339-L4348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/329.js#L4339-L4348)

```diff
-     Ex.keys = () => [], Ex.resolve = Ex, Ex.id = 53561, xx.exports = Ex
-   },
-   53504: () => {},
-   53548: () => {},
-   53534: () => {},
-   53569: () => {},
-   53545: () => {},
-   53541: () => {},
-   53525: () => {},
-   53556: () => {}
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/330.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/330.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/330.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/330.js#L4-L6)

```diff
-   53494: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => Kx
+   42379: (TT, wT, NT) => {
+     NT.r(wT), NT.d(wT, {
+       blankPhotoCode: () => GT,
+       reportBlankPhoto: () => oT
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L8-L7378` → after: `L9-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L9-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/330.js#L9-L25) · [Before (L8-L7378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/330.js#L8-L7378)

```diff
-     const Kx = String.raw`interface Map<K, V> {
-     clear(): void;
-     /**
-      * @returns true if an element in the Map existed and has been removed, or false if the element does not exist.
-      */
-     delete(key: K): boolean;
-     /**
-      * Executes a provided function once per each key/value pair in the Map, in insertion order.
-      */
-     forEach(callbackfn: (value: V, key: K, map: Map<K, V>) => void, thisArg?: any): void;
-     /**
-      * Returns a specified element from the Map object. If the value that is associated to the provided key is an object, then you will get a reference to that object and any change made to that object will effectively modify it inside the Map.
-      * @returns Returns the element associated with the specified key. If no element is associated with the specified key, undefined is returned.
-      */
-     get(key: K): V | undefined;
-     /**
- ... (7355 more removed lines; see GitHub link above)
+     var dT = NT(2279),
+       yT = NT(1553),
+       rT = NT(120),
+       xT = NT(949),
+       YT = NT(6385);
+ 
+     function GT(TT, wT, NT, dT, yT) {
+       return `${TT}-${wT}-${null===NT?"noloss":NT>=dT?"loss_photo":`loss_${(0,YT.j)(dT-NT)}`}-${yT}`
+     }
+ 
+     function oT(TT, wT, NT, YT) {
+       var oT, VT;
+       const hT = (0, rT.getOperatingSystem)(),
+         mT = "ios" === hT ? `ios_${(0,xT.b)()}` : hT,
+         WT = GT(null !== (oT = null === (VT = (0, yT.$)().gameRender()) || void 0 === VT ? void 0 : VT.renderer) && void 0 !== oT ? oT : "unknown", mT, YT, NT, wT);
+       (0, dT.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${TT} times on ${(0,rT.getBrowserName)()}, then ${wT}`), WT)
+ ... (1 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/331.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/331.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824)

#### 1. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L4` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/331.js#L4-L15) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/331.js#L4)

```diff
-   53501: (xx, Ex, Hx) => {
+   42390: (TT, wT, NT) => {
+     NT.r(wT), NT.d(wT, {
+       LobbyManageView: () => Mw
+     });
+     var dT = NT(78),
+       yT = NT(1860),
+       rT = NT(40763),
+       xT = NT(4097),
+       YT = NT(4100),
+       GT = NT(4081),
+       oT = NT(40305);
+ 
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L6-L12` → after: `L17-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L17-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/331.js#L17-L52) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/331.js#L6-L12)

```diff
-       return Kx = Object.assign ? Object.assign.bind() : function(xx) {
-         for (var Ex = 1; Ex < arguments.length; Ex++) {
-           var Hx = arguments[Ex];
-           for (var Kx in Hx)({}).hasOwnProperty.call(Hx, Kx) && (xx[Kx] = Hx[Kx])
-         }
-         return xx
-       }, Kx.apply(null, arguments)
+       const [TT, wT] = (0, dT.useState)(new Map);
+       return {
+         get: wT => TT.get(wT),
+         hold: (0, dT.useCallback)(((TT, NT, dT) => {
+           wT((wT => new Map(wT).set(TT, NT))), dT.then((() => {
+             wT((wT => {
+               const NT = new Map(wT);
+               return NT.delete(TT), NT
+             }))
+           }))
+         }), [])
+       }
+     }
+     var hT = NT(1318),
+       mT = NT.n(hT),
+       WT = NT(1414),
+ ... (20 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L36-L48` → after: `L56-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L56-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/331.js#L56-L245) · [Before (L36-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/331.js#L36-L48)

```diff
-       void 0 === rx && (rx = {});
-       var Bx = Kx({}, Tx(Hx), rx),
-         ox = function(xx, Ex, Hx, rx, vx) {
-           var Bx = [].concat(Ex),
-             ox = Px(xx, Hx, rx),
-             fx = ox.compilerHost,
-             cx = ox.updateFile,
-             Tx = ox.deleteFile,
-             px = new Map,
-             hx = 0,
-             Zx = Kx({}, fx, {
-               getProjectVersion: function() {
-                 return hx.toString()
+       return yT - dT < 6e4 ? TT(`${NT}JustNow`) : TT(NT, {
+         time: (0, lT.hb)((0, WT.o)(wT, NT), dT, yT)
+       })
+     }
+     var eT = NT(2445),
+       LT = NT(2139),
+       ET = NT(1513);
+ 
+     function iT(TT) {
+       let {
+         status: wT
+       } = TT;
+       return (0, ET.jsx)("span", {
+         className: mT()("LobbyManageStatus", {
+           LobbyManageStatusRefused: !wT.ok
+         }),
+ ... (174 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L50-L51` → after: `L247-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L247-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/331.js#L247-L251) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/331.js#L50-L51)

```diff
-               getCompilationSettings: function() {
-                 return Hx
+               onClick: () => {
+                 DT(null), CT({
+                   type: "ban",
+                   name: xT
+                 }, eT)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L53-L54` → after: `L253-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L253-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/331.js#L253-L263) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/331.js#L53-L54)

```diff
-               getCustomTransformers: function() {
-                 return vx
+               children: [(0, ET.jsx)(BT.d, {
+                 name: "gavel"
+               }), (0, ET.jsx)("span", {
+                 className: "LobbyManageButtonLabel",
+                 children: RT("lobbyManageEntry:ban")
+               })]
+             }), "role" === AT.kind && (0, ET.jsx)(MT.f, {
+               className: "LobbyManageIconButton SmallTextLight",
+               analyticsClick: {
+                 id: "lobby_manage.set_role",
+                 value: AT.role
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L56-L57` → after: `L265-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L265-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/331.js#L265-L266) · [Before (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/331.js#L56-L57)

```diff
-               getScriptFileNames: function() {
-                 return Bx.slice()
+               onClick: () => {
+                 DT(null), ZT(AT.role)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L59-L61` → after: `L268-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L268-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/331.js#L268-L274) · [Before (L59-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/331.js#L59-L61)

```diff
-               getScriptSnapshot: function(Ex) {
-                 var Hx = xx.readFile(Ex);
-                 if (Hx && "string" === typeof Hx) return rx.ScriptSnapshot.fromString(Hx)
+               children: RT("lobbyManage:makeRole", {
+                 role: sT(AT.role)
+               })
+             }), (0, ET.jsx)(MT.j, {
+               className: "LobbyManageIconButton SmallTextLight",
+               onClick: () => {
+                 DT(null)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L63-L64` → after: `L276-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L276-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/331.js#L276-L433) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/331.js#L63-L64)

```diff
-               getScriptVersion: function(xx) {
-                 return px.get(xx) || "0"
+               children: RT("general:cancel")
+             })]
+           }), null === AT && (0, ET.jsxs)(ET.Fragment, {
+             children: [(0, ET.jsxs)("div", {
+               className: "LobbyManageChoices",
+               children: [LT.gamemode && null !== pT && (0, ET.jsx)(UT.c, {
+                 options: (null !== (NT = lT.gamemodes) && void 0 !== NT ? NT : []).map((TT => ({
+                   value: TT.value,
+                   label: bT(RT, TT.label, mT)
+                 }))),
+                 value: null !== (rT = qT.get("gamemode")) && void 0 !== rT ? rT : pT.gamemode,
+                 disabled: KT,
+                 revealOnOpen: !0,
+                 onChange: TT => {
+                   (0, yT.reportAnalyticsClick)({
+                     id: "lobby_manage.set_gamemode",
+ ... (142 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L66` → after: `L435-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L435-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/331.js#L435-L489) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/331.js#L66)

```diff
-               writeFile: xx.writeFile
+               children: [(0, ET.jsx)(BT.d, {
+                 name: "person-falling-burst"
+               }), " ", oT("lobbyManage:kickAll")]
+             })]
+           }), kT && UT >= uT.p && (0, ET.jsxs)("div", {
+             className: "LobbyManageConfirm",
+             children: [(0, ET.jsx)("span", {
+               className: "LobbyManageConfirmText",
+               children: oT("lobbyManage:kickAllConfirm", {
+                 count: UT
+               })
+             }), (0, ET.jsxs)("div", {
+               className: "LobbyManageButtons",
+               children: [(0, ET.jsx)(MT.Q, {
+                 className: "LobbyManageIconButton SmallTextLight",
+                 analyticsClick: {
+ ... (39 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L68-L110` → after: `L491-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L491-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/331.js#L491-L743) · [Before (L68-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/331.js#L68-L110)

```diff
-             jx = {
-               languageServiceHost: Zx,
-               updateFile: function(xx) {
-                 hx++, px.set(xx.fileName, hx.toString()), Bx.includes(xx.fileName) || Bx.push(xx.fileName), cx(xx)
-               },
-               deleteFile: function(xx) {
-                 hx++, px.set(xx.fileName, hx.toString());
-                 var Ex = Bx.indexOf(xx.fileName); - 1 !== Ex && Bx.splice(Ex, 1), Tx(xx)
-               }
-             };
-           return jx
-         }(xx, Ex, Bx, Hx, vx),
-         fx = ox.languageServiceHost,
-         cx = ox.updateFile,
-         px = ox.deleteFile,
-         hx = Hx.createLanguageService(fx),
- ... (27 more removed lines; see GitHub link above)
+             reveal: null !== (yT = null === YT || void 0 === YT ? void 0 : YT.name) && void 0 !== yT ? yT : null,
+             renderRow: bT("away")
+           })]
+         }), fT.banned.length > 0 && (0, ET.jsxs)(zT.e, {
+           className: "LobbyManageBox",
+           children: [(0, ET.jsx)(RT.e, {
+             label: oT("lobbyManage:banned"),
+             meta: fT.banned.length
+           }), (0, ET.jsx)(cT, {
+             names: fT.banned,
+             cap: 5,
+             filterFrom: 20,
+             moreLabel: oT("lobbyManage:allCount", {
+               count: fT.banned.length
+             }),
+             reveal: null !== (rT = null === YT || void 0 === YT ? void 0 : YT.name) && void 0 !== rT ? rT : null,
+ ... (237 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L112-L114` → after: `L745-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L745-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/331.js#L745-L746) · [Before (L112-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/331.js#L112-L114)

```diff
-         deleteFile: function(xx) {
-           var Ex = hx.getProgram().getSourceFile(xx);
-           Ex && px(Ex)
+         onBlur: TT => {
+           oT(TT.currentTarget)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L116` → after: `L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/331.js#L748) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/331.js#L116)

```diff
-       }
+       })
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L120` → after: `L752-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L752-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/331.js#L752-L766) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/331.js#L120)

```diff
-       throw new Error("Method '" + xx + "' is not implemented.")
+       let {
+         manage: wT
+       } = TT;
+       const {
+         lobbyName: NT,
+         shownLobbyName: dT
+       } = (0, DT.m)("connectedGame");
+       return wT.state.you.canSetVisibility && null !== NT ? (0, ET.jsx)(dw, {
+         manage: wT,
+         lobbyName: NT,
+         worldCode: null !== dT && void 0 !== dT ? dT : NT
+       }, NT) : (0, ET.jsx)(yw, {
+         manage: wT,
+         lobbyName: null !== NT && void 0 !== NT ? NT : ""
+       })
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L123-L129` → after: `L769-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L769-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/331.js#L769-L770) · [Before (L123-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/331.js#L123-L129)

```diff
-     function cx(xx, Ex) {
-       return function() {
-         for (var Hx = arguments.length, Kx = new Array(Hx), rx = 0; rx < Hx; rx++) Kx[rx] = arguments[rx];
-         var vx = Ex.apply(void 0, Kx),
-           ox = "string" === typeof vx ? vx.slice(0, 80) + "..." : vx;
-         return Bx.apply(void 0, ["> " + xx].concat(Kx)), Bx("< " + ox), vx
-       }
+     function Nw(TT) {
+       return TT.map((TT => TT.toLowerCase())).sort().join(",")
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L131-L143` → after: `L772-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L772-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/331.js#L772-L809) · [Before (L131-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/331.js#L131-L143)

```diff
-     var Tx = function(xx) {
-         return Kx({}, xx.getDefaultCompilerOptions(), {
-           jsx: xx.JsxEmit.React,
-           strict: !0,
-           esModuleInterop: !0,
-           module: xx.ModuleKind.ESNext,
-           suppressOutputPathCheck: !0,
-           skipLibCheck: !0,
-           skipDefaultLibCheck: !0
-         }, xx.versionMajorMinor && Number(xx.versionMajorMinor.split(".")[0]) >= 6 ? {
-           ignoreDeprecations: "6.0"
-         } : {
-           moduleResolution: xx.ModuleResolutionKind.NodeJs
+ 
+     function dw(TT) {
+       var wT;
+       let {
+         manage: NT,
+         lobbyName: rT,
+         worldCode: xT
+       } = TT;
+       const {
+         t: YT
+       } = (0, WT.G)(), {
+         settings: GT,
+         loading: oT,
+         change: VT,
+         retry: hT,
+         refresh: mT
+ ... (22 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L145-L147` → after: `L811-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L811-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/331.js#L811-L1109) · [Before (L145-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/331.js#L145-L147)

```diff
-       },
-       px = function(xx) {
-         return xx.replace("/", "/lib.").toLowerCase()
+       }, XT = async TT => {
+         if (null === GT || TT === GT.visibility) return;
+         (0, yT.reportAnalyticsClick)({
+           id: "lobby_manage.set_mode",
+           value: TT
+         });
+         const wT = "whitelist" === TT ? (0, OT.d)((0, OT.f)(BT.friends, rT, ST.here.map((TT => TT.name))), CT.g.getRecentlyInvited(rT), GT.whitelist) : [],
+           NT = await fT({
+             setVisibility: TT
+           }, (wT => ({
+             ...wT,
+             visibility: TT
+           })));
+         kT("mode", NT), null === NT || "error" in NT || await (async TT => {
+           for (const wT of (0, OT.k)(TT, aT.E))
+             if (!await VT({
+ ... (283 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L151-L154` → after: `L1181-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1181-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/331.js#L1181-L1280) · [Before (L151-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/331.js#L151-L154)

```diff
-       return {
-         args: [],
-         createDirectory: function() {
-           return fx("createDirectory")
+       return TT.flatMap((TT => {
+         let {
+           items: wT
+         } = TT;
+         return wT.flatMap((TT => {
+           let {
+             rule: wT,
+             children: NT
+           } = TT;
+           return [wT, ...NT]
+         }))
+       }))
+     }
+ 
+     function Ww(TT) {
+       let {
+ ... (84 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L156-L162` → after: `L1282-L1284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1282-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/331.js#L1282-L1284) · [Before (L156-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/331.js#L156-L162)

```diff
-         directoryExists: cx("directoryExists", (function(Ex) {
-           return Array.from(xx.keys()).some((function(xx) {
-             return xx.startsWith(Ex)
-           }))
-         })),
-         exit: function() {
-           return fx("exit")
+         joining: {
+           icon: "door-open",
+           title: "lobbyManage:joining"
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L164-L168` → after: `L1286-L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1286-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/331.js#L1286-L1288) · [Before (L164-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/331.js#L164-L168)

```diff
-         fileExists: cx("fileExists", (function(Ex) {
-           return xx.has(Ex) || xx.has(px(Ex))
-         })),
-         getCurrentDirectory: function() {
-           return "/"
+         rules: {
+           icon: "list",
+           title: "lobbyManage:rules"
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L170-L171` → after: `L1290-L1364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1290-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/331.js#L1290-L1364) · [Before (L170-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/331.js#L170-L171)

```diff
-         getDirectories: function() {
-           return []
+         leaderboard: {
+           icon: "trophy",
+           title: "lobbyManage:leaderboard"
+         }
+       },
+       Fw = 5,
+       Rw = (0, dT.memo)((function(TT) {
+         let {
+           page: wT,
+           manage: NT,
+           leaderboard: yT,
+           focusRequest: rT,
+           onFocused: xT,
+           ruleRowsShown: YT
+         } = TT;
+         return "leaderboard" === wT ? (0, ET.jsx)(dT.Suspense, {
+ ... (59 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L173-L174` → after: `L1366-L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1366-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/331.js#L1366-L1368) · [Before (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/331.js#L173-L174)

```diff
-         getExecutingFilePath: function() {
-           return fx("getExecutingFilePath")
+         PT = () => {
+           var TT, wT;
+           GT.current.style.scrollPaddingTop = `${null!==(TT=null===(wT=VT.current)||void 0===wT?void 0:wT.offsetHeight)&&void 0!==TT?TT:0}px`
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L176-L184` → after: `L1370-L1381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1370-L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/331.js#L1370-L1381) · [Before (L176-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/331.js#L176-L184)

```diff
-         readDirectory: cx("readDirectory", (function(Ex) {
-           return "/" === Ex ? Array.from(xx.keys()) : []
-         })),
-         readFile: cx("readFile", (function(Ex) {
-           var Hx;
-           return null != (Hx = xx.get(Ex)) ? Hx : xx.get(px(Ex))
-         })),
-         resolvePath: function(xx) {
-           return xx
+         qT = TT => {
+           const wT = GT.current,
+             NT = hT.current.get(TT);
+           if (void 0 === NT) return;
+           const dT = document.activeElement,
+             yT = KT.current,
+             rT = null === yT ? null : NT.querySelector(`[data-lobby-manage-row="${CSS.escape(yT.name)}"]`);
+           PT(), dT instanceof HTMLElement && null !== rT && void 0 !== rT && rT.contains(dT) ? dT.scrollIntoView({
+             block: "center"
+           }) : null === NT.previousElementSibling ? wT.scrollTop = 0 : NT.scrollIntoView({
+             block: "start"
+           }), MT.current = wT.scrollTop
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L186-L189` → after: `L1383-L1387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1383-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/331.js#L1383-L1387) · [Before (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/331.js#L186-L189)

```diff
-         newLine: "\n",
-         useCaseSensitiveFileNames: !0,
-         write: function() {
-           return fx("write")
+         zT = TT => {
+           (0, yT.reportAnalyticsClick)({
+             id: "lobby_manage.page",
+             value: TT
+           }), jT(TT), qT(TT)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L191-L192` → after: `L1389-L1398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1389-L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/331.js#L1389-L1398) · [Before (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/331.js#L191-L192)

```diff
-         writeFile: function(Ex, Hx) {
-           xx.set(Ex, Hx)
+         sT = () => {
+           var TT, wT;
+           const NT = GT.current,
+             dT = NT.getBoundingClientRect().top + (null !== (TT = null === (wT = VT.current) || void 0 === wT ? void 0 : wT.offsetHeight) && void 0 !== TT ? TT : 0),
+             yT = rT.map((TT => {
+               var wT, NT;
+               return (null !== (wT = null === (NT = hT.current.get(TT)) || void 0 === NT ? void 0 : NT.getBoundingClientRect().top) && void 0 !== wT ? wT : 1 / 0) - dT
+             })),
+             xT = !iT && NT.scrollTop + NT.clientHeight >= NT.scrollHeight - 1;
+           fT(rT[(0, YT.f)(yT, xT)])
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L194-L195` → after: `L1400-L1421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1400-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/331.js#L1400-L1421) · [Before (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/331.js#L194-L195)

```diff
-         deleteFile: function(Ex) {
-           xx.delete(Ex)
+         aT = () => {
+           null !== DT.current && (jT(null), sT())
+         };
+       (0, dT.useLayoutEffect)((() => {
+         null !== xT && rT.includes(xT.page) && zT(xT.page)
+       }), [null === xT || void 0 === xT ? void 0 : xT.seq]), (0, dT.useLayoutEffect)((() => {
+         null === DT.current || rT.includes(DT.current) || aT()
+       }));
+       const {
+         onFocused: pT
+       } = TT, nT = (0, dT.useCallback)((TT => {
+         null !== DT.current && qT(DT.current), pT(TT)
+       }), [pT]);
+       (0, dT.useLayoutEffect)((() => {
+         const TT = DT.current;
+         null !== TT && (!iT || rT.indexOf(bT[gT - 1]) < rT.indexOf(TT)) && qT(TT)
+ ... (6 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L197` → after: `L1423-L1493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1423-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/331.js#L1423-L1493) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/331.js#L197)

```diff
-       }
+       }), []), (0, dT.useLayoutEffect)((() => {
+         const TT = VT.current,
+           wT = null === TT || void 0 === TT ? void 0 : TT.querySelector(".SegmentedToggleOptionSelected");
+         wT && (TT.scrollLeft = Math.min(wT.offsetLeft, Math.max(TT.scrollLeft, wT.offsetLeft + wT.offsetWidth - TT.clientWidth)))
+       }), [kT]);
+       return (0, ET.jsxs)("div", {
+         ref: GT,
+         className: "MenuBody LobbyManageBody",
+         onScroll: () => {
+           null === DT.current ? sT() : Math.abs(GT.current.scrollTop - MT.current) > 1 && aT()
+         },
+         onClick: TT => {
+           var wT;
+           null !== (wT = VT.current) && void 0 !== wT && wT.contains(TT.target) || aT()
+         },
+         onFocus: TT => {
+ ... (55 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L200-L228` → after: `L1496-L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1496-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/331.js#L1496-L1499) · [Before (L200-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/331.js#L200-L228)

```diff
-     function Px(xx, Ex, Hx) {
-       var rx = new Map;
-       return {
-         compilerHost: Kx({}, xx, {
-           getCanonicalFileName: function(xx) {
-             return xx
-           },
-           getDefaultLibFileName: function() {
-             return "/" + Hx.getDefaultLibFileName(Ex)
-           },
-           getNewLine: function() {
-             return xx.newLine
-           },
-           getSourceFile: function(Kx, vx) {
-             var Bx, ox;
-             return rx.get(Kx) || (ox = Hx.createSourceFile(Kx, xx.readFile(Kx), null != (Bx = null != vx ? vx : Ex.target) ? Bx : Tx(Hx).target, !1), rx.set(ox.fileName, ox), ox)
- ... (13 more removed lines; see GitHub link above)
+     function Dw(TT) {
+       return void 0 === (null === TT || void 0 === TT ? void 0 : TT.page) ? null : {
+         page: TT.page,
+         seq: TT.seq
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/332.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/332.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782)

#### 1. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L4-L2293` → after: `L4-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L4-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/332.js#L4-L345) · [Before (L4-L2293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/332.js#L4-L2293)

```diff
-   53517: (xx, Ex, Hx) => {
-     var Kx = "/index.js",
-       rx = {};
-     (xx => {
-       var Ex = Object.defineProperty,
-         rx = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (xx, Hx) => {
-           for (var Kx in Hx) Ex(xx, Kx, {
-             get: Hx[Kx],
-             enumerable: !0
-           })
-         }),
-         vx = {};
-       rx(vx, {
-         ANONYMOUS: () => i2,
-         AccessFlags: () => Bv,
-         AssertionLevel: () => GH,
- ... (2274 more removed lines; see GitHub link above)
+   43190: (TT, wT, NT) => {
+     NT.d(wT, {
+       e: () => hT,
+       h: () => dT,
+       k: () => oT,
+       m: () => yT,
+       n: () => xT,
+       q: () => YT,
+       s: () => GT
+     });
+     const dT = 1.001,
+       yT = .501,
+       rT = .025,
+       xT = .75,
+       YT = .375,
+       GT = 1 - (1 - xT) / (1 - YT);
+ ... (326 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L2295-L2299` → after: `L347-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L347-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/332.js#L347-L361) · [Before (L2295-L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/332.js#L2295-L2299)

```diff
- 
-       function jx(xx, Ex) {
-         for (const Hx of xx) {
-           const xx = Ex(Hx);
-           if (void 0 !== xx) return xx
+       cornerAt(TT, wT, NT, dT, yT) {
+         let {
+           rot: rT,
+           half: xT
+         } = yT;
+         const YT = oT[rT],
+           GT = yT => {
+             let [YT, GT] = yT;
+             const oT = this.stairsAt(TT, wT + YT, NT, dT + GT);
+             return null !== oT && oT.rot === rT && oT.half === xT
+           },
+           WT = this.stairsAt(TT, wT + YT[0], NT, dT + YT[1]);
+         if (null !== WT && WT.half === xT) {
+           const TT = oT[WT.rot];
+           if (mT(YT, TT) && !GT([-TT[0], -TT[1]])) return hT(TT, VT(YT)) ? "outerLeft" : "outerRight"
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L2301-L2307` → after: `L363-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L363-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/332.js#L363-L366) · [Before (L2301-L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/332.js#L2301-L2307)

```diff
-       }
- 
-       function Yx(xx, Ex, Hx) {
-         let Kx = Hx;
-         if (xx) {
-           let Hx = 0;
-           for (const rx of xx) Kx = Ex(Kx, rx, Hx), Hx++
+         const BT = this.stairsAt(TT, wT - YT[0], NT, dT - YT[1]);
+         if (null !== BT && BT.half === xT) {
+           const TT = oT[BT.rot];
+           if (mT(YT, TT) && !GT(TT)) return hT(TT, VT(YT)) ? "innerLeft" : "innerRight"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L2309-L2338` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/332.js#L368) · [Before (L2309-L2338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/332.js#L2309-L2338)

```diff
-         return Kx
-       }
- 
-       function Sx(xx, Ex, Hx) {
-         const Kx = [];
-         SK.assertEqual(xx.length, Ex.length);
-         for (let rx = 0; rx < xx.length; rx++) Kx.push(Hx(xx[rx], Ex[rx], rx));
-         return Kx
-       }
- 
-       function dx(xx, Ex) {
-         if (xx.length <= 1) return xx;
-         const Hx = [];
-         for (let Kx = 0, rx = xx.length; Kx < rx; Kx++) 0 !== Kx && Hx.push(Ex), Hx.push(xx[Kx]);
-         return Hx
-       }
- ... (14 more removed lines; see GitHub link above)
+         return null
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L2340-L2368` → after: `L370-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L370-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/332.js#L370-L372) · [Before (L2340-L2368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/332.js#L2340-L2368)

```diff
- 
-       function ax(xx, Ex, Hx) {
-         if (void 0 !== xx)
-           for (let Kx = Hx ?? xx.length - 1; Kx >= 0; Kx--) {
-             const Hx = xx[Kx];
-             if (Ex(Hx, Kx)) return Hx
-           }
-       }
- 
-       function Rx(xx, Ex, Hx) {
-         if (void 0 === xx) return -1;
-         for (let Kx = Hx ?? 0; Kx < xx.length; Kx++)
-           if (Ex(xx[Kx], Kx)) return Kx;
-         return -1
-       }
- 
- ... (13 more removed lines; see GitHub link above)
+     }, new class {
+       constructor() {
+         this.reshapeOffsets = rT, this.rootIds = new Set(yT.l.map((TT => (0, dT.j)(TT))))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L2370-L2374` → after: `L374-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L374-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/332.js#L374-L377) · [Before (L2370-L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/332.js#L2370-L2374)

```diff
- 
-       function bx(xx, Ex, Hx) {
-         for (let Kx = Hx ?? 0; Kx < xx.length; Kx++)
-           if (Ax(Ex, xx.charCodeAt(Kx))) return Kx;
-         return -1
+       handles(TT) {
+         var wT;
+         const NT = null === (wT = dT.i[TT]) || void 0 === wT ? void 0 : wT.meta;
+         return void 0 !== NT && this.rootIds.has(NT.rootId)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L2376-L2383` → after: `L379-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L379-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/332.js#L379-L380) · [Before (L2376-L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/332.js#L2376-L2383)

```diff
- 
-       function Qx(xx, Ex) {
-         let Hx = 0;
-         if (void 0 !== xx)
-           for (let Kx = 0; Kx < xx.length; Kx++) {
-             Ex(xx[Kx], Kx) && Hx++
-           }
-         return Hx
+       affects(TT) {
+         return this.handles(TT)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L2385-L2400` → after: `L382-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/332.js#L382-L383) · [Before (L2385-L2400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/332.js#L2385-L2400)

```diff
- 
-       function nx(xx, Ex) {
-         if (void 0 !== xx) {
-           const Hx = xx.length;
-           let Kx = 0;
-           for (; Kx < Hx && Ex(xx[Kx]);) Kx++;
-           if (Kx < Hx) {
-             const rx = xx.slice(0, Kx);
-             for (Kx++; Kx < Hx;) {
-               const Hx = xx[Kx];
-               Ex(Hx) && rx.push(Hx), Kx++
-             }
-             return rx
-           }
-         }
-         return xx
+       placedBy(TT) {
+         return dT.i[TT].meta.rootName === yT.s ? null : yT.s
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L2402-L2403` → after: `L385-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L385-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/332.js#L385-L390) · [Before (L2402-L2403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/332.js#L2402-L2403)

```diff
- 
-       function wx(xx, Ex) {
+       shape(TT, wT, NT, rT, xT) {
+         const {
+           rootId: YT,
+           rootName: GT,
+           rot: oT
+         } = dT.i[xT].meta;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L2405-L2406` → after: `L392-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L392-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/332.js#L392-L397) · [Before (L2405-L2406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/332.js#L2405-L2406)

```diff
-         for (let Kx = 0; Kx < xx.length; Kx++) Ex(xx[Kx], Kx, xx) && (xx[Hx] = xx[Kx], Hx++);
-         xx.length = Hx
+         return yT.A[oT].forEach(((yT, xT) => {
+           var GT;
+           let [hT, mT, WT] = yT;
+           const BT = null === (GT = dT.i[TT(wT + hT, NT + mT, rT + WT)]) || void 0 === GT ? void 0 : GT.meta;
+           (null === BT || void 0 === BT ? void 0 : BT.rootId) === YT && BT.rot === oT && (VT |= 1 << xT)
+         })), (0, dT.j)((0, yT.i)(GT, oT, VT))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L2408-L2410` → after: `L399-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L399-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/332.js#L399-L401) · [Before (L2408-L2410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/332.js#L2408-L2410)

```diff
- 
-       function Dx(xx) {
-         xx.length = 0
+     }, ...xT.d.map((TT => new YT.b(TT))), new class {
+       constructor() {
+         this.reshapeOffsets = uT
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L2412-L2419` → after: `L403-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L403-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/332.js#L403-L405) · [Before (L2412-L2419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/332.js#L2412-L2419)

```diff
- 
-       function Fx(xx, Ex) {
-         let Hx;
-         if (void 0 !== xx) {
-           Hx = [];
-           for (let Kx = 0; Kx < xx.length; Kx++) Hx.push(Ex(xx[Kx], Kx))
-         }
-         return Hx
+       handles(TT) {
+         const wT = fT(TT);
+         return AT.has(wT) || wT === BT.i
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L2421-L2423` → after: `L407-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L407-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/332.js#L407-L409) · [Before (L2421-L2423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/332.js#L2421-L2423)

```diff
- 
-       function* Xx(xx, Ex) {
-         for (const Hx of xx) yield Ex(Hx)
+       affects(TT) {
+         const wT = fT(TT);
+         return DT.has(wT) || MT.has(wT) || wT === RT || wT === BT.i || void 0 !== BT.c[wT]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L2425-L2435` → after: `L411-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L411-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/332.js#L411-L420) · [Before (L2425-L2435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/332.js#L2425-L2435)

```diff
- 
-       function qx(xx, Ex) {
-         if (void 0 !== xx)
-           for (let Hx = 0; Hx < xx.length; Hx++) {
-             const Kx = xx[Hx],
-               rx = Ex(Kx, Hx);
-             if (Kx !== rx) {
-               const Kx = xx.slice(0, Hx);
-               for (Kx.push(rx), Hx++; Hx < xx.length; Hx++) Kx.push(Ex(xx[Hx], Hx));
-               return Kx
-             }
+       shape(TT, wT, NT, yT, rT, xT) {
+         const {
+           rootName: YT,
+           rot: GT
+         } = dT.i[rT].meta;
+         return YT === BT.i ? xT ? rT : function(TT, wT, NT, yT, rT) {
+           const [xT, YT] = BT.e[rT - 1];
+           for (let GT = 1; GT <= BT.L; GT++) {
+             const [oT, VT] = [wT - xT * GT, yT - YT * GT], hT = TT(oT, NT, VT);
+             if (fT(hT) === BT.i && dT.i[hT].meta.rot === rT && FT(wT, NT, yT, oT, VT)) return (0, dT.j)((0, BT.fb)(rT, !kT(hT)))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L2437-L2446` → after: `L422-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L422-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/332.js#L422-L445) · [Before (L2437-L2446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/332.js#L2437-L2446)

```diff
-         return xx
-       }
- 
-       function gx(xx) {
-         const Ex = [];
-         for (let Hx = 0; Hx < xx.length; Hx++) {
-           const Kx = xx[Hx];
-           Kx && (HH(Kx) ? TE(Ex, Kx) : Ex.push(Kx))
-         }
-         return Ex
+           return (0, dT.j)((0, BT.fb)(rT, !1))
+         }(TT, wT, NT, yT, GT) : (0, dT.j)((0, BT.Q)(YT, GT, function(TT, wT, NT, yT, rT) {
+           const [xT, YT] = BT.e[rT - 1], GT = (rT, xT) => function(TT, wT, NT) {
+             var yT;
+             const rT = null === (yT = dT.i[TT]) || void 0 === yT ? void 0 : yT.meta;
+             if (!rT) return !1;
+             const xT = rT.rootName,
+               YT = DT.has(xT) || kT(TT);
+             if (!YT && !MT.has(xT) && xT !== RT) return !1;
+             const [GT, oT] = BT.e[rT.rot - 1];
+             if (YT && GT === -wT && oT === -NT) return !0;
+             if (MT.has(xT)) return GT === wT && oT === NT;
+             const VT = dT.i[TT].name;
+             return (xT === RT ? (0, BT.bb)(VT, GT, oT) : xT === ST ? [(0, BT.T)(VT, GT, oT)] : []).some((TT => {
+               let [dT, yT] = TT;
+               return dT === -wT && yT === -NT
+ ... (8 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L2448-L2456` → after: `L447-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L447-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/332.js#L447-L449) · [Before (L2448-L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/332.js#L2448-L2456)

```diff
- 
-       function Vx(xx, Ex) {
-         let Hx;
-         if (void 0 !== xx)
-           for (let Kx = 0; Kx < xx.length; Kx++) {
-             const rx = Ex(xx[Kx], Kx);
-             rx && (Hx = HH(rx) ? TE(Hx, rx) : oE(Hx, rx))
-           }
-         return Hx ?? cx
+     }, new class {
+       constructor() {
+         this.reshapeOffsets = lT, this.rootId = (0, dT.j)(UT.l)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L2458-L2466` → after: `L451-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L451-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/332.js#L451-L453) · [Before (L2458-L2466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/332.js#L2458-L2466)

```diff
- 
-       function Ix(xx, Ex) {
-         const Hx = [];
-         if (void 0 !== xx)
-           for (let Kx = 0; Kx < xx.length; Kx++) {
-             const rx = Ex(xx[Kx], Kx);
-             rx && (HH(rx) ? TE(Hx, rx) : Hx.push(rx))
-           }
-         return Hx
+       handles(TT) {
+         var wT;
+         return (null === (wT = dT.i[TT]) || void 0 === wT ? void 0 : wT.meta.rootId) === this.rootId
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L2468-L2473` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/332.js#L455-L456) · [Before (L2468-L2473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/332.js#L2468-L2473)

```diff
- 
-       function* lx(xx, Ex) {
-         for (const Hx of xx) {
-           const xx = Ex(Hx);
-           xx && (yield* xx)
-         }
+       affects(TT) {
+         return this.handles(TT)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L2475-L2484` → after: `L458-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L458-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/332.js#L458-L460) · [Before (L2475-L2484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/332.js#L2475-L2484)

```diff
- 
-       function yx(xx, Ex) {
-         let Hx;
-         if (void 0 !== xx)
-           for (let Kx = 0; Kx < xx.length; Kx++) {
-             const rx = xx[Kx],
-               vx = Ex(rx, Kx);
-             (Hx || rx !== vx || HH(vx)) && (Hx || (Hx = xx.slice(0, Kx)), HH(vx) ? TE(Hx, vx) : Hx.push(vx))
-           }
-         return Hx ?? xx
+       shape(TT, wT, NT, yT, rT, xT, YT) {
+         const GT = bT(rT);
+         return xT ? (0, dT.j)(eT(GT.rot, this.reshapedHalf(TT, wT, NT, yT, GT))) : (0, dT.j)(eT(GT.rot, YT ? null : this.placedHalf(TT, wT, NT, yT, GT.rot)))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L2486-L2492` → after: `L462-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L462-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/332.js#L462-L471) · [Before (L2486-L2492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/332.js#L2486-L2492)

```diff
- 
-       function Ux(xx, Ex) {
-         const Hx = [];
-         for (let Kx = 0; Kx < xx.length; Kx++) {
-           const rx = Ex(xx[Kx], Kx);
-           if (void 0 === rx) return;
-           Hx.push(rx)
+       placedHalf(TT, wT, NT, dT, yT) {
+         const [rT, xT] = XT.c[yT];
+         for (const [YT, GT] of [
+             ["right", 1],
+             ["left", -1]
+           ]) {
+           const oT = wT + GT * rT,
+             VT = dT + GT * xT,
+             hT = gT(TT, oT, NT, VT);
+           if (null !== hT && hT.rot === yT && (null === hT.half || !LT(TT, oT, NT, VT, hT))) return YT
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L2494-L2504` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/332.js#L473) · [Before (L2494-L2504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/332.js#L2494-L2504)

```diff
-         return Hx
-       }
- 
-       function kx(xx, Ex) {
-         const Hx = [];
-         if (void 0 !== xx)
-           for (let Kx = 0; Kx < xx.length; Kx++) {
-             const rx = Ex(xx[Kx], Kx);
-             void 0 !== rx && Hx.push(rx)
-           }
-         return Hx
+         return null
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L2506-L2510` → after: `L475-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L475-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/332.js#L475-L479) · [Before (L2506-L2510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/332.js#L2506-L2510)

```diff
- 
-       function* Mx(xx, Ex) {
-         for (const Hx of xx) {
-           const xx = Ex(Hx);
-           void 0 !== xx && (yield xx)
+       reshapedHalf(TT, wT, NT, dT, yT) {
+         if (null !== yT.half && LT(TT, wT, NT, dT, yT)) return yT.half;
+         for (const rT of ["right", "left"]) {
+           const [xT, YT] = (0, UT.k)(yT.rot, rT), GT = gT(TT, wT + xT, NT, dT + YT);
+           if (null !== GT && GT.rot === yT.rot && GT.half === UT.n[rT]) return rT
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L2513-L2548` → after: `L483-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L483-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/332.js#L483-L485) · [Before (L2513-L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/332.js#L2513-L2548)

```diff
- 
-       function Jx(xx, Ex, Hx) {
-         if (xx.has(Ex)) return xx.get(Ex);
-         const Kx = Hx();
-         return xx.set(Ex, Kx), Kx
-       }
- 
-       function ex(xx, Ex) {
-         return !xx.has(Ex) && (xx.add(Ex), !0)
-       }
- 
-       function* mx(xx) {
-         yield xx
-       }
- 
-       function Lx(xx, Ex, Hx) {
- ... (20 more removed lines; see GitHub link above)
+     }, new class {
+       constructor() {
+         this.reshapeOffsets = []
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L2550-L2557` → after: `L487-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L487-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/332.js#L487-L490) · [Before (L2550-L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/332.js#L2550-L2557)

```diff
- 
-       function Ox(xx, Ex) {
-         if (void 0 === xx) return;
-         const Hx = new Map;
-         return xx.forEach(((xx, Kx) => {
-           const [rx, vx] = Ex(Kx, xx);
-           Hx.set(rx, vx)
-         })), Hx
+       handles(TT) {
+         var wT;
+         const NT = null === (wT = dT.i[TT]) || void 0 === wT ? void 0 : wT.meta;
+         return void 0 !== NT && (0, ET.g)(NT.rootName, dT.i)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L2559-L2565` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/332.js#L492) · [Before (L2559-L2565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/332.js#L2559-L2565)

```diff
- 
-       function Wx(xx, Ex) {
-         if (void 0 !== xx) {
-           if (void 0 === Ex) return xx.length > 0;
-           for (let Hx = 0; Hx < xx.length; Hx++)
-             if (Ex(xx[Hx])) return !0
-         }
+       affects() {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L2568-L2572` → after: `L495-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L495-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/332.js#L495-L501) · [Before (L2568-L2572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/332.js#L2568-L2572)

```diff
- 
-       function ix(xx, Ex, Hx) {
-         let Kx;
-         for (let rx = 0; rx < xx.length; rx++) Ex(xx[rx]) ? Kx = void 0 === Kx ? rx : Kx : void 0 !== Kx && (Hx(Kx, rx), Kx = void 0);
-         void 0 !== Kx && Hx(Kx, xx.length)
+       shape(TT, wT, NT, yT, rT, xT, YT) {
+         if (xT) return rT;
+         const {
+           rootId: GT,
+           rootName: oT
+         } = dT.i[rT].meta;
+         return YT ? (0, dT.j)((0, ET.j)(oT)) : GT
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L2574-L2576` → after: `L503-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L503-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/332.js#L503-L505) · [Before (L2574-L2576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/332.js#L2574-L2576)

```diff
- 
-       function zx(xx, Ex) {
-         return void 0 === Ex || 0 === Ex.length ? xx : void 0 === xx || 0 === xx.length ? Ex : [...xx, ...Ex]
+     }, new iT.d, new class {
+       constructor() {
+         this.reshapeOffsets = []
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L2578-L2580` → after: `L507-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L507-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/332.js#L507-L508) · [Before (L2578-L2580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/332.js#L2578-L2580)

```diff
- 
-       function Nx(xx, Ex) {
-         return Ex
+       handles(TT) {
+         return null !== KT(TT)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L2582-L2584` → after: `L510-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L510-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/332.js#L510-L511) · [Before (L2582-L2584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/332.js#L2582-L2584)

```diff
- 
-       function Cx(xx) {
-         return xx.map(Nx)
+       affects() {
+         return !1
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L2586-L2587` → after: `L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/332.js#L513) · [Before (L2586-L2587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/332.js#L2586-L2587)

```diff
- 
-       function sx(xx, Ex, Hx) {
+       shape(TT, wT, NT, dT, yT, rT, xT) {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L2589-L2955` → after: `L515-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L515-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/332.js#L515-L520) · [Before (L2589-L2955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/332.js#L2589-L2955)

```diff
-         ! function(xx, Ex, Hx) {
-           Ex.sort(((Ex, Kx) => Hx(xx[Ex], xx[Kx]) || AH(Ex, Kx)))
-         }(xx, Kx, Hx);
-         let rx = xx[Kx[0]];
-         const vx = [Kx[0]];
-         for (let Bx = 1; Bx < Kx.length; Bx++) {
-           const Hx = Kx[Bx],
-             ox = xx[Hx];
-           Ex(rx, ox) || (vx.push(Hx), rx = ox)
-         }
-         return vx.sort(), vx.map((Ex => xx[Ex]))
-       }
- 
-       function xE(xx, Ex, Hx) {
-         return 0 === xx.length ? [] : 1 === xx.length ? xx.slice() : Hx ? sx(xx, Ex, Hx) : function(xx, Ex) {
-           const Hx = [];
- ... (351 more removed lines; see GitHub link above)
+         if (rT || null === YT) return yT;
+         const [GT, oT] = XT.c[YT.rot], VT = KT(TT(wT + GT, NT, dT + oT)), hT = !xT && null !== VT && VT.root === YT.root && VT.rot === YT.rot && !VT.hingeRight;
+         return jT({
+           ...YT,
+           hingeRight: hT
+         })
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L2958-L2979` → after: `L585-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L585-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/332.js#L585-L650) · [Before (L2958-L2979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/332.js#L2958-L2979)

```diff
-       function xH(xx) {
-         const Ex = (null == xx ? void 0 : xx.slice()) ?? [];
-         let Hx = 0;
- 
-         function Kx() {
-           return Hx === Ex.length
-         }
-         return {
-           enqueue: function() {
-             Ex.push(...arguments)
-           },
-           dequeue: function() {
-             if (Kx()) throw new Error("Queue is empty");
-             const xx = Ex[Hx];
-             if (Ex[Hx] = void 0, Hx++, Hx > 100 && Hx > Ex.length >> 1) {
-               const xx = Ex.length - Hx;
- ... (6 more removed lines; see GitHub link above)
+     function AT(TT) {
+       let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
+       const NT = dT.i[TT],
+         yT = null === NT || void 0 === NT ? void 0 : NT.meta.rootName,
+         mT = WT[wT];
+       if (!yT || !mT.roots.has(yT)) return null;
+       if ((0, rT.n)(yT)) return (0, xT.K)(NT.name) === wT ? GT : null;
+       if (yT === xT.l) return oT;
+       if (yT === hT) return NT.name.endsWith("|Water") ? VT : null;
+       const [BT, FT] = YT.e[(NT.meta.rot || 1) - 1];
+       return (0, xT.O)(mT.makers.has(yT) ? "maker" : "user", [-BT, 0, -FT])
+     }
+ 
+     function DT(TT, wT, NT, yT) {
+       let rT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
+       const {
+ ... (50 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L2981-L3042` → after: `L652-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L652-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/332.js#L652-L653) · [Before (L2981-L3042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/332.js#L2981-L3042)

```diff
- 
-       function EH(xx, Ex) {
-         const Hx = new Map;
-         let Kx = 0;
- 
-         function* rx() {
-           for (const xx of Hx.values()) HH(xx) ? yield* xx: yield xx
-         }
-         const vx = {
-           has(Kx) {
-             const rx = xx(Kx);
-             if (!Hx.has(rx)) return !1;
-             const vx = Hx.get(rx);
-             return HH(vx) ? Ax(vx, Kx, Ex) : Ex(vx, Kx)
-           },
-           add(rx) {
- ... (46 more removed lines; see GitHub link above)
+       handles(TT) {
+         return null !== MT(TT)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L3044-L3046` → after: `L655-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L655-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/332.js#L655-L657) · [Before (L3044-L3046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/332.js#L3044-L3046)

```diff
- 
-       function HH(xx) {
-         return Array.isArray(xx)
+       affects(TT) {
+         var wT, NT;
+         return BT.has(null !== (wT = null === (NT = dT.i[TT]) || void 0 === NT ? void 0 : NT.meta.rootName) && void 0 !== wT ? wT : "")
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L3048-L3050` → after: `L659-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L659-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/332.js#L659-L661) · [Before (L3048-L3050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/332.js#L3048-L3050)

```diff
- 
-       function KH(xx) {
-         return HH(xx) ? xx : [xx]
+       placedBy(TT) {
+         var wT;
+         return (null === (wT = dT.i[TT]) || void 0 === wT ? void 0 : wT.meta.rootName) === rT.d ? rT.g : null
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L3052-L125357` → after: `L663-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L663-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/332.js#L663-L682) · [Before (L3052-L125357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/332.js#L3052-L125357)

```diff
- 
-       function rH(xx) {
-         return "string" === typeof xx
-       }
- 
-       function vH(xx) {
-         return "number" === typeof xx
-       }
- 
-       function BH(xx, Ex) {
-         return void 0 !== xx && Ex(xx) ? xx : void 0
-       }
- 
-       function oH(xx, Ex) {
-         return void 0 !== xx && Ex(xx) ? xx : SK.fail(`Invalid cast. The supplied value ${xx} did not pass the test '${SK.getFunctionName(Ex)}'.`)
-       }
- ... (122290 more removed lines; see GitHub link above)
+       shape(TT, wT, NT, yT, YT, oT) {
+         var VT, hT, mT;
+         const WT = null !== (VT = null === (hT = dT.i[YT]) || void 0 === hT ? void 0 : hT.name) && void 0 !== VT ? VT : "",
+           BT = oT || WT !== rT.g ? null !== (mT = (0, xT.K)(WT)) && void 0 !== mT ? mT : "water" : function(TT, wT, NT, dT) {
+             return RT.some(((yT, rT) => {
+               let [YT, oT, VT] = yT;
+               const hT = AT(TT(wT + YT, NT + oT, dT + VT), "cryo");
+               return null !== hT && "port" !== hT.kind && (0, xT.S)(GT, hT, ST[rT])
+             })) ? "cryo" : "water"
+           }(TT, wT, NT, yT),
+           FT = function(TT, wT, NT, dT) {
+             let yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
+               rT = 0;
+             return RT.forEach(((YT, oT) => {
+               let [VT, hT, mT] = YT;
+               const WT = AT(TT(wT + VT, NT + hT, dT + mT), yT);
+ ... (4 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L125359-L125586` → after: `L684-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L684-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/332.js#L684-L718) · [Before (L125359-L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/332.js#L125359-L125586)

```diff
-             return P9.validatePackageName(xx) === P9.NameValidationResult.Ok && (this.requestedRegistry || (this.requestedRegistry = !0, this.installer.send({
-               kind: "typesRegistry"
-             })), !!(null == (Ex = this.typesRegistryCache) ? void 0 : Ex.has(xx)))
-           }
-           installPackage(xx) {
-             this.packageInstallId++;
-             const Ex = {
-                 kind: "installPackage",
-                 ...xx,
-                 id: this.packageInstallId
-               },
-               Hx = new Promise(((xx, Ex) => {
-                 (this.packageInstalledPromise ?? (this.packageInstalledPromise = new Map)).set(this.packageInstallId, {
-                   resolve: xx,
-                   reject: Ex
-                 })
- ... (212 more removed lines; see GitHub link above)
+             return !0 === (null === (wT = fT(TT)) || void 0 === wT ? void 0 : wT.full)
+           }(WT) : XT(TT, wT, NT, yT, BT, FT);
+         return (0, dT.j)((0, rT.r)(BT, FT, DT))
+       }
+     }
+   },
+   43016: (TT, wT, NT) => {
+     NT.d(wT, {
+       c: () => dT,
+       e: () => rT
+     });
+     const dT = ["Chest", "Loot Chest", "Moonstone Chest"],
+       yT = [{
+         name: "Workbench",
+         exactMatch: !0
+       }, {
+ ... (19 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/333.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/333.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/333.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/333.js#L4)

```diff
-   53805: (xx, Ex, Hx) => {
+   43285: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/333.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/333.js#L6)

```diff
-       collectImportedWorldCodePluginNames: () => cx
+       e: () => uT,
+       f: () => DT
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L8-L11` → after: `L9-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/333.js#L9-L19) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/333.js#L8-L11)

```diff
-     var Kx = Hx(4021),
-       rx = Hx(40851),
-       vx = Hx(53517),
-       Bx = Hx.n(vx);
+     var dT = NT(41319),
+       yT = NT(41323),
+       rT = NT(41143),
+       xT = NT(41278),
+       YT = NT(41316),
+       GT = NT(41311),
+       oT = NT(41188),
+       VT = NT(41197),
+       hT = NT(41422),
+       mT = NT(41523),
+       WT = NT(41369);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L13-L37` → after: `L21-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L21-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/333.js#L21-L45) · [Before (L13-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/333.js#L13-L37)

```diff
-     function ox(xx) {
-       return Bx().isImportDeclaration(xx) && Bx().isStringLiteral(xx.moduleSpecifier) && function(xx) {
-         const Ex = xx.importClause;
-         if (!Ex) return !0;
-         if (Ex.isTypeOnly) return !1;
-         const Hx = Ex.namedBindings;
-         return !(Hx && !Bx().isNamespaceImport(Hx)) || !!Ex.name || Hx.elements.some((xx => !xx.isTypeOnly))
-       }(xx) || Bx().isExportDeclaration(xx) && xx.moduleSpecifier && Bx().isStringLiteral(xx.moduleSpecifier) && function(xx) {
-         return !xx.isTypeOnly && (!xx.exportClause || !Bx().isNamedExports(xx.exportClause) || 0 === xx.exportClause.elements.length || xx.exportClause.elements.some((xx => !xx.isTypeOnly)))
-       }(xx) ? xx.moduleSpecifier.text : Bx().isImportEqualsDeclaration(xx) && !xx.isTypeOnly && Bx().isExternalModuleReference(xx.moduleReference) && xx.moduleReference.expression && Bx().isStringLiteral(xx.moduleReference.expression) ? xx.moduleReference.expression.text : Bx().i … [truncated]
-     }
- 
-     function fx(xx, Ex, Hx) {
-       if (!Ex.startsWith("./") && !Ex.startsWith("../")) return;
-       const rx = ((xx.includes("/") ? xx.slice(0, xx.lastIndexOf("/") + 1) : "") + Ex).split("/"),
-         vx = [];
- ... (9 more removed lines; see GitHub link above)
+     function BT(TT, wT) {
+       let NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const dT = wT.width,
+         yT = wT.height;
+       if (TT instanceof Float32Array) {
+         let wT = TT.byteLength / TT.BYTES_PER_ELEMENT;
+         const NT = new Uint8Array(wT);
+         for (; --wT >= 0;) {
+           let dT = TT[wT];
+           dT < 0 ? dT = 0 : dT > 1 && (dT = 1), NT[wT] = 255 * dT
+         }
+         TT = NT
+       }
+       const rT = document.createElement("canvas");
+       rT.width = dT, rT.height = yT;
+       const xT = rT.getContext("2d");
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L41-L57` → after: `L49-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L49-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/333.js#L49-L159) · [Before (L41-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/333.js#L41-L57)

```diff
-       const Ex = new Set,
-         Hx = (0, rx.e)(xx);
-       if (!Hx) return [];
-       const Kx = [Hx],
-         vx = new Set;
-       for (; Kx.length > 0;) {
-         const Hx = Kx.pop();
-         if (!Hx || vx.has(Hx)) continue;
-         vx.add(Hx);
-         const cx = Bx().createSourceFile(Hx, xx[Hx], Bx().ScriptTarget.Latest, !1),
-           Tx = cx => {
-             const px = ox(cx),
-               hx = px ? (0, rx.r)(px) : null;
-             if (hx) Ex.add(hx);
-             else if (px) {
-               const Ex = fx(Hx, px, xx);
- ... (1 more removed lines; see GitHub link above)
+       let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const dT = TT.getInternalTexture();
+       if (!dT) return null;
+       const yT = TT._readPixelsSync(wT, NT);
+       return yT ? BT(yT, TT.getSize(), dT.invertY) : null
+     }
+     async function RT(TT) {
+       let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const dT = TT.getInternalTexture();
+       if (!dT) return null;
+       const yT = await TT.readPixels(wT, NT);
+       return yT ? BT(yT, TT.getSize(), dT.invertY) : null
+     }
+     var ST = NT(41736),
+ ... (95 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L59-L63` → after: `L161-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L161-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/333.js#L161-L539) · [Before (L59-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/333.js#L59-L63)

```diff
-             Bx().forEachChild(cx, Tx)
-           };
-         Tx(cx)
-       }
-       return [...Ex].sort()
+           }
+           updateURL(TT) {
+             let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+               NT = arguments.length > 2 ? arguments[2] : void 0,
+               dT = arguments.length > 3 ? arguments[3] : void 0;
+             this.url && (this.releaseInternalTexture(), this.dTT().markAllMaterialsAsDirty(1, (TT => TT.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = TT), this.url = TT, this._buffer = wT, this._forcedExtension = dT, this.delayLoadState = 4;
+             const yT = this._delayedOnLoad;
+             this._delayedOnLoad = () => {
+               yT ? yT() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), NT && NT()
+             }, this.delayLoad()
+           }
+           delayLoad() {
+             if (4 !== this.delayLoadState) return;
+             const TT = this.dTT();
+             if (!TT) return;
+             let wT = this.url;
+ ... (363 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L65-L79` → after: `L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/333.js#L541) · [Before (L65-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/333.js#L65-L79)

```diff
-   },
-   53561: xx => {
-     function Ex(xx) {
-       var Ex = new Error("Cannot find module '" + xx + "'");
-       throw Ex.code = "MODULE_NOT_FOUND", Ex
-     }
-     Ex.keys = () => [], Ex.resolve = Ex, Ex.id = 53561, xx.exports = Ex
-   },
-   53548: () => {},
-   53534: () => {},
-   53569: () => {},
-   53545: () => {},
-   53541: () => {},
-   53525: () => {},
-   53556: () => {}
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/334.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/334.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae)

#### 1. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/334.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/334.js#L4)

```diff
-   53578: (xx, Ex, Hx) => {
+   53022: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L8-L21` → after: `L8-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L8-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/334.js#L8-L63) · [Before (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/334.js#L8-L21)

```diff
-     var Kx = Hx(76),
-       rx = Hx(7103),
-       vx = Hx(2105),
-       Bx = Hx(1311),
-       ox = Hx.n(Bx),
-       fx = Hx(1772),
-       cx = Hx(1391),
-       Tx = Hx(7080),
-       px = Hx(7092),
-       hx = Hx(7098),
-       Px = Hx(1482);
- 
-     function Zx(xx) {
-       return xx.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
+     const dT = {
+       welcome: NT.p + "static/media/welcome.be414805a7c783d387a7.svg",
+       games_10: NT.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
+       games_25: NT.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
+       games_100: NT.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
+       games_1000: NT.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
+       play_hour: NT.p + "static/media/play_hour.e5c21282e59766955a85.svg",
+       play_3_hours: NT.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
+       play_10_hours: NT.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
+       first_win: NT.p + "static/media/first_win.61235402b633372c130b.svg",
+       wins_25: NT.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
+       wins_250: NT.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
+       try_again: NT.p + "static/media/try_again.cc21320de2af593b8f51.svg",
+       losses_100: NT.p + "static/media/losses_100.f8513593a160579d325e.svg",
+       losses_1000: NT.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
+       blocks_placed_100: NT.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
+ ... (40 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/335.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/335.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/335.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/335.js#L4)

```diff
-   53796: (xx, Ex, Hx) => {
+   53356: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/335.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/335.js#L6)

```diff
-       openSeasonPassRewardsCreditedPopup: () => Bx
+       default: () => Iw
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8-L10` → after: `L8-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L8-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/335.js#L8-L172) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/335.js#L8-L10)

```diff
-     var Kx = Hx(1662),
-       rx = Hx(1667),
-       vx = Hx(1482);
+     var dT = NT(53364),
+       yT = NT(53405),
+       rT = NT(53411),
+       xT = NT(78),
+       YT = NT(93),
+       GT = NT(53427),
+       oT = NT(53431),
+       VT = NT(7214),
+       hT = NT(53436),
+       mT = NT(2445),
+       WT = NT(53440),
+       BT = NT(53460),
+       FT = NT.n(BT),
+       RT = NT(53415),
+       ST = NT(53423),
+       AT = NT(1842),
+ ... (149 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13-L20` → after: `L175-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L175-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/335.js#L175-L217) · [Before (L13-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/335.js#L13-L20)

```diff
-       Kx.NotificationProvider.showCustomPopup({
-         body: Ex => (0, vx.jsx)(rx.l, {
-           className: "SeasonPassRewardsCreditedPopup",
-           title: "seasonPass:rewardsCreditedTitle",
-           subtitle: "seasonPass:rewardsCreditedText",
-           confirm: {
-             text: "general:ok",
-             onClick: Ex
+       return TT.field(tT)
+     }
+     const Tw = 3e4;
+ 
+     function ww(TT, wT) {
+       const NT = (0, xT.useRef)(null);
+       (0, xT.useEffect)((() => {
+         var TT;
+         (null === (TT = NT.current) || void 0 === TT ? void 0 : TT.path) !== wT && (NT.current = null)
+       }), [wT]);
+       const dT = TT => {
+         var dT;
+         const yT = NT.current;
+         if (null === TT || void 0 === TT || !TT.dom.isConnected || !yT || yT.path !== wT) return;
+         NT.current = null;
+         const {
+ ... (27 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L22-L31` → after: `L219-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L219-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/335.js#L219-L702) · [Before (L22-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/335.js#L22-L31)

```diff
-           children: (0, vx.jsx)("ul", {
-             className: "SeasonPassRewardsCreditedList",
-             children: xx.map((xx => {
-               let {
-                 name: Ex,
-                 amount: Hx
-               } = xx;
-               return (0, vx.jsx)("li", {
-                 children: `+${Hx.toLocaleString()} ${Ex}`
-               }, Ex)
+           effects: rT.e.scrollIntoView(oT, {
+             y: "center"
+           }),
+           userEvent: null !== xT && void 0 !== xT && xT.placed ? "select" : void 0
+         }), !1 !== (null === xT || void 0 === xT ? void 0 : xT.focused) && TT.focus()
+       };
+       return (0, kT.i)("CodeEditorGoToLine", (wT => {
+         NT.current = wT, dT(TT.current)
+       })), (0, kT.i)("CodeEditorKeepEdits", (() => {
+         const dT = TT.current;
+         if (null === dT || !dT.dom.isConnected || null === wT) return;
+         const {
+           doc: yT,
+           selection: rT
+         } = dT.state, {
+           head: xT
+ ... (468 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L34-L36` → after: `L787-L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L787-L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/335.js#L787-L1234) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/335.js#L34-L36)

```diff
-         }),
-         unlockPointerKey: "seasonPassRewardsCredited"
-       })
+         }
+         return [{
+           pos: xT,
+           end: YT,
+           above: !0,
+           create: nw(GT)
+         }]
+       }
+     }
+     const Ow = {
+       indentSize: 4,
+       tabSize: 4,
+       newLineCharacter: "\n",
+       convertTabsToSpaces: !0,
+       insertSpaceAfterCommaDelimiter: !0,
+       insertSpaceAfterSemicolonInForStatements: !0,
+ ... (432 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/336.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/336.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/336.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/336.js#L4)

```diff
-   53810: (xx, Ex, Hx) => {
+   53364: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/336.js#L6-L12) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/336.js#L6)

```diff
-       ensureLocalBloxdTypes: () => Sx
+       c: () => iw,
+       f: () => Xw,
+       h: () => Aw,
+       l: () => GT,
+       n: () => Kw,
+       r: () => oT,
+       s: () => mw
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L8-L17` → after: `L14-L14963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L14-L14963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/336.js#L14-L14963) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/336.js#L8-L17)

```diff
-     var Kx = Hx(7126),
-       rx = Hx(53494),
-       vx = Hx(53485),
-       Bx = Hx(40844),
-       ox = Hx(40851),
-       fx = Hx(40869);
-     const cx = JSON.stringify({
-       name: "@bloxd",
-       types: "index.d.ts"
-     }, null, "\t") + "\n";
+     var dT = NT(53370),
+       yT = NT(53377),
+       rT = NT(53384);
+     class xT {
+       constructor(TT, wT, NT, dT) {
+         this.state = TT, this.pos = wT, this.explicit = NT, this.view = dT, this.abortListeners = [], this.abortOnDocChange = !1
+       }
+       tokenBefore(TT) {
+         let wT = (0, rT.ub)(this.state).resolveInner(this.pos, -1);
+         for (; wT && TT.indexOf(wT.name) < 0;) wT = wT.parent;
+         return wT ? {
+           from: wT.from,
+           to: this.pos,
+           text: this.state.sliceDoc(wT.from, this.pos),
+           type: wT.type
+         } : null
+ ... (14934 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L20` → after: `L14966-L15625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R14966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L14966-L15625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/336.js#L14966-L15625) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/336.js#L20)

```diff
-       return xx.replace(/^\//, "")
+       let wT = Object.create(null);
+       for (let NT in TT) {
+         let dT = TT[NT];
+         Array.isArray(dT) || (dT = [dT]);
+         for (let TT of NT.split(" "))
+           if (TT) {
+             let NT = [],
+               yT = 2,
+               rT = TT;
+             for (let wT = 0;;) {
+               if ("..." == rT && wT > 0 && wT + 3 == TT.length) {
+                 yT = 1;
+                 break
+               }
+               let dT = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(rT);
+               if (!dT) throw new RangeError("Invalid path: " + TT);
+ ... (644 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L24` → after: `L15629-L15774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R15629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L15629-L15774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/336.js#L15629-L15774) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/336.js#L24)

```diff
-       return Tx((0, ox.u)(xx.name, "")).replace(/\/$/, "")
+       let wT = TT[TT.length - 1],
+         NT = TT.slice();
+       return NT[TT.length - 1] = wT.setSelAfter(wT.selectionsAfter.slice(0, wT.selectionsAfter.length - 1)), NT
+     }
+ 
+     function jT(TT, wT) {
+       if (!TT.length) return TT;
+       let NT = TT.length,
+         dT = ET;
+       for (; NT;) {
+         let yT = PT(TT[NT - 1], wT, dT);
+         if (yT.changes && !yT.changes.empty || yT.effects.length) {
+           let wT = TT.slice(0, NT);
+           return wT[NT - 1] = yT, wT
+         }
+         wT = yT.mapped, NT--, dT = yT.selectionsAfter
+ ... (130 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L28` → after: `L15778-L15810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R15778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L15778-L15810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/336.js#L15778-L15810) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/336.js#L28)

```diff
-       return xx.typesVfsPath.slice(xx.typesVfsPath.lastIndexOf("/") + 1)
+       return TT.textDirectionAt(TT.state.selection.main.head) == YT.g.LTR
+     }
+     const CT = TT => JT(TT, !OT(TT)),
+       ZT = TT => JT(TT, OT(TT));
+ 
+     function IT(TT, wT) {
+       return nT(TT, (NT => NT.empty ? TT.moveByGroup(NT, wT) : vT(NT, wT)))
+     }
+     "undefined" != typeof Intl && Intl.Segmenter;
+ 
+     function tT(TT, wT, NT) {
+       if (wT.type.prop(NT)) return !0;
+       let dT = wT.to - wT.from;
+       return dT && (dT > 2 || /[^\s,.;:]/.test(TT.sliceDoc(wT.from, wT.to))) || wT.firstChild
+     }
+ 
+ ... (17 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L32-L35` → after: `L15816-L15905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R15816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L15816-L15905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/336.js#L15816-L15905) · [Before (L32-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/336.js#L32-L35)

```diff
-       return JSON.stringify({
-         name: xx.specifier,
-         types: hx(xx)
-       }, null, "\t") + "\n"
+       let wT, NT = TT.scrollDOM.clientHeight < TT.scrollDOM.scrollHeight - 2,
+         dT = 0,
+         yT = 0;
+       if (NT) {
+         for (let wT of TT.state.facet(YT.i.scrollMargins)) {
+           let NT = wT(TT);
+           (null === NT || void 0 === NT ? void 0 : NT.top) && (dT = Math.max(null === NT || void 0 === NT ? void 0 : NT.top, dT)), (null === NT || void 0 === NT ? void 0 : NT.bottom) && (yT = Math.max(null === NT || void 0 === NT ? void 0 : NT.bottom, yT))
+         }
+         wT = TT.scrollDOM.clientHeight - dT - yT
+       } else wT = (TT.dom.ownerDocument.defaultView || window).innerHeight;
+       return {
+         marginTop: dT,
+         marginBottom: yT,
+         selfScroll: NT,
+         height: Math.max(TT.defaultLineHeight, wT - 5)
+       }
+ ... (74 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L37-L42` → after: `L15907-L16059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R15907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L15907-L16059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/336.js#L15907-L16059) · [Before (L37-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/336.js#L37-L42)

```diff
-     async function Zx(xx) {
-       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
-       const Hx = [];
-       for await (const [Kx, rx] of xx.entries()) {
-         const xx = Ex ? `${Ex}/${Kx}` : Kx;
-         "directory" !== rx.kind ? Hx.push(xx) : Hx.push(...await Zx(rx, xx))
+     const Sw = TT => Rw(TT, !1),
+       Aw = TT => Rw(TT, !0),
+       Dw = TT => {
+         let {
+           state: wT,
+           dispatch: NT
+         } = TT;
+         return NT(pT(wT, {
+           anchor: 0
+         })), !0
+       },
+       Mw = TT => {
+         let {
+           state: wT,
+           dispatch: NT
+         } = TT;
+ ... (137 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L46-L66` → after: `L16063-L16090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R16063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L16063-L16090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/336.js#L16063-L16090) · [Before (L46-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/336.js#L46-L66)

```diff
-     async function jx(xx, Ex, Hx) {
-       const Kx = px(Ex),
-         rx = await (0, fx.k)(xx, Kx);
-       if (!rx) return;
-       const vx = new Set([hx(Ex), "package.json"]);
-       if (Hx)
-         for (const fx of Object.keys(Ex.files)) vx.add(fx);
-       const Bx = await Zx(rx),
-         ox = new Set;
-       for (const px of Bx) {
-         if (vx.has(px)) continue;
-         await (0, fx.A)(xx, `${Kx}/${px}`);
-         const Ex = px.split("/");
-         for (let xx = 1; xx < Ex.length; xx++) ox.add(Ex.slice(0, xx).join("/"))
-       }
-       const cx = [...ox].sort(((xx, Ex) => Ex.split("/").length - xx.split("/").length));
- ... (5 more removed lines; see GitHub link above)
+ 
+     function iw(TT, wT, NT) {
+       if (TT.readOnly) return !1;
+       let dT = [],
+         yT = [];
+       for (let rT of Ew(TT)) {
+         if (NT ? rT.to == TT.doc.length : 0 == rT.from) continue;
+         let wT = TT.doc.lineAt(NT ? rT.to + 1 : rT.from - 1),
+           YT = wT.length + 1;
+         if (NT) {
+           dT.push({
+             from: rT.to,
+             to: wT.to
+           }, {
+             from: rT.from,
+             insert: wT.text + TT.lineBreak
+ ... (12 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L71-L72` → after: `L16121-L16659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R16121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L16121-L16659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/336.js#L16121-L16659) · [Before (L71-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/336.js#L71-L72)

```diff
-       const Ex = {
-         "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
+       return wT => {
+         let {
+           state: NT,
+           dispatch: dT
+         } = wT;
+         if (NT.readOnly) return !1;
+         let yT = NT.changeByRange((wT => {
+           let {
+             from: dT,
+             to: yT
+           } = wT, rT = NT.doc.lineAt(dT), YT = !TT && dT == yT && function(TT, wT) {
+             if (/\(\)|\[\]|\{\}/.test(TT.sliceDoc(wT - 1, wT + 1))) return {
+               from: wT,
+               to: wT
+             };
+             let NT, dT = (0, GT.ub)(TT).resolveInner(wT),
+ ... (523 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L74-L107` → after: `L16661-L17227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R16661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L16661-L17227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/336.js#L16661-L17227) · [Before (L74-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/336.js#L74-L107)

```diff
-       for (const Kx of Object.values(Bx.f)) Ex[Kx.specifier] = [`.${Kx.typesVfsPath}`];
-       const Hx = [];
-       for (const Kx of xx)
-         for (const xx of Object.keys(Kx.files)) Hx.push(Tx((0, ox.u)(Kx.name, xx)));
-       return JSON.stringify({
-         compilerOptions: {
-           allowJs: !0,
-           checkJs: !1,
-           strict: !1,
-           module: "ESNext",
-           moduleResolution: "bundler",
-           target: "ES2015",
-           noEmit: !0,
-           noLib: !0,
-           skipLibCheck: !0,
-           baseUrl: ".",
- ... (18 more removed lines; see GitHub link above)
+     var nw = NT(53415),
+       vw = NT(53364),
+       Jw = NT(53423),
+       Ow = function(TT) {
+         void 0 === TT && (TT = {});
+         var {
+           crosshairCursor: wT = !1
+         } = TT, NT = [];
+         !1 !== TT.closeBracketsKeymap && (NT = NT.concat(vw.f)), !1 !== TT.defaultKeymap && (NT = NT.concat(aw)), !1 !== TT.searchKeymap && (NT = NT.concat(nw.k)), !1 !== TT.historyKeymap && (NT = NT.concat(sT)), !1 !== TT.foldKeymap && (NT = NT.concat(GT.N)), !1 !== TT.completio … [truncated]
+         var dT = [];
+         return !1 !== TT.lineNumbers && dT.push((0, YT.P)()), !1 !== TT.highlightActiveLineGutter && dT.push((0, YT.G)()), !1 !== TT.highlightSpecialChars && dT.push((0, YT.K)()), !1 !== TT.history && dT.push(function() {
+           let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+           return [fT, uT.of(TT), YT.i.domEventHandlers({
+             beforeinput(TT, wT) {
+               let NT = "historyUndo" == TT.inputType ? XT : "historyRedo" == TT.inputType ? UT : null;
+               return !!NT && (TT.preventDefault(), NT(wT))
+ ... (551 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/337.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/337.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/337.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/337.js#L4)

```diff
-   53962: (xx, Ex, Hx) => {
+   53370: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L6` → after: `L6-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L6-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/337.js#L6-L28) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/337.js#L6)

```diff
-       d: () => cx
+       c: () => Aw,
+       d: () => ET,
+       ChangeSet: () => iT,
+       f: () => ew,
+       g: () => aT,
+       k: () => Kw,
+       l: () => vT,
+       p: () => LT,
+       r: () => yw,
+       y: () => pw,
+       u: () => nw,
+       z: () => Pw,
+       B: () => uw,
+       E: () => QT,
+       I: () => FT,
+       L: () => fw,
+ ... (7 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L8-L15` → after: `L30-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L30-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/337.js#L30-L83) · [Before (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/337.js#L8-L15)

```diff
-     var Kx = Hx(41527),
-       rx = Hx(41544),
-       vx = Hx(41522),
-       Bx = Hx(41529),
-       ox = Hx(41593);
-     class fx {
-       constructor(xx, Ex, Hx, Kx) {
-         this.name = xx, this.worldAxisForNormal = Ex, this.worldAxisForFileX = Hx, this.worldAxisForFileY = Kx
+     let dT = [],
+       yT = [];
+ 
+     function rT(TT) {
+       if (TT < 768) return !1;
+       for (let wT = 0, NT = dT.length;;) {
+         let rT = wT + NT >> 1;
+         if (TT < dT[rT]) NT = rT;
+         else {
+           if (!(TT >= yT[rT])) return !0;
+           wT = rT + 1
+         }
+         if (wT == NT) return !1
+       }
+     }
+ 
+ ... (38 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L19-L61` → after: `L107-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L107-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/337.js#L107-L109) · [Before (L19-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/337.js#L19-L61)

```diff
-       static _NearestPow2Floor(xx) {
-         return xx <= 1 ? 1 : 1 << Math.floor(Math.log2(xx))
-       }
-       static ConvertCubeMapTextureToSphericalPolynomial(xx) {
-         if (!xx.isCube) return null;
-         xx.r_()?.bS().flushFramebuffer();
-         const Ex = xx.getSize().width,
-           Hx = xx._sphericalPolynomialTargetSize,
-           Kx = Hx > 0 ? this._NearestPow2Floor(Hx) : 0,
-           rx = !xx.noMipmap && !0 === xx._texture?.generateMipMaps,
-           vx = Kx > 0 && Kx < Ex && rx,
-           Bx = vx ? Math.max(0, Math.round(Math.log2(Ex / Kx))) : 0,
-           ox = vx ? Math.max(1, Math.floor(Ex / Math.pow(2, Bx))) : Ex,
-           fx = xx.readPixels(0, Bx, void 0, !1),
-           cx = xx.readPixels(1, Bx, void 0, !1);
-         let Tx, px;
- ... (27 more removed lines; see GitHub link above)
+       lineAt(TT) {
+         if (TT < 0 || TT > this.length) throw new RangeError(`Invalid position ${TT} in document of length ${this.length}`);
+         return this.lineInner(TT, !1, 1, 0)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L63-L84` → after: `L111-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L111-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/337.js#L111-L202) · [Before (L63-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/337.js#L63-L84)

```diff
-       static _AreaElement(xx, Ex) {
-         return Math.atan2(xx * Ex, Math.sqrt(xx * xx + Ex * Ex + 1))
-       }
-       static _DownsampleFace(xx, Ex, Hx, Kx) {
-         const rx = xx instanceof Float32Array ? xx : Float32Array.from(xx),
-           vx = Hx * Hx * Kx,
-           Bx = new Float32Array(vx),
-           ox = Ex / Hx,
-           fx = 1 / (ox * ox);
-         for (let Tx = 0; Tx < Hx; Tx++) {
-           const xx = Math.floor(Tx * ox),
-             vx = Math.floor((Tx + 1) * ox);
-           for (let cx = 0; cx < Hx; cx++) {
-             const px = Math.floor(cx * ox),
-               hx = Math.floor((cx + 1) * ox),
-               Px = (Tx * Hx + cx) * Kx;
- ... (6 more removed lines; see GitHub link above)
+       line(TT) {
+         if (TT < 1 || TT > this.lines) throw new RangeError(`Invalid line number ${TT} in ${this.lines}-line document`);
+         return this.lineInner(TT, !0, 1, 0)
+       }
+       replace(TT, wT, NT) {
+         [TT, wT] = XT(this, TT, wT);
+         let dT = [];
+         return this.decompose(0, TT, dT, 2), NT.length && NT.decompose(0, NT.length, dT, 3), this.decompose(wT, this.length, dT, 1), ST.from(dT, this.length - (wT - TT) + NT.length)
+       }
+       append(TT) {
+         return this.replace(this.length, this.length, TT)
+       }
+       slice(TT) {
+         let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
+         [TT, wT] = XT(this, TT, wT);
+         let NT = [];
+ ... (76 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L92-L103` → after: `L225-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L225-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/337.js#L225-L258) · [Before (L92-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/337.js#L92-L103)

```diff
-       static ConvertCubeMapToSphericalPolynomial(xx) {
-         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const Hx = Ex > 0 ? this._NearestPow2Floor(Ex) : 0;
-         if (Hx > 0 && xx.size > Hx) {
-           const Ex = 5 === xx.format ? 4 : 3,
-             Kx = ["right", "left", "up", "down", "front", "back"],
-             rx = {};
-           for (const vx of Kx) rx[vx] = this._DownsampleFace(xx[vx], xx.size, Hx, Ex);
-           xx = {
-             ...xx,
-             ...rx,
-             size: Hx
+       flatten(TT) {
+         for (let wT of this.text) TT.push(wT)
+       }
+       scanIdentical() {
+         return 0
+       }
+       static split(TT, wT) {
+         let NT = [],
+           dT = -1;
+         for (let yT of TT) NT.push(yT), dT += yT.length + 1, 32 == NT.length && (wT.push(new RT(NT, dT)), NT = [], dT = -1);
+         return dT > -1 && wT.push(new RT(NT, dT)), wT
+       }
+     }
+     class ST extends FT {
+       constructor(TT, wT) {
+         super(), this.children = TT, this.length = wT, this.lines = 0;
+ ... (18 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L106-L136` → after: `L262-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L262-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/337.js#L262-L275) · [Before (L106-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/337.js#L106-L136)

```diff
-         const Kx = new vx.d;
-         let fx = 0;
-         const cx = 2 / xx.size,
-           Tx = cx,
-           px = .5 * cx,
-           hx = px - 1;
-         for (let vx = 0; vx < 6; vx++) {
-           const Ex = this._FileFaces[vx],
-             Hx = xx[Ex.name];
-           let Px = hx;
-           const Zx = 5 === xx.format ? 4 : 3;
-           for (let vx = 0; vx < xx.size; vx++) {
-             let jx = hx;
-             for (let Tx = 0; Tx < xx.size; Tx++) {
-               const hx = Ex.worldAxisForFileX.scale(jx).add(Ex.worldAxisForFileY.scale(Px)).add(Ex.worldAxisForNormal);
-               hx.normalize();
- ... (15 more removed lines; see GitHub link above)
+       }
+       replace(TT, wT, NT) {
+         if ([TT, wT] = XT(this, TT, wT), NT.lines < this.lines)
+           for (let dT = 0, yT = 0; dT < this.children.length; dT++) {
+             let rT = this.children[dT],
+               xT = yT + rT.length;
+             if (TT >= yT && wT <= xT) {
+               let YT = rT.replace(TT - yT, wT - yT, NT),
+                 GT = this.lines - rT.lines + YT.lines;
+               if (YT.lines < GT >> 4 && YT.lines > GT >> 6) {
+                 let yT = this.children.slice();
+                 return yT[dT] = YT, new ST(yT, this.length - (wT - TT) + NT.length)
+               }
+               return super.replace(yT, xT, YT)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L138` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/337.js#L277) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/337.js#L138)

```diff
-             Px += Tx
+             yT = xT + 1
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L141-L142` → after: `L307-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L307-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/337.js#L307-L336) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/337.js#L141-L142)

```diff
-         const Px = 6 * (4 * Math.PI) / 6 / fx;
-         return Kx.scaleInPlace(Px), Kx.convertIncidentRadianceToIrradiance(), Kx.convertIrradianceToLambertianRadiance(), vx.e.FromHarmonics(Kx)
+       }
+       static from(TT) {
+         let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TT.reduce(((TT, wT) => TT + wT.length + 1), -1),
+           NT = 0;
+         for (let mT of TT) NT += mT.lines;
+         if (NT < 32) {
+           let NT = [];
+           for (let wT of TT) wT.flatten(NT);
+           return new RT(NT, wT)
+         }
+         let dT = Math.max(32, NT >> 5),
+           yT = dT << 1,
+           rT = dT >> 1,
+           xT = [],
+           YT = 0,
+           GT = -1,
+ ... (14 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L145-L149` → after: `L339-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L339-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/337.js#L339-L430) · [Before (L145-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/337.js#L145-L149)

```diff
-     cx._FileFaces = [new fx("right", new Kx.m(1, 0, 0), new Kx.m(0, 0, -1), new Kx.m(0, -1, 0)), new fx("left", new Kx.m(-1, 0, 0), new Kx.m(0, 0, 1), new Kx.m(0, -1, 0)), new fx("up", new Kx.m(0, 1, 0), new Kx.m(1, 0, 0), new Kx.m(0, 0, 1)), new fx("down", new Kx.m(0, -1, 0), ne … [truncated]
-   },
-   53956: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       DDSTools: () => Zx
+ 
+     function AT(TT, wT) {
+       let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+         dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
+       for (let yT = 0, rT = 0, xT = !0; rT < TT.length && yT <= dT; rT++) {
+         let YT = TT[rT],
+           GT = yT + YT.length;
+         GT >= NT && (GT > dT && (YT = YT.slice(0, dT - yT)), yT < NT && (YT = YT.slice(NT - yT)), xT ? (wT[wT.length - 1] += YT, xT = !1) : wT.push(YT)), yT = GT + 1
+       }
+       return wT
+     }
+ 
+     function DT(TT, wT, NT) {
+       return AT(TT, [""], wT, NT)
+     }
+     FT.empty = new RT([""], 0);
+ ... (76 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L151-L156` → after: `L432-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L432-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/337.js#L432-L461) · [Before (L151-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/337.js#L151-L156)

```diff
-     var Kx = Hx(41544),
-       rx = Hx(41392),
-       vx = Hx(53962),
-       Bx = Hx(41617);
-     const ox = 131072,
-       fx = 131072;
+     class kT {
+       constructor(TT, wT, NT, dT) {
+         this.from = TT, this.to = wT, this.number = NT, this.text = dT
+       }
+       get length() {
+         return this.to - this.from
+       }
+     }
+ 
+     function XT(TT, wT, NT) {
+       return [wT = Math.max(0, Math.min(TT.length, wT)), Math.max(wT, Math.min(TT.length, NT))]
+     }
+ 
+     function UT(TT, wT) {
+       return GT(TT, wT, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
+     }
+ ... (14 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L159` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/337.js#L464) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/337.js#L159)

```diff
-       return xx.charCodeAt(0) + (xx.charCodeAt(1) << 8) + (xx.charCodeAt(2) << 16) + (xx.charCodeAt(3) << 24)
+       return TT < 65536 ? 1 : 2
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L161-L164` → after: `L466-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L466-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/337.js#L466-L469) · [Before (L161-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/337.js#L161-L164)

```diff
-     const Tx = cx("DXT1"),
-       px = cx("DXT3"),
-       hx = cx("DXT5"),
-       Px = cx("DX10");
+     const eT = /\r\n?|\n/;
+     var LT = function(TT) {
+       return TT[TT.Simple = 0] = "Simple", TT[TT.TrackDel = 1] = "TrackDel", TT[TT.TrackBefore = 2] = "TrackBefore", TT[TT.TrackAfter = 3] = "TrackAfter", TT
+     }(LT || (LT = {}));
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L166-L172` → after: `L471-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L471-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/337.js#L471-L474) · [Before (L166-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/337.js#L166-L172)

```diff
-       static GetDDSInfo(xx) {
-         const Ex = new Int32Array(xx.buffer, xx.byteOffset, 31),
-           Hx = new Int32Array(xx.buffer, xx.byteOffset, 35);
-         let Kx = 1;
-         Ex[2] & ox && (Kx = Math.max(1, Ex[7]));
-         const rx = Ex[21],
-           vx = rx === Px ? Hx[32] : 0;
+       constructor(TT) {
+         this.sections = TT
+       }
+       get length() {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L174-L206` → after: `L476-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L476-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/337.js#L476-L479) · [Before (L174-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/337.js#L174-L206)

```diff
-         switch (rx) {
-           case 113:
-             Bx = 2;
-             break;
-           case 116:
-             Bx = 1;
-             break;
-           case Px:
-             if (10 === vx) {
-               Bx = 2;
-               break
-             }
-             if (2 === vx) {
-               Bx = 1;
-               break
-             }
- ... (17 more removed lines; see GitHub link above)
+         for (let wT = 0; wT < this.sections.length; wT += 2) TT += this.sections[wT];
+         return TT
+       }
+       get newLength() {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L208-L212` → after: `L481-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L481-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/337.js#L481-L484) · [Before (L208-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/337.js#L208-L212)

```diff
-         for (let Tx = 0; Tx < Ex; Tx++)
-           for (let Ex = 0; Ex < xx; Ex++) {
-             const Hx = 4 * (Ex + Tx * xx);
-             ox[cx] = (0, Bx.d)(fx[Hx]), ox[cx + 1] = (0, Bx.d)(fx[Hx + 1]), ox[cx + 2] = (0, Bx.d)(fx[Hx + 2]), Zx.StoreLODInAlphaChannel ? ox[cx + 3] = vx : ox[cx + 3] = (0, Bx.d)(fx[Hx + 3]), cx += 4
-           }
+         for (let wT = 0; wT < this.sections.length; wT += 2) {
+           let NT = this.sections[wT + 1];
+           TT += NT < 0 ? this.sections[wT] : NT
+         }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L215-L225` → after: `L487-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L487-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/337.js#L487-L494) · [Before (L215-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/337.js#L215-L225)

```diff
-       static _GetHalfFloatRGBAArrayBuffer(xx, Ex, Hx, Kx, rx, vx) {
-         if (Zx.StoreLODInAlphaChannel) {
-           const ox = new Uint16Array(Kx),
-             fx = new Uint16Array(rx, Hx);
-           let cx = 0;
-           for (let Hx = 0; Hx < Ex; Hx++)
-             for (let Ex = 0; Ex < xx; Ex++) {
-               const Kx = 4 * (Ex + Hx * xx);
-               ox[cx] = fx[Kx], ox[cx + 1] = fx[Kx + 1], ox[cx + 2] = fx[Kx + 2], ox[cx + 3] = (0, Bx.i)(vx), cx += 4
-             }
-           return ox
+       get empty() {
+         return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
+       }
+       iterGaps(TT) {
+         for (let wT = 0, NT = 0, dT = 0; wT < this.sections.length;) {
+           let yT = this.sections[wT++],
+             rT = this.sections[wT++];
+           rT < 0 ? (TT(NT, dT, yT), dT += yT) : dT += rT, NT += yT
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L227-L239` → after: `L496-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L496-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/337.js#L496-L505) · [Before (L227-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/337.js#L227-L239)

```diff
-         return new Uint16Array(rx, Hx, Kx)
-       }
-       static _GetFloatRGBAArrayBuffer(xx, Ex, Hx, Kx, rx, vx) {
-         if (Zx.StoreLODInAlphaChannel) {
-           const Bx = new Float32Array(Kx),
-             ox = new Float32Array(rx, Hx);
-           let fx = 0;
-           for (let Hx = 0; Hx < Ex; Hx++)
-             for (let Ex = 0; Ex < xx; Ex++) {
-               const Kx = 4 * (Ex + Hx * xx);
-               Bx[fx] = ox[Kx], Bx[fx + 1] = ox[Kx + 1], Bx[fx + 2] = ox[Kx + 2], Bx[fx + 3] = vx, fx += 4
-             }
-           return Bx
+       }
+       iterChangedRanges(TT) {
+         jT(this, TT, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
+       }
+       get invertedDesc() {
+         let TT = [];
+         for (let wT = 0; wT < this.sections.length;) {
+           let NT = this.sections[wT++],
+             dT = this.sections[wT++];
+           dT < 0 ? TT.push(NT, dT) : TT.push(dT, NT)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L241` → after: `L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/337.js#L507) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/337.js#L241)

```diff
-         return new Float32Array(rx, Hx, Kx)
+         return new ET(TT)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L243-L249` → after: `L509-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/337.js#L509-L510) · [Before (L243-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/337.js#L243-L249)

```diff
-       static _GetFloatAsHalfFloatRGBAArrayBuffer(xx, Ex, Hx, Kx, rx, vx) {
-         const ox = new Uint16Array(Kx),
-           fx = new Float32Array(rx, Hx);
-         let cx = 0;
-         for (let Tx = 0; Tx < Ex; Tx++)
-           for (let Ex = 0; Ex < xx; Ex++) ox[cx] = (0, Bx.i)(fx[cx]), ox[cx + 1] = (0, Bx.i)(fx[cx + 1]), ox[cx + 2] = (0, Bx.i)(fx[cx + 2]), Zx.StoreLODInAlphaChannel ? ox[cx + 3] = (0, Bx.i)(vx) : ox[cx + 3] = (0, Bx.i)(fx[cx + 3]), cx += 4;
-         return ox
+       composeDesc(TT) {
+         return this.empty ? TT : TT.empty ? this : qT(this, TT)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L251-L260` → after: `L512-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L512-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/337.js#L512-L514) · [Before (L251-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/337.js#L251-L260)

```diff
-       static _GetFloatAsUIntRGBAArrayBuffer(xx, Ex, Hx, rx, vx, Bx) {
-         const ox = new Uint8Array(rx),
-           fx = new Float32Array(vx, Hx);
-         let cx = 0;
-         for (let Tx = 0; Tx < Ex; Tx++)
-           for (let Ex = 0; Ex < xx; Ex++) {
-             const Hx = 4 * (Ex + Tx * xx);
-             ox[cx] = 255 * (0, Kx.b)(fx[Hx]), ox[cx + 1] = 255 * (0, Kx.b)(fx[Hx + 1]), ox[cx + 2] = 255 * (0, Kx.b)(fx[Hx + 2]), Zx.StoreLODInAlphaChannel ? ox[cx + 3] = Bx : ox[cx + 3] = 255 * (0, Kx.b)(fx[Hx + 3]), cx += 4
-           }
-         return ox
+       mapDesc(TT) {
+         let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return TT.empty ? this : PT(this, TT, wT)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L262-L269` → after: `L516-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L516-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/337.js#L516-L531) · [Before (L262-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/337.js#L262-L269)

```diff
-       static _GetHalfFloatAsUIntRGBAArrayBuffer(xx, Ex, Hx, rx, vx, ox) {
-         const fx = new Uint8Array(rx),
-           cx = new Uint16Array(vx, Hx);
-         let Tx = 0;
-         for (let px = 0; px < Ex; px++)
-           for (let Ex = 0; Ex < xx; Ex++) {
-             const Hx = 4 * (Ex + px * xx);
-             fx[Tx] = 255 * (0, Kx.b)((0, Bx.d)(cx[Hx])), fx[Tx + 1] = 255 * (0, Kx.b)((0, Bx.d)(cx[Hx + 1])), fx[Tx + 2] = 255 * (0, Kx.b)((0, Bx.d)(cx[Hx + 2])), Zx.StoreLODInAlphaChannel ? fx[Tx + 3] = ox : fx[Tx + 3] = 255 * (0, Kx.b)((0, Bx.d)(cx[Hx + 3])), Tx += 4
+       mapPos(TT) {
+         let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
+           NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : LT.Simple,
+           dT = 0,
+           yT = 0;
+         for (let rT = 0; rT < this.sections.length;) {
+           let xT = this.sections[rT++],
+             YT = this.sections[rT++],
+             GT = dT + xT;
+           if (YT < 0) {
+             if (GT > TT) return yT + (TT - dT);
+             yT += xT
+           } else {
+             if (NT != LT.Simple && GT >= TT && (NT == LT.TrackDel && dT < TT && GT > TT || NT == LT.TrackBefore && dT < TT || NT == LT.TrackAfter && GT > TT)) return null;
+             if (GT > TT || GT == TT && wT < 0 && !xT) return TT == dT || wT < 0 ? yT : yT + YT;
+             yT += YT
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L273-L281` → after: `L538-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L538-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/337.js#L538-L553) · [Before (L273-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/337.js#L273-L281)

```diff
-       static _GetRGBAArrayBuffer(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx) {
-         const cx = new Uint8Array(Kx),
-           Tx = new Uint8Array(rx, Hx);
-         let px = 0;
-         for (let hx = 0; hx < Ex; hx++)
-           for (let Ex = 0; Ex < xx; Ex++) {
-             const Hx = 4 * (Ex + hx * xx);
-             cx[px] = Tx[Hx + vx], cx[px + 1] = Tx[Hx + Bx], cx[px + 2] = Tx[Hx + ox], cx[px + 3] = Tx[Hx + fx], px += 4
-           }
+       touchesRange(TT) {
+         let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TT;
+         for (let NT = 0, dT = 0; NT < this.sections.length && dT <= wT;) {
+           let yT = dT + this.sections[NT++];
+           if (this.sections[NT++] >= 0 && dT <= wT && yT >= TT) return !(dT < TT && yT > wT) || "cover";
+           dT = yT
+         }
+         return !1
+       }
+       toString() {
+         let TT = "";
+         for (let wT = 0; wT < this.sections.length;) {
+           let NT = this.sections[wT++],
+             dT = this.sections[wT++];
+           TT += (TT ? " " : "") + NT + (dT >= 0 ? ":" + dT : "")
+         }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L284-L285` → after: `L556-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L556-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/337.js#L556-L557) · [Before (L284-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/337.js#L284-L285)

```diff
-       static _ExtractLongWordOrder(xx) {
-         return 0 === xx || 255 === xx || -16777216 === xx ? 0 : 1 + Zx._ExtractLongWordOrder(xx >> 8)
+       toJSON() {
+         return this.sections
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L287-L294` → after: `L559-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L559-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/337.js#L559-L588) · [Before (L287-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/337.js#L287-L294)

```diff
-       static _GetRGBArrayBuffer(xx, Ex, Hx, Kx, rx, vx, Bx, ox) {
-         const fx = new Uint8Array(Kx),
-           cx = new Uint8Array(rx, Hx);
-         let Tx = 0;
-         for (let px = 0; px < Ex; px++)
-           for (let Ex = 0; Ex < xx; Ex++) {
-             const Hx = 3 * (Ex + px * xx);
-             fx[Tx] = cx[Hx + vx], fx[Tx + 1] = cx[Hx + Bx], fx[Tx + 2] = cx[Hx + ox], Tx += 3
+       static fromJSON(TT) {
+         if (!Array.isArray(TT) || TT.length % 2 || TT.some((TT => "number" != typeof TT))) throw new RangeError("Invalid JSON representation of ChangeDesc");
+         return new ET(TT)
+       }
+       static create(TT) {
+         return new ET(TT)
+       }
+     }
+     class iT extends ET {
+       constructor(TT, wT) {
+         super(TT), this.inserted = wT
+       }
+       apply(TT) {
+         if (this.length != TT.length) throw new RangeError("Applying change set to a document with the wrong length");
+         return jT(this, ((wT, NT, dT, yT, rT) => TT = TT.replace(dT, dT + (NT - wT), rT)), !1), TT
+       }
+ ... (14 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L296` → after: `L590-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L590-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/337.js#L590-L592) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/337.js#L296)

```diff
-         return fx
+           yT += rT
+         }
+         return new iT(wT, NT)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L298-L305` → after: `L594-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L594-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/337.js#L594-L619) · [Before (L298-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/337.js#L298-L305)

```diff
-       static _GetLuminanceArrayBuffer(xx, Ex, Hx, Kx, rx) {
-         const vx = new Uint8Array(Kx),
-           Bx = new Uint8Array(rx, Hx);
-         let ox = 0;
-         for (let fx = 0; fx < Ex; fx++)
-           for (let Ex = 0; Ex < xx; Ex++) {
-             const Hx = Ex + fx * xx;
-             vx[ox] = Bx[Hx], ox++
+       compose(TT) {
+         return this.empty ? TT : TT.empty ? this : qT(this, TT, !0)
+       }
+       map(TT) {
+         let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return TT.empty ? this : PT(this, TT, wT, !0)
+       }
+       iterChanges(TT) {
+         jT(this, TT, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
+       }
+       get desc() {
+         return ET.create(this.sections)
+       }
+       filter(TT) {
+         let wT = [],
+           NT = [],
+ ... (10 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L309-L318` → after: `L642-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L642-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/337.js#L642-L644) · [Before (L309-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/337.js#L309-L318)

```diff
-       static UploadDDSLevels(xx, Ex, Hx, Kx, Bx, fx) {
-         let cx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
-           jx = arguments.length > 7 ? arguments[7] : void 0,
-           Yx = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
-           Sx = null;
-         Kx.sphericalPolynomial && (Sx = []);
-         const dx = !!xx.getCaps().s3tc;
-         Ex.generateMipMaps = Bx;
-         const Gx = new Int32Array(Hx.buffer, Hx.byteOffset, 31);
-         let ux, ax, Rx, tx, Ax, bx, Qx, nx = 0,
+       static of (TT, wT, NT) {
+         let dT = [],
+           yT = [],
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L320-L354` → after: `L646-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L646-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/337.js#L646-L689) · [Before (L320-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/337.js#L320-L354)

```diff
-           Dx = 1;
-         if (542327876 !== Gx[0]) return void rx.d.Error("Invalid magic number in DDS header");
-         if (!Kx.isFourCC && !Kx.isRGB && !Kx.isLuminance) return void rx.d.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
-         if (Kx.isCompressed && !dx) return void rx.d.Error("Compressed textures are not supported on this platform.");
-         let Fx = Gx[22];
-         tx = Gx[1] + 4;
-         let Xx = !1;
-         if (Kx.isFourCC) switch (ux = Gx[21], ux) {
-           case Tx:
-             Dx = 8, wx = 33777;
-             break;
-           case px:
-             Dx = 16, wx = 33778;
-             break;
-           case hx:
-             Dx = 16, wx = 33779;
- ... (19 more removed lines; see GitHub link above)
+           xT = null;
+ 
+         function YT() {
+           if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !dT.length) return;
+           rT < wT && cT(dT, wT - rT, -1);
+           let TT = new iT(dT, yT);
+           xT = xT ? xT.compose(TT.map(xT)) : TT, dT = [], yT = [], rT = 0
+         }
+         return function TT(GT) {
+           if (Array.isArray(GT))
+             for (let wT of GT) TT(wT);
+           else if (GT instanceof iT) {
+             if (GT.length != wT) throw new RangeError(`Mismatched change set length (got ${GT.length}, expected ${wT})`);
+             YT(), xT = xT ? xT.compose(GT.map(xT)) : GT
+           } else {
+             let {
+ ... (28 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L361-L409` → after: `L693-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L693-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/337.js#L693-L768) · [Before (L361-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/337.js#L361-L409)

```diff
-         var qx;
-         const gx = Zx._ExtractLongWordOrder(Gx[23]),
-           Vx = Zx._ExtractLongWordOrder(Gx[24]),
-           Ix = Zx._ExtractLongWordOrder(Gx[25]),
-           lx = Zx._ExtractLongWordOrder(Gx[26]);
-         Xx && (wx = xx._getRGBABufferInternalSizedFormat(Kx.textureType)), bx = 1, Gx[2] & ox && !1 !== Bx && (bx = Math.max(1, Gx[7]));
-         const yx = jx || 0,
-           Ux = xx.getCaps();
-         for (let rx = yx; rx < fx; rx++) {
-           for (ax = Gx[4], Rx = Gx[3], Qx = 0; Qx < bx; ++Qx) {
-             if (-1 === cx || cx === Qx) {
-               const vx = -1 === cx ? Qx : 0;
-               if (!Kx.isCompressed && Kx.isFourCC) {
-                 Ex.format = 5, nx = ax * Rx * 4;
-                 let Kx = null;
-                 if (xx._badOS || xx._badDesktopOS || !Ux.textureHalfFloat && !Ux.textureFloat) 128 === Fx ? (Kx = Zx._GetFloatAsUIntRGBAArrayBuffer(ax, Rx, Hx.byteOffset + tx, nx, Hx.buffer, vx), Sx && 0 == vx && Sx.push(Zx._GetFloatRGBAArrayBuffer(ax, Rx, Hx.byteOffset + tx, nx, … [truncated]
- ... (33 more removed lines; see GitHub link above)
+         return new iT(wT, NT)
+       }
+       static createSet(TT, wT) {
+         return new iT(TT, wT)
+       }
+     }
+ 
+     function cT(TT, wT, NT) {
+       let dT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       if (0 == wT && NT <= 0) return;
+       let yT = TT.length - 2;
+       yT >= 0 && NT <= 0 && NT == TT[yT + 1] ? TT[yT] += wT : yT >= 0 && 0 == wT && 0 == TT[yT] ? TT[yT + 1] += NT : dT ? (TT[yT] += wT, TT[yT + 1] += NT) : TT.push(wT, NT)
+     }
+ 
+     function KT(TT, wT, NT) {
+       if (0 == NT.length) return;
+ ... (60 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L411` → after: `L770-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L770-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/337.js#L770-L962) · [Before (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/337.js#L411)

```diff
-             tx += Fx ? ax * Rx * (Fx / 8) : nx, ax *= .5, Rx *= .5, ax = Math.max(1, ax), Rx = Math.max(1, Rx)
+             cT(dT, TT, GT < rT.i ? rT.ins : 0), yT && GT < rT.i && KT(yT, dT, rT.text), GT = rT.i, rT.forward(rT.len - wT)
+           }
+         }
+       }
+     }
+ 
+     function qT(TT, wT) {
+       let NT = [],
+         dT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
+         yT = new zT(TT),
+         rT = new zT(wT),
+         xT = 0;
+       for (let YT = !1;;) {
+         if (++xT > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
+         if (yT.done && rT.done) return dT ? iT.createSet(NT, dT) : ET.create(NT);
+         if (0 == yT.ins) cT(NT, yT.len, 0, YT), yT.next();
+ ... (177 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L413-L429` → after: `L964-L2146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L964-L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/337.js#L964-L2146) · [Before (L413-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/337.js#L413-L429)

```diff
-           if (void 0 !== jx) break
-         }
-         Sx && Sx.length > 0 ? Kx.sphericalPolynomial = vx.d.ConvertCubeMapToSphericalPolynomial({
-           size: Gx[4],
-           right: Sx[0],
-           left: Sx[1],
-           up: Sx[2],
-           down: Sx[3],
-           front: Sx[4],
-           back: Sx[5],
-           format: 5,
-           type: 1,
-           gammaSpace: !1
-         }) : Kx.sphericalPolynomial = void 0
-       }
-     }
- ... (1 more removed lines; see GitHub link above)
+         }
+         return new aT(TT, wT)
+       }
+     }
+ 
+     function pT(TT, wT) {
+       for (let NT of TT.Am)
+         if (NT.to > wT) throw new RangeError("Selection points outside of document")
+     }
+     let nT = 0;
+     class vT {
+       constructor(TT, wT, NT, dT, yT) {
+         this.combine = TT, this.compareInput = wT, this.compare = NT, this.isStatic = dT, this.id = nT++, this.default = TT([]), this.extensions = "function" == typeof yT ? yT(this) : yT
+       }
+       get reader() {
+         return this
+ ... (1167 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/338.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/338.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31)

#### 1. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/338.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/338.js#L2)

```diff
- export const ids = [337, 338];
+ export const ids = [338];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4-L40` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/338.js#L4-L7) · [Before (L4-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/338.js#L4-L40)

```diff
-   53975: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       _DDSTextureLoader: () => vx
-     });
-     var Kx = Hx(41522),
-       rx = Hx(53956);
-     class vx {
-       constructor() {
-         this.supportCascades = !0
-       }
-       loadCubeData(xx, Ex, Hx, vx) {
-         const Bx = Ex.bS();
-         let ox, fx = !1,
-           cx = 1e3;
-         if (Array.isArray(xx))
-           for (let Kx = 0; Kx < xx.length; Kx++) {
- ... (21 more removed lines; see GitHub link above)
+   53453: TT => {
+     function wT(TT) {
+       var wT = new Error("Cannot find module '" + TT + "'");
+       throw wT.code = "MODULE_NOT_FOUND", wT
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L43` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/338.js#L11) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/338.js#L43)

```diff
-   53962: (xx, Ex, Hx) => {
+   53514: (TT, wT, NT) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L45` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/338.js#L13-L14) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/338.js#L45)

```diff
-       d: () => cx
+       c: () => dT,
+       e: () => yT
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L47-L103` → after: `L16-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L16-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/338.js#L16-L19) · [Before (L47-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/338.js#L47-L103)

```diff
-     var Kx = Hx(41527),
-       rx = Hx(41544),
-       vx = Hx(41522),
-       Bx = Hx(41529),
-       ox = Hx(41593);
-     class fx {
-       constructor(xx, Ex, Hx, Kx) {
-         this.name = xx, this.worldAxisForNormal = Ex, this.worldAxisForFileX = Hx, this.worldAxisForFileY = Kx
-       }
-     }
-     class cx {
-       static _NearestPow2Floor(xx) {
-         return xx <= 1 ? 1 : 1 << Math.floor(Math.log2(xx))
-       }
-       static ConvertCubeMapTextureToSphericalPolynomial(xx) {
-         if (!xx.isCube) return null;
- ... (41 more removed lines; see GitHub link above)
+     const dT = "Sends one question to the AI",
+       yT = {
+         title: dT,
+         "data-asks-ai": !0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L186` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/338.js#L22) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/338.js#L186)

```diff
-   53956: (xx, Ex, Hx) => {
+   53427: (TT, wT, NT) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L188` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/338.js#L24) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/338.js#L188)

```diff
-       DDSTools: () => Zx
+       b: () => dT
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L190-L195` → after: `L26-L3002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L26-L3002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/338.js#L26-L3002) · [Before (L190-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/338.js#L190-L195)

```diff
-     var Kx = Hx(41544),
-       rx = Hx(41392),
-       vx = Hx(53962),
-       Bx = Hx(41617);
-     const ox = 131072,
-       fx = 131072;
+     const dT = String.raw`
+ 	/** The ID of the player running the code.
+ 	 *
+ 	 * Lobby code usually has nobody running it, so this is null.
+ 	 */
+ 	declare const myId: string | null
+ 	/** The position of the code block or press to code board */
+ 	declare const thisPos: [number, number, number]
+ 	/** The owner of the current custom lobby */
+ 	declare const lobbyOwnerId: string | null
+ 
+ 	interface Console {
+ 		/** Log a message to chat. */
+ 		log(message: any): void
+ 	}
+ 	declare const console: Console
+ ... (2961 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L198` → after: `L4348-L4349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4348-L4349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/338.js#L4348-L4349) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/338.js#L198)

```diff
-       return xx.charCodeAt(0) + (xx.charCodeAt(1) << 8) + (xx.charCodeAt(2) << 16) + (xx.charCodeAt(3) << 24)
+       var wT = new Error("Cannot find module '" + TT + "'");
+       throw wT.code = "MODULE_NOT_FOUND", wT
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L200-L469` → after: `L4351-L4360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4351-L4360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/338.js#L4351-L4360) · [Before (L200-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/338.js#L200-L469)

```diff
-     const Tx = cx("DXT1"),
-       px = cx("DXT3"),
-       hx = cx("DXT5"),
-       Px = cx("DX10");
-     class Zx {
-       static GetDDSInfo(xx) {
-         const Ex = new Int32Array(xx.buffer, xx.byteOffset, 31),
-           Hx = new Int32Array(xx.buffer, xx.byteOffset, 35);
-         let Kx = 1;
-         Ex[2] & ox && (Kx = Math.max(1, Ex[7]));
-         const rx = Ex[21],
-           vx = rx === Px ? Hx[32] : 0;
-         let Bx = 0;
-         switch (rx) {
-           case 113:
-             Bx = 2;
- ... (254 more removed lines; see GitHub link above)
+     wT.keys = () => [], wT.resolve = wT, wT.id = 53501, TT.exports = wT
+   },
+   53445: () => {},
+   53491: () => {},
+   53470: () => {},
+   53504: () => {},
+   53484: () => {},
+   53476: () => {},
+   53464: () => {},
+   53495: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/339.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/339.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L4-L1668` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/339.js#L4) · [Before (L4-L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/339.js#L4-L1668)

```diff
-   53984: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       _ENVTextureLoader: () => sx
-     });
-     var Kx = Hx(41470),
-       rx = Hx(41527),
-       vx = Hx(41544),
-       Bx = Hx(41522),
-       ox = Hx(41354),
-       fx = Hx(41554),
-       cx = (Hx(41630), Hx(41556)),
-       Tx = Hx(41657),
-       px = Hx(41363),
-       hx = Hx(41384),
-       Px = Hx(41563),
-       Zx = Hx(41586),
- ... (1649 more removed lines; see GitHub link above)
+   53436: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1670-L1671` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/339.js#L6) · [Before (L1670-L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/339.js#L1670-L1671)

```diff
-       c: () => cx,
-       f: () => Tx
+       e: () => dT
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1673-L1680` → after: `L8-L1403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L8-L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/339.js#L8-L1403) · [Before (L1673-L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/339.js#L1673-L1680)

```diff
-     var Kx = Hx(41691),
-       rx = Hx(41792),
-       vx = Hx(41363),
-       Bx = Hx(41384),
-       ox = Hx(41882);
-     const fx = {
-       positions: [1, 1, -1, 1, -1, -1, 1, -1],
-       indices: [0, 1, 2, 0, 2, 3]
+     const dT = String.raw`interface Map<K, V> {
+     clear(): void;
+     /**
+      * @returns true if an element in the Map existed and has been removed, or false if the element does not exist.
+      */
+     delete(key: K): boolean;
+     /**
+      * Executes a provided function once per each key/value pair in the Map, in insertion order.
+      */
+     forEach(callbackfn: (value: V, key: K, map: Map<K, V>) => void, thisArg?: any): void;
+     /**
+      * Returns a specified element from the Map object. If the value that is associated to the provided key is an object, then you will get a reference to that object and any change made to that object will effectively modify it inside the Map.
+      * @returns Returns the element associated with the specified key. If no element is associated with the specified key, undefined is returned.
+      */
+     get(key: K): V | undefined;
+     /**
+ ... (1380 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1682-L2139` → after: `L1405-L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1405-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/339.js#L1405-L1413) · [Before (L1682-L2139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/339.js#L1682-L2139)

```diff
-     class cx {
-       constructor(xx) {
-         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fx;
-         this._fullscreenViewport = new rx.c(0, 0, 1, 1);
-         const Hx = Ex.positions ?? fx.positions,
-           vx = Ex.indices ?? fx.indices;
-         this.engine = xx, this._vertexBuffers = {
-           [Kx.m.PositionKind]: new Kx.m(xx, Hx, Kx.m.PositionKind, !1, !1, 2)
-         }, this._indexBuffer = xx.createIndexBuffer(vx), this._indexBufferLength = vx.length, this._onContextRestoredObserver = xx.uHx.add((() => {
-           this._indexBuffer = xx.createIndexBuffer(vx);
-           for (const xx in this._vertexBuffers) {
-             this._vertexBuffers[xx]._rebuild()
-           }
-         }))
-       }
-       setViewport() {
- ... (442 more removed lines; see GitHub link above)
+ }
+ 
+ interface ReadonlyArray<T> {
+     /**
+      * Is an object whose properties have the value 'true'
+      * when they will be absent when used in a 'with' statement.
+      */
+     readonly [Symbol.unscopables]: {
+         [K in keyof readonly any[]]?: boolean;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L2141` → after: `L1415-L7375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1415-L7375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/339.js#L1415-L7375) · [Before (L2141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/339.js#L2141)

```diff
-     let ux = !1;
+ }
+ 
+ interface Map<K, V> {
+     readonly [Symbol.toStringTag]: string;
+ }
+ 
+ interface Set<T> {
+     readonly [Symbol.toStringTag]: string;
+ }
+ 
+ interface JSON {
+     readonly [Symbol.toStringTag]: string;
+ }
+ 
+ interface Function {
+     /**
+ ... (5945 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L2143-L2147` → after: `L7377-L7378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR7377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L7377-L7378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/339.js#L7377-L7378) · [Before (L2143-L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/339.js#L2143-L2147)

```diff
-     function ax() {
-       if (ux) return;
-       ux = !0;
-       vx.e.DumpData = Sx, vx.e.DumpDataAsync = Yx, vx.e.DumpFramebuffer = jx
-     }
+ export {}
+ `
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/340.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/340.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4-L6` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/340.js#L4-L16) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/340.js#L4-L6)

```diff
-   53971: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       _IESTextureLoader: () => ox
+   53440: (TT, wT, NT) => {
+     function dT() {
+       return dT = Object.assign ? Object.assign.bind() : function(TT) {
+         for (var wT = 1; wT < arguments.length; wT++) {
+           var NT = arguments[wT];
+           for (var dT in NT)({}).hasOwnProperty.call(NT, dT) && (TT[dT] = NT[dT])
+         }
+         return TT
+       }, dT.apply(null, arguments)
+     }
+     NT.d(wT, {
+       b: () => mT,
+       d: () => YT
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8` → after: `L18-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L18-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/340.js#L18-L117) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/340.js#L8)

```diff
-     var Kx = Hx(41544);
+     var yT = !1;
+     try {
+       yT = "undefined" !== typeof localStorage
+     } catch (BT) {}
+     var rT = "undefined" !== typeof process,
+       xT = yT && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || rT && {
+         NODE_ENV: "production",
+         PUBLIC_URL: "",
+         WDS_SOCKET_HOST: void 0,
+         WDS_SOCKET_PATH: void 0,
+         WDS_SOCKET_PORT: void 0,
+         FAST_REFRESH: !0,
+         REACT_APP_DEV_URLS: "false"
+       }.DEBUG ? console.log : function(TT) {
+         return ""
+       };
+ ... (84 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11` → after: `L120-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L120-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/340.js#L120-L197) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/340.js#L11)

```diff
-       return xx.split(" ").filter((xx => "" !== xx)).map((xx => parseFloat(xx)))
+       throw new Error("Method '" + TT + "' is not implemented.")
+     }
+ 
+     function oT(TT, wT) {
+       return function() {
+         for (var NT = arguments.length, dT = new Array(NT), yT = 0; yT < NT; yT++) dT[yT] = arguments[yT];
+         var rT = wT.apply(void 0, dT),
+           YT = "string" === typeof rT ? rT.slice(0, 80) + "..." : rT;
+         return xT.apply(void 0, ["> " + TT].concat(dT)), xT("< " + YT), rT
+       }
+     }
+     var VT = function(TT) {
+         return dT({}, TT.getDefaultCompilerOptions(), {
+           jsx: TT.JsxEmit.React,
+           strict: !0,
+           esModuleInterop: !0,
+ ... (62 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L15-L88` → after: `L201-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L201-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/340.js#L201-L218) · [Before (L15-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/340.js#L15-L88)

```diff
-       for (; Hx.length !== Ex;) {
-         const Ex = rx(xx.lines[xx.index++]);
-         Hx.push(...Ex)
-       }
-     }
- 
-     function Bx(xx, Ex, Hx) {
-       let rx = 0,
-         vx = 0,
-         Bx = 0,
-         ox = 0,
-         fx = 0,
-         cx = 0;
-       for (let Kx = 0; Kx < xx.numberOfHorizontalAngles - 1; Kx++)
-         if (Hx < xx.horizontalAngles[Kx + 1] || Kx === xx.numberOfHorizontalAngles - 2) {
-           vx = Kx, Bx = xx.horizontalAngles[Kx], ox = xx.horizontalAngles[Kx + 1];
- ... (58 more removed lines; see GitHub link above)
+       var yT = new Map;
+       return {
+         compilerHost: dT({}, TT, {
+           getCanonicalFileName: function(TT) {
+             return TT
+           },
+           getDefaultLibFileName: function() {
+             return "/" + NT.getDefaultLibFileName(wT)
+           },
+           getNewLine: function() {
+             return TT.newLine
+           },
+           getSourceFile: function(dT, rT) {
+             var xT, YT;
+             return yT.get(dT) || (YT = NT.createSourceFile(dT, TT.readFile(dT), null != (xT = null != rT ? rT : wT.target) ? xT : VT(NT).target, !1), yT.set(YT.fileName, YT), YT)
+           },
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L90-L99` → after: `L220-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L220-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/340.js#L220-L228) · [Before (L90-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/340.js#L90-L99)

```diff
-           return {
-             width: 180,
-             height: 1,
-             data: Tx
-           }
-         }(new Uint8Array(xx.buffer, xx.byteOffset, xx.byteLength));
-         Hx(Kx.width, Kx.height, !!Ex.useMipMaps, !1, (() => {
-           const xx = Ex.bS();
-           Ex.type = 1, Ex.format = 6, Ex._gammaSpace = !1, xx._uploadDataToTextureDirectly(Ex, Kx.data)
-         }))
+         }),
+         updateFile: function(wT) {
+           var NT = yT.has(wT.fileName);
+           return TT.writeFile(wT.fileName, wT.text), yT.set(wT.fileName, wT), NT
+         },
+         deleteFile: function(wT) {
+           var NT = yT.has(wT.fileName);
+           return yT.delete(wT.fileName), TT.deleteFile(wT.fileName), NT
+         }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/341.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/341.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L4-L23` → after: `L4-L2266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L4-L2266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/341.js#L4-L2266) · [Before (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/341.js#L4-L23)

```diff
-   53979: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       _BasisTextureLoader: () => dx
-     });
-     var Kx, rx = Hx(41636),
-       vx = Hx(41392),
-       Bx = Hx(43572),
-       ox = Hx(41354);
- 
-     function fx() {
-       const xx = 0,
-         Ex = 1,
-         Hx = 2,
-         Kx = 3,
-         rx = 6,
-         vx = 8,
- ... (4 more removed lines; see GitHub link above)
+   53460: (TT, wT, NT) => {
+     var dT = "/index.js",
+       yT = {};
+     (TT => {
+       var wT = Object.defineProperty,
+         yT = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (TT, NT) => {
+           for (var dT in NT) wT(TT, dT, {
+             get: NT[dT],
+             enumerable: !0
+           })
+         }),
+         rT = {};
+       yT(rT, {
+         ANONYMOUS: () => C9,
+         AccessFlags: () => or,
+         AssertionLevel: () => MN,
+ ... (2247 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L25-L28` → after: `L2268-L2304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR2268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L2268-L2304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/341.js#L2268-L2304) · [Before (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/341.js#L25-L28)

```diff
-       function Tx(xx, Ex, Hx, Kx, rx) {
-         const vx = xx.getImageTranscodedSizeInBytes(Ex, Hx, Kx);
-         let Bx = new Uint8Array(vx);
-         if (!xx.transcodeImage(Bx, Ex, Hx, Kx, 1, 0)) return null;
+       function hT(TT) {
+         return void 0 !== TT ? TT.length : 0
+       }
+ 
+       function mT(TT, wT) {
+         if (void 0 !== TT)
+           for (let NT = 0; NT < TT.length; NT++) {
+             const dT = wT(TT[NT], NT);
+             if (dT) return dT
+           }
+       }
+ 
+       function WT(TT, wT) {
+         if (void 0 !== TT)
+           for (let NT = TT.length - 1; NT >= 0; NT--) {
+             const dT = wT(TT[NT], NT);
+ ... (21 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L30-L42` → after: `L2306-L124514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR2306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L2306-L124514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/341.js#L2306-L124514) · [Before (L30-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/341.js#L30-L42)

```diff
-           Bx = function(xx, Ex, Hx, Kx) {
-             const rx = new Uint16Array(4),
-               vx = new Uint16Array(Hx * Kx),
-               Bx = Hx / 4,
-               ox = Kx / 4;
-             for (let fx = 0; fx < ox; fx++)
-               for (let Kx = 0; Kx < Bx; Kx++) {
-                 const ox = Ex + 8 * (fx * Bx + Kx);
-                 rx[0] = xx[ox] | xx[ox + 1] << 8, rx[1] = xx[ox + 2] | xx[ox + 3] << 8, rx[2] = (2 * (31 & rx[0]) + 1 * (31 & rx[1])) / 3 | (2 * (2016 & rx[0]) + 1 * (2016 & rx[1])) / 3 & 2016 | (2 * (63488 & rx[0]) + 1 * (63488 & rx[1])) / 3 & 63488, rx[3] = (2 * (31 & rx[1]) +  … [truncated]
-                 for (let Ex = 0; Ex < 4; Ex++) {
-                   const Bx = xx[ox + 4 + Ex];
-                   let cx = (4 * fx + Ex) * Hx + 4 * Kx;
-                   vx[cx++] = rx[3 & Bx], vx[cx++] = rx[Bx >> 2 & 3], vx[cx++] = rx[Bx >> 4 & 3], vx[cx] = rx[Bx >> 6 & 3]
+           let NT = 0;
+           for (const yT of TT) dT = wT(dT, yT, NT), NT++
+         }
+         return dT
+       }
+ 
+       function ST(TT, wT, NT) {
+         const dT = [];
+         Ad.assertEqual(TT.length, wT.length);
+         for (let yT = 0; yT < TT.length; yT++) dT.push(NT(TT[yT], wT[yT], yT));
+         return dT
+       }
+ 
+       function AT(TT, wT) {
+         if (TT.length <= 1) return TT;
+         const NT = [];
+ ... (122193 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L46` → after: `L124865-L124872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR124865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L124865-L124872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/341.js#L124865-L124872) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/341.js#L46)

```diff
-           }(Bx, 0, xx.getImageWidth(Ex, Hx) + 3 & -4, xx.getImageHeight(Ex, Hx) + 3 & -4)
+           }(TT, wT, dT),
+           {
+             line: rT,
+             character: xT
+           } = yG(TG(yT), NT);
+         return {
+           line: rT + 1,
+           offset: xT + 1
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L50-L58` → after: `L124875-L125330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR124875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L124875-L125330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/341.js#L124875-L125330) · [Before (L50-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/341.js#L50-L58)

```diff
-       onmessage = px => {
-         if ("init" === px.data.action) {
-           if (px.data.url) try {
-             importScripts(px.data.url)
-           } catch (hx) {
-             postMessage({
-               action: "error",
-               error: hx
-             })
+ 
+       function dkT(TT, wT, NT) {
+         let {
+           fileName: dT,
+           textSpan: yT,
+           contextSpan: rT,
+           isWriteAccess: xT,
+           isDefinition: YT
+         } = wT, {
+           disableLineTextInReferences: GT
+         } = NT;
+         const oT = Ad.checkDefined(TT.getScriptInfo(dT)),
+           VT = TkT(yT, rT, oT),
+           hT = GT ? void 0 : function(TT, wT) {
+             const NT = TT.lineToTextSpan(wT.start.line - 1);
+             return TT.getSnapshot().getText(NT.start, tG(NT)).replace(/\r|\n/g, "")
+ ... (440 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L60-L64` → after: `L125332-L125384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR125332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L125332-L125384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/341.js#L125332-L125384) · [Before (L60-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/341.js#L60-L64)

```diff
-           cx || (cx = BASIS({
-             wasmBinary: px.data.wasmBinary
-           })), null !== cx && cx.then((xx => {
-             BASIS = xx, xx.initializeBasis(), postMessage({
-               action: "init"
+           lineCount() {
+             return this.totalLines
+           }
+         },
+         WkT = class {
+           constructor(TT) {
+             this.text = TT
+           }
+           isLeaf() {
+             return !0
+           }
+           walk(TT, wT, NT) {
+             NT.leaf(TT, wT, this)
+           }
+           charCount() {
+             return this.text.length
+ ... (37 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L66-L75` → after: `L125386-L125404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR125386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L125386-L125404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/341.js#L125386-L125404) · [Before (L66-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/341.js#L66-L75)

```diff
-           }))
-         } else if ("transcode" === px.data.action) {
-           const cx = px.data.config,
-             hx = px.data.imageData,
-             Px = new BASIS.BasisFile(hx),
-             Zx = function(xx) {
-               const Ex = xx.getHasAlpha(),
-                 Hx = xx.getNumImages(),
-                 Kx = [];
-               for (let rx = 0; rx < Hx; rx++) {
+           }
+           enqueueInstallTypingsRequest(TT, wT, NT) {
+             const dT = uMT(TT, wT, NT);
+             this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Scheduling throttled operation:${e1(dT)}`), this.activeRequestCount < this.maxActiveRequestCount ? this.scheduleRequest(dT) : (this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Deferring request for: ${dT … [truncated]
+           }
+           handleMessage(TT) {
+             var wT, NT;
+             switch (this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Received response:${e1(TT)}`), TT.kind) {
+               case D1:
+                 this.typesRegistryCache = new Map(Object.entries(TT.typesRegistry));
+                 break;
+               case A1: {
+                 const dT = null == (wT = this.packageInstalledPromise) ? void 0 : wT.get(TT.id);
+                 Ad.assertIsDefined(dT, "Should find the promise for package install"), null == (NT = this.packageInstalledPromise) || NT.delete(TT.id), TT.success ? dT.resolve({
+                   successMessage: TT.message
+                 }) : dT.reject(TT.message), this.projectService.updateTypingsForProject(TT), this.event(TT, "setTypings");
+ ... (3 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L77` → after: `L125406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR125406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L125406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/341.js#L125406) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/341.js#L77)

```diff
-                     levels: []
+                     message: TT.message
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L79-L80` → after: `L125408-L125422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR125408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L125408-L125422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/341.js#L125408-L125422) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/341.js#L79-L80)

```diff
-                   Hx = xx.getNumLevels(rx);
-                 for (let Kx = 0; Kx < Hx; Kx++) {
+                   NT = "typesInstallerInitializationFailed";
+                 this.event(wT, NT);
+                 break
+               }
+               case M1: {
+                 const wT = {
+                     eventId: TT.eventId,
+                     packages: TT.packagesToInstall
+                   },
+                   NT = "beginInstallTypes";
+                 this.event(wT, NT);
+                 break
+               }
+               case u1: {
+                 if (this.telemetryEnabled) {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L82-L85` → after: `L125424-L125432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR125424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L125424-L125432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/341.js#L125424-L125432) · [Before (L82-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/341.js#L82-L85)

```diff
-                     width: xx.getImageWidth(rx, Kx),
-                     height: xx.getImageHeight(rx, Kx)
-                   };
-                   Ex.levels.push(Hx)
+                       telemetryEventName: "typingsInstalled",
+                       payload: {
+                         installedPackages: TT.packagesToInstall.join(","),
+                         installSuccess: TT.installSuccess,
+                         typingsInstallerVersion: TT.typingsInstallerVersion
+                       }
+                     },
+                     NT = "telemetry";
+                   this.event(wT, NT)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L87-L91` → after: `L125434-L125441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR125434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L125434-L125441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/341.js#L125434-L125441) · [Before (L87-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/341.js#L87-L91)

```diff
-                 Kx.push(Ex)
-               }
-               return {
-                 hasAlpha: Ex,
-                 images: Kx
+                 const wT = {
+                     eventId: TT.eventId,
+                     packages: TT.packagesToInstall,
+                     success: TT.installSuccess
+                   },
+                   NT = "endInstallTypes";
+                 this.event(wT, NT);
+                 break
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L93-L114` → after: `L125443-L125453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR125443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L125443-L125453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/341.js#L125443-L125453) · [Before (L93-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/341.js#L93-L114)

```diff
-             }(Px);
-           let jx = px.data.ignoreSupportedFormats ? null : function(cx, Tx) {
-               let px = null;
-               cx.supportedCompressionFormats && (px = cx.supportedCompressionFormats.astc ? ox : cx.supportedCompressionFormats.bc7 ? rx : cx.supportedCompressionFormats.s3tc ? Tx.hasAlpha ? Kx : Hx : cx.supportedCompressionFormats.pvrtc ? Tx.hasAlpha ? Bx : vx : cx.supportedComp … [truncated]
-               return px
-             }(px.data.config, Zx),
-             Yx = !1;
-           null === jx && (Yx = !0, jx = Zx.hasAlpha ? Kx : Hx);
-           let Sx = !0;
-           Px.startTranscoding() || (Sx = !1);
-           const dx = [];
-           for (let xx = 0; xx < Zx.images.length && Sx; xx++) {
-             const Ex = Zx.images[xx];
-             if (void 0 === cx.loadSingleImage || cx.loadSingleImage === xx) {
-               let Hx = Ex.levels.length;
-               !1 === cx.loadMipmapLevels && (Hx = 1);
- ... (6 more removed lines; see GitHub link above)
+               case S1:
+                 this.projectService.updateTypingsForProject(TT);
+                 break;
+               case R1:
+                 for (this.activeRequestCount > 0 ? this.activeRequestCount-- : Ad.fail("TIAdapter:: Received too many responses"); !this.requestQueue.isEmpty();) {
+                   const TT = this.requestQueue.dequeue();
+                   if (this.requestMap.get(TT.projectName) === TT) {
+                     this.requestMap.delete(TT.projectName), this.scheduleRequest(TT);
+                     break
+                   }
+                   this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Skipping defunct request for: ${TT.projectName}`)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L116-L196` → after: `L125455-L125575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR125455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L125455-L125575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/341.js#L125455-L125575) · [Before (L116-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/341.js#L116-L196)

```diff
-                 Hx.transcodedPixels = rx, dx.push(Hx.transcodedPixels.buffer)
-               }
-             }
-           }
-           Px.close(), Px.delete(), Yx && (jx = -1), Sx ? postMessage({
-             action: "transcode",
-             success: Sx,
-             id: px.data.id,
-             fileInfo: Zx,
-             format: jx
-           }, dx) : postMessage({
-             action: "transcode",
-             success: Sx,
-             id: px.data.id
-           })
-         }
- ... (65 more removed lines; see GitHub link above)
+                 this.projectService.updateTypingsForProject(TT), this.event(TT, "setTypings");
+                 break;
+               case k1:
+                 this.projectService.watchTypingLocations(TT)
+             }
+           }
+           scheduleRequest(wT) {
+             this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Scheduling request for: ${wT.projectName}`), this.activeRequestCount++, this.host.setTimeout((() => {
+               this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Sending request:${e1(wT)}`), this.installer.send(wT)
+             }), TT.requestDelayMillis, `${wT.projectName}::${wT.kind}`)
+           }
+         };
+       BkT.requestDelayMillis = 100;
+       var FkT = BkT,
+         RkT = {};
+       yT(RkT, {
+ ... (105 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L233` → after: `L125578-L125580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR125578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L125578-L125580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/341.js#L125578-L125580) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/341.js#L233)

```diff
-         if (void 0 === Hx) throw "The chosen Basis transcoder format is not currently supported";
+       })
+     })({
+       get exports() {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L236-L283` → after: `L125583-L125584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR125583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L125583-L125584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/341.js#L125583-L125584) · [Before (L236-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/341.js#L236-L283)

```diff
-       TranscodeAsync: Zx,
-       LoadTextureFromTranscodeResult: Yx
-     };
-     class dx {
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData(xx, Ex, Hx, Kx, vx) {
-         if (Array.isArray(xx)) return;
-         const Bx = Ex.bS().getCaps(),
-           ox = {
-             supportedCompressionFormats: {
-               etc1: !!Bx.etc1,
-               s3tc: !!Bx.s3tc,
-               pvrtc: !!Bx.pvrtc,
-               etc2: !!Bx.etc2,
- ... (32 more removed lines; see GitHub link above)
+       set exports(wT) {
+         yT = wT, TT.exports && (TT.exports = wT)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L285` → after: `L125586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR125586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/341.js#L125586) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/341.js#L285)

```diff
-     }
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/342.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/342.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/342.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/342.js#L4-L6)

```diff
-   54005: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       _HDRTextureLoader: () => Tx
+   53755: (TT, wT, NT) => {
+     NT.d(wT, {
+       collectImportedWorldCodePluginNames: () => oT
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8-L74` → after: `L8-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/342.js#L8-L22) · [Before (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/342.js#L8-L74)

```diff
-     var Kx = Hx(41527);
-     class rx {
-       static ConvertPanoramaToCubemap(xx, Ex, Hx, Kx) {
-         let rx, vx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           Bx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-         if (!xx) throw "ConvertPanoramaToCubemap: input cannot be null";
-         if (xx.length != Ex * Hx * 3) {
-           if (xx.length != Ex * Hx * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
-           rx = 4
-         } else rx = 3;
-         return {
-           front: this.CreateCubemapTexture(Kx, this.FACE_FRONT, xx, Ex, Hx, vx, Bx, rx),
-           back: this.CreateCubemapTexture(Kx, this.FACE_BACK, xx, Ex, Hx, vx, Bx, rx),
-           left: this.CreateCubemapTexture(Kx, this.FACE_LEFT, xx, Ex, Hx, vx, Bx, rx),
-           right: this.CreateCubemapTexture(Kx, this.FACE_RIGHT, xx, Ex, Hx, vx, Bx, rx),
-           up: this.CreateCubemapTexture(Kx, this.FACE_UP, xx, Ex, Hx, vx, Bx, rx),
- ... (51 more removed lines; see GitHub link above)
+     var dT = NT(4075),
+       yT = NT(40643),
+       rT = NT(53460),
+       xT = NT.n(rT);
+ 
+     function YT(TT) {
+       return xT().isImportDeclaration(TT) && xT().isStringLiteral(TT.moduleSpecifier) && function(TT) {
+         const wT = TT.importClause;
+         if (!wT) return !0;
+         if (wT.isTypeOnly) return !1;
+         const NT = wT.namedBindings;
+         return !(NT && !xT().isNamespaceImport(NT)) || !!wT.name || NT.elements.some((TT => !TT.isTypeOnly))
+       }(TT) || xT().isExportDeclaration(TT) && TT.moduleSpecifier && xT().isStringLiteral(TT.moduleSpecifier) && function(TT) {
+         return !TT.isTypeOnly && (!TT.exportClause || !xT().isNamedExports(TT.exportClause) || 0 === TT.exportClause.elements.length || TT.exportClause.elements.some((TT => !TT.isTypeOnly)))
+       }(TT) ? TT.moduleSpecifier.text : xT().isImportEqualsDeclaration(TT) && !TT.isTypeOnly && xT().isExternalModuleReference(TT.moduleReference) && TT.moduleReference.expression && xT().isStringLiteral(TT.moduleReference.expression) ? TT.moduleReference.expression.text : xT().i … [truncated]
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L77-L86` → after: `L25-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L25-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/342.js#L25-L37) · [Before (L77-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/342.js#L77-L86)

```diff
-     function vx(xx, Ex, Hx, Kx, rx, vx) {
-       rx > 0 ? (rx = function(xx, Ex) {
-         return Ex > 1023 ? xx * Math.pow(2, 1023) * Math.pow(2, Ex - 1023) : Ex < -1074 ? xx * Math.pow(2, -1074) * Math.pow(2, Ex + 1074) : xx * Math.pow(2, Ex)
-       }(1, rx - 136), xx[vx + 0] = Ex * rx, xx[vx + 1] = Hx * rx, xx[vx + 2] = Kx * rx) : (xx[vx + 0] = 0, xx[vx + 1] = 0, xx[vx + 2] = 0)
-     }
- 
-     function Bx(xx, Ex) {
-       let Hx, Kx = "";
-       for (let rx = Ex; rx < xx.length - Ex && (Hx = String.fromCharCode(xx[rx]), "\n" != Hx); rx++) Kx += Hx;
-       return Kx
+     function GT(TT, wT, NT) {
+       if (!wT.startsWith("./") && !wT.startsWith("../")) return;
+       const yT = ((TT.includes("/") ? TT.slice(0, TT.lastIndexOf("/") + 1) : "") + wT).split("/"),
+         rT = [];
+       for (const dT of yT)
+         if ("" !== dT && "." !== dT)
+           if (".." !== dT) rT.push(dT);
+           else {
+             if (0 === rT.length) return;
+             rT.pop()
+           } const xT = rT.join("/");
+       for (const YT of [xT, `${xT}.ts`, `${xT}.js`])
+         if (YT in NT && !(0, dT.m)(YT)) return YT
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L90-L108` → after: `L41-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L41-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/342.js#L41-L61) · [Before (L90-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/342.js#L90-L108)

```diff
-       let Ex = Bx(xx, 0);
-       if ("#" != Ex[0] || "?" != Ex[1]) throw "Bad HDR Format.";
-       let Hx = !1,
-         Kx = !1,
-         rx = 0;
-       do {
-         rx += Ex.length + 1, Ex = Bx(xx, rx), "FORMAT=32-bit_rle_rgbe" == Ex ? Kx = !0 : 0 == Ex.length && (Hx = !0)
-       } while (!Hx);
-       if (!Kx) throw "HDR Bad header format, unsupported FORMAT";
-       rx += Ex.length + 1, Ex = Bx(xx, rx);
-       const vx = /^-Y (.*) \+X (.*)$/g.exec(Ex);
-       if (!vx || vx.length < 3) throw "HDR Bad header format, no size";
-       const ox = parseInt(vx[2]),
-         fx = parseInt(vx[1]);
-       if (ox < 8 || ox > 32767) throw "HDR Bad header format, unsupported size";
-       return rx += Ex.length + 1, {
- ... (3 more removed lines; see GitHub link above)
+       const wT = new Set,
+         NT = (0, yT.b)(TT);
+       if (!NT) return [];
+       const dT = [NT],
+         rT = new Set;
+       for (; dT.length > 0;) {
+         const NT = dT.pop();
+         if (!NT || rT.has(NT)) continue;
+         rT.add(NT);
+         const oT = xT().createSourceFile(NT, TT[NT], xT().ScriptTarget.Latest, !1),
+           VT = oT => {
+             const hT = YT(oT),
+               mT = hT ? (0, yT.o)(hT) : null;
+             if (mT) wT.add(mT);
+             else if (hT) {
+               const wT = GT(NT, hT, TT);
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L111-L137` → after: `L65-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L65-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/342.js#L65-L69) · [Before (L111-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/342.js#L111-L137)

```diff
- 
-     function fx(xx, Ex) {
-       return function(xx, Ex) {
-         let Hx = Ex.height;
-         const Kx = Ex.width;
-         let rx, Bx, ox, fx, Tx, px, hx, Px, Zx = Ex.dataPosition;
-         const jx = new ArrayBuffer(4 * Kx),
-           Yx = new Uint8Array(jx),
-           Sx = new ArrayBuffer(Ex.width * Ex.height * 4 * 3),
-           dx = new Float32Array(Sx);
-         for (; Hx > 0;) {
-           if (rx = xx[Zx++], Bx = xx[Zx++], ox = xx[Zx++], fx = xx[Zx++], 2 != rx || 2 != Bx || 128 & ox || Ex.width < 8 || Ex.width > 32767) return cx(xx, Ex);
-           if ((ox << 8 | fx) != Kx) throw "HDR Bad header format, wrong scan line width";
-           for (px = 0, Px = 0; Px < 4; Px++)
-             for (hx = (Px + 1) * Kx; px < hx;)
-               if (rx = xx[Zx++], Bx = xx[Zx++], rx > 128) {
- ... (11 more removed lines; see GitHub link above)
+   },
+   53501: TT => {
+     function wT(TT) {
+       var wT = new Error("Cannot find module '" + TT + "'");
+       throw wT.code = "MODULE_NOT_FOUND", wT
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L139-L173` → after: `L71-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L71-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/342.js#L71-L79) · [Before (L139-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/342.js#L139-L173)

```diff
- 
-     function cx(xx, Ex) {
-       let Hx = Ex.height;
-       const Kx = Ex.width;
-       let rx, Bx, ox, fx, cx, Tx = Ex.dataPosition;
-       const px = new ArrayBuffer(Ex.width * Ex.height * 4 * 3),
-         hx = new Float32Array(px);
-       for (; Hx > 0;) {
-         for (cx = 0; cx < Ex.width; cx++) rx = xx[Tx++], Bx = xx[Tx++], ox = xx[Tx++], fx = xx[Tx++], vx(hx, rx, Bx, ox, fx, (Ex.height - Hx) * Kx * 3 + 3 * cx);
-         Hx--
-       }
-       return hx
-     }
-     rx.FACE_LEFT = [new Kx.m(-1, -1, -1), new Kx.m(1, -1, -1), new Kx.m(-1, 1, -1), new Kx.m(1, 1, -1)], rx.FACE_RIGHT = [new Kx.m(1, -1, 1), new Kx.m(-1, -1, 1), new Kx.m(1, 1, 1), new Kx.m(-1, 1, 1)], rx.FACE_FRONT = [new Kx.m(1, -1, -1), new Kx.m(1, -1, 1), new Kx.m(1, 1, -1), … [truncated]
-     class Tx {
-       constructor() {
- ... (19 more removed lines; see GitHub link above)
+     wT.keys = () => [], wT.resolve = wT, wT.id = 53501, TT.exports = wT
+   },
+   53491: () => {},
+   53470: () => {},
+   53504: () => {},
+   53484: () => {},
+   53476: () => {},
+   53464: () => {},
+   53495: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/343.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/343.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392)

#### 1. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/343.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/343.js#L4)

```diff
-   54014: (xx, Ex, Hx) => {
+   53522: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/343.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/343.js#L6)

```diff
-       _KTXTextureLoader: () => jx
+       default: () => fT
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L8-L47` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/343.js#L8-L21) · [Before (L8-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/343.js#L8-L47)

```diff
-     var Kx = Hx(41392);
-     class rx {
-       constructor(xx, Ex) {
-         if (this.data = xx, this.isInvalid = !1, !rx.IsValid(xx)) return this.isInvalid = !0, void Kx.d.Error("texture missing KTX identifier");
-         const Hx = Uint32Array.BYTES_PER_ELEMENT,
-           vx = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * Hx),
-           Bx = 67305985 === vx.getUint32(0, !0);
-         return this.glType = vx.getUint32(1 * Hx, Bx), this.glTypeSize = vx.getUint32(2 * Hx, Bx), this.glFormat = vx.getUint32(3 * Hx, Bx), this.glInternalFormat = vx.getUint32(4 * Hx, Bx), this.glBaseInternalFormat = vx.getUint32(5 * Hx, Bx), this.pixelWidth = vx.getUint32(6 *  … [truncated]
-       }
-       uploadLevels(xx, Ex) {
-         switch (this.loadType) {
-           case rx.COMPRESSED_2D:
-             this._upload2DCompressedLevels(xx, Ex);
-           case rx.TEX_2D:
-           case rx.COMPRESSED_3D:
-           case rx.TEX_3D:
- ... (24 more removed lines; see GitHub link above)
+     var dT = NT(78),
+       yT = NT(7190),
+       rT = NT(2139),
+       xT = NT(1318),
+       YT = NT.n(xT),
+       GT = NT(1828),
+       oT = NT(1414),
+       VT = NT(7164),
+       hT = NT(7177),
+       mT = NT(7185),
+       WT = NT(1513);
+ 
+     function BT(TT) {
+       return TT.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L49-L111` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/343.js#L23) · [Before (L49-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/343.js#L49-L111)

```diff
-     rx.HEADER_LEN = 64, rx.COMPRESSED_2D = 0, rx.COMPRESSED_3D = 1, rx.TEX_2D = 2, rx.TEX_3D = 3;
-     class vx {
-       constructor(xx) {
-         this._pendingActions = new Array, this._workerInfos = xx.map((xx => ({
-           workerPromise: Promise.resolve(xx),
-           idle: !0
-         })))
-       }
-       dispose() {
-         for (const xx of this._workerInfos) xx.workerPromise.then((xx => {
-           xx.terminate()
-         }));
-         this._workerInfos.length = 0, this._pendingActions.length = 0
-       }
-       push(xx) {
-         this._executeOnIdleWorker(xx) || this._pendingActions.push(xx)
- ... (47 more removed lines; see GitHub link above)
+     VT.b.registerLanguage("javascript", hT.c), VT.b.registerLanguage("typescript", mT.b);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L114-L115` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/343.js#L26-L27) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/343.js#L114-L115)

```diff
-       const Hx = Ex?.jsDecoderModule || KTX2DECODER;
-       xx && (xx.wasmBaseUrl && (Hx.Transcoder.WasmBaseUrl = xx.wasmBaseUrl), xx.wasmUASTCToASTC && (Hx.LiteTranscoder_UASTC_ASTC.WasmModuleURL = xx.wasmUASTCToASTC), xx.wasmUASTCToBC7 && (Hx.LiteTranscoder_UASTC_BC7.WasmModuleURL = xx.wasmUASTCToBC7), xx.wasmUASTCToRGBA_UNORM &&  … [truncated]
+       const NT = BT(TT).replace(/"/g, "&quot;");
+       return `<button type="button" class="DocsCopyButton ${wT}" title="${NT}" aria-label="${NT}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" vi … [truncated]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L118-L130` → after: `L30-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L30-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/343.js#L30-L189) · [Before (L118-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/343.js#L118-L130)

```diff
-     function hx(xx) {
-       let Ex;
-       "undefined" === typeof xx && "undefined" !== typeof KTX2DECODER && (xx = KTX2DECODER), onmessage = Hx => {
-         if (Hx.data) switch (Hx.data.action) {
-           case "init": {
-             const Kx = Hx.data.urls;
-             Kx && (Kx.jsDecoderModule && "undefined" === typeof xx && (importScripts(Kx.jsDecoderModule), xx = KTX2DECODER), px(Kx)), Hx.data.wasmBinaries && px(void 0, {
-               ...Hx.data.wasmBinaries,
-               jsDecoderModule: xx
-             }), Ex = new xx.KTX2Decoder, postMessage({
-               action: "init"
-             });
-             break
+     function RT(TT, wT) {
+       const NT = [],
+         dT = TT.toLowerCase(),
+         yT = wT.toLowerCase();
+       let rT = 0;
+       for (; rT < TT.length;) {
+         const xT = dT.indexOf(yT, rT);
+         if (-1 === xT) {
+           NT.push(TT.slice(rT));
+           break
+         }
+         xT > rT && NT.push(TT.slice(rT, xT)), NT.push((0, WT.jsx)("mark", {
+           className: "DocsHighlight",
+           children: TT.slice(xT, xT + wT.length)
+         }, xT)), rT = xT + wT.length
+       }
+ ... (144 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L132-L187` → after: `L191-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L191-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/343.js#L191-L226) · [Before (L132-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/343.js#L132-L187)

```diff
-           case "setDefaultDecoderOptions":
-             xx.KTX2Decoder.DefaultDecoderOptions = Hx.data.options;
-             break;
-           case "decode":
-             Ex.decode(Hx.data.data, Hx.data.caps, Hx.data.options).then((xx => {
-               const Ex = [];
-               for (let Hx = 0; Hx < xx.mipmaps.length; ++Hx) {
-                 const Kx = xx.mipmaps[Hx];
-                 Kx && Kx.data && Ex.push(Kx.data.buffer)
-               }
-               postMessage({
-                 action: "decoded",
-                 success: !0,
-                 decodedData: xx
-               }, Ex)
-             })).catch((xx => {
- ... (40 more removed lines; see GitHub link above)
+         }), []);
+         const [ww, Nw] = (0, dT.useState)(0);
+         (0, dT.useEffect)((() => {
+           if (!ZT || !LT.current) return void Nw(0);
+           const TT = LT.current.querySelectorAll(".DocsHighlight").length;
+           Nw(TT)
+         }), [ZT, Tw]), (0, dT.useEffect)((() => {
+           if (null === jT || !LT.current) return;
+           PT(null);
+           const TT = LT.current.querySelectorAll(".DocsHighlight");
+           if (0 === TT.length) return;
+           const wT = Math.min(jT, TT.length - 1);
+           KT(wT), TT.forEach((TT => {
+             TT.classList.remove("DocsHighlightActive")
+           })), TT[wT].classList.add("DocsHighlightActive"), TT[wT].scrollIntoView({
+             block: "center",
+ ... (20 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L189-L253` → after: `L228-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L228-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/343.js#L228-L276) · [Before (L189-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/343.js#L189-L253)

```diff
-           Hx(new Bx(xx, (async () => await async function(xx, Ex, Hx) {
-             return await new Promise(((Kx, rx) => {
-               const vx = Ex => {
-                   xx.removeEventListener("error", vx), xx.removeEventListener("message", Bx), rx(Ex)
-                 },
-                 Bx = Ex => {
-                   "init" === Ex.data.action && (xx.removeEventListener("error", vx), xx.removeEventListener("message", Bx), Kx(xx))
-                 };
-               xx.addEventListener("error", vx), xx.addEventListener("message", Bx), xx.postMessage({
-                 action: "init",
-                 urls: Hx,
-                 wasmBinaries: Ex
-               })
-             }))
-           }(new Worker(rx), void 0, Ex))))
-         })) : "undefined" === typeof Px._KTX2DecoderModule ? Px._DecoderModulePromise = Tx.e.LoadBabylonScriptAsync(Ex.jsDecoderModule).then((() => (Px._KTX2DecoderModule = KTX2DECODER, Px._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, Px._KTX2DecoderModule.WASMMemory … [truncated]
- ... (49 more removed lines; see GitHub link above)
+             NT && NT.scrollIntoView({
+               block: "start",
+               behavior: "smooth"
+             })
+           }), [LT]),
+           xw = (0, dT.useCallback)((TT => {
+             var wT, NT;
+             const dT = null !== (wT = null === (NT = eT.current) || void 0 === NT ? void 0 : NT.clientWidth) && void 0 !== wT ? wT : window.innerWidth,
+               yT = Math.max(120, dT - 200);
+             return Math.min(Math.max(TT, 120), yT)
+           }), []),
+           Yw = (0, dT.useCallback)((() => {
+             var TT;
+             pT.current && (pT.current = !1, null === (TT = eT.current) || void 0 === TT || TT.classList.remove("DocsSidebarResizing"))
+           }), []),
+           Gw = (0, dT.useCallback)((TT => {
+ ... (33 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L256-L264` → after: `L279-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L279-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/343.js#L279-L296) · [Before (L256-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/343.js#L256-L264)

```diff
-         }
-         if (Px._DecoderModulePromise) {
-           const Kx = await Px._DecoderModulePromise;
-           return Px.DefaultDecoderOptions.isDirty && (Px._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = Px.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((rx, vx) => {
-             Kx.decode(xx, Hx, Ex).then((xx => {
-               rx(xx)
-             })).catch((xx => {
-               vx({
-                 message: xx
+         }), [bT, ow]);
+         const Vw = Object.values(uT).find((TT => (null === TT || void 0 === TT ? void 0 : TT.pageStep) === vT));
+         return (0, WT.jsx)(DT.f, {
+           tutorial: "docsOverview",
+           step: null !== (fT = null === Vw || void 0 === Vw ? void 0 : Vw.pageStep) && void 0 !== fT ? fT : "docsPanel",
+           text: QT(null !== (kT = null === Vw || void 0 === Vw ? void 0 : Vw.pageText) && void 0 !== kT ? kT : "codeEditor:tutorialDocsPanel"),
+           enabled: lT,
+           placement: "left",
+           onPrevious: Vw ? void 0 : UT,
+           children: (0, WT.jsxs)("div", {
+             className: "DocsPanel",
+             ref: eT,
+             children: [(0, WT.jsx)("div", {
+               className: "DocsPanelHeader",
+               "data-panel-drag": !0,
+               children: (0, WT.jsx)("span", {
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L266-L452` → after: `L298-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L298-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/343.js#L298-L423) · [Before (L266-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/343.js#L266-L452)

```diff
-             }))
-           }))
-         }
-         throw new Error("KTX2 decoder module is not available")
-       }
-       _createTexture(xx, Ex, Hx) {
-         if ((xx.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
-         this._engine._bindTextureDirectly(3553, Ex), Hx && (Hx.transcodedFormat = xx.transcodedFormat, Hx.isInGammaSpace = xx.isInGammaSpace, Hx.hasAlpha = xx.hasAlpha, Hx.transcoderName = xx.transcoderName);
-         let Kx = !0;
-         switch (xx.transcodedFormat) {
-           case 32856:
-             Ex.type = 0, Ex.format = 5;
-             break;
-           case 33321:
-             Ex.type = 0, Ex.format = 6;
-             break;
- ... (171 more removed lines; see GitHub link above)
+             }), (0, WT.jsxs)("div", {
+               className: "DocsPanelBody",
+               children: [(0, WT.jsxs)("div", {
+                 className: "DocsSidebar",
+                 style: {
+                   width: sT,
+                   minWidth: sT,
+                   maxWidth: sT
+                 },
+                 children: [(0, WT.jsx)(rT.b, {
+                   className: "DocsSearch",
+                   placeholderText: "\ud83d\udd0e Search docs...",
+                   onValueChange: TT => {
+                     iT(TT), KT(0), PT(0)
+                   }
+                 }, JT), (0, WT.jsx)("div", {
+ ... (110 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/344.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/344.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14)

#### 1. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/344.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/344.js#L4)

```diff
-   54020: (xx, Ex, Hx) => {
+   53744: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/344.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/344.js#L6)

```diff
-       _TGATextureLoader: () => ox
+       openSeasonPassRewardsCreditedPopup: () => xT
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L8` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/344.js#L8-L10) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/344.js#L8)

```diff
-     var Kx = Hx(41392);
+     var dT = NT(1720),
+       yT = NT(1725),
+       rT = NT(1513);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L11-L171` → after: `L13-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L13-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/344.js#L13-L36) · [Before (L11-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/344.js#L11-L171)

```diff
-       let Ex = 0;
-       return {
-         id_length: xx[Ex++],
-         colormap_type: xx[Ex++],
-         image_type: xx[Ex++],
-         colormap_index: xx[Ex++] | xx[Ex++] << 8,
-         colormap_length: xx[Ex++] | xx[Ex++] << 8,
-         colormap_size: xx[Ex++],
-         origin: [xx[Ex++] | xx[Ex++] << 8, xx[Ex++] | xx[Ex++] << 8],
-         width: xx[Ex++] | xx[Ex++] << 8,
-         height: xx[Ex++] | xx[Ex++] << 8,
-         pixel_size: xx[Ex++],
-         flags: xx[17]
-       }
-     }
- 
- ... (145 more removed lines; see GitHub link above)
+       dT.NotificationProvider.showCustomPopup({
+         body: wT => (0, rT.jsx)(yT.g, {
+           className: "SeasonPassRewardsCreditedPopup",
+           title: "seasonPass:rewardsCreditedTitle",
+           subtitle: "seasonPass:rewardsCreditedText",
+           confirm: {
+             text: "general:ok",
+             onClick: wT
+           },
+           children: (0, rT.jsx)("ul", {
+             className: "SeasonPassRewardsCreditedList",
+             children: TT.map((TT => {
+               let {
+                 name: wT,
+                 amount: NT
+               } = TT;
+ ... (8 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/345.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/345.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/345.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/345.js#L4-L7)

```diff
-   54025: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       ReadExrDataAsync: () => pE,
-       _ExrTextureLoader: () => TE
+   53764: (TT, wT, NT) => {
+     NT.d(wT, {
+       ensureLocalBloxdTypes: () => ST
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L9-L26` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/345.js#L8-L17) · [Before (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/345.js#L9-L26)

```diff
-     var Kx = Hx(41392),
-       rx = Hx(41544),
-       vx = Hx(41617);
-     const Bx = 4,
-       ox = 4,
-       fx = 1,
-       cx = 2,
-       Tx = 8,
-       px = 65536,
-       hx = px >> 3,
-       Px = 14,
-       Zx = 65537,
-       jx = 1 << Px,
-       Yx = jx - 1,
-       Sx = 59,
-       dx = 63,
- ... (2 more removed lines; see GitHub link above)
+     var dT = NT(7214),
+       yT = NT(53436),
+       rT = NT(53431),
+       xT = NT(40629),
+       YT = NT(40643),
+       GT = NT(40655);
+     const oT = JSON.stringify({
+       name: "@bloxd",
+       types: "index.d.ts"
+     }, null, "\t") + "\n";
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L28-L33` → after: `L19-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/345.js#L19-L20) · [Before (L28-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/345.js#L28-L33)

```diff
-     function Rx(xx, Ex) {
-       const Hx = new Uint8Array(xx);
-       let Kx = 0;
-       for (; 0 != Hx[Ex.value + Kx];) Kx += 1;
-       const rx = (new TextDecoder).decode(Hx.slice(Ex.value, Ex.value + Kx));
-       return Ex.value = Ex.value + Kx + 1, rx
+     function VT(TT) {
+       return TT.replace(/^\//, "")
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L36-L38` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/345.js#L23-L24) · [Before (L36-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/345.js#L36-L38)

```diff
-     function tx(xx, Ex) {
-       const Hx = xx.getInt32(Ex.value, !0);
-       return Ex.value += Bx, Hx
+     function hT(TT) {
+       return VT((0, YT.r)(TT.name, "")).replace(/\/$/, "")
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L41-L43` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/345.js#L27-L28) · [Before (L41-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/345.js#L41-L43)

```diff
-     function Ax(xx, Ex) {
-       const Hx = xx.getUint32(Ex.value, !0);
-       return Ex.value += Bx, Hx
+     function mT(TT) {
+       return TT.typesVfsPath.slice(TT.typesVfsPath.lastIndexOf("/") + 1)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L46-L48` → after: `L31-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L31-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/345.js#L31-L35) · [Before (L46-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/345.js#L46-L48)

```diff
-     function bx(xx, Ex) {
-       const Hx = xx.getUint8(Ex.value);
-       return Ex.value += fx, Hx
+     function WT(TT) {
+       return JSON.stringify({
+         name: TT.specifier,
+         types: mT(TT)
+       }, null, "\t") + "\n"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L50-L53` → after: `L37-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L37-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/345.js#L37-L44) · [Before (L50-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/345.js#L50-L53)

```diff
- 
-     function Qx(xx, Ex) {
-       const Hx = xx.getUint16(Ex.value, !0);
-       return Ex.value += cx, Hx
+     async function BT(TT) {
+       let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+       const NT = [];
+       for await (const [dT, yT] of TT.entries()) {
+         const TT = wT ? `${wT}/${dT}` : dT;
+         "directory" !== yT.kind ? NT.push(TT) : NT.push(...await BT(yT, TT))
+       }
+       return NT
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L55-L163` → after: `L46-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L46-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/345.js#L46-L66) · [Before (L55-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/345.js#L55-L163)

```diff
- 
-     function nx(xx, Ex) {
-       const Hx = xx[Ex.value];
-       return Ex.value += fx, Hx
-     }
- 
-     function wx(xx, Ex) {
-       let Hx;
-       return Hx = "getBigInt64" in DataView.prototype ? Number(xx.getBigInt64(Ex.value, !0)) : xx.getUint32(Ex.value + 4, !0) + Number(xx.getUint32(Ex.value, !0) << 32), Ex.value += Tx, Hx
-     }
- 
-     function Dx(xx, Ex) {
-       const Hx = xx.getFloat32(Ex.value, !0);
-       return Ex.value += ox, Hx
-     }
- 
- ... (93 more removed lines; see GitHub link above)
+     async function FT(TT, wT, NT) {
+       const dT = hT(wT),
+         yT = await (0, GT.i)(TT, dT);
+       if (!yT) return;
+       const rT = new Set([mT(wT), "package.json"]);
+       if (NT)
+         for (const GT of Object.keys(wT.files)) rT.add(GT);
+       const xT = await BT(yT),
+         YT = new Set;
+       for (const hT of xT) {
+         if (rT.has(hT)) continue;
+         await (0, GT.C)(TT, `${dT}/${hT}`);
+         const wT = hT.split("/");
+         for (let TT = 1; TT < wT.length; TT++) YT.add(wT.slice(0, TT).join("/"))
+       }
+       const oT = [...YT].sort(((TT, wT) => wT.split("/").length - TT.split("/").length));
+ ... (5 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L168-L527` → after: `L71-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L71-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/345.js#L71-L90) · [Before (L168-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/345.js#L168-L527)

```diff
-       for (let Ex = 1; Ex < xx.length; Ex++) {
-         const Hx = xx[Ex - 1] + xx[Ex] - 128;
-         xx[Ex] = Hx
-       }
-     }
- 
-     function Vx(xx, Ex) {
-       let Hx = 0,
-         Kx = Math.floor((xx.length + 1) / 2),
-         rx = 0;
-       const vx = xx.length - 1;
-       for (; !(rx > vx) && (Ex[rx++] = xx[Hx++], !(rx > vx));) Ex[rx++] = xx[Kx++]
-     }! function(xx) {
-       xx[xx.NO_COMPRESSION = 0] = "NO_COMPRESSION", xx[xx.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", xx[xx.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", xx[xx.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", xx[xx.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", xx[xx.PXR24_COMPRESSION = 5] = "PX … [truncated]
-     }(ux || (ux = {})),
-     function(xx) {
- ... (344 more removed lines; see GitHub link above)
+       const wT = {
+         "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
+       };
+       for (const dT of Object.values(xT.g)) wT[dT.specifier] = [`.${dT.typesVfsPath}`];
+       const NT = [];
+       for (const dT of TT)
+         for (const TT of Object.keys(dT.files)) NT.push(VT((0, YT.r)(dT.name, TT)));
+       return JSON.stringify({
+         compilerOptions: {
+           allowJs: !0,
+           checkJs: !1,
+           strict: !1,
+           module: "ESNext",
+           moduleResolution: "bundler",
+           target: "ES2015",
+           noEmit: !0,
+ ... (4 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L529-L745` → after: `L92-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L92-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/345.js#L92-L94) · [Before (L529-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/345.js#L529-L745)

```diff
-         Kx = new Uint16Array(xx.width * xx.scanlineBlockSize * (xx.channels * xx.type)),
-         rx = new Uint8Array(hx);
-       let vx = 0;
-       const Bx = new Array(xx.channels);
-       for (let cx = 0; cx < xx.channels; cx++) Bx[cx] = {}, Bx[cx].start = vx, Bx[cx].end = Bx[cx].start, Bx[cx].nx = xx.width, Bx[cx].ny = xx.lines, Bx[cx].size = xx.type, vx += Bx[cx].nx * Bx[cx].ny * Bx[cx].size;
-       const ox = Qx(Ex, Hx),
-         fx = Qx(Ex, Hx);
-       if (fx >= hx) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
-       if (ox <= fx)
-         for (let cx = 0; cx < fx - ox + 1; cx++) rx[cx + ox] = bx(Ex, Hx);
-       const Tx = new Uint16Array(px),
-         Px = function(xx, Ex) {
-           let Hx = 0;
-           for (let rx = 0; rx < px; ++rx)(0 == rx || xx[rx >> 3] & 1 << (7 & rx)) && (Ex[Hx++] = rx);
-           const Kx = Hx - 1;
-           for (; Hx < px;) Ex[Hx++] = 0;
- ... (201 more removed lines; see GitHub link above)
+         include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
+         files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...NT]
+       }, null, "\t") + "\n"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L748-L771` → after: `L97-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L97-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/345.js#L97-L107) · [Before (L748-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/345.js#L748-L771)

```diff
-       const Ex = new DataView(xx),
-         Hx = {
-           value: 0
-         },
-         rx = lx(Ex, Hx);
-       try {
-         const xx = await fE(rx, Ex, Hx, vE.Float);
-         return cE(xx, rx, Ex, Hx), xx.byteArray ? {
-           width: rx.dataWindow.xMax - rx.dataWindow.xMin + 1,
-           height: rx.dataWindow.yMax - rx.dataWindow.yMin + 1,
-           data: new Float32Array(xx.byteArray)
-         } : (Kx.d.Error("Failed to decode EXR data: No byte array available."), {
-           width: 0,
-           height: 0,
-           data: null
-         })
- ... (8 more removed lines; see GitHub link above)
+       let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+       const NT = new Set(wT.map((TT => TT.name))),
+         mT = Object.values(xT.g).flatMap((wT => {
+           const dT = VT(wT.typesVfsPath),
+             yT = `${hT(wT)}/package.json`;
+           return [...NT.has(wT.name) ? Object.entries(wT.files).map((NT => {
+             let [dT, yT] = NT;
+             return (0, GT.H)(TT, VT((0, YT.r)(wT.name, dT)), yT)
+           })) : [], (0, GT.H)(TT, dT, wT.types), (0, GT.H)(TT, yT, WT(wT))]
+         }));
+       await Promise.all([(0, GT.H)(TT, "node_modules/@bloxd/index.d.ts", dT.default), (0, GT.H)(TT, "node_modules/@bloxd/globals.d.ts", rT.b), (0, GT.H)(TT, "node_modules/@bloxd/lib.d.ts", yT.e), (0, GT.H)(TT, "node_modules/@bloxd/package.json", oT), (0, GT.H)(TT, "tsconfig.json" … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/346.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/346.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef)

#### 1. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L4-L109` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/346.js#L4) · [Before (L4-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/346.js#L4-L109)

```diff
-   54113: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "bakedVertexAnimation",
-       vx = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
-     }
-   },
-   54070: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => Bx
- ... (90 more removed lines; see GitHub link above)
+   53916: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L113-L119` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/346.js#L8-L16) · [Before (L113-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/346.js#L113-L119)

```diff
-     var Kx = Hx(41401);
-     const rx = "fogVertexDeclaration",
-       vx = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+     var dT = NT(41278),
+       yT = NT(41297),
+       rT = NT(41272),
+       xT = NT(41284),
+       YT = NT(41349);
+     class GT {
+       constructor(TT, wT, NT, dT) {
+         this.name = TT, this.worldAxisForNormal = wT, this.worldAxisForFileX = NT, this.worldAxisForFileY = dT
+       }
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L121-L184` → after: `L18-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L18-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/346.js#L18-L143) · [Before (L121-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/346.js#L121-L184)

```diff
-   },
-   54055: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "helperFunctions",
-       vx = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
-     }
-   },
-   54075: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
- ... (48 more removed lines; see GitHub link above)
+     class oT {
+       static _NearestPow2Floor(TT) {
+         return TT <= 1 ? 1 : 1 << Math.floor(Math.log2(TT))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(TT) {
+         if (!TT.isCube) return null;
+         TT.dTT()?.bS().flushFramebuffer();
+         const wT = TT.getSize().width,
+           NT = TT._sphericalPolynomialTargetSize,
+           dT = NT > 0 ? this._NearestPow2Floor(NT) : 0,
+           yT = !TT.noMipmap && !0 === TT._texture?.generateMipMaps,
+           rT = dT > 0 && dT < wT && yT,
+           xT = rT ? Math.max(0, Math.round(Math.log2(wT / dT))) : 0,
+           YT = rT ? Math.max(1, Math.floor(wT / Math.pow(2, xT))) : wT,
+           GT = TT.readPixels(0, xT, void 0, !1),
+           oT = TT.readPixels(1, xT, void 0, !1);
+ ... (110 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L187` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/346.js#L147) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/346.js#L187)

```diff
-   54081: (xx, Ex, Hx) => {
+   53908: (TT, wT, NT) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L189` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/346.js#L149) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/346.js#L189)

```diff
-       c: () => Bx
+       DDSTools: () => BT
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L191-L197` → after: `L151-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L151-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/346.js#L151-L159) · [Before (L191-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/346.js#L191-L197)

```diff
-     var Kx = Hx(41401);
-     const rx = "mainUVVaryingDeclaration",
-       vx = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+     var dT = NT(41297),
+       yT = NT(41165),
+       rT = NT(53916),
+       xT = NT(41383);
+     const YT = 131072,
+       GT = 131072;
+ 
+     function oT(TT) {
+       return TT.charCodeAt(0) + (TT.charCodeAt(1) << 8) + (TT.charCodeAt(2) << 16) + (TT.charCodeAt(3) << 24)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L199-L395` → after: `L161-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L161-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/346.js#L161-L427) · [Before (L199-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/346.js#L199-L395)

```diff
-   },
-   54039: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "meshUboDeclaration",
-       vx = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
-     }
-   },
-   54035: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
- ... (181 more removed lines; see GitHub link above)
+     const VT = oT("DXT1"),
+       hT = oT("DXT3"),
+       mT = oT("DXT5"),
+       WT = oT("DX10");
+     class BT {
+       static GetDDSInfo(TT) {
+         const wT = new Int32Array(TT.buffer, TT.byteOffset, 31),
+           NT = new Int32Array(TT.buffer, TT.byteOffset, 35);
+         let dT = 1;
+         wT[2] & YT && (dT = Math.max(1, wT[7]));
+         const yT = wT[21],
+           rT = yT === WT ? NT[32] : 0;
+         let xT = 0;
+         switch (yT) {
+           case 113:
+             xT = 2;
+ ... (251 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/347.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/347.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84)

#### 1. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/347.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/347.js#L2)

```diff
- export const ids = [347];
+ export const ids = [346, 347];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/347.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/347.js#L4-L6)

```diff
-   54047: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => Bx
+   53932: (TT, wT, NT) => {
+     NT.r(wT), NT.d(wT, {
+       _DDSTextureLoader: () => rT
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L8-L15` → after: `L8-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L8-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/347.js#L8-L40) · [Before (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/347.js#L8-L15)

```diff
-     var Kx = Hx(41401);
-     Hx(54035), Hx(54039);
-     const rx = "defaultUboDeclaration",
-       vx = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+     var dT = NT(41272),
+       yT = NT(53908);
+     class rT {
+       constructor() {
+         this.supportCascades = !0
+       }
+       loadCubeData(TT, wT, NT, rT) {
+         const xT = wT.bS();
+         let YT, GT = !1,
+           oT = 1e3;
+         if (Array.isArray(TT))
+           for (let dT = 0; dT < TT.length; dT++) {
+             const NT = TT[dT];
+             YT = yT.DDSTools.GetDDSInfo(NT), wT.width = YT.width, wT.height = YT.height, GT = (YT.isRGB || YT.isLuminance || YT.mipmapCount > 1) && wT.generateMipMaps, xT._unpackFlipY(YT.isCompressed), yT.DDSTools.UploadDDSLevels(xT, wT, NT, YT, GT, 6, -1, dT), YT.isFourCC || 1 ! … [truncated]
+           } else {
+             const rT = TT;
+ ... (17 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L18` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/347.js#L43) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/347.js#L18)

```diff
-   54081: (xx, Ex, Hx) => {
+   53916: (TT, wT, NT) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L22-L28` → after: `L47-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L47-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/347.js#L47-L55) · [Before (L22-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/347.js#L22-L28)

```diff
-     var Kx = Hx(41401);
-     const rx = "mainUVVaryingDeclaration",
-       vx = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+     var dT = NT(41278),
+       yT = NT(41297),
+       rT = NT(41272),
+       xT = NT(41284),
+       YT = NT(41349);
+     class GT {
+       constructor(TT, wT, NT, dT) {
+         this.name = TT, this.worldAxisForNormal = wT, this.worldAxisForFileX = NT, this.worldAxisForFileY = dT
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L30-L41` → after: `L57-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L57-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/347.js#L57-L182) · [Before (L30-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/347.js#L30-L41)

```diff
-   },
-   54039: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "meshUboDeclaration",
-       vx = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+     class oT {
+       static _NearestPow2Floor(TT) {
+         return TT <= 1 ? 1 : 1 << Math.floor(Math.log2(TT))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(TT) {
+         if (!TT.isCube) return null;
+         TT.dTT()?.bS().flushFramebuffer();
+         const wT = TT.getSize().width,
+           NT = TT._sphericalPolynomialTargetSize,
+           dT = NT > 0 ? this._NearestPow2Floor(NT) : 0,
+           yT = !TT.noMipmap && !0 === TT._texture?.generateMipMaps,
+           rT = dT > 0 && dT < wT && yT,
+           xT = rT ? Math.max(0, Math.round(Math.log2(wT / dT))) : 0,
+           YT = rT ? Math.max(1, Math.floor(wT / Math.pow(2, xT))) : wT,
+           GT = TT.readPixels(0, xT, void 0, !1),
+           oT = TT.readPixels(1, xT, void 0, !1);
+ ... (110 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L44` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/347.js#L186) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/347.js#L44)

```diff
-   54035: (xx, Ex, Hx) => {
+   53908: (TT, wT, NT) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L46` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/347.js#L188) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/347.js#L46)

```diff
-       e: () => Bx
+       DDSTools: () => BT
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L48-L54` → after: `L190-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L190-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/347.js#L190-L198) · [Before (L48-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/347.js#L48-L54)

```diff
-     var Kx = Hx(41401);
-     const rx = "sceneUboDeclaration",
-       vx = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+     var dT = NT(41297),
+       yT = NT(41165),
+       rT = NT(53916),
+       xT = NT(41383);
+     const YT = 131072,
+       GT = 131072;
+ 
+     function oT(TT) {
+       return TT.charCodeAt(0) + (TT.charCodeAt(1) << 8) + (TT.charCodeAt(2) << 16) + (TT.charCodeAt(3) << 24)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L56-L231` → after: `L200-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L200-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/347.js#L200-L466) · [Before (L56-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/347.js#L56-L231)

```diff
-   },
-   54140: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       defaultPixelShader: () => gE
-     });
-     var Kx = Hx(41401);
-     const rx = "decalFragmentDeclaration",
-       vx = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-         name: rx,
-         shader: vx
-       },
-       ox = "defaultFragmentDeclaration",
-       fx = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
-     Kx.d.IncludesShadersStore[ox] || (Kx.d.IncludesShadersStore[ox] = fx);
- ... (160 more removed lines; see GitHub link above)
+     const VT = oT("DXT1"),
+       hT = oT("DXT3"),
+       mT = oT("DXT5"),
+       WT = oT("DX10");
+     class BT {
+       static GetDDSInfo(TT) {
+         const wT = new Int32Array(TT.buffer, TT.byteOffset, 31),
+           NT = new Int32Array(TT.buffer, TT.byteOffset, 35);
+         let dT = 1;
+         wT[2] & YT && (dT = Math.max(1, wT[7]));
+         const yT = wT[21],
+           rT = yT === WT ? NT[32] : 0;
+         let xT = 0;
+         switch (yT) {
+           case 113:
+             xT = 2;
+ ... (251 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/348.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/348.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934)

#### 1. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/348.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/348.js#L4-L6)

```diff
-   54171: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => Bx
+   53945: (TT, wT, NT) => {
+     NT.r(wT), NT.d(wT, {
+       _ENVTextureLoader: () => HT
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L8-L14` → after: `L8-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L8-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/348.js#L8-L565) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/348.js#L8-L14)

```diff
-     var Kx = Hx(41401);
-     const rx = "clipPlaneFragment",
-       vx = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+     var dT = NT(41232),
+       yT = NT(41278),
+       rT = NT(41297),
+       xT = NT(41272),
+       YT = NT(41136),
+       GT = NT(41316),
+       oT = (NT(41400), NT(41319)),
+       VT = NT(41430),
+       hT = NT(41143),
+       mT = NT(41156),
+       WT = NT(41323),
+       BT = NT(41341),
+       FT = NT(41311),
+       RT = NT(41199),
+       ST = NT(53948);
+     let AT = (() => {
+ ... (542 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L16-L27` → after: `L567-L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L567-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/348.js#L567-L896) · [Before (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/348.js#L16-L27)

```diff
-   },
-   54158: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "clipPlaneFragmentDeclaration",
-       vx = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+     var uT = NT(41165),
+       fT = NT(43285),
+       kT = NT(41463),
+       XT = NT(41449),
+       UT = NT(41479),
+       lT = NT(41291),
+       bT = NT(41197),
+       gT = NT(41525);
+     class eT {
+       get renderList() {
+         return this._renderList
+       }
+       set renderList(TT) {
+         this._renderList !== TT && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), TT && (this._unObserveRenderList = (0, lT.i)(TT, this._renderListHasChanged)), this._renderList = TT)
+       }
+       get disableImageProcessing() {
+ ... (314 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L29-L40` → after: `L898-L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L898-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/348.js#L898-L1297) · [Before (L29-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/348.js#L29-L40)

```diff
-   },
-   54185: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "fogFragment",
-       vx = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+     eT.REFRESHRATE_RENDER_ONCE = 0, eT.REFRESHRATE_RENDER_ONEVERYFRAME = 1, eT.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
+     var LT = NT(41188);
+     class ET extends fT.f {
+       get renderListPredicate() {
+         return this._objectRenderer.renderListPredicate
+       }
+       set renderListPredicate(TT) {
+         this._objectRenderer.renderListPredicate = TT
+       }
+       get renderList() {
+         return this._objectRenderer.renderList
+       }
+       set renderList(TT) {
+         this._objectRenderer.renderList = TT
+       }
+       get particleSystemList() {
+ ... (384 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L42-L53` → after: `L1299-L1317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R1299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L1299-L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/348.js#L1299-L1317) · [Before (L42-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/348.js#L42-L53)

```diff
-   },
-   54164: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "fogFragmentDeclaration",
-       vx = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+     ET.REFRESHRATE_RENDER_ONCE = eT.REFRESHRATE_RENDER_ONCE, ET.REFRESHRATE_RENDER_ONEVERYFRAME = eT.REFRESHRATE_RENDER_ONEVERYFRAME, ET.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = eT.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
+     Object.getOwnPropertyDescriptor(ET.prototype, "noPrePassRenderer") || Object.defineProperty(ET.prototype, "noPrePassRenderer", (0, LT.h)("RenderTargetTexture", "noPrePassRenderer"));
+     var iT = NT(41149);
+     class cT extends ST.i {
+       _gatherImports(TT, wT) {
+         TT ? (this._webGPUReady = !0, wT.push(Promise.all([NT.e(388).then((() => NT(64941)))]))) : wT.push(Promise.all([NT.e(389).then((() => NT(64945)))])), super._gatherImports(TT, wT)
+       }
+       constructor(TT) {
+         let wT = arguments.length > 2 ? arguments[2] : void 0;
+         const NT = {
+           name: TT,
+           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || iT.e.LastCreatedEngine,
+           useShaderStore: !0,
+           useAsPostProcess: !0,
+           fragmentShader: cT.FragmentUrl,
+           ...wT
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L55-L66` → after: `L1319-L1665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L1319-L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/348.js#L1319-L1665) · [Before (L55-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/348.js#L55-L66)

```diff
-   },
-   54055: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "helperFunctions",
-       vx = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+     cT.FragmentUrl = "pass";
+     class KT extends ST.i {
+       _gatherImports(TT, wT) {
+         TT ? (this._webGPUReady = !0, wT.push(Promise.all([NT.e(390).then((() => NT(64951)))]))) : wT.push(Promise.all([NT.e(391).then((() => NT(64958)))])), super._gatherImports(TT, wT)
+       }
+       constructor(TT) {
+         super({
+           ...arguments.length > 2 ? arguments[2] : void 0,
+           name: TT,
+           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || iT.e.LastCreatedEngine,
+           useShaderStore: !0,
+           useAsPostProcess: !0,
+           fragmentShader: KT.FragmentUrl,
+           defines: "#define POSITIVEX"
+         }), this._face = 0
+       }
+ ... (331 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L69` → after: `L1668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R1668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/348.js#L1668) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/348.js#L69)

```diff
-   54149: (xx, Ex, Hx) => {
+   53948: (TT, wT, NT) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L71` → after: `L1670-L1671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R1670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L1670-L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/348.js#L1670-L1671) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/348.js#L71)

```diff
-       b: () => Bx
+       e: () => oT,
+       i: () => VT
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L73-L76` → after: `L1673-L1677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R1673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L1673-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/348.js#L1673-L1677) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/348.js#L73-L76)

```diff
-     var Kx = Hx(41401);
-     const rx = "imageProcessingDeclaration",
-       vx = "#ifdef EXPOSURE\nuniform float exposureLinear;\n#endif\n#ifdef CONTRAST\nuniform float contrast;\n#endif\n#ifdef WHITEBALANCE\nuniform mat3 whiteBalanceMatrix;\n#endif\n#if defined(VIGNETTE) || defined(DITHER)\nuniform vec2 vInverseScreenSize;\n#endif\n#ifdef VIGNETTE … [truncated]
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
+     var dT = NT(41460),
+       yT = NT(41548),
+       rT = NT(41143),
+       xT = NT(41156),
+       YT = NT(41627);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L78-L79` → after: `L1679-L1853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R1679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L1679-L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/348.js#L1679-L1853) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/348.js#L78-L79)

```diff
-       name: rx,
-       shader: vx
+       positions: [1, 1, -1, 1, -1, -1, 1, -1],
+       indices: [0, 1, 2, 0, 2, 3]
+     };
+     class oT {
+       constructor(TT) {
+         let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GT;
+         this._fullscreenViewport = new yT.d(0, 0, 1, 1);
+         const NT = wT.positions ?? GT.positions,
+           rT = wT.indices ?? GT.indices;
+         this.engine = TT, this._vertexBuffers = {
+           [dT.j.PositionKind]: new dT.j(TT, NT, dT.j.PositionKind, !1, !1, 2)
+         }, this._indexBuffer = TT.createIndexBuffer(rT), this._indexBufferLength = rT.length, this._onContextRestoredObserver = TT.FdT.add((() => {
+           this._indexBuffer = TT.createIndexBuffer(rT);
+           for (const TT in this._vertexBuffers) {
+             this._vertexBuffers[TT]._rebuild()
+           }
+ ... (159 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L82` → after: `L1857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R1857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/348.js#L1857) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/348.js#L82)

```diff
-   54155: (xx, Ex, Hx) => {
+   53916: (TT, wT, NT) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L86-L92` → after: `L1861-L1869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R1861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L1861-L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/348.js#L1861-L1869) · [Before (L86-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/348.js#L86-L92)

```diff
-     var Kx = Hx(41401);
-     const rx = "imageProcessingFunctions",
-       vx = "#if defined(COLORGRADING) && !defined(COLORGRADING3D)\n/** \n* Polyfill for SAMPLE_TEXTURE_3D,which is unsupported in WebGL.\n* sampler3dSetting.x=textureOffset (0.5/textureSize).\n* sampler3dSetting.y=textureSize.\n*/\n#define inline\nvec3 sampleTexture3D(sampler2D c … [truncated]
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+     var dT = NT(41278),
+       yT = NT(41297),
+       rT = NT(41272),
+       xT = NT(41284),
+       YT = NT(41349);
+     class GT {
+       constructor(TT, wT, NT, dT) {
+         this.name = TT, this.worldAxisForNormal = wT, this.worldAxisForFileX = NT, this.worldAxisForFileY = dT
+       }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L94-L105` → after: `L1871-L1996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R1871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L1871-L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/348.js#L1871-L1996) · [Before (L94-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/348.js#L94-L105)

```diff
-   },
-   54094: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "logDepthDeclaration",
-       vx = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+     class oT {
+       static _NearestPow2Floor(TT) {
+         return TT <= 1 ? 1 : 1 << Math.floor(Math.log2(TT))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(TT) {
+         if (!TT.isCube) return null;
+         TT.dTT()?.bS().flushFramebuffer();
+         const wT = TT.getSize().width,
+           NT = TT._sphericalPolynomialTargetSize,
+           dT = NT > 0 ? this._NearestPow2Floor(NT) : 0,
+           yT = !TT.noMipmap && !0 === TT._texture?.generateMipMaps,
+           rT = dT > 0 && dT < wT && yT,
+           xT = rT ? Math.max(0, Math.round(Math.log2(wT / dT))) : 0,
+           YT = rT ? Math.max(1, Math.floor(wT / Math.pow(2, xT))) : wT,
+           GT = TT.readPixels(0, xT, void 0, !1),
+           oT = TT.readPixels(1, xT, void 0, !1);
+ ... (110 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L108-L110` → after: `L2000-L2008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R2000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L2000-L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/348.js#L2000-L2008) · [Before (L108-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/348.js#L108-L110)

```diff
-   54180: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => Bx
+   53950: (TT, wT, NT) => {
+     NT.r(wT), NT.d(wT, {
+       Dispose: () => AT,
+       DumpData: () => ST,
+       DumpDataAsync: () => RT,
+       DumpFramebuffer: () => FT,
+       DumpTools: () => DT,
+       EncodeImageAsync: () => BT,
+       RegisterDumpTools: () => uT
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L112-L118` → after: `L2010-L2057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R2010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L2010-L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/348.js#L2010-L2057) · [Before (L112-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/348.js#L112-L118)

```diff
-     var Kx = Hx(41401);
-     const rx = "logDepthFragment",
-       vx = "#ifdef LOGARITHMICDEPTH\ngl_FragDepthEXT=log2(vFragmentDepth)*logarithmicDepthConstant*0.5;\n#endif\n";
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+     var dT = NT(41319),
+       yT = NT(53948),
+       rT = NT(41408),
+       xT = NT(41297),
+       YT = NT(41149),
+       GT = NT(41165),
+       oT = NT(41369),
+       VT = NT(41323);
+     let hT = null;
+     async function mT() {
+       return hT || (hT = async function() {
+         const TT = YT.e.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
+         TT instanceof OffscreenCanvas && GT.b.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
+         const {
+           ThinEngine: wT
+         } = await Promise.resolve().then((() => NT(41153)));
+ ... (32 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L120-L131` → after: `L2059-L2133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R2059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L2059-L2133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/348.js#L2059-L2133) · [Before (L120-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/348.js#L120-L131)

```diff
-   },
-   54142: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "objectIdFunctions",
-       vx = "highp vec4 encodeObjectId(highp float objectId) {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4(objectId/255.0,0.0,0.0,1.0);\n#else\nhighp float id=floor(objectId);highp vec3 encodedId=vec3(\nfloor(mod(id,16777216.0)/65536.0),\nfloor(mod(id,65536.0)/256.0),\nmod(id,256.0) … [truncated]
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+     let WT = (() => {
+       var TT;
+       let wT, NT = [];
+       return TT = class {
+         static async EncodeImageAsync(TT, wT, NT, dT, yT, xT) {
+           const YT = await mT(),
+             GT = YT.dumpEngine;
+           GT.engine.setSize(wT, NT, !0);
+           const oT = GT.engine.createRawTexture(TT, wT, NT, 5, !1, !yT, 1);
+           return GT.renderer.setViewport(), GT.renderer.applyEffectWrapper(GT.wrapper), GT.wrapper.effect._bindTexture("textureSampler", oT), GT.renderer.draw(), oT.dispose(), await new Promise(((TT, wT) => {
+             rT.e.ToBlob(YT.canvas, (NT => {
+               NT ? TT(NT) : wT(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
+             }), dT, xT)
+           }))
+         }
+       }, (() => {
+ ... (59 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L144-L145` → after: `L2136-L2146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R2136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L2136-L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/348.js#L2136-L2146) · [Before (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/348.js#L144-L145)

```diff
-       name: rx,
-       shader: vx
+       DumpData: ST,
+       DumpDataAsync: RT,
+       DumpFramebuffer: FT,
+       Dispose: AT
+     };
+     let MT = !1;
+ 
+     function uT() {
+       if (MT) return;
+       MT = !0;
+       rT.e.DumpData = ST, rT.e.DumpDataAsync = RT, rT.e.DumpFramebuffer = FT
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/349.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/349.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab)

#### 1. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/349.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/349.js#L4-L6)

```diff
-   54171: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => Bx
+   53923: (TT, wT, NT) => {
+     NT.r(wT), NT.d(wT, {
+       _IESTextureLoader: () => YT
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L8-L14` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/349.js#L8-L11) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/349.js#L8-L14)

```diff
-     var Kx = Hx(41401);
-     const rx = "clipPlaneFragment",
-       vx = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+     var dT = NT(41297);
+ 
+     function yT(TT) {
+       return TT.split(" ").filter((TT => "" !== TT)).map((TT => parseFloat(TT)))
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L16-L27` → after: `L13-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L13-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/349.js#L13-L18) · [Before (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/349.js#L16-L27)

```diff
-   },
-   54158: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "clipPlaneFragmentDeclaration",
-       vx = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+ 
+     function rT(TT, wT, NT) {
+       for (; NT.length !== wT;) {
+         const wT = yT(TT.lines[TT.index++]);
+         NT.push(...wT)
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L29-L40` → after: `L20-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L20-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/349.js#L20-L44) · [Before (L29-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/349.js#L29-L40)

```diff
-   },
-   54185: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "fogFragment",
-       vx = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+ 
+     function xT(TT, wT, NT) {
+       let yT = 0,
+         rT = 0,
+         xT = 0,
+         YT = 0,
+         GT = 0,
+         oT = 0;
+       for (let dT = 0; dT < TT.numberOfHorizontalAngles - 1; dT++)
+         if (NT < TT.horizontalAngles[dT + 1] || dT === TT.numberOfHorizontalAngles - 2) {
+           rT = dT, xT = TT.horizontalAngles[dT], YT = TT.horizontalAngles[dT + 1];
+           break
+         } for (let dT = 0; dT < TT.numberOfVerticalAngles - 1; dT++)
+         if (wT < TT.verticalAngles[dT + 1] || dT === TT.numberOfVerticalAngles - 2) {
+           yT = dT, GT = TT.verticalAngles[dT], oT = TT.verticalAngles[dT + 1];
+           break
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L42-L121` → after: `L46-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L46-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/349.js#L46-L100) · [Before (L42-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/349.js#L42-L121)

```diff
-   },
-   54164: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "fogFragmentDeclaration",
-       vx = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
-     }
-   },
-   54055: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
- ... (64 more removed lines; see GitHub link above)
+     class YT {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData() {
+         throw ".ies not supported in Cube."
+       }
+       loadData(TT, wT, NT) {
+         const dT = function(TT) {
+           const wT = {
+               lines: new TextDecoder("utf-8").decode(TT).split("\n"),
+               index: 0
+             },
+             NT = {
+               version: wT.lines[0],
+               candelaValues: [],
+ ... (39 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/350.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/350.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66)

#### 1. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/350.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/350.js#L4-L6)

```diff
-   54055: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => Bx
+   53938: (TT, wT, NT) => {
+     NT.r(wT), NT.d(wT, {
+       _BasisTextureLoader: () => AT
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L8-L11` → after: `L8-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L8-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/350.js#L8-L135) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/350.js#L8-L11)

```diff
-     var Kx = Hx(41401);
-     const rx = "helperFunctions",
-       vx = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
+     var dT, yT = NT(41408),
+       rT = NT(41165),
+       xT = NT(43285),
+       YT = NT(41136);
+ 
+     function GT() {
+       const TT = 0,
+         wT = 1,
+         NT = 2,
+         dT = 3,
+         yT = 6,
+         rT = 8,
+         xT = 9,
+         YT = 10,
+         GT = 14;
+       let oT = null;
+ ... (112 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L13-L30` → after: `L137-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L137-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/350.js#L137-L284) · [Before (L13-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/350.js#L13-L30)

```diff
-       name: rx,
-       shader: vx
-     }
-   },
-   64884: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       rgbdDecodePixelShader: () => fx
-     });
-     var Kx = Hx(41401),
-       rx = Hx(54055);
-     const vx = "rgbdDecodePixelShader",
-       Bx = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
-     Kx.d.ShadersStore[vx] || (Kx.d.ShadersStore[vx] = Bx);
-     const ox = [rx.c];
-     for (const cx of ox) Kx.d.IncludesShadersStore[cx.name] || (Kx.d.IncludesShadersStore[cx.name] = cx.shader);
-     const fx = {
- ... (2 more removed lines; see GitHub link above)
+       JSModuleURL: `${yT.e._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
+       WasmModuleURL: `${yT.e._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
+     };
+     let VT = null,
+       hT = null,
+       mT = 0;
+     const WT = async () => (VT || (VT = new Promise(((TT, wT) => {
+       hT ? TT(hT) : yT.e.LoadFileAsync(yT.e.GetBabylonScriptURL(oT.WasmModuleURL)).then((NT => {
+         if ("function" !== typeof URL) return wT("Basis transcoder requires an environment with a URL constructor");
+         const dT = URL.createObjectURL(new Blob([`(${GT})()`], {
+           type: "application/javascript"
+         }));
+         hT = new Worker(dT), async function(TT, wT, NT) {
+           return await new Promise(((dT, rT) => {
+             const xT = wT => {
+               "init" === wT.data.action ? (TT.removeEventListener("message", xT), dT(TT)) : "error" === wT.data.action && rT(wT.data.error || "error initializing worker")
+ ... (132 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/351.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/351.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/351.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/351.js#L4-L6)

```diff
-   54055: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => Bx
+   53958: (TT, wT, NT) => {
+     NT.r(wT), NT.d(wT, {
+       _HDRTextureLoader: () => VT
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L8-L14` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/351.js#L8-L74) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/351.js#L8-L14)

```diff
-     var Kx = Hx(41401);
-     const rx = "helperFunctions",
-       vx = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+     var dT = NT(41278);
+     class yT {
+       static ConvertPanoramaToCubemap(TT, wT, NT, dT) {
+         let yT, rT = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           xT = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         if (!TT) throw "ConvertPanoramaToCubemap: input cannot be null";
+         if (TT.length != wT * NT * 3) {
+           if (TT.length != wT * NT * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
+           yT = 4
+         } else yT = 3;
+         return {
+           front: this.CreateCubemapTexture(dT, this.FACE_FRONT, TT, wT, NT, rT, xT, yT),
+           back: this.CreateCubemapTexture(dT, this.FACE_BACK, TT, wT, NT, rT, xT, yT),
+           left: this.CreateCubemapTexture(dT, this.FACE_LEFT, TT, wT, NT, rT, xT, yT),
+           right: this.CreateCubemapTexture(dT, this.FACE_RIGHT, TT, wT, NT, rT, xT, yT),
+           up: this.CreateCubemapTexture(dT, this.FACE_UP, TT, wT, NT, rT, xT, yT),
+ ... (51 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L16-L30` → after: `L76-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L76-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/351.js#L76-L171) · [Before (L16-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/351.js#L16-L30)

```diff
-   },
-   64906: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       rgbdEncodePixelShader: () => fx
-     });
-     var Kx = Hx(41401),
-       rx = Hx(54055);
-     const vx = "rgbdEncodePixelShader",
-       Bx = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
-     Kx.d.ShadersStore[vx] || (Kx.d.ShadersStore[vx] = Bx);
-     const ox = [rx.c];
-     for (const cx of ox) Kx.d.IncludesShadersStore[cx.name] || (Kx.d.IncludesShadersStore[cx.name] = cx.shader);
-     const fx = {
-       name: vx,
-       shader: Bx
+ 
+     function rT(TT, wT, NT, dT, yT, rT) {
+       yT > 0 ? (yT = function(TT, wT) {
+         return wT > 1023 ? TT * Math.pow(2, 1023) * Math.pow(2, wT - 1023) : wT < -1074 ? TT * Math.pow(2, -1074) * Math.pow(2, wT + 1074) : TT * Math.pow(2, wT)
+       }(1, yT - 136), TT[rT + 0] = wT * yT, TT[rT + 1] = NT * yT, TT[rT + 2] = dT * yT) : (TT[rT + 0] = 0, TT[rT + 1] = 0, TT[rT + 2] = 0)
+     }
+ 
+     function xT(TT, wT) {
+       let NT, dT = "";
+       for (let yT = wT; yT < TT.length - wT && (NT = String.fromCharCode(TT[yT]), "\n" != NT); yT++) dT += NT;
+       return dT
+     }
+ 
+     function YT(TT) {
+       let wT = xT(TT, 0);
+       if ("#" != wT[0] || "?" != wT[1]) throw "Bad HDR Format.";
+ ... (80 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/352.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/352.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/352.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/352.js#L4-L6)

```diff
-   54113: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => Bx
+   53967: (TT, wT, NT) => {
+     NT.r(wT), NT.d(wT, {
+       _KTXTextureLoader: () => FT
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L8-L170` → after: `L8-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L8-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/352.js#L8-L451) · [Before (L8-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/352.js#L8-L170)

```diff
-     var Kx = Hx(41401);
-     const rx = "bakedVertexAnimation",
-       vx = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
-     }
-   },
-   54070: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "bakedVertexAnimationDeclaration",
-       vx = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
- ... (147 more removed lines; see GitHub link above)
+     var dT = NT(41165);
+     class yT {
+       constructor(TT, wT) {
+         if (this.data = TT, this.isInvalid = !1, !yT.IsValid(TT)) return this.isInvalid = !0, void dT.b.Error("texture missing KTX identifier");
+         const NT = Uint32Array.BYTES_PER_ELEMENT,
+           rT = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * NT),
+           xT = 67305985 === rT.getUint32(0, !0);
+         return this.glType = rT.getUint32(1 * NT, xT), this.glTypeSize = rT.getUint32(2 * NT, xT), this.glFormat = rT.getUint32(3 * NT, xT), this.glInternalFormat = rT.getUint32(4 * NT, xT), this.glBaseInternalFormat = rT.getUint32(5 * NT, xT), this.pixelWidth = rT.getUint32(6 *  … [truncated]
+       }
+       uploadLevels(TT, wT) {
+         switch (this.loadType) {
+           case yT.COMPRESSED_2D:
+             this._upload2DCompressedLevels(TT, wT);
+           case yT.TEX_2D:
+           case yT.COMPRESSED_3D:
+           case yT.TEX_3D:
+ ... (428 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/353.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/353.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575)

#### 1. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/353.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/353.js#L4-L6)

```diff
-   54118: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => Bx
+   53972: (TT, wT, NT) => {
+     NT.r(wT), NT.d(wT, {
+       _TGATextureLoader: () => YT
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L8-L11` → after: `L8-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L8-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/353.js#L8-L86) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/353.js#L8-L11)

```diff
-     var Kx = Hx(41401);
-     const rx = "clipPlaneVertex",
-       vx = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
+     var dT = NT(41165);
+ 
+     function yT(TT) {
+       let wT = 0;
+       return {
+         id_length: TT[wT++],
+         colormap_type: TT[wT++],
+         image_type: TT[wT++],
+         colormap_index: TT[wT++] | TT[wT++] << 8,
+         colormap_length: TT[wT++] | TT[wT++] << 8,
+         colormap_size: TT[wT++],
+         origin: [TT[wT++] | TT[wT++] << 8, TT[wT++] | TT[wT++] << 8],
+         width: TT[wT++] | TT[wT++] << 8,
+         height: TT[wT++] | TT[wT++] << 8,
+         pixel_size: TT[wT++],
+         flags: TT[17]
+ ... (63 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L13-L100` → after: `L88-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L88-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/353.js#L88-L171) · [Before (L13-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/353.js#L13-L100)

```diff
-       name: rx,
-       shader: vx
-     }
-   },
-   54083: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "clipPlaneVertexDeclaration",
-       vx = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
-     }
- ... (72 more removed lines; see GitHub link above)
+       GetTGAHeader: yT,
+       UploadContent: rT,
+       _getImageData8bits: function(TT, wT, NT, dT, yT, rT, xT, YT, GT) {
+         const oT = NT,
+           VT = wT,
+           hT = TT.width,
+           mT = TT.height;
+         let WT, BT, FT, RT = 0;
+         const ST = new Uint8Array(hT * mT * 4);
+         for (FT = dT; FT !== rT; FT += yT)
+           for (BT = xT; BT !== GT; BT += YT, RT++) WT = oT[RT], ST[4 * (BT + hT * FT) + 3] = 255, ST[4 * (BT + hT * FT) + 2] = VT[3 * WT + 0], ST[4 * (BT + hT * FT) + 1] = VT[3 * WT + 1], ST[4 * (BT + hT * FT) + 0] = VT[3 * WT + 2];
+         return ST
+       },
+       _getImageData16bits: function(TT, wT, NT, dT, yT, rT, xT, YT, GT) {
+         const oT = NT,
+           VT = TT.width,
+ ... (68 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/354.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/354.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/354.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/354.js#L4-L6)

```diff
-   54118: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => Bx
+   53976: (TT, wT, NT) => {
+     NT.r(wT), NT.d(wT, {
+       ReadExrDataAsync: () => hw,
+       _ExrTextureLoader: () => Vw
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L8-L100` → after: `L9-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L9-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/354.js#L9-L771) · [Before (L8-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/354.js#L8-L100)

```diff
-     var Kx = Hx(41401);
-     const rx = "clipPlaneVertex",
-       vx = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
-     }
-   },
-   54083: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "clipPlaneVertexDeclaration",
-       vx = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
- ... (77 more removed lines; see GitHub link above)
+     var dT = NT(41165),
+       yT = NT(41297),
+       rT = NT(41383);
+     const xT = 4,
+       YT = 4,
+       GT = 1,
+       oT = 2,
+       VT = 8,
+       hT = 65536,
+       mT = hT >> 3,
+       WT = 14,
+       BT = 65537,
+       FT = 1 << WT,
+       RT = FT - 1,
+       ST = 59,
+       AT = 63,
+ ... (747 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/355.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/355.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/355.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/355.js#L4)

```diff
-   54171: (xx, Ex, Hx) => {
+   54047: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L8-L17` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/355.js#L8-L17) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/355.js#L8-L17)

```diff
-     var Kx = Hx(41401);
-     const rx = "clipPlaneFragment",
-       vx = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
-     }
-   },
-   54158: (xx, Ex, Hx) => {
+     var dT = NT(41167);
+     const yT = "bakedVertexAnimation",
+       rT = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     dT.e.IncludesShadersStore[yT] || (dT.e.IncludesShadersStore[yT] = rT);
+     const xT = {
+       name: yT,
+       shader: rT
+     }
+   },
+   54011: (TT, wT, NT) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L21-L43` → after: `L21-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L21-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/355.js#L21-L30) · [Before (L21-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/355.js#L21-L43)

```diff
-     var Kx = Hx(41401);
-     const rx = "clipPlaneFragmentDeclaration",
-       vx = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
-     }
-   },
-   54185: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "fogFragment",
-       vx = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
- ... (7 more removed lines; see GitHub link above)
+     var dT = NT(41167);
+     const yT = "bakedVertexAnimationDeclaration",
+       rT = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
+     dT.e.IncludesShadersStore[yT] || (dT.e.IncludesShadersStore[yT] = rT);
+     const xT = {
+       name: yT,
+       shader: rT
+     }
+   },
+   54006: (TT, wT, NT) => {
```
