# Changed — Bundle Modifications Report (Part 034 / 098)

- **Updated at**: `2026-12-15T01:45 JST`
- **Part**: `34 / 98` (**306** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 033](part-033.md) · [Part 035 →](part-035.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/308.js` (bvbs3a.145410a6 → wzxp2c.0107583b · continued)

- **File**: `bundles/bloxd.io/chunks/js/308.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e)

#### 21. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L249-L253` → after: `L208-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L208-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L208-L213) · [Before (L249-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L249-L253)

```diff
-       replace(xx, Ex) {
-         const Hx = this.HJ(xx);
-         if (Hx) {
-           const xx = this.nodeMetaMap.get(Hx);
-           xx && this.nodeMetaMap.set(Ex, xx)
+       createNodeSkeletonAnimationScript(pp) {
+         if (null === pp) return null;
+         const op = {};
+         for (const gp in pp) {
+           const Zp = pp[gp];
+           op[gp] = this.createNodeAnimationScript(Zp)
```

#### 22. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L255` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L215) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L255)

```diff
-         this.idNodeMap.set(xx, Ex)
+         return op
```

#### 23. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L257-L258` → after: `L217-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L217-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L217-L227) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L257-L258)

```diff
-       reset() {
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
+       createNodeAnimationScript(pp) {
+         const {
+           rotation: op,
+           position: gp,
+           scale: Zp
+         } = pp;
+         return {
+           rotation: this.createAnimationTimeline(null !== op && void 0 !== op ? op : null, dp, jp, !0),
+           position: this.createAnimationTimeline(null !== gp && void 0 !== gp ? gp : null, vp, Cp, !1),
+           scale: this.createAnimationTimeline(null !== Zp && void 0 !== Zp ? Zp : null, ip, Cp, !1)
+         }
```

#### 24. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L260-L294` → after: `L229-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L229-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L229-L265) · [Before (L260-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L260-L294)

```diff
-     }
- 
-     function Qx() {
-       return new bx
-     }
- 
-     function nx(xx) {
-       let {
-         element: Ex,
-         maskInputOptions: Hx,
-         tagName: Kx,
-         type: rx,
-         value: vx,
-         maskInputFn: Bx
-       } = xx, ox = vx || "";
-       const fx = rx && wx(rx);
- ... (19 more removed lines; see GitHub link above)
+       createAnimationTimeline(pp, op, gp, Zp) {
+         if (null === pp) return [];
+         (Array.isArray(pp) || "number" === typeof pp) && (pp = {
+           "0.0": pp
+         });
+         const Tp = Object.entries(pp).map((pp => {
+           let [gp, Zp] = pp;
+           const Tp = Number(gp) / this.animationSchema.animation_length;
+           return this.createAnimationFrameWithoutPrecomputes(Tp, Zp, op)
+         })).filter(lp);
+         Tp.sort(((pp, op) => pp.timeFraction - op.timeFraction)), Zp && function(pp) {
+           for (let op = 1; op < pp.length; op++) {
+             const gp = pp[op - 1].post,
+               Zp = pp[op],
+               Tp = Sp(Zp.pre),
+               zp = Sp(Zp.post),
+ ... (21 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L296-L375` → after: `L267-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L267-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L267-L274) · [Before (L296-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L296-L375)

```diff
-       const Kx = Hx.pathname.match(/\.([0-9a-z]+)(?:$)/i);
-       return (null == Kx ? void 0 : Kx[1]) ?? null
-     }
-     const qx = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
-       gx = /^(?:[a-z+]+:)?\/\//i,
-       Vx = /^www\..*/i,
-       Ix = /^(data:)([^,]*),(.*)/i;
- 
-     function lx(xx, Ex) {
-       return (xx || "").replace(qx, ((xx, Hx, Kx, rx, vx, Bx) => {
-         const ox = Kx || vx || Bx,
-           fx = Hx || rx || "";
-         if (!ox) return xx;
-         if (gx.test(ox) || Vx.test(ox)) return `url(${fx}${ox}${fx})`;
-         if (Ix.test(ox)) return `url(${fx}${ox}${fx})`;
-         if ("/" === ox[0]) return `url(${fx}${function(xx){let Ex="";return Ex=xx.indexOf("//")>-1?xx.split("/").slice(0,3).join("/"):xx.split("/")[0],Ex=Ex.split("?")[0],Ex}(Ex)+ox}${fx})`;
- ... (64 more removed lines; see GitHub link above)
+       createAnimationFrameWithoutPrecomputes(pp, op, gp) {
+         let Zp, Tp, zp = null;
+         if ("object" === typeof op && "post" in op) {
+           var Op;
+           zp = null !== (Op = op.lerp_mode) && void 0 !== Op ? Op : null, Tp = gp(op.post), Zp = void 0 !== op.pre ? gp(op.pre) : Tp
+         } else {
+           const pp = gp(op);
+           Tp = pp, Zp = pp
```

#### 26. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L377-L392` → after: `L276-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L276-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L276-L285) · [Before (L377-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L377-L392)

```diff
-         return rx.push(xx), rx
-       }(xx, Ex).join("/* rr_split */")
-     }
-     let ex = 1;
-     const mx = new RegExp("[^a-z0-9-_:]");
- 
-     function Lx() {
-       return ex++
-     }
-     let Ox, Wx;
-     const ix = /^[^ \t\n\r\u000c]+/,
-       zx = /^[, \t\n\r\u000c]+/;
-     const Nx = new WeakMap;
- 
-     function Cx(xx, Ex) {
-       return Ex && "" !== Ex.trim() ? xE(xx, Ex) : Ex
+         return {
+           timeFraction: pp,
+           oO: this.createLerpMode(zp),
+           pre: Zp,
+           post: Tp
+         }
+       }
+       createLerpMode(pp) {
+         return null === pp ? Zp.e.Linear : Ip.LERP_MODE_SCHEMA_MAPPING[pp]
+       }
```

#### 27. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L396-L444` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L289) · [Before (L396-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L396-L444)

```diff
-       return Boolean("svg" === xx.tagName || xx.ownerSVGElement)
-     }
- 
-     function xE(xx, Ex) {
-       let Hx = Nx.get(xx);
-       if (Hx || (Hx = xx.createElement("a"), Nx.set(xx, Hx)), Ex) {
-         if (Ex.startsWith("blob:") || Ex.startsWith("data:")) return Ex
-       } else Ex = "";
-       return Hx.setAttribute("href", Ex), Hx.href
-     }
- 
-     function EE(xx, Ex, Hx, Kx) {
-       return Kx ? "src" === Hx || "href" === Hx && ("use" !== Ex || "#" !== Kx[0]) || "xlink:href" === Hx && "#" !== Kx[0] || "background" === Hx && ["table", "td", "th"].includes(Ex) ? Cx(xx, Kx) : "srcset" === Hx ? function(xx, Ex) {
-         if ("" === Ex.trim()) return Ex;
-         let Hx = 0;
- 
- ... (33 more removed lines; see GitHub link above)
+       return Number.isFinite(pp.timeFraction) && bp(pp.pre) && bp(pp.post)
```

#### 28. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L447-L448` → after: `L292-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L292-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L292-L293) · [Before (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L447-L448)

```diff
-     function HE(xx, Ex, Hx) {
-       return ["video", "audio"].includes(xx) && "autoplay" === wx(Ex)
+     function bp(pp) {
+       return Number.isFinite(pp[0]) && Number.isFinite(pp[1]) && Number.isFinite(pp[2])
```

#### 29. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L451-L456` → after: `L296-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L296-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L296-L304) · [Before (L451-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L451-L456)

```diff
-     function KE(xx, Ex, Hx) {
-       if (!xx) return !1;
-       if (xx.nodeType !== xx.ELEMENT_NODE) return !!Hx && KE(Gx.parentNode(xx), Ex, Hx);
-       for (let Kx = xx.classList.length; Kx--;) {
-         const Hx = xx.classList[Kx];
-         if (Ex.test(Hx)) return !0
+     function jp(pp, op, gp, Zp, Tp, zp, Op, Dp) {
+       const ap = zp - op,
+         Bp = zp - Zp,
+         Ip = Dp - Zp,
+         lp = [null, null, null];
+       for (let bp = 0; bp < lp.length; bp++) lp[bp] = qp(pp[bp], gp[bp], Tp[bp], Op[bp], ap, Ip);
+       return {
+         gO: Bp,
+         ZO: lp
```

#### 30. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L461-L467` → after: `L308-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L308-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L308-L312) · [Before (L461-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L461-L467)

```diff
-     function rE(xx, Ex, Hx, Kx) {
-       let rx;
-       if (ux(xx)) {
-         if (rx = xx, !Gx.childNodes(rx).length) return !1
-       } else {
-         if (null === Gx.parentElement(xx)) return !1;
-         rx = Gx.parentElement(xx)
+     function qp(pp, op, gp, Zp, zp, Op) {
+       return {
+         OO: Tp.d.computeShortestRotation(pp, gp) / zp,
+         DO: Tp.d.computeShortestRotation(op, Zp) / Op,
+         delta: Tp.d.computeShortestRotation(op, gp)
```

#### 31. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L483-L694` → after: `L316-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L316-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L316-L328) · [Before (L483-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L483-L694)

```diff
-     function vE(xx, Ex) {
-       const {
-         doc: Hx,
-         mirror: Kx,
-         blockClass: rx,
-         blockSelector: vx,
-         needsMask: Bx,
-         inlineStylesheet: ox,
-         maskInputOptions: cx = {},
-         maskTextFn: Tx,
-         maskInputFn: px,
-         dataURLOptions: hx = {},
-         inlineImages: Px,
-         recordCanvas: Zx,
-         keepIframeSrcFn: jx,
-         newlyAddedElement: Yx = !1,
- ... (196 more removed lines; see GitHub link above)
+     function Cp(pp, op, gp, Zp, Tp, zp, Op, Dp) {
+       const ap = zp - op,
+         Bp = zp - Zp,
+         Ip = Dp - Zp,
+         lp = [null, null, null];
+       for (let bp = 0; bp < lp.length; bp++) lp[bp] = {
+         OO: (Tp[bp] - pp[bp]) / ap,
+         DO: (Op[bp] - gp[bp]) / Ip,
+         delta: Tp[bp] - gp[bp]
+       };
+       return {
+         gO: Bp,
+         ZO: lp
```

#### 32. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L699` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L333) · [Before (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L699)

```diff
-       return void 0 === xx || null === xx ? "" : xx.toLowerCase()
+       return Up("number" === typeof pp ? [pp, pp, pp] : pp)
```

#### 33. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L703-L935` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L337) · [Before (L703-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L703-L935)

```diff
-       return !0 === xx || "all" === xx ? {
-         script: !0,
-         comment: !0,
-         headFavicon: !0,
-         headWhitespace: !0,
-         headMetaSocial: !0,
-         headMetaRobots: !0,
-         headMetaHttpEquiv: !0,
-         headMetaVerification: !0,
-         headMetaAuthorship: "all" === xx,
-         headMetaDescKeywords: "all" === xx,
-         headTitleMutations: "all" === xx
-       } : xx || {}
-     }
- 
-     function fE(xx, Ex) {
- ... (217 more removed lines; see GitHub link above)
+       return [rp(pp[0]), rp(pp[1]), rp(pp[2])]
```

#### 34. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L962` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L341) · [Before (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L962)

```diff
-       return xx && xx.__esModule && Object.prototype.hasOwnProperty.call(xx, "default") ? xx.default : xx
+       return Number.isFinite(pp) ? Math.min(Op.j, Math.max(-Op.j, pp)) : pp
```

#### 35. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L966-L984` → after: `L345-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L345-L346) · [Before (L966-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L966-L984)

```diff
-       if (xx.__esModule) return xx;
-       var Ex = xx.default;
-       if ("function" == typeof Ex) {
-         var Hx = function xx() {
-           return this instanceof xx ? Reflect.construct(Ex, arguments, this.constructor) : Ex.apply(this, arguments)
-         };
-         Hx.prototype = Ex.prototype
-       } else Hx = {};
-       return Object.defineProperty(Hx, "__esModule", {
-         value: !0
-       }), Object.keys(xx).forEach((function(Ex) {
-         var Kx = Object.getOwnPropertyDescriptor(xx, Ex);
-         Object.defineProperty(Hx, Ex, Kx.get ? Kx : {
-           enumerable: !0,
-           get: function() {
-             return xx[Ex]
- ... (3 more removed lines; see GitHub link above)
+       const [op, gp, Zp] = pp, Op = -(0, zp.e)(op), Dp = -(0, zp.e)(gp), ap = (0, zp.e)(Zp), Bp = Tp.d.quaternionFromEulerZYX(Op, Dp, ap);
+       return Tp.d.eulerYXZFromQuaternion(Bp)
```

#### 36. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L986-L987` → after: `L348-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L348-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L348-L350) · [Before (L986-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L986-L987)

```diff
-     var ZE, jE = {
-       exports: {}
+     Ip.LERP_MODE_SCHEMA_MAPPING = {
+       linear: Zp.e.Linear,
+       catmullrom: Zp.e.CatmullRomSpline
```

#### 37. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L990-L1077` → after: `L354-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L354-L355) · [Before (L990-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L990-L1077)

```diff
-     function YE() {
-       if (ZE) return jE.exports;
-       ZE = 1;
-       var xx = String,
-         Ex = function() {
-           return {
-             isColorSupported: !1,
-             reset: xx,
-             bold: xx,
-             dim: xx,
-             italic: xx,
-             underline: xx,
-             inverse: xx,
-             hidden: xx,
-             strikethrough: xx,
-             black: xx,
- ... (72 more removed lines; see GitHub link above)
+     function vp(pp) {
+       return [-pp[0] * Vp, pp[1] * Vp, pp[2] * Vp]
```

#### 38. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1081-L1082` → after: `L358-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L358-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L358-L360) · [Before (L1081-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L1081-L1082)

```diff
-     function tH() {
-       return aE || (aE = 1, RH.isClean = Symbol("isClean"), RH.my = Symbol("my")), RH
+     function Sp(pp) {
+       const [op, gp, Zp] = pp;
+       return [op >= 0 ? Math.PI - op : -Math.PI - op, Rp(gp + Math.PI), Rp(Zp + Math.PI)]
```

#### 39. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1085-L1251` → after: `L363-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L363-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L363-L364) · [Before (L1085-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L1085-L1251)

```diff
-     function AH() {
-       if (tE) return RE;
-       tE = 1;
-       const xx = {
-         after: "\n",
-         beforeClose: "\n",
-         beforeComment: "\n",
-         beforeDecl: "\n",
-         beforeOpen: " ",
-         beforeRule: "\n",
-         colon: ": ",
-         commentLeft: " ",
-         commentRight: " ",
-         emptyBody: "",
-         indent: "    ",
-         semicolon: !1
- ... (151 more removed lines; see GitHub link above)
+     function Rp(pp) {
+       return Tp.d.mod(pp + Math.PI, 2 * Math.PI) - Math.PI
```

#### 40. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1254-L1262` → after: `L367-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L367-L368) · [Before (L1254-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L1254-L1262)

```diff
-     function bH() {
-       if (bE) return AE;
-       bE = 1;
-       let xx = AH();
- 
-       function Ex(Ex, Hx) {
-         new xx(Hx).stringify(Ex)
-       }
-       return AE = Ex, Ex.default = Ex, AE
+     function Fp(pp, op) {
+       return Math.abs(Tp.d.computeShortestRotation(pp[0], op[0])) + Math.abs(Tp.d.computeShortestRotation(pp[1], op[1])) + Math.abs(Tp.d.computeShortestRotation(pp[2], op[2]))
```

#### 41. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1264-L11249` → after: `L370-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L370-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L370-L390) · [Before (L1264-L11249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L1264-L11249)

```diff
- 
-     function QH() {
-       if (nE) return QE;
-       nE = 1;
-       let {
-         isClean: xx,
-         my: Ex
-       } = tH(), Hx = uE(), Kx = AH(), rx = bH();
- 
-       function vx(xx, Ex) {
-         let Hx = new xx.constructor;
-         for (let Kx in xx) {
-           if (!Object.prototype.hasOwnProperty.call(xx, Kx)) continue;
-           if ("proxyCache" === Kx) continue;
-           let rx = xx[Kx],
-             Bx = typeof rx;
- ... (9970 more removed lines; see GitHub link above)
+     const Ap = new Bp
+   },
+   41204: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => Op,
+       d: () => zp,
+       e: () => Zp,
+       g: () => Tp
+     });
+     let Zp = function(pp) {
+         return pp[pp.Linear = 0] = "Linear", pp[pp.CatmullRomSpline = 1] = "CatmullRomSpline", pp
+       }({}),
+       Tp = function(pp) {
+         return pp[pp.NoLoop = 0] = "NoLoop", pp[pp.LoopOnLastFrame = 1] = "LoopOnLastFrame", pp[pp.HoldOnLastFrame = 2] = "HoldOnLastFrame", pp
+       }({}),
+       zp = function(pp) {
+ ... (5 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/309.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/309.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868)

#### 1. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L5-L24` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/309.js#L4-L6) · [Before (L5-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/309.js#L5-L24)

```diff
-   42013: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       FirebaseError: () => Kx.d,
-       SDK_VERSION: () => Kx.g,
-       _DEFAULT_ENTRY_NAME: () => Kx.j,
-       lL: () => Kx.l,
-       _addOrOverwriteComponent: () => Kx.m,
-       _apps: () => Kx.q,
-       _clearComponents: () => Kx.u,
-       _components: () => Kx.x,
-       _getProvider: () => Kx.A,
-       _registerComponent: () => Kx.D,
-       _removeServiceInstance: () => Kx.F,
-       deleteApp: () => Kx.G,
-       getApp: () => Kx.M,
-       getApps: () => Kx.K,
- ... (4 more removed lines; see GitHub link above)
+   41219: (pp, op, gp) => {
+     gp.d(op, {
+       settleGuestBackupConflict: () => jp
```

#### 2. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L26-L27` → after: `L8-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L8-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/309.js#L8-L80) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/309.js#L26-L27)

```diff
-     var Kx = Hx(42022);
-     (0, Kx.T)("firebase", "9.23.0", "app")
+     var Zp = gp(1235),
+       Tp = gp(2527),
+       zp = gp(1682),
+       Op = gp(2474),
+       Dp = gp(18),
+       ap = gp(2924),
+       Bp = gp(1531),
+       Ip = gp(1178),
+       lp = gp(1446),
+       bp = gp(2948);
+     async function jp() {
+       try {
+         await Op.e;
+         const op = await lp.userContextManager.getCurrentUserContext(),
+           gp = Ip.e.heldConflict();
+         if (null === gp) return;
+ ... (57 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/310.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/310.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d)

#### 1. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L5-L30` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/310.js#L4-L8) · [Before (L5-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/310.js#L5-L30)

```diff
-   42031: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       A: () => Fx,
-       D: () => px,
-       G: () => Tx,
-       I: () => hx,
-       J: () => kx,
-       L: () => Zx,
-       O: () => Yx,
-       S: () => bx,
-       U: () => dx,
-       W: () => Gx,
-       Y: () => jx,
-       Z: () => Sx,
-       ab: () => Dx,
-       db: () => wx,
- ... (10 more removed lines; see GitHub link above)
+   43042: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       reportShaderPackCouldntRun: () => lp,
+       reportShaderPackFailedInGame: () => bp,
+       reportShaderPackSession: () => jp
```

#### 2. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L32-L218` → after: `L10-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/310.js#L10-L17) · [Before (L32-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/310.js#L32-L218)

```diff
-     const Kx = function(xx) {
-         const Ex = [];
-         let Hx = 0;
-         for (let Kx = 0; Kx < xx.length; Kx++) {
-           let rx = xx.charCodeAt(Kx);
-           rx < 128 ? Ex[Hx++] = rx : rx < 2048 ? (Ex[Hx++] = rx >> 6 | 192, Ex[Hx++] = 63 & rx | 128) : 55296 === (64512 & rx) && Kx + 1 < xx.length && 56320 === (64512 & xx.charCodeAt(Kx + 1)) ? (rx = 65536 + ((1023 & rx) << 10) + (1023 & xx.charCodeAt(++Kx)), Ex[Hx++] = rx >> 1 … [truncated]
-         }
-         return Ex
-       },
-       rx = {
-         byteToCharMap_: null,
-         charToByteMap_: null,
-         byteToCharMapWebSafe_: null,
-         charToByteMapWebSafe_: null,
-         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
-         get ENCODED_VALS() {
- ... (171 more removed lines; see GitHub link above)
+     var Zp = gp(762),
+       Tp = gp(923),
+       zp = gp(1998),
+       Op = gp(2397),
+       Dp = gp(2011),
+       ap = gp(41241),
+       Bp = gp(1265),
+       Ip = gp(5574);
```

#### 3. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L220-L225` → after: `L19-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/310.js#L19-L20) · [Before (L220-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/310.js#L220-L225)

```diff
-     function Gx() {
-       try {
-         return "object" === typeof indexedDB
-       } catch (xx) {
-         return !1
-       }
+     function lp(pp) {
+       (0, Op.reportClientError)("matchmake_failed", pp, Zp.o[Zp.o.SHADER_PACK])
```

#### 4. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L229-L244` → after: `L24-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L24-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/310.js#L24-L32) · [Before (L229-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/310.js#L229-L244)

```diff
-       return new Promise(((xx, Ex) => {
-         try {
-           let Hx = !0;
-           const Kx = "validate-browser-context-for-indexeddb-analytics-module",
-             rx = self.indexedDB.open(Kx);
-           rx.onsuccess = () => {
-             rx.result.close(), Hx || self.indexedDB.deleteDatabase(Kx), xx(!0)
-           }, rx.onupgradeneeded = () => {
-             Hx = !1
-           }, rx.onerror = () => {
-             var xx;
-             Ex((null === (xx = rx.error) || void 0 === xx ? void 0 : xx.message) || "")
-           }
-         } catch (Hx) {
-           Ex(Hx)
-         }
+       lp("shaderPack:failedToCompile"), Ip.shaderPackPage.loadActivePreset().then((async pp => {
+         if (null !== pp && void 0 !== pp && pp.presetCopy) {
+           const {
+             turnOffFailedPreset: op
+           } = await gp.e(175).then((() => gp(9309)));
+           await op(pp.presetCopy)
+         }
+       })).catch((pp => {
+         console.error("Failed to turn off the shader pack preset", pp)
```

#### 5. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L247-L412` → after: `L35-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L35-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/310.js#L35-L45) · [Before (L247-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/310.js#L247-L412)

```diff
- 
-     function ax() {
-       return !("undefined" === typeof navigator || !navigator.cookieEnabled)
-     }
-     class Rx extends Error {
-       constructor(xx, Ex, Hx) {
-         super(Ex), this.code = xx, this.customData = Hx, this.name = "FirebaseError", Object.setPrototypeOf(this, Rx.prototype), Error.captureStackTrace && Error.captureStackTrace(this, tx.prototype.create)
-       }
-     }
-     class tx {
-       constructor(xx, Ex, Hx) {
-         this.service = xx, this.serviceName = Ex, this.errors = Hx
-       }
-       create(xx) {
-         const Ex = (arguments.length <= 1 ? void 0 : arguments[1]) || {},
-           Hx = `${this.service}/${xx}`,
- ... (150 more removed lines; see GitHub link above)
+     async function jp(pp, op) {
+       var gp;
+       const Zp = null === (gp = await Ip.shaderPackPage.preload()) || void 0 === gp ? void 0 : gp.listing,
+         Op = (0, ap.b)();
+       Zp && null !== Op && await Dp.d.reportShaderPackSession(pp, {
+         packId: Zp.packId,
+         sourceHash: Zp.sourceHash,
+         game: (0, zp.f)(op, Tp.F, "other"),
+         playSessionId: Op,
+         visitSessionId: (0, Bp.getVisitSessionId)()
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L415` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/310.js#L48) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/310.js#L415)

```diff
-   42022: (xx, Ex, Hx) => {
+   41241: (pp, op, gp) => {
```

#### 7. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L417-L434` → after: `L50-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L50-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/310.js#L50-L53) · [Before (L417-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/310.js#L417-L434)

```diff
-       d: () => vx.j,
-       g: () => pE,
-       j: () => Cx,
-       l: () => HE,
-       m: () => KE,
-       q: () => xE,
-       u: () => oE,
-       x: () => EE,
-       A: () => vE,
-       D: () => rE,
-       F: () => BE,
-       G: () => jE,
-       M: () => PE,
-       K: () => ZE,
-       O: () => hE,
-       Q: () => SE,
- ... (2 more removed lines; see GitHub link above)
+       b: () => bp,
+       e: () => Ip,
+       f: () => jp,
+       h: () => lp
```

#### 8. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L436-L649` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/310.js#L55-L58) · [Before (L436-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/310.js#L436-L649)

```diff
-     var Kx = Hx(42027),
-       rx = Hx(42040),
-       vx = Hx(42031);
-     let Bx, ox;
-     const fx = new WeakMap,
-       cx = new WeakMap,
-       Tx = new WeakMap,
-       px = new WeakMap,
-       hx = new WeakMap;
-     let Px = {
-       get(xx, Ex, Hx) {
-         if (xx instanceof IDBTransaction) {
-           if ("done" === Ex) return cx.get(xx);
-           if ("objectStoreNames" === Ex) return xx.objectStoreNames || Tx.get(xx);
-           if ("store" === Ex) return Hx.objectStoreNames[1] ? void 0 : Hx.objectStore(Hx.objectStoreNames[0])
-         }
- ... (198 more removed lines; see GitHub link above)
+     var Zp = gp(441),
+       Tp = gp(1184),
+       zp = gp(1274),
+       Op = gp(33);
```

#### 9. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L651-L661` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/310.js#L60-L62) · [Before (L651-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/310.js#L651-L661)

```diff
-         "no-app": "No Firebase App '{$appName}' has been created - call initializeApp() first",
-         "bad-app-name": "Illegal App name: '{$appName}",
-         "duplicate-app": "Firebase App named '{$appName}' already exists with different options or config",
-         "app-deleted": "Firebase App named '{$appName}' already deleted",
-         "no-options": "Need to provide options, when not being deployed to hosting via source.",
-         "invalid-app-argument": "firebase.{$appName}() takes either no argument or a Firebase App instance.",
-         "invalid-log-argument": "First argument to `onLog` must be null or a function.",
-         "idb-open": "Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-get": "Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-set": "Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-delete": "Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}."
+         idStorageKey: "playSessionId",
+         lastActivityStorageKey: "playSessionLastActivityMs",
+         expiryMs: 3e5
```

#### 10. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L663-L728` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/310.js#L64-L65) · [Before (L663-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/310.js#L663-L728)

```diff
-       cE = new vx.f("app", "Firebase", fE);
-     class TE {
-       constructor(xx, Ex, Hx) {
-         this._isDeleted = !1, this._options = Object.assign({}, xx), this._config = Object.assign({}, Ex), this._name = Ex.name, this._automaticDataCollectionEnabled = Ex.automaticDataCollectionEnabled, this._container = Hx, this.container.T_(new Kx.f("app", (() => this), "PUBLIC … [truncated]
-       }
-       get automaticDataCollectionEnabled() {
-         return this.checkDestroyed(), this._automaticDataCollectionEnabled
-       }
-       set automaticDataCollectionEnabled(xx) {
-         this.checkDestroyed(), this._automaticDataCollectionEnabled = xx
-       }
-       get name() {
-         return this.checkDestroyed(), this._name
-       }
-       get options() {
-         return this.checkDestroyed(), this._options
- ... (50 more removed lines; see GitHub link above)
+       ap = "playSessionGameNameWithVariation",
+       Bp = "wasMatchmakePlayer";
```

#### 11. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L731-L737` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/310.js#L68-L69) · [Before (L731-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/310.js#L731-L737)

```diff
-       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Cx;
-       const Ex = xE.get(xx);
-       if (!Ex && xx === Cx && (0, vx.D)()) return hE();
-       if (!Ex) throw cE.create("no-app", {
-         appName: xx
-       });
-       return Ex
+       let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Op.n;
+       (0, zp.h)(pp, Dp)
```

#### 12. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L741-L872` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/310.js#L73) · [Before (L741-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/310.js#L741-L872)

```diff
-       return Array.from(xE.values())
-     }
-     async function jE(xx) {
-       const Ex = xx.name;
-       xE.has(Ex) && (xE.delete(Ex), await Promise.all(xx.container.getProviders().map((xx => xx.delete()))), xx.isDeleted = !0)
-     }
- 
-     function YE(xx, Ex, Hx) {
-       var rx;
-       let vx = null !== (rx = sx[xx]) && void 0 !== rx ? rx : xx;
-       Hx && (vx += `-${Hx}`);
-       const Bx = vx.match(/\s|\//),
-         ox = Ex.match(/\s|\//);
-       if (Bx || ox) {
-         const xx = [`Unable to register library "${vx}" with version "${Ex}":`];
-         return Bx && xx.push(`library name "${vx}" contains illegal characters (whitespace or "/")`), Bx && ox && xx.push("and"), ox && xx.push(`version name "${Ex}" contains illegal characters (whitespace or "/")`), void bx.warn(xx.join(" "))
- ... (116 more removed lines; see GitHub link above)
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Op.n).setItem(Bp, !0)
```

#### 13. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L876-L1232` → after: `L77-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L77-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/310.js#L77-L101) · [Before (L876-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/310.js#L876-L1232)

```diff
-       return (new Date).toISOString().substring(0, 10)
-     }
-     class QE {
-       constructor(xx) {
-         this.app = xx, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
-       }
-       async runIndexedDBEnvironmentCheck() {
-         return !!(0, vx.W)() && (0, vx.hb)().then((() => !0)).catch((() => !1))
-       }
-       async read() {
-         if (await this._canUseIndexedDBPromise) {
-           return await async function(xx) {
-             try {
-               const Ex = await aE();
-               return await Ex.transaction(GE).objectStore(GE).get(tE(xx))
-             } catch (Ex) {
- ... (341 more removed lines; see GitHub link above)
+       let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Op.n;
+       return (0, zp.b)(pp, Dp)
+     }
+ 
+     function jp(pp) {
+       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Op.n;
+       const gp = (0, zp.b)(op, Dp),
+         Ip = function(pp) {
+           const op = pp.getItem(ap);
+           return "string" !== typeof op ? null : op
+         }(op),
+         lp = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Op.n).getItem(Bp)
+         }(op);
+       let bp;
+       return bp = null !== gp && null !== Ip && (0, zp.e)(op, Dp) && function(pp, op, gp) {
+ ... (9 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/311.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/311.js` (65 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab)

#### 1. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L5-L18` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L4-L7) · [Before (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L5-L18)

```diff
-   42043: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       getAnalytics: () => OE,
-       getGoogleAnalyticsClientId: () => NE,
-       initializeAnalytics: () => WE,
-       isSupported: () => iE,
-       logEvent: () => HH,
-       setAnalyticsCollectionEnabled: () => xH,
-       setConsent: () => KH,
-       setCurrentScreen: () => zE,
-       setDefaultEventParameters: () => EH,
-       setUserId: () => CE,
-       setUserProperties: () => sE,
-       settings: () => mE
+   43269: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => zp,
+       g: () => Op
```

#### 2. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L20-L41` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L9-L10) · [Before (L20-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L20-L41)

```diff
-     var Kx = Hx(42022),
-       rx = Hx(42040),
-       vx = Hx(42031),
-       Bx = Hx(42027);
-     let ox, fx;
-     const cx = new WeakMap,
-       Tx = new WeakMap,
-       px = new WeakMap,
-       hx = new WeakMap,
-       Px = new WeakMap;
-     let Zx = {
-       get(xx, Ex, Hx) {
-         if (xx instanceof IDBTransaction) {
-           if ("done" === Ex) return Tx.get(xx);
-           if ("objectStoreNames" === Ex) return xx.objectStoreNames || px.get(xx);
-           if ("store" === Ex) return Hx.objectStoreNames[1] ? void 0 : Hx.objectStore(Hx.objectStoreNames[0])
- ... (6 more removed lines; see GitHub link above)
+     var Zp = gp(2623);
+     let Tp = !1;
```

#### 3. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L43-L54` → after: `L12-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L12-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L12-L30) · [Before (L43-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L43-L54)

```diff
-     function jx(xx) {
-       return xx !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (fx || (fx = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(xx) ? function() {
-         for (var Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
-         return xx.apply(dx(this), Hx), Sx(cx.get(this))
-       } : function() {
-         for (var Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
-         return Sx(xx.apply(dx(this), Hx))
-       } : function(Ex) {
-         for (var Hx = arguments.length, Kx = new Array(Hx > 1 ? Hx - 1 : 0), rx = 1; rx < Hx; rx++) Kx[rx - 1] = arguments[rx];
-         const vx = xx.call(dx(this), Ex, ...Kx);
-         return px.set(vx, Ex.sort ? Ex.sort() : [Ex]), Sx(vx)
-       }
+     function zp() {
+       Tp = !0
+     }
+ 
+     function Op() {
+       Tp && (Tp = !1, (0, Zp.d)())
+     }
+   },
+   41261: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => zp,
+       h: () => Op,
+       l: () => Dp
+     });
+     let Zp = !1;
+     const Tp = [];
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L58-L74` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L34-L37) · [Before (L58-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L58-L74)

```diff
-       return "function" === typeof xx ? jx(xx) : (xx instanceof IDBTransaction && function(xx) {
-         if (Tx.has(xx)) return;
-         const Ex = new Promise(((Ex, Hx) => {
-           const Kx = () => {
-               xx.removeEventListener("complete", rx), xx.removeEventListener("error", vx), xx.removeEventListener("abort", vx)
-             },
-             rx = () => {
-               Ex(), Kx()
-             },
-             vx = () => {
-               Hx(xx.error || new DOMException("AbortError", "AbortError")), Kx()
-             };
-           xx.addEventListener("complete", rx), xx.addEventListener("error", vx), xx.addEventListener("abort", vx)
-         }));
-         Tx.set(xx, Ex)
-       }(xx), Ex = xx, (ox || (ox = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((xx => Ex instanceof xx)) ? new Proxy(xx, Zx) : xx);
- ... (1 more removed lines; see GitHub link above)
+       if (Zp === pp) return !1;
+       Zp = pp;
+       for (const op of Tp) op();
+       return !0
```

#### 5. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L78-L102` → after: `L41-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L41-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L41-L86) · [Before (L78-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L78-L102)

```diff
-       if (xx instanceof IDBRequest) return function(xx) {
-         const Ex = new Promise(((Ex, Hx) => {
-           const Kx = () => {
-               xx.removeEventListener("success", rx), xx.removeEventListener("error", vx)
-             },
-             rx = () => {
-               Ex(Sx(xx.result)), Kx()
-             },
-             vx = () => {
-               Hx(xx.error), Kx()
-             };
-           xx.addEventListener("success", rx), xx.addEventListener("error", vx)
-         }));
-         return Ex.then((Ex => {
-           Ex instanceof IDBCursor && cx.set(Ex, xx)
-         })).catch((() => {})), Px.set(Ex, xx), Ex
- ... (9 more removed lines; see GitHub link above)
+       Tp.push(pp)
+     }
+   },
+   43068: (pp, op, gp) => {
+     gp.d(op, {
+       A: () => cp,
+       C: () => kp,
+       D: () => Wp,
+       G: () => Lp,
+       H: () => Qp,
+       K: () => xp,
+       L: () => np,
+       c: () => Ep,
+       f: () => wp,
+       i: () => sp,
+       m: () => hp,
+ ... (30 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L104-L138` → after: `L88-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L88-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L88-L102) · [Before (L104-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L104-L138)

```diff
-     function Rx(xx, Ex) {
-       if (!(xx instanceof IDBDatabase) || Ex in xx || "string" !== typeof Ex) return;
-       if (ax.get(Ex)) return ax.get(Ex);
-       const Hx = Ex.replace(/FromIndex$/, ""),
-         Kx = Ex !== Hx,
-         rx = ux.includes(Hx);
-       if (!(Hx in (Kx ? IDBIndex : IDBObjectStore).prototype) || !rx && !Gx.includes(Hx)) return;
-       const vx = async function(xx) {
-         const Ex = this.transaction(xx, rx ? "readwrite" : "readonly");
-         let vx = Ex.store;
-         for (var Bx = arguments.length, ox = new Array(Bx > 1 ? Bx - 1 : 0), fx = 1; fx < Bx; fx++) ox[fx - 1] = arguments[fx];
-         return Kx && (vx = vx.index(ox.shift())), (await Promise.all([vx[Hx](...ox), rx && Ex.done]))[0]
-       };
-       return ax.set(Ex, vx), vx
-     }
-     Zx = (xx => ({
- ... (19 more removed lines; see GitHub link above)
+     function yp() {
+       return lp
+     }
+ 
+     function sp() {
+       return dp
+     }
+ 
+     function Jp() {
+       return Rp
+     }
+ 
+     function Lp() {
+       return (0, zp.B)() && !Rp
+     }
```

#### 7. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L141` → after: `L105-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L105-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L105-L110) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L141)

```diff
-       return xx instanceof vx.j && xx.code.includes("request-failed")
+       let op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+       if (pp !== Rp) {
+         Rp = pp;
+         for (const pp of [...Ap]) pp(Rp);
+         op && xp()
+       }
```

#### 8. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L145-L148` → after: `L114-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L114-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L114-L124) · [Before (L145-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L145-L148)

```diff
-       let {
-         projectId: Ex
-       } = xx;
-       return `https://firebaseinstallations.googleapis.com/v1/projects/${Ex}/installations`
+       return Ap.add(pp), () => {
+         Ap.delete(pp)
+       }
+     }
+ 
+     function np() {
+       (0, Dp.k)(Op.q.Menu, (0, zp.B)() ? 0 : Op.q.Menu)
+     }
+ 
+     function Xp() {
+       dp = !1, Vp = 0, np(), xp()
```

#### 9. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L152-L158` → after: `L128-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L128-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L128-L130) · [Before (L152-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L152-L158)

```diff
-       return {
-         token: xx.token,
-         requestStatus: 2,
-         expiresIn: (Ex = xx.expiresIn, Number(Ex.replace("s", "000"))),
-         creationTime: Date.now()
-       };
-       var Ex
+       return Fp.add(pp), () => {
+         Fp.delete(pp)
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L160-L167` → after: `L132-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L132-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L132-L134) · [Before (L160-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L160-L167)

```diff
-     async function Vx(xx, Ex) {
-       const Hx = (await Ex.json()).error;
-       return Fx.create("request-failed", {
-         requestName: xx,
-         serverCode: Hx.code,
-         serverMessage: Hx.message,
-         serverStatus: Hx.status
-       })
+ 
+     function Wp(pp) {
+       bp = !1, pp !== lp && (lp = pp, qp = !1, clearTimeout(Ip), jp = !lp && Sp, lp ? (rp = !1, dp = !1, Vp = 0) : Lp() && !Sp && (dp = !0), Sp = !1, lp && !Lp() && ep(), Kp(), jp && xp())
```

#### 11. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L171-L178` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L138) · [Before (L171-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L171-L178)

```diff
-       let {
-         apiKey: Ex
-       } = xx;
-       return new Headers({
-         "Content-Type": "application/json",
-         Accept: "application/json",
-         "x-goog-api-key": Ex
-       })
+       pp !== rp && (rp = pp, pp || xp())
```

#### 12. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L181-L188` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L141-L142) · [Before (L181-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L181-L188)

```diff
-     function lx(xx, Ex) {
-       let {
-         refreshToken: Hx
-       } = Ex;
-       const Kx = Ix(xx);
-       return Kx.append("Authorization", function(xx) {
-         return `${nx} ${xx}`
-       }(Hx)), Kx
+     function Gp() {
+       bp = !1, qp || !0 !== (0, Bp.k)() || (qp = !0, clearTimeout(Ip), Ip = setTimeout(Pp, Cp))
```

#### 13. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L190-L192` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L144-L146) · [Before (L190-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L190-L192)

```diff
-     async function yx(xx) {
-       const Ex = await xx();
-       return Ex.status >= 500 && Ex.status < 600 ? xx() : Ex
+ 
+     function wp() {
+       return (!bp || performance.now() - Up > ip) && (bp = (0, ap.L)().lockPointer(), Up = performance.now()), bp
```

#### 14. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L195-L198` → after: `L149-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L149-L150) · [Before (L195-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L195-L198)

```diff
-     function Ux(xx) {
-       return new Promise((Ex => {
-         setTimeout(Ex, xx)
-       }))
+     function Pp() {
+       Hp() && Yp() && wp()
```

#### 15. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L203-L214` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L154) · [Before (L203-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L203-L214)

```diff
-       try {
-         const xx = new Uint8Array(17);
-         (self.crypto || self.msCrypto).getRandomValues(xx), xx[0] = 112 + xx[0] % 16;
-         const Ex = function(xx) {
-           const Ex = (Hx = xx, btoa(String.fromCharCode(...Hx)).replace(/\+/g, "-").replace(/\//g, "_"));
-           var Hx;
-           return Ex.substr(0, 22)
-         }(xx);
-         return kx.test(Ex) ? Ex : ""
-       } catch (xx) {
-         return ""
-       }
+       return Lp() && !lp && !rp && !(0, Zp.j)()
```

#### 16. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L217-L218` → after: `L157-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L157-L158) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L217-L218)

```diff
-     function Jx(xx) {
-       return `${xx.appName}!${xx.appId}`
+     function Yp() {
+       return jp && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, Bp.d)()
```

#### 17. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L222-L232` → after: `L161-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L161-L162) · [Before (L222-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L222-L232)

```diff
-     function mx(xx, Ex) {
-       const Hx = Jx(xx);
-       Lx(Hx, Ex),
-         function(xx, Ex) {
-           const Hx = Wx();
-           Hx && Hx.postMessage({
-             key: xx,
-             fid: Ex
-           });
-           ix()
-         }(Hx, Ex)
+     function xp() {
+       Lp() ? Hp() && !dp && Yp() && wp() : lp && !Sp && ep()
```

#### 18. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L235-L238` → after: `L165-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L165-L166) · [Before (L235-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L235-L238)

```diff
-     function Lx(xx, Ex) {
-       const Hx = ex.get(xx);
-       if (Hx)
-         for (const Kx of Hx) Kx(Ex)
+     function Qp() {
+       dp ? (0, Bp.h)() ? tp() : Vp = vp : xp()
```

#### 19. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L243-L245` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L170) · [Before (L243-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L243-L245)

```diff
-       return !Ox && "BroadcastChannel" in self && (Ox = new BroadcastChannel("[Firebase] FID Change"), Ox.onmessage = xx => {
-         Lx(xx.data.key, xx.data.fid)
-       }), Ox
+       Vp > 0 && 0 === --Vp && tp()
```

#### 20. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L249` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L174) · [Before (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L249)

```diff
-       0 === ex.size && Ox && (Ox.close(), Ox = null)
+       Vp = 0
```

#### 21. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L255-L386` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L178) · [Before (L255-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L255-L386)

```diff
-       return Nx || (Nx = function(xx, Ex) {
-         let {
-           blocked: Hx,
-           upgrade: Kx,
-           blocking: rx,
-           terminated: vx
-         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const Bx = indexedDB.open(xx, Ex),
-           ox = Sx(Bx);
-         return Kx && Bx.addEventListener("upgradeneeded", (xx => {
-           Kx(Sx(Bx.result), xx.oldVersion, xx.newVersion, Sx(Bx.transaction))
-         })), Hx && Bx.addEventListener("blocked", (() => Hx())), ox.then((xx => {
-           vx && xx.addEventListener("close", (() => vx())), rx && xx.addEventListener("versionchange", (() => rx()))
-         })).catch((() => {})), ox
-       }("firebase-installations-database", 1, {
-         upgrade: (xx, Ex) => {
- ... (116 more removed lines; see GitHub link above)
+       Hp() && !0 === (0, Bp.k)() && wp()
```

#### 22. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L388-L398` → after: `L180-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L180-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L180-L182) · [Before (L388-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L388-L398)

```diff
-     async function KE(xx) {
-       let Ex = await rE(xx.appConfig);
-       for (; 1 === Ex.registrationStatus;) await Ux(100), Ex = await rE(xx.appConfig);
-       if (0 === Ex.registrationStatus) {
-         const {
-           installationEntry: Ex,
-           registrationPromise: Hx
-         } = await HE(xx);
-         return Hx || Ex
-       }
-       return Ex
+ 
+     function ep() {
+       Sp = !0, (0, ap.L)().unlockPointer()
```

#### 23. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L401-L405` → after: `L185-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L185-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L185-L188) · [Before (L401-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L401-L405)

```diff
-     function rE(xx) {
-       return EE(xx, (xx => {
-         if (!xx) throw Fx.create("installation-not-found");
-         return vE(xx)
-       }))
+     function fp() {
+       bp = !1, jp = !1, qp = !1, clearTimeout(Ip), rp = !1, dp = !1, Vp = 0, Sp = !1;
+       const pp = lp;
+       lp = !1, pp && Kp()
```

#### 24. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L409-L413` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L211) · [Before (L409-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L409-L413)

```diff
-       return 1 === (Ex = xx).registrationStatus && Ex.registrationTime + bx < Date.now() ? {
-         fid: xx.fid,
-         registrationStatus: 0
-       } : xx;
-       var Ex
+       Zp = pp
```

#### 25. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L415-L500` → after: `L213-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L213-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L213-L215) · [Before (L415-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L415-L500)

```diff
-     async function BE(xx, Ex) {
-       let {
-         appConfig: Hx,
-         heartbeatServiceProvider: Kx
-       } = xx;
-       const rx = function(xx, Ex) {
-           let {
-             fid: Hx
-           } = Ex;
-           return `${qx(xx)}/${Hx}/authTokens:generate`
-         }(Hx, Ex),
-         vx = lx(Hx, Ex),
-         Bx = Kx.getImmediate({
-           optional: !0
-         });
-       if (Bx) {
- ... (70 more removed lines; see GitHub link above)
+ 
+     function Dp() {
+       return Zp
```

#### 26. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L504-L513` → after: `L219-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L219-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L219-L223) · [Before (L504-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L504-L513)

```diff
-       return EE(xx, (xx => {
-         if (!cE(xx)) throw Fx.create("not-registered");
-         const Ex = xx.authToken;
-         return 1 === (Hx = Ex).requestStatus && Hx.requestTime + bx < Date.now() ? Object.assign(Object.assign({}, xx), {
-           authToken: {
-             requestStatus: 0
-           }
-         }) : xx;
-         var Hx
-       }))
+       Tp = pp
+     }
+ 
+     function Bp() {
+       return Tp
```

#### 27. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L517` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L227) · [Before (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L517)

```diff
-       return void 0 !== xx && 2 === xx.registrationStatus
+       zp = pp
```

#### 28. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L519-L528` → after: `L229-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L229-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L229-L231) · [Before (L519-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L519-L528)

```diff
-     async function TE(xx) {
-       let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const Hx = xx;
-       await async function(xx) {
-         const {
-           registrationPromise: Ex
-         } = await HE(xx);
-         Ex && await Ex
-       }(Hx);
-       return (await oE(Hx, Ex)).token
+ 
+     function lp() {
+       return zp
```

#### 29. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L532-L534` → after: `L263-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L263-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L263-L292) · [Before (L532-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L532-L534)

```diff
-       return Fx.create("missing-app-config-values", {
-         valueName: xx
-       })
+       if (pp.queries.drawCensus() < Zp.xb.BYTES) return null;
+       const op = pp.memoryData(pp.scratch(), Zp.xb.BYTES, 4, "the draw census");
+       return null === op ? null : {
+         terrainOpaque: Zp.xb.terrainOpaque(op, 0),
+         terrainTransparent: Zp.xb.terrainTransparent(op, 0),
+         terrainPack: Zp.xb.terrainPack(op, 0),
+         earthSky: Zp.xb.earthSky(op, 0),
+         skyMeshes: Zp.xb.skyMeshes(op, 0),
+         regular: Zp.xb.regular(op, 0),
+         thin: Zp.xb.thin(op, 0),
+         line: Zp.xb.line(op, 0),
+         text: Zp.xb.text(op, 0),
+         particles: Zp.xb.particles(op, 0),
+         terrainParts: Zp.xb.terrainParts(op, 0),
+         terrainCompiling: Zp.xb.terrainCompiling(op, 0),
+         ringCopiesMax: Zp.xb.ringCopiesMax(op, 0),
+ ... (14 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L595-L601` → after: `L296-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L296-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L296-L307) · [Before (L595-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L595-L601)

```diff
-       if (!xx.startsWith(YE)) {
-         const Ex = GE.create("invalid-gtag-resource", {
-           gtagURL: xx
-         });
-         return SE.warn(Ex.message), ""
-       }
-       return xx
+       const {
+         terrainOpaque: op,
+         terrainTransparent: gp,
+         earthSky: Zp,
+         skyMeshes: Tp,
+         regular: zp,
+         thin: Op,
+         line: Dp,
+         text: ap,
+         particles: Bp
+       } = pp;
+       return op + gp + Zp + Tp + zp + Op + Dp + ap + Bp
```

#### 31. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L605` → after: `L363-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L363-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L363-L364) · [Before (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L605)

```diff
-       return Promise.all(xx.map((xx => xx.catch((xx => xx)))))
+       const op = (0, Op.h)();
+       return null !== op && +pp === op.api.localId
```

#### 32. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L608-L617` → after: `L367-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L367-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L367-L388) · [Before (L608-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L608-L617)

```diff
-     function RE(xx, Ex) {
-       const Hx = function(xx, Ex) {
-           let Hx;
-           return window.trustedTypes && (Hx = window.trustedTypes.createPolicy(xx, Ex)), Hx
-         }("firebase-js-sdk-policy", {
-           createScriptURL: uE
-         }),
-         Kx = document.createElement("script"),
-         rx = `${YE}?l=${xx}&id=${Ex}`;
-       Kx.src = Hx ? null === Hx || void 0 === Hx ? void 0 : Hx.createScriptURL(rx) : rx, Kx.async = !0, document.head.appendChild(Kx)
+     function jp() {
+       lp || (lp = !0, (0, Bp.l)(Dp.o, (pp => {
+         var op, gp;
+         const Zp = (0, ap.f)(Dp.o, pp);
+         if (!(0, ap.e)(Zp)) return;
+         const zp = Zp;
+         (0, Tp.d)(zp.Iz, bp) && qp(zp.lz, {
+           icon: zp.Xz,
+           level: zp.Wz,
+           displayName: null !== (op = zp.bz) && void 0 !== op ? op : null,
+           durationMs: null !== (gp = zp.mz) && void 0 !== gp ? gp : null
+         })
+       })), (0, Bp.l)(Dp.M, (pp => {
+         const op = (0, ap.f)(Dp.M, pp);
+         if (!(0, ap.e)(op)) return;
+         const gp = op;
+ ... (6 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L620-L675` → after: `L391-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L391-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L391-L398) · [Before (L620-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L620-L675)

```diff
-     function tE(xx, Ex, Hx, Kx) {
-       return async function(rx) {
-         try {
-           for (var vx = arguments.length, Bx = new Array(vx > 1 ? vx - 1 : 0), ox = 1; ox < vx; ox++) Bx[ox - 1] = arguments[ox];
-           if ("event" === rx) {
-             const [Kx, rx] = Bx;
-             await async function(xx, Ex, Hx, Kx, rx) {
-               try {
-                 let vx = [];
-                 if (rx && rx.send_to) {
-                   let xx = rx.send_to;
-                   Array.isArray(xx) || (xx = [xx]);
-                   const Kx = await aE(Hx);
-                   for (const Hx of xx) {
-                     const xx = Kx.find((xx => xx.measurementId === Hx)),
-                       rx = xx && Ex[xx.appId];
- ... (40 more removed lines; see GitHub link above)
+     function qp(pp, op) {
+       Zp.d.update(pp, op), Ip.forEach((op => {
+         op(pp)
+       }))
+     }
+     const Cp = {
+       localEffectUpdated: {
+         watch: pp => Ip.add(pp)
```

#### 34. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L680-L682` → after: `L455-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L455-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L455-L486) · [Before (L680-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L680-L682)

```diff
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-           Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
-         this.throttleMetadata = xx, this.intervalMillis = Ex
+         this.members = new Map
+       }
+       apply(pp) {
+         const op = {
+           added: [],
+           removed: [],
+           settingChanges: []
+         };
+         for (const Zp of pp.Vp) {
+           let pp = this.members.get(Zp.vp);
+           if (pp || (pp = {
+               name: null,
+               settings: {}
+             }, this.members.set(Zp.vp, pp), op.added.push(Zp.vp)), null !== Zp.Sp && (pp.name = Zp.Sp), null !== Zp.Rp || Zp.Fp.length > 0) {
+             const gp = null === Zp.Rp ? {} : JSON.parse(Zp.Rp);
+             Object.assign(pp.settings, gp);
+ ... (16 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L684-L685` → after: `L488-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L488-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L488-L489) · [Before (L684-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L684-L685)

```diff
-       getThrottleMetadata(xx) {
-         return this.throttleMetadata[xx]
+       has(pp) {
+         return this.members.has(pp)
```

#### 36. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L687-L688` → after: `L491-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L491-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L491-L492) · [Before (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L687-L688)

```diff
-       setThrottleMetadata(xx, Ex) {
-         this.throttleMetadata[xx] = Ex
+       ids() {
+         return [...this.members.keys()]
```

#### 37. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L690-L691` → after: `L494-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L494-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L494-L507) · [Before (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L690-L691)

```diff
-       deleteThrottleMetadata(xx) {
-         delete this.throttleMetadata[xx]
+       getName(pp) {
+         var op, gp;
+         return null !== (op = null === (gp = this.members.get(pp)) || void 0 === gp ? void 0 : gp.name) && void 0 !== op ? op : void 0
+       }
+       getSettings(pp) {
+         var op;
+         return null === (op = this.members.get(pp)) || void 0 === op ? void 0 : op.settings
+       }
+       getSetting(pp, op) {
+         var gp;
+         return null === (gp = this.members.get(pp)) || void 0 === gp ? void 0 : gp.settings[op]
+       }
+       clear() {
+         this.members.clear()
```

#### 38. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L696-L699` → after: `L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L513) · [Before (L696-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L696-L699)

```diff
-       return new Headers({
-         Accept: "application/json",
-         "x-goog-api-key": xx
-       })
+       return Bp[pp]
```

#### 39. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L701-L713` → after: `L515-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L515-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L515-L565) · [Before (L701-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L701-L713)

```diff
-     async function QE(xx) {
-       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AE,
-         Hx = arguments.length > 2 ? arguments[2] : void 0;
-       const {
-         appId: Kx,
-         apiKey: rx,
-         measurementId: vx
-       } = xx.options;
-       if (!Kx) throw GE.create("no-app-id");
-       if (!rx) {
-         if (vx) return {
-           measurementId: vx,
-           appId: Kx
+     const lp = new Tp.b;
+ 
+     function bp(pp) {
+       return lp.add(pp)
+     }
+ 
+     function jp(pp) {
+       lp.callEach(pp, "a roster listener")
+     }(0, Dp.l)(zp.V, (pp => {
+       const op = (0, Op.f)(zp.V, pp);
+       if (void 0 === op) return;
+       const gp = op.Vp.some((pp => {
+           let {
+             vp: op,
+             Sp: gp
+           } = pp;
+ ... (35 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L715` → after: `L567-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L567-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L567-L570) · [Before (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L715)

```diff
-         throw GE.create("no-api-key")
+         jp({
+           kind: "cosmetics",
+           updates: op
+         })
```

#### 41. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L717-L730` → after: `L572-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L572-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L572-L603) · [Before (L717-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L717-L730)

```diff
-       const Bx = Ex.getThrottleMetadata(Kx) || {
-           backoffCount: 0,
-           throttleEndTimeMillis: Date.now()
-         },
-         ox = new wE;
-       return setTimeout((async () => {
-         ox.abort()
-       }), void 0 !== Hx ? Hx : 6e4), nE({
-         appId: Kx,
-         apiKey: rx,
-         measurementId: vx
-       }, Bx, ox, Ex)
-     }
-     async function nE(xx, Ex, Hx) {
+     })), (0, Dp.f)((() => {
+       ap.clear(), Bp = {}, Zp.b.clear(), jp({
+         kind: "reset",
+         resume: !1
+       })
+     })), (0, Dp.h)((() => {
+       ap.clear(), jp({
+         kind: "reset",
+         resume: !0
+       })
+     }))
+   },
+   43245: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => sp,
+       e: () => ip,
+ ... (16 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L732-L738` → after: `L605-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L605-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L605-L609) · [Before (L732-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L732-L738)

```diff
-         throttleEndTimeMillis: Kx,
-         backoffCount: rx
-       } = Ex, Bx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : AE;
-       var ox;
-       const {
-         appId: fx,
-         measurementId: cx
+         deadEId: op,
+         killerEId: gp,
+         killerLifeformType: Zp,
+         withItem: Tp,
+         killstreak: zp
```

#### 43. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L740-L813` → after: `L611-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L611-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L611-L620) · [Before (L740-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L740-L813)

```diff
-       try {
-         await
-         function(xx, Ex) {
-           return new Promise(((Hx, Kx) => {
-             const rx = Math.max(Ex - Date.now(), 0),
-               vx = setTimeout(Hx, rx);
-             xx.addEventListener((() => {
-               clearTimeout(vx), Kx(GE.create("fetch-throttle", {
-                 throttleEndTimeMillis: Ex
-               }))
-             }))
-           }))
-         }(Hx, Kx)
-       } catch (Tx) {
-         if (cx) return SE.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${cx} provided in the "measurementId" field in the local Firebase config. [${null===Tx||void 0===Tx?void 0:Tx.message}]`), {
-           appId: fx,
- ... (58 more removed lines; see GitHub link above)
+       return {
+         killer: Vp({
+           eId: gp,
+           lifeformType: Zp
+         }),
+         victim: Vp({
+           eId: op
+         }),
+         withItem: Tp,
+         killstreak: zp
```

#### 44. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L819` → after: `L625-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L625-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L625-L635) · [Before (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L819)

```diff
-       FE = xx
+       let {
+         killer: op,
+         victim: gp,
+         withItem: Zp
+       } = pp;
+       return {
+         killer: Vp(op),
+         victim: Vp(gp),
+         withItem: Zp,
+         killstreak: 0
+       }
```

#### 45. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L823` → after: `L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L639) · [Before (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L823)

```diff
-       DE = xx
+       Fp && yp((() => "killed" === pp.kind ? qp(pp.body) : Cp(pp.body)))
```

#### 46. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L825` → after: `L641-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L641-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L641-L644) · [Before (L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L825)

```diff
-     async function gE(xx, Ex, Hx, Kx, rx, Bx, ox) {
+     const Up = "#2727f1",
+       rp = "#912c2c";
+ 
+     function dp(pp, op) {
```

#### 47. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L827-L840` → after: `L646-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L646-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L646-L665) · [Before (L827-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L827-L840)

```diff
-       const cx = QE(xx);
-       cx.then((Ex => {
-         Hx[Ex.measurementId] = Ex.appId, xx.options.measurementId && Ex.measurementId !== xx.options.measurementId && SE.warn(`The measurement ID in the local Firebase config (${xx.options.measurementId}) does not match the measurement ID fetched from the server (${Ex.measurement … [truncated]
-       })).catch((xx => SE.error(xx))), Ex.push(cx);
-       const Tx = async function() {
-         if (!(0, vx.W)()) return SE.warn(GE.create("indexeddb-unavailable", {
-           errorInfo: "IndexedDB is not available in this environment."
-         }).message), !1;
-         try {
-           await (0, vx.hb)()
-         } catch (xx) {
-           return SE.warn(GE.create("indexeddb-unavailable", {
-             errorInfo: null === xx || void 0 === xx ? void 0 : xx.toString()
-           }).message), !1
+       return lp.h.has(pp) ? null === (gp = lp.h.getSettings(pp)) || void 0 === gp ? void 0 : gp[op] : (0, Ip.b)(pp, op)
+     }
+ 
+     function Vp(pp) {
+       var op, gp, Op, Dp, Ip;
+       let {
+         eId: bp,
+         name: jp,
+         colour: qp,
+         lifeformType: Cp
+       } = pp;
+       if (void 0 === bp || null === bp || "" === bp) {
+         const pp = jp || null;
+         return {
+           id: null,
+           shownName: pp,
+ ... (4 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L857-L858` → after: `L668-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L668-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L668-L685) · [Before (L857-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L857-L858)

```diff
-       _delete() {
-         return delete IE[this.app.options.appId], Promise.resolve()
+       const ip = String(bp),
+         Vp = null === (op = (0, Bp.h)()) || void 0 === op ? void 0 : op.api,
+         vp = void 0 !== Vp && String(Vp.localId) === ip,
+         Sp = null !== (gp = lp.h.getName(ip)) && void 0 !== gp ? gp : null,
+         Rp = null !== (Op = dp(ip, "hideNameSeed")) && void 0 !== Op ? Op : null;
+       let Fp = null === Sp ? null : (0, Zp.d)(Sp, !zp.featureFlags.canSeeRealPlayerNames, Rp) || null,
+         Ap = null;
+       if (null === Fp && void 0 !== Vp) {
+         const pp = Vp.getEntityType(ip);
+         "Player" !== pp && (Fp = (0, ap.f)(Vp, +ip) || null), Ap = Tp.i.includes(pp) ? pp : null
+       }
+       return {
+         id: ip,
+         shownName: Fp,
+         lifeformType: null === Fp && null !== (Dp = null !== (Ip = Ap) && void 0 !== Ip ? Ip : Cp) && void 0 !== Dp ? Dp : null,
+         colour: qp || dp(ip, "killfeedColour") || (vp ? Up : rp),
+ ... (2 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L861-L865` → after: `L688-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L688-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L688-L691) · [Before (L861-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L861-L865)

```diff
-     let IE = {},
-       lE = [];
-     const yE = {};
-     let UE, kE, ME = "dataLayer",
-       JE = "gtag",
+     const vp = 32;
+     let Sp = [],
+       Rp = null,
+       Fp = !1,
```

#### 50. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L869-L870` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L695) · [Before (L869-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L869-L870)

```diff
-       if (eE) throw GE.create("already-initialized");
-       xx.dataLayerName && (ME = xx.dataLayerName), xx.gtagName && (JE = xx.gtagName)
+       null === Rp ? (Sp.length === vp && Sp.shift(), Sp.push(pp)) : Rp(pp())
```

#### 51. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L873-L908` → after: `L698-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L698-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L698-L729) · [Before (L873-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L873-L908)

```diff
-     function LE(xx, Ex, Hx) {
-       ! function() {
-         const xx = [];
-         if ((0, vx.O)() && xx.push("This is a browser extension environment."), (0, vx.m)() || xx.push("Cookies are not available."), xx.length > 0) {
-           const Ex = xx.map(((xx, Ex) => `(${Ex+1}) ${xx}`)).join(" "),
-             Hx = GE.create("invalid-analytics-context", {
-               errorInfo: Ex
-             });
-           SE.warn(Hx.message)
-         }
-       }();
-       const Kx = xx.options.appId;
-       if (!Kx) throw GE.create("no-app-id");
-       if (!xx.options.apiKey) {
-         if (!xx.options.measurementId) throw GE.create("no-api-key");
-         SE.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${xx.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
- ... (20 more removed lines; see GitHub link above)
+     function sp() {
+       Ap || (Ap = !0, (0, jp.l)(Op.yc.PlayerKilled, (pp => {
+         const op = (0, bp.i)(pp);
+         (0, bp.e)(op) && yp((() => qp(op)))
+       })), (0, jp.l)(Op.yc.CustomKillfeed, (pp => {
+         const op = (0, bp.i)(pp);
+         (0, bp.e)(op) && (0, bp.e)(op.killer) && (0, bp.e)(op.victim) && yp((() => Cp(op)))
+       })), (0, jp.f)((() => {
+         Sp = []
+       })))
+     }
+     const Jp = Object.freeze([0, 0, 0]),
+       Lp = [0, 0, 0],
+       kp = [0, 0, 0],
+       Mp = {
+         kill: {
+ ... (16 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L910-L911` → after: `L731-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L731-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L731-L746) · [Before (L910-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L910-L911)

```diff
-         }(IE, lE, yE, ME, JE);
-         kE = xx, UE = Ex, eE = !0
+         }
+       },
+       np = {
+         localPos() {
+           const pp = (0, Bp.h)();
+           if (null === pp) return Jp;
+           const op = pp.api.apiView;
+           for (let gp = 0; gp < 3; gp++) Lp[gp] = Dp.u.localPos(op, 0, gp);
+           return Lp
+         },
+         targetedBlockPos() {
+           const pp = (0, Bp.h)();
+           if (null === pp || Dp.u.targetBlockId(pp.api.apiView, 0) === Dp.Tc) return null;
+           for (let op = 0; op < 3; op++) kp[op] = Dp.u.targetBlock(pp.api.apiView, 0, op);
+           return kp
+         }
```

#### 53. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L913-L914` → after: `L748-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L748-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L748-L767) · [Before (L913-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L913-L914)

```diff
-       IE[Kx] = gE(xx, lE, yE, Ex, UE, ME, Hx);
-       return new VE(xx)
+   },
+   42906: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => Bp,
+       e: () => ap,
+       f: () => Dp
+     });
+     var Zp = gp(1597),
+       Tp = gp(42882);
+     const zp = new TextDecoder,
+       Op = new TextEncoder;
+ 
+     function Dp(pp, op) {
+       const gp = pp.queries.entityName(op);
+       if (gp === Tp.Ec) return;
+       const Op = pp.memoryData(pp.scratch(), 4 + gp, 4, "entity_name's answer");
+ ... (4 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L917-L921` → after: `L770-L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L770-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L770-L844) · [Before (L917-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L917-L921)

```diff
-     function OE() {
-       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Kx.M)();
-       xx = (0, vx.J)(xx);
-       const Ex = (0, Kx.A)(xx, jE);
-       return Ex.isInitialized() ? Ex.getImmediate() : WE(xx)
+     function ap(pp, op, gp) {
+       const Zp = Op.encode(gp);
+       if (Zp.length > Tp.yb) return !1;
+       const zp = pp.memoryView(Uint8Array, pp.scratch(), Zp.length, "has_effect's name");
+       return !!zp && (zp.set(Zp), 1 === pp.queries.hasEffect(op, Zp.length))
+     }
+ 
+     function Bp(pp, op, gp, Zp) {
+       const Op = pp.queries.blockData(op, gp, Zp);
+       if (Op === Tp.Ec) return;
+       const Dp = pp.memoryView(Uint8Array, pp.scratch(), Op, "block_data's answer");
+       return Dp ? JSON.parse(zp.decode(Dp)) : void 0
+     }
+   },
+   42892: (pp, op, gp) => {
+     gp.d(op, {
+ ... (59 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L925-L930` → after: `L848-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L848-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L848-L851) · [Before (L925-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L925-L930)

```diff
-       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const Hx = (0, Kx.A)(xx, jE);
-       if (Hx.isInitialized()) {
-         const xx = Hx.getImmediate();
-         if ((0, vx.y)(Ex, Hx.getOptions())) return xx;
-         throw GE.create("already-initialized")
+       if ("string" !== typeof pp) return pp;
+       for (let op = 0; op < pp.length; op++) {
+         const gp = pp.charCodeAt(op);
+         if (gp >= 55296 && gp <= 57343) return ap.decode(Dp.encode(pp))
```

#### 56. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L932-L934` → after: `L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L853) · [Before (L932-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L932-L934)

```diff
-       return Hx.initialize({
-         options: Ex
-       })
+       return pp
```

#### 57. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L936-L944` → after: `L855-L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L855-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L855-L859) · [Before (L936-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L936-L944)

```diff
-     async function iE() {
-       if ((0, vx.O)()) return !1;
-       if (!(0, vx.m)()) return !1;
-       if (!(0, vx.W)()) return !1;
-       try {
-         return await (0, vx.hb)()
-       } catch (xx) {
-         return !1
-       }
+     const Dp = new TextEncoder,
+       ap = new TextDecoder;
+ 
+     function Bp(pp) {
+       return pp
```

#### 58. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L947-L956` → after: `L863-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L863-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L863-L864) · [Before (L947-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L947-L956)

```diff
-     function zE(xx, Ex, Hx) {
-       xx = (0, vx.J)(xx), async function(xx, Ex, Hx, Kx) {
-         if (Kx && Kx.global) return xx("set", {
-           screen_name: Hx
-         }), Promise.resolve();
-         xx("config", await Ex, {
-           update: !0,
-           screen_name: Hx
-         })
-       }(kE, IE[xx.app.options.appId], Ex, Hx).catch((xx => SE.error(xx)))
+     function lp(pp) {
+       return null === pp || "object" !== typeof pp ? pp : [Op(pp.policy), Op(pp.fD)]
```

#### 59. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L958-L966` → after: `L866-L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L866-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L866-L868) · [Before (L958-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L958-L966)

```diff
-     async function NE(xx) {
-       return xx = (0, vx.J)(xx), async function(xx, Ex) {
-         const Hx = await Ex;
-         return new Promise(((Ex, Kx) => {
-           xx("get", Hx, "client_id", (xx => {
-             xx || Kx(GE.create("no-client-id")), Ex(xx)
-           }))
-         }))
-       }(kE, IE[xx.app.options.appId])
+ 
+     function bp(pp) {
+       return null === pp || "object" !== typeof pp ? pp : [zp(pp.Fg, Bp), zp(pp.Ga, Bp)]
```

#### 60. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L969-L978` → after: `L871-L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L871-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L871-L873) · [Before (L969-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L969-L978)

```diff
-     function CE(xx, Ex, Hx) {
-       xx = (0, vx.J)(xx), async function(xx, Ex, Hx, Kx) {
-         if (Kx && Kx.global) return xx("set", {
-           user_id: Hx
-         }), Promise.resolve();
-         xx("config", await Ex, {
-           update: !0,
-           user_id: Hx
-         })
-       }(kE, IE[xx.app.options.appId], Ex, Hx).catch((xx => SE.error(xx)))
+     function jp(pp) {
+       return null === (op = pp) || "object" !== typeof op ? op : [Op(op.dD), Op(op.VD)];
+       var op
```

#### 61. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L981-L992` → after: `L876-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L876-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L876-L878) · [Before (L981-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L981-L992)

```diff
-     function sE(xx, Ex, Hx) {
-       xx = (0, vx.J)(xx), async function(xx, Ex, Hx, Kx) {
-         if (Kx && Kx.global) {
-           const Ex = {};
-           for (const xx of Object.keys(Hx)) Ex[`user_properties.${xx}`] = Hx[xx];
-           return xx("set", Ex), Promise.resolve()
-         }
-         xx("config", await Ex, {
-           update: !0,
-           user_properties: Hx
-         })
-       }(kE, IE[xx.app.options.appId], Ex, Hx).catch((xx => SE.error(xx)))
+     function qp(pp) {
+       return null === (op = pp) || "object" !== typeof op ? op : [op.id, op.ta];
+       var op
```

#### 62. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L995-L999` → after: `L881-L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L881-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L881-L883) · [Before (L995-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L995-L999)

```diff
-     function xH(xx, Ex) {
-       xx = (0, vx.J)(xx), async function(xx, Ex) {
-         const Hx = await xx;
-         window[`ga-disable-${Hx}`] = !Ex
-       }(IE[xx.app.options.appId], Ex).catch((xx => SE.error(xx)))
+     function Cp(pp) {
+       return null === (op = pp) || "object" !== typeof op ? op : [op.dz, Op(op.Vz), op.vz, Op(op.Fz), op.Jz, op.Lz, op.IO, Op(op.lO), Op(op.bO)];
+       var op
```

#### 63. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L1003` → after: `L887-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L887-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L887-L888) · [Before (L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L1003)

```diff
-       kE ? kE("set", xx) : qE(xx)
+       return null === (op = pp) || "object" !== typeof op ? op : [zp(op.vO, Bp), op.SO];
+       var op
```

#### 64. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L1006-L1015` → after: `L891-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L891-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L891-L893) · [Before (L1006-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L1006-L1015)

```diff
-     function HH(xx, Ex, Hx, Kx) {
-       xx = (0, vx.J)(xx), async function(xx, Ex, Hx, Kx, rx) {
-         if (rx && rx.global) xx("event", Hx, Kx);
-         else {
-           const rx = await Ex;
-           xx("event", Hx, Object.assign(Object.assign({}, Kx), {
-             send_to: rx
-           }))
-         }
-       }(kE, IE[xx.app.options.appId], Ex, Hx, Kx).catch((xx => SE.error(xx)))
+     function Up(pp) {
+       return null === (op = pp) || "object" !== typeof op ? op : [zp(op.oB, (pp => Op(pp))), Op(op.gB), op.ZB];
+       var op
```

#### 65. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L1019` → after: `L897-L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L897-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/311.js#L897-L994) · [Before (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/311.js#L1019)

```diff
-       kE ? kE("consent", "update", xx) : XE(xx)
+       return null === (op = pp) || "object" !== typeof op ? op : [zp(op.kD, Bp), Op(op.MD), Op(op.nD), op.XD];
+       var op
+     }
+ 
+     function dp(pp) {
+       return null === (op = pp) || "object" !== typeof op ? op : [Op(op.bZ), Op(op.jZ)];
+       var op
+     }
+ 
+     function Vp(pp) {
+       return null === (op = pp) || "object" !== typeof op ? op : [Op(op.vD)];
+       var op
+     }
+ 
+     function vp(pp) {
+       return Op(pp)
+ ... (82 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/312.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/312.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986)

#### 1. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5-L254` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/312.js#L4-L22) · [Before (L5-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/312.js#L5-L254)

```diff
-     42051: (xx, Ex, Hx) => {
-         Hx.r(Ex), Hx.d(Ex, {
-           ActionCodeOperation: () => hx,
-           ActionCodeURL: () => NE,
-           AuthCredential: () => yE,
-           AuthErrorCodes: () => Sx,
-           EmailAuthCredential: () => LE,
-           EmailAuthProvider: () => sE,
-           FacebookAuthProvider: () => KH,
-           FactorId: () => fx,
-           GithubAuthProvider: () => vH,
-           GoogleAuthProvider: () => rH,
-           OAuthCredential: () => WE,
-           OAuthProvider: () => HH,
-           OperationType: () => px,
-           PhoneAuthCredential: () => zE,
- ... (234 more removed lines; see GitHub link above)
+   41323: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => Ip,
+       g: () => ap
+     });
+     var Zp = gp(1981),
+       Tp = gp(2637),
+       zp = gp(2611);
+     const Op = 1e4;
+     let Dp = 0;
+ 
+     function ap(pp) {
+       const op = ++Dp;
+       return new Promise((gp => {
+         const Dp = op => {
+             ap(), clearTimeout(Bp), !1 === (null === op || void 0 === op ? void 0 : op.ok) && (0, Zp.reportAnalyticsClick)({
+ ... (3 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L256-L432` → after: `L24-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L24-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/312.js#L24-L50) · [Before (L256-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/312.js#L256-L432)

```diff
-           jx = Px,
-           Yx = new Kx.f("auth", "Firebase", {
-             "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
-           }),
-           Sx = {
-             ADMIN_ONLY_OPERATION: "auth/admin-restricted-operation",
-             ARGUMENT_ERROR: "auth/argument-error",
-             APP_NOT_AUTHORIZED: "auth/app-not-authorized",
-             APP_NOT_INSTALLED: "auth/app-not-installed",
-             CAPTCHA_CHECK_FAILED: "auth/captcha-check-failed",
-             CODE_EXPIRED: "auth/code-expired",
-             CORDOVA_NOT_READY: "auth/cordova-not-ready",
-             CORS_UNSUPPORTED: "auth/cors-unsupported",
-             CREDENTIAL_ALREADY_IN_USE: "auth/credential-already-in-use",
-             CREDENTIAL_MISMATCH: "auth/custom-token-mismatch",
-             CREDENTIAL_TOO_OLD_LOGIN_AGAIN: "auth/requires-recent-login",
- ... (161 more removed lines; see GitHub link above)
+           ap = Tp.d.subscribe("lobbyManage", (pp => {
+             const gp = function(pp, op) {
+               var gp;
+               return null !== (gp = null === pp || void 0 === pp ? void 0 : pp.results.find((pp => pp.requestId === op))) && void 0 !== gp ? gp : null
+             }(pp, op);
+             null !== gp && Dp(gp)
+           })),
+           Bp = setTimeout((() => {
+             Dp(null)
+           }), Op);
+         zp.gameBridge.send("lobbyManage", {
+           ...pp,
+           requestId: op
+         })
+       }))
+     }
+ ... (11 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L434-L710` → after: `L52-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L52-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/312.js#L52-L78) · [Before (L434-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/312.js#L434-L710)

```diff
-           return "undefined" !== typeof self && (null === (xx = self.location) || void 0 === xx ? void 0 : xx.protocol) || null
-         }
-         class Xx {
-           constructor(xx, Ex) {
-             this.shortDelay = xx, this.longDelay = Ex, nx(Ex > xx, "Short delay should be less than long delay!"), this.isMobile = (0, Kx.Y)() || (0, Kx.Z)()
-           }
-           get() {
-             return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (Dx() || (0, Kx.O)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.s … [truncated]
-           }
-         }
- 
-         function qx(xx, Ex) {
-           nx(xx.emulator, "Emulator should always be set here");
-           const {
-             url: Hx
-           } = xx.emulator;
- ... (261 more removed lines; see GitHub link above)
+           const Tp = null !== pp && void 0 !== pp ? pp : {
+               requestId: -1,
+               ok: !1,
+               message: Bp
+             },
+             zp = (null !== (Zp = this.pending.get(op)) && void 0 !== Zp ? Zp : 1) - 1;
+           zp > 0 ? this.pending.set(op, zp) : this.pending.delete(op);
+           const Op = !Tp.ok || Tp.message.length > 0 ? Tp.message : null === gp ? null : [gp];
+           return null !== Op && this.statuses.set(op, {
+             ok: Tp.ok,
+             text: Op,
+             until: Date.now() + 4e3
+           }), this.onChange(), Tp
+         }))
+       }
+       show(pp, op) {
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L712-L1012` → after: `L80-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L80-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/312.js#L80-L262) · [Before (L712-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/312.js#L712-L1012)

```diff
-           const Hx = xx.auth,
-             Kx = await xx.getIdToken(),
-             rx = await zx(xx, async function(xx, Ex) {
-               return yx(xx, "POST", "/v1/accounts:lookup", Ex)
-             }(Hx, {
-               idToken: Kx
-             }));
-           bx(null === rx || void 0 === rx ? void 0 : rx.users.length, Hx, "internal-error");
-           const Bx = rx.users[0];
-           xx._notifyReloadListener(Bx);
-           const ox = (null === (Ex = Bx.providerUserInfo) || void 0 === Ex ? void 0 : Ex.length) ? Bx.providerUserInfo.map((xx => {
-             var {
-               providerId: Ex
-             } = xx, Hx = vx(xx, ["providerId"]);
-             return {
-               providerId: Ex,
- ... (285 more removed lines; see GitHub link above)
+           pp = Math.min(null !== (op = pp) && void 0 !== op ? op : 1 / 0, gp.until)
+         }
+         return pp
+       }
+       statusOf(pp, op) {
+         const gp = this.statuses.get(pp);
+         return !gp || gp.until <= op ? null : {
+           ok: gp.ok,
+           text: gp.text
+         }
+       }
+       isPending(pp) {
+         return this.pending.has(pp)
+       }
+     }
+   },
+ ... (167 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1014-L1228` → after: `L264-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L264-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/312.js#L264-L382) · [Before (L1014-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/312.js#L1014-L1228)

```diff
-             } = this.auth;
-             this.fullUserKey = fE(this.userKey, Kx.apiKey, rx), this.fullPersistenceKey = fE("persistence", Kx.apiKey, rx), this.boundEventHandler = Ex._onStorageEvent.bind(Ex), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
-           }
-           setCurrentUser(xx) {
-             return this.persistence._set(this.fullUserKey, xx.toJSON())
-           }
-           async getCurrentUser() {
-             const xx = await this.persistence._get(this.fullUserKey);
-             return xx ? KE._fromJSON(this.auth, xx) : null
-           }
-           removeCurrentUser() {
-             return this.persistence._remove(this.fullUserKey)
-           }
-           savePersistenceForRedirect() {
-             return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
-           }
- ... (199 more removed lines; see GitHub link above)
+             }), " ", op]
+           })]
+         })]
+       })
+     }
+   },
+   41580: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => lp
+     });
+     var Zp = gp(64),
+       Tp = gp(1396),
+       zp = gp.n(Tp),
+       Op = gp(1521),
+       Dp = gp(1875),
+       ap = gp(1620);
+ ... (103 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1287-L1329` → after: `L385-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L385-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/312.js#L385-L463) · [Before (L1287-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/312.js#L1287-L1329)

```diff
-             }
-           }
-         }
-         class FE {
-           constructor(xx, Ex, Hx, Kx) {
-             this.app = xx, this.heartbeatServiceProvider = Ex, this.appCheckServiceProvider = Hx, this.config = Kx, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new qE(this), this.idTokenSubscription = new  … [truncated]
-               appVerificationDisabledForTesting: !1
-             }, this.frameworks = [], this.name = xx.name, this.clientVersion = Kx.sdkClientVersion
-           }
-           _initializeWithPersistence(xx, Ex) {
-             return Ex && (this._popupRedirectResolver = vE(Ex)), this._initializationPromise = this.queue((async () => {
-               var Hx, Kx;
-               if (!this._deleted && (this.persistenceManager = await cE.create(this, xx), !this._deleted)) {
-                 if (null === (Hx = this._popupRedirectResolver) || void 0 === Hx ? void 0 : Hx._shouldInitProactively) try {
-                   await this._popupRedirectResolver._initialize(this)
-                 } catch (rx) {}
- ... (27 more removed lines; see GitHub link above)
+             })]
+           })
+         })
+       })
+     }
+   },
+   41575: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => ip
+     });
+     var Zp = gp(64),
+       Tp = gp(1521),
+       zp = gp(2167),
+       Op = gp(106),
+       Dp = gp(18),
+       ap = gp(1981),
+ ... (63 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1331-L1499` → after: `L465-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L465-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/312.js#L465-L664) · [Before (L1331-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/312.js#L1331-L1499)

```diff
-               return Kx ? this.reloadAndSetCurrentUserOrClear(Kx) : this.directlySetCurrentUser(null)
-             }
-             return bx(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === Kx._redirectEventId ? this.directlySetCurrentUser(Kx) : this.reloadAndSetCurrentUserOrClear(Kx … [truncated]
-           }
-           async tryRedirectSignIn(xx) {
-             let Ex = null;
-             try {
-               Ex = await this._popupRedirectResolver._completeRedirectFn(this, xx, !0)
-             } catch (Hx) {
-               await this._setRedirectUser(null)
-             }
-             return Ex
-           }
-           async reloadAndSetCurrentUserOrClear(xx) {
-             try {
-               await sx(xx)
- ... (153 more removed lines; see GitHub link above)
+             })
+           },
+           children: [(0, Cp.jsx)(jp.e, {
+             name: vp ? "check" : Ap ? "up-from-bracket" : "copy"
+           }), " ", Up(vp ? "general:copied" : Ap ? "worldSocial:share" : "general:copy")]
+         }), ip && (0, Cp.jsxs)(bp.d, {
+           className: "WorldSocialCopy",
+           onClick: Ip.openDiscordInvite,
+           children: [(0, Cp.jsx)(jp.e, {
+             name: "user-plus"
+           }), " ", Up("general:invite")]
+         })]
+       })
+     }
+   },
+   41588: (pp, op, gp) => {
+ ... (184 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2932-L4026` → after: `L667-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L667-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/312.js#L667-L772) · [Before (L2932-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/312.js#L2932-L4026)

```diff
-             const Bx = Array.from(vx).map((async xx => xx(Ex.origin, rx))),
-               ox = await
-             function(xx) {
-               return Promise.all(xx.map((async xx => {
-                 try {
-                   return {
-                     fulfilled: !0,
-                     value: await xx
-                   }
-                 } catch (Ex) {
-                   return {
-                     fulfilled: !1,
-                     reason: Ex
-                   }
-                 }
-               })))
- ... (1079 more removed lines; see GitHub link above)
+           if (qp.current > 0) return Bp;
+           const Ip = Cp.current;
+           return Cp.current = !1, !Ip && "settings" in ap ? Vp(ap.settings) : (Ip || Vp(Dp), Up()), Bp
+         }
+       }
+     }
+   },
+   41572: (pp, op, gp) => {
+     function Zp(pp, op) {
+       const gp = op.toLowerCase();
+       for (const Zp of pp)
+         if (Zp.toLowerCase() === gp) return !0;
+       return !1
+     }
+ 
+     function Tp(pp, op, gp) {
+ ... (90 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/313.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/313.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333)

#### 1. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4-L143` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/313.js#L4-L6) · [Before (L4-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/313.js#L4-L143)

```diff
-   42067: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       $b: () => jE,
-       $c: () => BE,
-       $f: () => dH,
-       Ad: () => YE,
-       Ae: () => gH,
-       B: () => eE,
-       Bd: () => LE,
-       Be: () => NH,
-       Bf: () => RH,
-       C: () => mx,
-       Cc: () => WE,
-       Ce: () => XH,
-       D: () => OE,
-       Db: () => oE,
- ... (124 more removed lines; see GitHub link above)
+   42125: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       default: () => Io
```

#### 2. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L145-L914` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/313.js#L8-L21) · [Before (L145-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/313.js#L145-L914)

```diff
-     const Kx = -2147483648,
-       rx = 12,
-       vx = 12,
-       Bx = 4095,
-       ox = {
-         Lifeform: 1,
-         Throwable: 2,
-         Mesh: 3,
-         Audio: 4,
-         Item: 5
-       },
-       fx = {
-         Alive: 1,
-         Crouching: 2,
-         OnGround: 4,
-         InFluid: 8,
- ... (754 more removed lines; see GitHub link above)
+     gp(9052);
+     var Zp = gp(64),
+       Tp = gp(42133),
+       zp = gp(42425),
+       Op = gp(42560),
+       Dp = gp(42625),
+       ap = gp(42635),
+       Bp = gp(42738),
+       Ip = gp(42747),
+       lp = gp(42311),
+       bp = gp(42390),
+       jp = gp(42751),
+       qp = gp(42764),
+       Cp = gp(42784);
```

#### 3. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L917` → after: `L24-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L24-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/313.js#L24-L73) · [Before (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/313.js#L917)

```diff
-       return TH.buffer !== xx.buffer && (TH = new Uint8Array(xx.buffer)), TH
+       let op = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
+       const gp = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
+         Zp = [],
+         Tp = pp.width || pp.size || 1,
+         zp = pp.height || pp.size || 1,
+         Op = pp.depth || pp.size || 1,
+         Dp = pp.wrap || !1;
+       let ap = void 0 === pp.topBaseAt ? 1 : pp.topBaseAt,
+         Bp = void 0 === pp.bottomBaseAt ? 0 : pp.bottomBaseAt;
+       ap = (ap + 4) % 4, Bp = (Bp + 4) % 4;
+       let Ip = [2, 0, 3, 1][ap],
+         jp = [2, 0, 1, 3][Bp],
+         ip = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
+       if (Dp) {
+         op = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], ip = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
+         let pp = [
+ ... (34 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L920-L930` → after: `L76-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L76-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/313.js#L76-L93) · [Before (L920-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/313.js#L920-L930)

```diff
-     function hH(xx, Ex, Hx) {
-       const Kx = xx.Up(66, Ex, 4);
-       if (Kx < 0) return !1;
-       return xx.view.setUint8(Kx + 0, Hx), !0
-     }
- 
-     function PH(xx, Ex, Hx) {
-       const Kx = xx.Up(67, Ex, 4);
-       if (Kx < 0) return !1;
-       return xx.view.setUint32(Kx + 0, Hx, !0), !0
-     }
+     function Up(pp) {
+       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const Zp = new jp.c(pp, gp);
+       op.sideOrientation = jp.c._GetDefaultSideOrientation(op.sideOrientation), Zp._originalBuilderSideOrientation = op.sideOrientation;
+       return ip(op).applyToMesh(Zp, op.updatable), Zp
+     }
+     let rp = !1;
+     rp || (rp = !0, qp.e.CreateBox = ip, jp.c.CreateBox = function(pp, op) {
+       return Up(pp, {
+         size: op,
+         sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
+         updatable: arguments.length > 3 ? arguments[3] : void 0
+       }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+     });
+     var dp = gp(42798),
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L932-L935` → after: `L95-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L95-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/313.js#L95-L124) · [Before (L932-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/313.js#L932-L935)

```diff
-     function ZH(xx, Ex, Hx) {
-       const Kx = xx.Up(68, Ex, 4);
-       if (Kx < 0) return !1;
-       return xx.view.setUint8(Kx + 0, Hx), !0
+     function Sp(pp) {
+       const op = [],
+         gp = [],
+         Zp = pp.lines,
+         Tp = pp.colors,
+         zp = [];
+       let Op = 0;
+       for (let ap = 0; ap < Zp.length; ap++) {
+         const pp = Zp[ap];
+         for (let Zp = 0; Zp < pp.length; Zp++) {
+           const {
+             x: Dp,
+             y: Bp,
+             z: Ip
+           } = pp[Zp];
+           if (gp.push(Dp, Bp, Ip), Tp) {
+ ... (14 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L938-L942` → after: `L127-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L127-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/313.js#L127-L145) · [Before (L938-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/313.js#L938-L942)

```diff
-     function jH(xx, Ex, Hx, Kx) {
-       const rx = xx.Up(69, Ex, 4 + Kx.length);
-       if (rx < 0) return !1;
-       const vx = xx.view;
-       return vx.setUint8(rx + 0, Hx), pH(vx).set(Kx, vx.byteOffset + rx + 4), !0
+     function Rp(pp) {
+       const op = pp.dashSize || 3,
+         gp = pp.gapSize || 1,
+         Zp = pp.dashNb || 200,
+         Tp = pp.points,
+         zp = [],
+         Op = [],
+         Dp = lp.r.Zero();
+       let ap, Bp, Ip, bp = 0,
+         jp = 0;
+       for (Ip = 0; Ip < Tp.length - 1; Ip++) Tp[Ip + 1].subtractToRef(Tp[Ip], Dp), bp += Dp.length();
+       const Cp = bp / Zp,
+         ip = op * Cp / (op + gp);
+       for (Ip = 0; Ip < Tp.length - 1; Ip++) {
+         Tp[Ip + 1].subtractToRef(Tp[Ip], Dp), ap = Math.floor(Dp.length() / Cp), Dp.normalize();
+         for (let pp = 0; pp < ap; pp++) Bp = Cp * pp, zp.push(Tp[Ip].x + Bp * Dp.x, Tp[Ip].y + Bp * Dp.y, Tp[Ip].z + Bp * Dp.z), zp.push(Tp[Ip].x + (Bp + ip) * Dp.x, Tp[Ip].y + (Bp + ip) * Dp.y, Tp[Ip].z + (Bp + ip) * Dp.z), Op.push(jp, jp + 1), jp += 2
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L945-L949` → after: `L148-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L148-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/313.js#L148-L167) · [Before (L945-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/313.js#L945-L949)

```diff
-     function YH(xx, Ex, Hx, Kx, rx) {
-       const vx = xx.Up(128, Ex, 4 + rx.length);
-       if (vx < 0) return !1;
-       const Bx = xx.view;
-       return Bx.setUint8(vx + 0, Hx), Bx.setUint16(vx + 2, Kx, !0), pH(Bx).set(rx, Bx.byteOffset + vx + 4), !0
+     function Fp(pp, op) {
+       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const Zp = op.instance,
+         Tp = op.lines,
+         zp = op.colors;
+       if (Zp) {
+         const pp = Zp.getVerticesData(Vp.i.PositionKind);
+         let op, gp;
+         zp && (op = Zp.getVerticesData(Vp.i.ColorKind));
+         let Op = 0,
+           Dp = 0;
+         for (let Zp = 0; Zp < Tp.length; Zp++) {
+           const ap = Tp[Zp];
+           for (let Tp = 0; Tp < ap.length; Tp++) pp[Op] = ap[Tp].x, pp[Op + 1] = ap[Tp].y, pp[Op + 2] = ap[Tp].z, zp && op && (gp = zp[Zp], op[Dp] = gp[Tp].r, op[Dp + 1] = gp[Tp].g, op[Dp + 2] = gp[Tp].b, op[Dp + 3] = gp[Tp].a, Dp += 4), Op += 3
+         }
+         return Zp.updateVerticesData(Vp.i.PositionKind, pp, !1, !1), zp && op && Zp.updateVerticesData(Vp.i.ColorKind, op, !1, !1), Zp.refreshBoundingInfo(), Zp
+ ... (4 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L952-L955` → after: `L170-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L170-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/313.js#L170-L180) · [Before (L952-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/313.js#L952-L955)

```diff
-     function SH(xx, Ex, Hx) {
-       const Kx = xx.Up(131, Ex, 4);
-       if (Kx < 0) return !1;
-       return xx.view.setInt32(Kx + 0, Hx, !0), !0
+     function Ap(pp, op) {
+       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const Zp = op.colors ? [op.colors] : null;
+       return Fp(pp, {
+         lines: [op.points],
+         updatable: op.updatable,
+         instance: op.instance,
+         colors: Zp,
+         useVertexAlpha: op.useVertexAlpha,
+         material: op.material
+       }, gp)
```

#### 9. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L958-L962` → after: `L183-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L183-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/313.js#L183-L273) · [Before (L958-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/313.js#L958-L962)

```diff
-     function dH(xx, Ex, Hx) {
-       const Kx = xx.Up(132, Ex, 4);
-       if (Kx < 0) return !1;
-       return xx.view.setUint32(Kx + 0, Hx, !0), !0
-     }
+     function yp(pp, op) {
+       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const Zp = op.points,
+         Tp = op.instance,
+         zp = op.gapSize || 1,
+         Op = op.dashSize || 3;
+       if (Tp) {
+         const pp = pp => {
+           const op = lp.r.Zero(),
+             gp = pp.length / 6;
+           let zp, Op, Dp, ap, Bp = 0,
+             Ip = 0;
+           for (Dp = 0; Dp < Zp.length - 1; Dp++) Zp[Dp + 1].subtractToRef(Zp[Dp], op), Bp += op.length();
+           const bp = Bp / gp,
+             jp = Tp._creationDataStorage.dashSize,
+             qp = jp * bp / (jp + Tp._creationDataStorage.gapSize);
+ ... (75 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L964-L967` → after: `L275-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L275-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/313.js#L275-L654) · [Before (L964-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/313.js#L964-L967)

```diff
-     function GH(xx, Ex, Hx) {
-       const Kx = xx.Up(133, Ex, 4);
-       if (Kx < 0) return !1;
-       return xx.view.setUint32(Kx + 0, Hx, !0), !0
+     function Io(pp) {
+       let {
+         heatmap: op,
+         scale: gp,
+         fullyOpaqueFrom: lp,
+         bounds: bp,
+         fitBounds: jp,
+         schematic: qp,
+         controls: Cp,
+         onStepTime: ip,
+         onShowAllTime: rp,
+         onTogglePlaying: dp,
+         getReadout: Vp = null
+       } = pp;
+       const {
+         t: vp
+ ... (364 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L970-L973` → after: `L657-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L657-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/313.js#L657-L763) · [Before (L970-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/313.js#L970-L973)

```diff
-     function uH(xx, Ex, Hx) {
-       const Kx = xx.Up(144, Ex, 4);
-       if (Kx < 0) return !1;
-       return xx.view.setUint8(Kx + 0, Hx), !0
+     function bo(pp) {
+       let {
+         heading: op,
+         pitch: gp,
+         onViewFrom: Tp,
+         onTurn: zp,
+         onFlip: Op
+       } = pp;
+       const {
+         t: Dp
+       } = (0, kp.D)(), ap = (0, Zp.useRef)(null), Bp = Uo({
+         heading: op,
+         pitch: gp
+       }), Ip = ro(op), lp = so(Bp, Ip), bp = zo + Oo + 2, jp = To.flatMap((pp => [1, -1].map((op => {
+         const gp = Ao(pp.direction, op);
+         return {
+ ... (91 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L976-L980` → after: `L766-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L766-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/313.js#L766-L789) · [Before (L976-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/313.js#L976-L980)

```diff
-     function aH(xx, Ex, Hx, Kx, rx) {
-       const vx = xx.Up(145, Ex, 12);
-       if (vx < 0) return !1;
-       const Bx = xx.view;
-       return Bx.setInt32(vx + 0, Hx, !0), Bx.setInt32(vx + 4, Kx, !0), Bx.setInt32(vx + 8, rx, !0), !0
+     function jo(pp) {
+       var op, gp, Zp;
+       const {
+         chunkGridOrigin: Tp,
+         camera: zp
+       } = pp;
+       if (null === Tp) return;
+       const Op = [zp.position.x, zp.position.y, zp.position.z],
+         Dp = [0, 2].map((pp => Math.floor((Op[pp] + Tp[pp]) / Lp.e.dl))),
+         ap = pp.chunkGridCentre;
+       if (null !== ap && ap.every(((pp, op) => pp === Dp[op]))) return;
+       const lp = null === (op = null === (gp = pp.chunkGrid) || void 0 === gp ? void 0 : gp.isVisible) || void 0 === op || op;
+       null === (Zp = pp.chunkGrid) || void 0 === Zp || Zp.dispose();
+       const [bp, jp] = [0, 2].map(((pp, op) => {
+         const gp = [];
+         for (let Zp = Dp[op] - fp; Zp <= Dp[op] + fp + 1; Zp++) gp.push(Zp * Lp.e.dl - Tp[pp]);
+ ... (8 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L984-L1029` → after: `L793-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L793-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/313.js#L793-L800) · [Before (L984-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/313.js#L984-L1029)

```diff
-       const rx = xx.Up(256, Ex, 4 + Kx.length);
-       if (rx < 0) return !1;
-       const vx = xx.view;
-       return vx.setUint16(rx + 0, Hx, !0), pH(vx).set(Kx, vx.byteOffset + rx + 4), !0
-     }
- 
-     function tH(xx, Ex, Hx) {
-       const Kx = xx.Up(258, Ex, 4);
-       if (Kx < 0) return !1;
-       return xx.view.setUint8(Kx + 0, Hx), !0
-     }
- 
-     function AH(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx) {
-       const cx = xx.Up(320, Ex, 48 + fx.length);
-       if (cx < 0) return !1;
-       const Tx = xx.view;
- ... (30 more removed lines; see GitHub link above)
+       pp.nG("matrix", function(pp, op) {
+         const gp = new Float32Array(16 * op);
+         for (let Zp = 0; Zp < op; Zp++) {
+           const op = 16 * Zp;
+           gp[op] = 1, gp[op + 5] = 1, gp[op + 10] = 1, gp[op + 12] = pp[3 * Zp], gp[op + 13] = pp[3 * Zp + 1], gp[op + 14] = pp[3 * Zp + 2], gp[op + 15] = 1
+         }
+         return gp
+       }(op, Zp), 16, !0), pp.nG("color", gp, 4, !0), pp.isVisible = Zp > 0
```

#### 14. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1032-L1038` → after: `L803-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L803-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/313.js#L803-L823) · [Before (L1032-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/313.js#L1032-L1038)

```diff
-     function wH(xx, Ex, Hx, Kx, rx, vx) {
-       const Bx = xx.Up(324, Ex, 32 + vx.length);
-       if (Bx < 0) return !1;
-       const ox = xx.view;
-       ox.setUint32(Bx + 0, Hx, !0), ox.setUint32(Bx + 4, Kx, !0);
-       for (let fx = 0; fx < 3; fx++) ox.setFloat64(Bx + 8 + 8 * fx, rx[fx], !0);
-       return pH(ox).set(vx, ox.byteOffset + Bx + 32), !0
+     function Co(pp) {
+       const {
+         camera: op,
+         translucent: gp
+       } = pp, Zp = [op.position.x, op.position.y, op.position.z], Tp = pp.translucentSortedFrom;
+       if (null !== Tp && Math.hypot(Zp[0] - Tp[0], Zp[1] - Tp[1], Zp[2] - Tp[2]) < ep) return;
+       pp.translucentSortedFrom = Zp;
+       const zp = new Float64Array(gp.count),
+         Op = new Uint32Array(gp.count);
+       for (let Bp = 0; Bp < gp.count; Bp++) {
+         const pp = gp.Tj[3 * Bp] - Zp[0],
+           op = gp.Tj[3 * Bp + 1] - Zp[1],
+           Tp = gp.Tj[3 * Bp + 2] - Zp[2];
+         zp[Bp] = pp * pp + op * op + Tp * Tp, Op[Bp] = Bp
+       }
+       Op.sort(((pp, op) => zp[op] - zp[pp]));
+ ... (5 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1042-L1058` → after: `L827-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L827-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/313.js#L827-L831) · [Before (L1042-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/313.js#L1042-L1058)

```diff
-       return !(xx.Up(325, Ex, 0) < 0)
-     }
- 
-     function FH(xx, Ex, Hx, Kx, rx, vx) {
-       const Bx = xx.Up(384, Ex, 16);
-       if (Bx < 0) return !1;
-       const ox = xx.view;
-       return ox.setUint32(Bx + 0, Hx, !0), ox.setUint32(Bx + 4, Kx, !0), ox.setFloat32(Bx + 8, rx, !0), ox.setFloat32(Bx + 12, vx, !0), !0
-     }
- 
-     function XH(xx, Ex, Hx, Kx, rx, vx, Bx) {
-       const ox = xx.Up(385, Ex, 36 + Bx.length);
-       if (ox < 0) return !1;
-       const fx = xx.view;
-       fx.setUint32(ox + 0, Hx, !0), fx.setUint32(ox + 4, Kx, !0);
-       for (let cx = 0; cx < 3; cx++) fx.setFloat64(ox + 8 + 8 * cx, rx[cx], !0);
- ... (1 more removed lines; see GitHub link above)
+       const gp = (gp, Zp, Tp) => new Ip.j(0 === gp ? pp[0] : op[0], 0 === Zp ? pp[1] : op[1], 0 === Tp ? pp[2] : op[2]),
+         Zp = [];
+       for (const Tp of [0, 1])
+         for (const pp of [0, 1]) Zp.push([gp(0, Tp, pp), gp(1, Tp, pp)], [gp(Tp, 0, pp), gp(Tp, 1, pp)], [gp(Tp, pp, 0), gp(Tp, pp, 1)]);
+       return Zp
```

#### 16. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1061-L1068` → after: `L834-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L834-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/313.js#L834-L835) · [Before (L1061-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/313.js#L1061-L1068)

```diff
-     function qH(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx) {
-       const cx = xx.Up(386, Ex, 56 + fx.length);
-       if (cx < 0) return !1;
-       const Tx = xx.view;
-       Tx.setUint32(cx + 0, Hx, !0), Tx.setUint8(cx + 4, Kx);
-       for (let px = 0; px < 4; px++) Tx.setFloat32(cx + 8 + 4 * px, rx[px], !0);
-       for (let px = 0; px < 3; px++) Tx.setFloat64(cx + 24 + 8 * px, vx[px], !0);
-       return Tx.setUint32(cx + 48, Bx, !0), Tx.setUint32(cx + 52, ox, !0), pH(Tx).set(fx, Tx.byteOffset + cx + 56), !0
+     function Uo(pp) {
+       return [Math.sin(pp.heading) * Math.cos(pp.pitch), -Math.sin(pp.pitch), Math.cos(pp.heading) * Math.cos(pp.pitch)]
```

#### 17. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1071-L1080` → after: `L838-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L838-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/313.js#L838-L839) · [Before (L1071-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/313.js#L1071-L1080)

```diff
-     function gH(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx) {
-       const cx = xx.Up(387, Ex, 56);
-       if (cx < 0) return !1;
-       const Tx = xx.view;
-       Tx.setUint32(cx + 0, Hx, !0), Tx.setUint16(cx + 4, Kx, !0), Tx.setUint8(cx + 6, rx);
-       for (let px = 0; px < 3; px++) Tx.setFloat64(cx + 8 + 8 * px, vx[px], !0);
-       for (let px = 0; px < 2; px++) Tx.setFloat32(cx + 32 + 4 * px, Bx[px], !0);
-       Tx.setFloat32(cx + 40, ox, !0);
-       for (let px = 0; px < 3; px++) Tx.setFloat32(cx + 44 + 4 * px, fx[px], !0);
-       return !0
+     function ro(pp) {
+       return [Math.cos(pp), 0, -Math.sin(pp)]
```

#### 18. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1084-L1107` → after: `L843-L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L843-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/313.js#L843-L865) · [Before (L1084-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/313.js#L1084-L1107)

```diff
-       const Kx = xx.Up(388, Ex, 4);
-       if (Kx < 0) return !1;
-       return xx.view.setUint32(Kx + 0, Hx, !0), !0
-     }
- 
-     function IH(xx, Ex, Hx, Kx) {
-       const rx = xx.Up(389, Ex, 8);
-       if (rx < 0) return !1;
-       const vx = xx.view;
-       return vx.setInt32(rx + 0, Hx, !0), vx.setFloat32(rx + 4, Kx, !0), !0
-     }
- 
-     function lH(xx, Ex, Hx, Kx) {
-       const rx = xx.Up(390, Ex, 8);
-       if (rx < 0) return !1;
-       const vx = xx.view;
- ... (8 more removed lines; see GitHub link above)
+       let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
+         heading: oo,
+         pitch: go
+       };
+       const Tp = [pp.max[0] - pp.min[0], pp.max[1] - pp.min[1], pp.max[2] - pp.min[2]],
+         zp = Uo(Zp),
+         Op = ro(Zp.heading),
+         Dp = so(zp, Op),
+         ap = Math.tan(gp / 2),
+         Bp = ap * op;
+       let Ip = 1;
+       for (const lp of [-Tp[0] / 2, Tp[0] / 2])
+         for (const pp of [-Tp[1] / 2, Tp[1] / 2])
+           for (const op of [-Tp[2] / 2, Tp[2] / 2]) {
+             const gp = [lp, pp, op],
+               Zp = yo(gp, zp);
+ ... (7 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1111-L1113` → after: `L869-L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L869-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/313.js#L869-L877) · [Before (L1111-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/313.js#L1111-L1113)

```diff
-       const Kx = xx.Up(392, Ex, 4);
-       if (Kx < 0) return !1;
-       return xx.view.setUint32(Kx + 0, Hx, !0), !0
+       const Zp = Ro(pp),
+         Tp = Ro(gp),
+         zp = Fo(pp.position, Ao(op, -1)),
+         Op = [0, 1, 2].reduce(((pp, op) => Fo(pp, Ao(Tp[op], yo(zp, Zp[op])))), [0, 0, 0]);
+       return {
+         position: Fo(op, Op),
+         heading: gp.heading,
+         pitch: gp.pitch
+       }
```

#### 20. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1116-L1120` → after: `L880-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L880-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/313.js#L880-L881) · [Before (L1116-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/313.js#L1116-L1120)

```diff
-     function kH(xx, Ex, Hx, Kx, rx) {
-       const vx = xx.Up(393, Ex, 12);
-       if (vx < 0) return !1;
-       const Bx = xx.view;
-       return Bx.setUint32(vx + 0, Hx, !0), Bx.setUint16(vx + 4, Kx, !0), Bx.setFloat32(vx + 8, rx, !0), !0
+     function So(pp) {
+       return Ao(Fo(pp.min, pp.max), .5)
```

#### 21. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1123-L1131` → after: `L884-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L884-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/313.js#L884-L887) · [Before (L1123-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/313.js#L1123-L1131)

```diff
-     function MH(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx, cx, Tx, px) {
-       const hx = xx.Up(394, Ex, 56 + px.length);
-       if (hx < 0) return !1;
-       const Px = xx.view;
-       Px.setUint32(hx + 0, Hx, !0), Px.setUint16(hx + 4, Kx, !0), Px.setUint8(hx + 6, rx), Px.setUint8(hx + 7, vx);
-       for (let Zx = 0; Zx < 3; Zx++) Px.setFloat64(hx + 8 + 8 * Zx, Bx[Zx], !0);
-       Px.setFloat32(hx + 32, ox, !0), Px.setInt32(hx + 36, fx, !0);
-       for (let Zx = 0; Zx < 3; Zx++) Px.setFloat32(hx + 40 + 4 * Zx, cx[Zx], !0);
-       return Px.setFloat32(hx + 52, Tx, !0), pH(Px).set(px, Px.byteOffset + hx + 56), !0
+     function Ro(pp) {
+       const op = Uo(pp),
+         gp = ro(pp.heading);
+       return [op, gp, so(op, gp)]
```

#### 22. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1134-L1137` → after: `L890-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L890-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/313.js#L890-L891) · [Before (L1134-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/313.js#L1134-L1137)

```diff
-     function JH(xx, Ex, Hx) {
-       const Kx = xx.Up(398, Ex, 4);
-       if (Kx < 0) return !1;
-       return xx.view.setUint32(Kx + 0, Hx, !0), !0
+     function Fo(pp, op) {
+       return [pp[0] + op[0], pp[1] + op[1], pp[2] + op[2]]
```

#### 23. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1140-L1144` → after: `L894-L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L894-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/313.js#L894-L895) · [Before (L1140-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/313.js#L1140-L1144)

```diff
-     function eH(xx, Ex, Hx, Kx, rx) {
-       const vx = xx.Up(399, Ex, 12);
-       if (vx < 0) return !1;
-       const Bx = xx.view;
-       return Bx.setUint32(vx + 0, Hx, !0), Bx.setUint32(vx + 4, Kx, !0), Bx.setFloat32(vx + 8, rx, !0), !0
+     function Ao(pp, op) {
+       return [pp[0] * op, pp[1] * op, pp[2] * op]
```

#### 24. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1147-L1150` → after: `L898-L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L898-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/313.js#L898-L899) · [Before (L1147-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/313.js#L1147-L1150)

```diff
-     function mH(xx, Ex, Hx) {
-       const Kx = xx.Up(448, Ex, 4);
-       if (Kx < 0) return !1;
-       return xx.view.setFloat32(Kx + 0, Hx, !0), !0
+     function yo(pp, op) {
+       return pp[0] * op[0] + pp[1] * op[1] + pp[2] * op[2]
```

#### 25. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1153-L1158` → after: `L902-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L902-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/313.js#L902-L903) · [Before (L1153-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/313.js#L1153-L1158)

```diff
-     function LH(xx, Ex, Hx, Kx) {
-       const rx = xx.Up(450, Ex, 12);
-       if (rx < 0) return !1;
-       const vx = xx.view;
-       for (let Bx = 0; Bx < 2; Bx++) vx.setFloat32(rx + 0 + 4 * Bx, Hx[Bx], !0);
-       return vx.setUint8(rx + 8, Kx), !0
+     function so(pp, op) {
+       return [pp[1] * op[2] - pp[2] * op[1], pp[2] * op[0] - pp[0] * op[2], pp[0] * op[1] - pp[1] * op[0]]
```

#### 26. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1161-L1165` → after: `L924-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L924-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/313.js#L924-L925) · [Before (L1161-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/313.js#L1161-L1165)

```diff
-     function OH(xx, Ex, Hx, Kx) {
-       const rx = xx.Up(452, Ex, 8);
-       if (rx < 0) return !1;
-       const vx = xx.view;
-       return vx.setFloat32(rx + 0, Hx, !0), vx.setUint8(rx + 4, Kx), !0
+     function Dp(pp, op) {
+       op.heading = pp.heading, op.pitch = pp.pitch
```

#### 27. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1168-L1172` → after: `L928-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L928-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/313.js#L928-L930) · [Before (L1168-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/313.js#L1168-L1172)

```diff
-     function WH(xx, Ex, Hx, Kx, rx) {
-       const vx = xx.Up(454, Ex, 4);
-       if (vx < 0) return !1;
-       const Bx = xx.view;
-       return Bx.setUint8(vx + 0, Hx), Bx.setUint8(vx + 1, Kx), Bx.setUint8(vx + 2, rx), !0
+     function ap(pp, op) {
+       const gp = op - pp;
+       return gp - zp * Math.floor((gp + Math.PI) / zp)
```

#### 28. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1175-L1180` → after: `L933-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L933-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/313.js#L933-L936) · [Before (L1175-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/313.js#L1175-L1180)

```diff
-     function iH(xx, Ex, Hx, Kx) {
-       const rx = xx.Up(455, Ex, 40);
-       if (rx < 0) return !1;
-       const vx = xx.view;
-       for (let Bx = 0; Bx < 9; Bx++) vx.setInt32(rx + 0 + 4 * Bx, Hx[Bx], !0);
-       return vx.setUint32(rx + 36, Kx, !0), !0
+     function Bp(pp) {
+       if (!Number.isFinite(pp)) return pp;
+       const op = pp - zp * Math.floor(pp / zp);
+       return op < zp ? op : 0
```

#### 29. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1183-L1187` → after: `L939-L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L939-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/313.js#L939-L940) · [Before (L1183-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/313.js#L1183-L1187)

```diff
-     function zH(xx, Ex, Hx, Kx) {
-       const rx = xx.Up(456, Ex, 8);
-       if (rx < 0) return !1;
-       const vx = xx.view;
-       return vx.setFloat32(rx + 0, Hx, !0), vx.setUint8(rx + 4, Kx), !0
+     function Ip(pp, op) {
+       return pp + ap(pp, op)
```

#### 30. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1190-L1196` → after: `L943-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L943-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/313.js#L943-L944) · [Before (L1190-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/313.js#L1190-L1196)

```diff
-     function NH(xx, Ex, Hx, Kx, rx) {
-       const vx = xx.Up(457, Ex, 16);
-       if (vx < 0) return !1;
-       const Bx = xx.view;
-       for (let ox = 0; ox < 3; ox++) Bx.setInt32(vx + 0 + 4 * ox, Hx[ox], !0);
-       for (let ox = 0; ox < 3; ox++) Bx.setInt8(vx + 12 + 1 * ox, Kx[ox]);
-       return Bx.setUint8(vx + 15, rx), !0
+     function lp(pp) {
+       return Math.max(-Zp, Math.min(Zp, pp))
```

#### 31. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1199-L1204` → after: `L947-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L947-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/313.js#L947-L949) · [Before (L1199-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/313.js#L1199-L1204)

```diff
-     function CH(xx, Ex, Hx, Kx) {
-       const rx = xx.Up(458, Ex, 16);
-       if (rx < 0) return !1;
-       const vx = xx.view;
-       for (let Bx = 0; Bx < 3; Bx++) vx.setFloat32(rx + 0 + 4 * Bx, Hx[Bx], !0);
-       return vx.setFloat32(rx + 12, Kx, !0), !0
+     function bp(pp, op, gp) {
+       const Zp = Math.cos(op);
+       return gp[0] = Zp * Math.sin(pp), gp[1] = -Math.sin(op), gp[2] = Zp * Math.cos(pp), gp
```

#### 32. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1208-L1232` → after: `L953-L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L953-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/313.js#L953-L954) · [Before (L1208-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/313.js#L1208-L1232)

```diff
-       const rx = xx.Up(530, Ex, 4 + Kx.length);
-       if (rx < 0) return !1;
-       const vx = xx.view;
-       return vx.setUint8(rx + 0, Hx), pH(vx).set(Kx, vx.byteOffset + rx + 4), !0
-     }
- 
-     function xK(xx, Ex, Hx, Kx, rx, vx) {
-       const Bx = xx.Up(531, Ex, 12 + vx.length);
-       if (Bx < 0) return !1;
-       const ox = xx.view;
-       return ox.setFloat32(Bx + 0, Hx, !0), ox.setFloat32(Bx + 4, Kx, !0), ox.setUint32(Bx + 8, rx, !0), pH(ox).set(vx, ox.byteOffset + Bx + 12), !0
-     }
- 
-     function EK(xx, Ex, Hx, Kx, rx, vx) {
-       const Bx = xx.Up(532, Ex, 12 + vx.length);
-       if (Bx < 0) return !1;
- ... (9 more removed lines; see GitHub link above)
+       const Tp = Math.sqrt(pp * pp + gp * gp);
+       return Tp < Op && Math.abs(op) < Op || (Tp >= Op && (Zp.heading = Math.atan2(pp, gp)), Zp.pitch = lp(Math.atan2(-op, Tp) + 0)), Zp
```

#### 33. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1236` → after: `L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/313.js#L958) · [Before (L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/313.js#L1236)

```diff
-       return !(xx.Up(576, Ex, 0) < 0)
+       return jp(pp[0], pp[1], pp[2], op)
```

#### 34. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1239-L1246` → after: `L961-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L961-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/313.js#L961-L962) · [Before (L1239-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/313.js#L1239-L1246)

```diff
-     function rK(xx, Ex, Hx, Kx, rx, vx) {
-       const Bx = xx.Up(577, Ex, 36 + vx.length);
-       if (Bx < 0) return !1;
-       const ox = xx.view;
-       ox.setUint8(Bx + 0, Hx);
-       for (let fx = 0; fx < 16; fx++) ox.setUint8(Bx + 4 + 1 * fx, Kx[fx]);
-       for (let fx = 0; fx < 16; fx++) ox.setUint8(Bx + 20 + 1 * fx, rx[fx]);
-       return pH(ox).set(vx, ox.byteOffset + Bx + 36), !0
+     function Cp(pp, op, gp) {
+       return jp(op[0] - pp[0], op[1] - pp[1], op[2] - pp[2], gp)
```

#### 35. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1249-L1253` → after: `L972-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L972-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/313.js#L972-L973) · [Before (L1249-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/313.js#L1249-L1253)

```diff
-     function vK(xx, Ex, Hx, Kx) {
-       const rx = xx.Up(578, Ex, 4 + Kx.length);
-       if (rx < 0) return !1;
-       const vx = xx.view;
-       return vx.setUint8(rx + 0, Hx), pH(vx).set(Kx, vx.byteOffset + rx + 4), !0
+     function zp() {
+       document.pointerLockElement && document.exitPointerLock()
```

#### 36. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1256-L1409` → after: `L976-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L976-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/313.js#L976-L978) · [Before (L1256-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/313.js#L1256-L1409)

```diff
-     function BK(xx, Ex, Hx, Kx, rx, vx, Bx, ox) {
-       const fx = xx.Up(579, Ex, 36);
-       if (fx < 0) return !1;
-       const cx = xx.view;
-       return cx.setFloat64(fx + 0, Hx, !0), cx.setFloat64(fx + 8, Kx, !0), cx.setFloat64(fx + 16, rx, !0), cx.setFloat64(fx + 24, vx, !0), cx.setUint16(fx + 32, Bx, !0), cx.setUint8(fx + 34, ox), !0
-     }
-     class oK {
-       constructor(xx, Ex) {
-         this.core = xx, this.afterCall = Ex
-       }
-       canModify(xx, Ex, Hx) {
-         const Kx = this.core.J_(xx, Ex, Hx);
-         return this.afterCall(), Kx
-       }
-       terrainBlocked(xx, Ex, Hx, Kx, rx) {
-         const vx = this.core.xEx(xx, Ex, Hx, Kx, rx);
- ... (138 more removed lines; see GitHub link above)
+     function Op() {
+       let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zp;
+       (0, Tp.u)(Zp.f.PointerLock, Zp.h.Releasing, 0, 0, 0), pp()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/314.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/314.js` (66 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65)

#### 1. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L4)

```diff
-   42103: (xx, Ex, Hx) => {
+   43356: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L6-L7)

```diff
-       b: () => fx,
-       f: () => ox,
+       e: () => ap,
```

#### 3. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L10-L91` → after: `L9-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L9-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L9-L38) · [Before (L10-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L10-L91)

```diff
-     var Kx = Hx(42108),
-       rx = Hx(7155),
-       vx = Hx(42110);
- 
-     function Bx(xx) {
-       return xx.payloadKind === rx.tc.Msgpack ? (0, Kx.b)(xx.payload) : void 0
-     }
- 
-     function ox(xx, Ex) {
-       if (Ex.payloadKind === rx.tc.Bytes || Ex.payloadKind === rx.tc.MsgpackBin) return (0, vx.d)(xx, Ex.payload)
-     }
- 
-     function fx(xx) {
-       return null !== xx && "object" === typeof xx
-     }
-   },
- ... (66 more removed lines; see GitHub link above)
+     var Zp = gp(4406),
+       Tp = gp(1521),
+       zp = gp(41077),
+       Op = gp(1620);
+ 
+     function Dp(pp) {
+       return `AchievementDifficulty-${pp}`
+     }
+ 
+     function ap(pp) {
+       let {
+         difficulty: op,
+         labelShown: gp = !0
+       } = pp;
+       const {
+         t: ap
+ ... (14 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L94` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L41) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L94)

```diff
-   42108: (xx, Ex, Hx) => {
+   43388: (pp, op, gp) => {
```

#### 5. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L96-L97` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L43) · [Before (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L96-L97)

```diff
-       b: () => rx,
-       f: () => Tx
+       c: () => Dp
```

#### 6. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L99-L251` → after: `L45-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L45-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L45-L77) · [Before (L99-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L99-L251)

```diff
-     const Kx = new TextDecoder;
- 
-     function rx(xx) {
-       const Ex = new vx(xx),
-         Hx = Ex.value();
-       if (Ex.at !== xx.length) throw new Error(`msgpack: ${xx.length-Ex.at} bytes after the value`);
-       return Hx
-     }
-     class vx {
-       constructor(xx) {
-         this.bytes = xx, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(xx.buffer, xx.byteOffset, xx.byteLength)
-       }
-       value() {
-         const xx = this.u8();
-         if (xx <= 127) return xx;
-         if (xx >= 224) return xx - 256;
- ... (137 more removed lines; see GitHub link above)
+     var Zp = gp(1396),
+       Tp = gp.n(Zp),
+       zp = gp(1521),
+       Op = gp(1620);
+ 
+     function Dp(pp) {
+       let {
+         value: op,
+         target: gp,
+         compact: Zp = !1
+       } = pp;
+       const {
+         t: Dp,
+         selectedLanguage: ap
+       } = (0, zp.D)(), Bp = Dp("achievements:progress", {
+         value: op.toLocaleString(ap.code),
+ ... (17 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L253-L342` → after: `L79-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L79-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L79-L84) · [Before (L253-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L253-L342)

```diff
-             if (12 === xx) {
-               const xx = this.view.getUint32(Hx, !1),
-                 Ex = 4294967296 * this.view.getInt32(Hx + 4, !1) + this.view.getUint32(Hx + 8, !1);
-               return new Date(1e3 * Ex + xx / 1e6)
-             }
-           }
-           throw new Error(`msgpack: ext type ${Ex} of ${xx} bytes`)
-         }
-       }
-     }
-     const Bx = new TextEncoder,
-       ox = -(2n ** 63n),
-       fx = 2n ** 63n - 1n,
-       cx = 2n ** 64n - 1n;
- 
-     function Tx(xx) {
- ... (74 more removed lines; see GitHub link above)
+           })
+         }), (0, Op.jsx)("span", {
+           className: "AchievementProgressLabel",
+           children: Bp
+         })]
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L345` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L87) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L345)

```diff
-   42110: (xx, Ex, Hx) => {
+   43396: (pp, op, gp) => {
```

#### 9. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L347-L351` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L89) · [Before (L347-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L347-L351)

```diff
-       d: () => Bx
-     });
-     var Kx = Hx(42100);
-     const rx = new TextDecoder("utf-8", {
-       ignoreBOM: !0
+       c: () => Bp
```

#### 10. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L353-L454` → after: `L91-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L91-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L91-L112) · [Before (L353-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L353-L454)

```diff
-     class vx {
-       constructor(xx) {
-         this.buf = xx, this.at = 0, this.view = null
-       }
-       bool() {
-         return 0 !== this.u8()
-       }
-       long() {
-         let xx = this.u8(),
-           Ex = 127 & xx,
-           Hx = 128;
-         for (; 128 & xx;) {
-           if (Hx > 2 ** 63) throw new RangeError("avro: varint too long");
-           xx = this.u8(), Ex += (127 & xx) * Hx, Hx *= 128
-         }
-         return Ex % 2 === 1 ? -(Ex + 1) / 2 : Ex / 2
- ... (86 more removed lines; see GitHub link above)
+     var Zp = gp(1396),
+       Tp = gp.n(Zp),
+       zp = gp(1521),
+       Op = gp(1875),
+       Dp = gp(41077),
+       ap = gp(1620);
+ 
+     function Bp(pp) {
+       let {
+         rarity: op,
+         className: gp
+       } = pp;
+       const {
+         t: Zp,
+         selectedLanguage: Bp
+       } = (0, zp.D)();
+ ... (6 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L457` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L115) · [Before (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L457)

```diff
-   42100: (xx, Ex, Hx) => {
+   43339: (pp, op, gp) => {
```

#### 12. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L476-L478` → after: `L121-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L121-L122) · [Before (L476-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L476-L478)

```diff
-       ib: () => fx,
-       jb: () => wx,
-       m: () => tx,
+       k: () => bp,
+       l: () => Up,
```

#### 13. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L482-L484` → after: `L126-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L126-L127) · [Before (L482-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L482-L484)

```diff
-       u: () => hx,
-       x: () => cx,
-       z: () => Bx
+       w: () => qp,
+       x: () => Ip
```

#### 14. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L486-L682` → after: `L129-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L129-L131) · [Before (L486-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L486-L682)

```diff
-     const Kx = 2,
-       rx = 12,
-       vx = 27,
-       Bx = 40,
-       ox = 52,
-       fx = 59,
-       cx = 63,
-       Tx = 83,
-       px = 84,
-       hx = 89,
-       Px = 91,
-       Zx = 93,
-       jx = 94,
-       Yx = 95,
-       Sx = 97,
-       dx = 101,
- ... (181 more removed lines; see GitHub link above)
+     var Zp = gp(4406),
+       Tp = gp(43295),
+       zp = gp(43343);
```

#### 15. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L686` → after: `L140-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L140-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L140-L144) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L686)

```diff
-         entityName: xx.str()
+         key: pp[0].key,
+         tiers: pp,
+         face: Tp,
+         next: zp,
+         toClaim: Op
```

#### 16. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L691-L701` → after: `L149-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L149-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L149-L153) · [Before (L691-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L691-L701)

```diff
-       const Ex = xx.index(4);
-       return 0 === Ex ? xx.str() : 1 === Ex ? xx.long() : 2 === Ex ? xx.bool() : Dx(xx)
-     }
- 
-     function Xx(xx) {
-       return 0 === xx.index(2) ? null : function(xx) {
-         return xx.map(Fx)
-       }(xx)
-     }
- 
-     function qx(xx) {
+       if (0 === pp.toClaim.length) return null;
+       const op = pp.toClaim.filter((pp => pp.claimableHere)),
+         gp = op.length > 0 ? op : pp.toClaim;
+       let Zp = 0;
+       for (const Tp of gp) Zp += Tp.xp;
```

#### 17. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L703-L704` → after: `L155-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L155-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L155-L158) · [Before (L703-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L703-L704)

```diff
-         translationKey: xx.str(),
-         params: Xx(xx)
+         keys: op.map((pp => pp.key)),
+         xp: Zp,
+         rewards: (0, Tp.f)(gp.map((pp => pp.reward))),
+         here: op.length > 0
```

#### 18. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L709` → after: `L163-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L163-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L163-L165) · [Before (L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L709)

```diff
-       return 0 === xx.index(2) ? null : xx.str()
+       let op = null;
+       for (const gp of pp.toClaim) gp.claimableHere && (null === op || gp.unlockedAt > op) && (op = gp.unlockedAt);
+       return op
```

#### 19. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L712-L719` → after: `L168-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L168-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L168-L170) · [Before (L712-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L712-L719)

```diff
-     function Vx(xx) {
-       return 0 === xx.index(2) ? null : function(xx) {
-         return {
-           color: gx(xx),
-           colour: gx(xx),
-           fontSize: gx(xx)
-         }
-       }(xx)
+     function Bp(pp, op) {
+       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
+       return lp((0, zp.r)(pp, op, gp).filter((pp => !(0, Zp.mb)(pp.definition, gp))), (0, Zp.db)(op))
```

#### 20. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L722-L726` → after: `L173-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L173-L174) · [Before (L722-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L722-L726)

```diff
-     function Ix(xx) {
-       return {
-         icon: xx.str(),
-         style: Vx(xx)
-       }
+     function Ip(pp, op) {
+       return (0, Zp.ib)(pp, op).length > 0
```

#### 21. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L729-L736` → after: `L177-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L177-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L177-L190) · [Before (L729-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L729-L736)

```diff
-     function lx(xx) {
-       const Ex = xx.index(3);
-       return 0 === Ex ? {
-         string: xx.str()
-       } : 1 === Ex ? {
-         styledEntityName: Dx(xx)
-       } : {
-         styledTranslatedText: qx(xx)
+     function lp(pp, op) {
+       const gp = new Map(pp.map((pp => [pp.id, pp]))),
+         Zp = new Map;
+       for (const zp of op) {
+         const pp = zp.ids.flatMap((pp => {
+           var op;
+           return null !== (op = gp.get(pp)) && void 0 !== op ? op : []
+         }));
+         for (const op of zp.ids) Zp.set(op, pp)
+       }
+       const Tp = [];
+       for (const zp of pp) {
+         const pp = Zp.get(zp.id);
+         pp ? pp[0] === zp && Tp.push(Op(pp)) : Tp.push(Op([zp]))
```

#### 22. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L741-L742` → after: `L196-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L196-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L196-L203) · [Before (L741-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L741-L742)

```diff
-       const Ex = xx.index(3);
-       return 0 === Ex ? null : 1 === Ex ? xx.str() : xx.long()
+       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       const gp = pp.scopes.filter((pp => pp !== Zp.kb)),
+         Tp = pp => {
+           if (pp.scope === Zp.kb) return gp.length;
+           const op = gp.indexOf(pp.scope);
+           return -1 === op ? gp.length + 1 : op
+         };
+       return pp.shown.sets.filter((pp => Ip(pp, op))).sort(((pp, op) => Tp(pp) - Tp(op)))
```

#### 23. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L745-L746` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L206-L207) · [Before (L745-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L745-L746)

```diff
-     function Ux(xx) {
-       return 0 === xx.index(2) ? null : xx.float()
+     function jp(pp, op) {
+       return pp.tiers.some((pp => pp.key === op))
```

#### 24. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L749-L759` → after: `L210-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L210-L212) · [Before (L749-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L749-L759)

```diff
-     function kx(xx) {
-       return 0 === xx.index(2) ? null : function(xx) {
-         return {
-           color: gx(xx),
-           colour: gx(xx),
-           fontWeight: yx(xx),
-           fontStyle: gx(xx),
-           fontSize: gx(xx),
-           opacity: Ux(xx)
-         }
-       }(xx)
+     function qp(pp, op) {
+       var gp;
+       return null !== (gp = pp.tiers.find((pp => pp.key === op))) && void 0 !== gp ? gp : pp.face
```

#### 25. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L762-L767` → after: `L215-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L215-L216) · [Before (L762-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L762-L767)

```diff
-     function Mx(xx) {
-       return {
-         str: lx(xx),
-         style: kx(xx),
-         clickableUrl: gx(xx)
-       }
+     function Cp(pp, op) {
+       return pp.tiers.filter((pp => pp !== op))
```

#### 26. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L770-L771` → after: `L219-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L219-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L219-L221) · [Before (L770-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L770-L771)

```diff
-     function Jx(xx) {
-       return xx.str()
+     function ip(pp, op) {
+       var gp;
+       return null !== (gp = pp.find((pp => jp(pp, op)))) && void 0 !== gp ? gp : null
```

#### 27. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L775` → after: `L225-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L225-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L225-L236) · [Before (L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L775)

```diff
-       return xx.np(Jx)
+       var op, gp;
+       let Zp = null;
+       for (const Op of pp) {
+         var Tp;
+         const {
+           next: pp
+         } = Op;
+         if (!pp || !(0, zp.w)(pp)) continue;
+         const op = null === (Tp = Zp) || void 0 === Tp ? void 0 : Tp.next;
+         (!op || (0, zp.g)(pp, op) < 0) && (Zp = Op)
+       }
+       return null !== (op = null === (gp = Zp) || void 0 === gp ? void 0 : gp.key) && void 0 !== op ? op : null
```

#### 28. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L778-L779` → after: `L239-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L239-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L239-L269) · [Before (L778-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L778-L779)

```diff
-     function mx(xx) {
-       return 0 === xx.index(2) ? null : ex(xx)
+     function rp(pp, op) {
+       var gp, Zp, Tp, Op, Dp;
+       let Bp = null;
+       for (const zp of op) {
+         const pp = ap(zp);
+         null !== pp && (null === Bp || pp > Bp.at) && (Bp = {
+           key: zp.key,
+           at: pp
+         })
+       }
+       if (Bp) return Bp.key;
+       const Ip = null === (gp = op[0]) || void 0 === gp ? void 0 : gp.face.scope,
+         lp = void 0 !== Ip && pp.scopes.includes(Ip) ? Up(op) : null;
+       if (null !== lp) return lp;
+       const bp = null !== (Zp = null !== (Tp = null !== (Op = op.find((pp => {
+         let {
+ ... (15 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L782-L790` → after: `L300-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L300-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L300-L304) · [Before (L782-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L782-L790)

```diff
-     function Lx(xx) {
-       return {
-         type: xx.str(),
-         progress: xx.float(),
-         width: gx(xx),
-         height: gx(xx),
-         colours: mx(xx),
-         backgroundColour: gx(xx)
-       }
+     function Bp() {
+       const [pp, op] = (0, Zp.useState)((() => Tp.achievementClientState.getSnapshot()));
+       return (0, Zp.useEffect)((() => (op(Tp.achievementClientState.getSnapshot()), Tp.achievementClientState.subscribe((() => {
+         op(Tp.achievementClientState.getSnapshot())
+       })))), []), pp
```

#### 30. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L792-L797` → after: `L306-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L306-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L306-L309) · [Before (L792-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L792-L797)

```diff
- 
-     function Ox(xx) {
-       return {
-         type: xx.str(),
-         action: xx.str(),
-         style: kx(xx)
+     const Ip = new class {
+       constructor(pp) {
+         let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
+         this.fetchRarities = pp, this.now = op, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
```

#### 31. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L799-L816` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L311-L312) · [Before (L799-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L799-L816)

```diff
-     }
- 
-     function Wx(xx) {
-       const Ex = xx.index(7);
-       return 0 === Ex ? {
-         string: xx.str()
-       } : 1 === Ex ? {
-         entityName: Dx(xx)
-       } : 2 === Ex ? {
-         translatedText: qx(xx)
-       } : 3 === Ex ? {
-         styledIcon: Ix(xx)
-       } : 4 === Ex ? {
-         Rx: Mx(xx)
-       } : 5 === Ex ? {
-         styledProgressBar: Lx(xx)
- ... (2 more removed lines; see GitHub link above)
+       get() {
+         return this.rarities
```

#### 32. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L818-L843` → after: `L314-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L314-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L314-L316) · [Before (L818-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L818-L843)

```diff
-     }
- 
-     function ix(xx) {
-       return xx.np(Wx)
-     }
-     const zx = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];
- 
-     function Nx(xx) {
-       return zx[xx.index(5)]
-     }
- 
-     function Cx(xx) {
-       return 0 === xx.index(2) ? null : xx.double()
-     }
- 
-     function sx(xx) {
- ... (10 more removed lines; see GitHub link above)
+       subscribe(pp) {
+         return this.listeners.add(pp), () => {
+           this.listeners.delete(pp)
```

#### 33. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L845-L846` → after: `L318-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L318-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L318-L336) · [Before (L845-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L845-L846)

```diff
-       }(xx)
-     }
+       }
+       load() {
+         const pp = this.now();
+         this.mocked || this.fetching || null !== this.fetchedAtMs && pp - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = pp, this.fetchRarities().then((pp => {
+           this.mocked || this.set(zp(pp))
+         }), (pp => {
+           console.error("Failed to load achievement rarities", pp)
+         })).finally((() => {
+           this.fetching = !1
+         })))
+       }
+       setMock(pp) {
+         this.mocked = !0, this.set(zp(pp))
+       }
+       set(pp) {
+         this.rarities = pp;
+ ... (3 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L848-L849` → after: `L338-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L338-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L338-L342) · [Before (L848-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L848-L849)

```diff
-     function xE(xx) {
-       return 0 === xx.index(2) ? null : xx.bool()
+     function lp() {
+       const [pp, op] = (0, Zp.useState)((() => Ip.get()));
+       return (0, Zp.useEffect)((() => (Ip.load(), op(Ip.get()), Ip.subscribe((() => {
+         op(Ip.get())
+       })))), []), pp
```

#### 35. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L852-L863` → after: `L346-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L346-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L346-L354) · [Before (L852-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L852-L863)

```diff
-     function EE(xx) {
-       return 0 === xx.index(2) ? null : function(xx) {
-         return {
-           Bv: xx.double(),
-           icon: xx.str(),
-           label: ix(xx),
-           ov: xx.bool(),
-           scale: Cx(xx),
-           rotation: Cx(xx),
-           fv: xE(xx)
-         }
-       }(xx)
+     function jp() {
+       const pp = (0, Zp.useContext)(bp),
+         {
+           gameState: op
+         } = (0, ap.m)(["gameState"]),
+         {
+           hasRecord: gp
+         } = Bp();
+       return null !== pp && void 0 !== pp ? pp : "inGame" === op && gp
```

#### 36. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L866-L881` → after: `L376-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L376-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L376-L387) · [Before (L866-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L866-L881)

```diff
-     function HE(xx) {
-       return 0 === xx.index(2) ? null : function(xx) {
-         return {
-           xv: Cx(xx),
-           Tv: xx.double(),
-           pv: xx.double(),
-           hv: xx.double(),
-           gravity: xx.double(),
-           Pv: xx.double(),
-           Zv: xx.double(),
-           jv: xx.double(),
-           Kv: xx.bool(),
-           description: ix(xx),
-           icon: gx(xx)
-         }
-       }(xx)
+     function lp(pp, op) {
+       const gp = pp - op;
+       return gp <= 0 ? null : gp >= Ip ? {
+         unit: "days",
+         count: Math.floor(gp / Ip)
+       } : gp >= Bp ? {
+         unit: "hours",
+         count: Math.floor(gp / Bp)
+       } : {
+         unit: "minutes",
+         count: Math.max(1, Math.floor(gp / ap))
+       }
```

#### 37. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L885-L894` → after: `L391-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L391-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L391-L394) · [Before (L885-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L885-L894)

```diff
-       return 0 === xx.index(2) ? null : function(xx) {
-         return {
-           speed: xx.double(),
-           Sv: xx.double(),
-           label: ix(xx),
-           icon: gx(xx),
-           scale: Cx(xx),
-           rotation: Cx(xx)
-         }
-       }(xx)
+       let {
+         retiresAt: op
+       } = pp;
+       return void 0 === op ? null : Date.parse(op)
```

#### 38. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L898` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L398) · [Before (L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L898)

```diff
-       return 0 === xx.index(2) ? null : xx.long()
+       return pp.hidesCountdown ? null : bp(pp)
```

#### 39. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L901-L911` → after: `L401-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L401-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L401-L402) · [Before (L901-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L901-L911)

```diff
-     function vE(xx) {
-       return 0 === xx.index(2) ? null : function(xx) {
-         return {
-           Gv: xx.long(),
-           uv: xx.double(),
-           av: xx.double(),
-           Rv: rE(xx),
-           label: ix(xx),
-           icon: gx(xx)
-         }
-       }(xx)
+     function qp(pp, op) {
+       return (0, Tp.mb)(pp, op) ? null : jp(pp)
```

#### 40. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L914-L921` → after: `L405-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L405-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L405-L409) · [Before (L914-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L914-L921)

```diff
-     function BE(xx) {
-       return {
-         type: Nx(xx),
-         progressBar: sx(xx),
-         timedClick: EE(xx),
-         gravityBar: HE(xx),
-         precisionBar: KE(xx),
-         rhythmClick: vE(xx)
+     function Cp(pp, op) {
+       let gp = null;
+       for (const Zp of pp.tiers) {
+         const pp = null === Zp.unlockedAt ? qp(Zp.definition, op) : null;
+         null !== pp && (null === gp || pp < gp) && (gp = pp)
```

#### 41. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L923-L937` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L411) · [Before (L923-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L923-L937)

```diff
-     }
-     const oE = ["playerGone", "rateLimited"];
- 
-     function fE(xx) {
-       return 0 === xx.index(2) ? null : function(xx) {
-         return oE[xx.index(2)]
-       }(xx)
-     }
- 
-     function cE(xx) {
-       return xx.float()
-     }
- 
-     function TE(xx) {
-       return xx.np(cE)
+       return gp
```

#### 42. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L941` → after: `L415-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L415-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L415-L419) · [Before (L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L941)

```diff
-       return 0 === xx.index(2) ? null : TE(xx)
+       const op = Object.values(pp.achievements).map((pp => {
+         var op;
+         return null !== (op = jp(pp)) && void 0 !== op ? op : Number.NaN
+       }));
+       return op.length > 0 && !Number.isNaN(op[0]) && op.every((pp => pp === op[0])) ? op[0] : null
```

#### 43. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L945` → after: `L423-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L423-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L423-L425) · [Before (L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L945)

```diff
-       return 0 === xx.index(2) ? null : ix(xx)
+       if (void 0 === pp.retiresAt) return null;
+       const op = void 0 === pp.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(pp.addedAt);
+       return Math.max(op, Date.parse(pp.retiresAt) - Ip)
```

#### 44. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L948-L949` → after: `L428-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L428-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L428-L440) · [Before (L948-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L948-L949)

```diff
-     function PE(xx) {
-       return xx.long()
+     function rp(pp, op, gp, Zp) {
+       let {
+         definition: zp,
+         unlockedAt: Dp
+       } = gp;
+       const ap = null === Dp ? qp(zp, Zp) : null,
+         Bp = null === ap ? null : lp(ap, Zp);
+       if (null !== Bp) return (0, Op.p)(pp, op, Bp);
+       if (!(0, Tp.mb)(zp, Zp)) return null;
+       const Ip = Up(zp);
+       return null === Ip ? pp("achievements:limitedTime") : pp("achievements:limitedTimeOn", {
+         date: (0, Op.g)(op, Ip)
+       })
```

#### 45. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L952-L955` → after: `L443-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L443-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L443-L449) · [Before (L952-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L952-L955)

```diff
-     function ZE(xx) {
-       return 0 === xx.index(2) ? null : function(xx) {
-         return xx.np(PE)
-       }(xx)
+     function dp(pp, op, gp) {
+       const Zp = Object.keys(op.achievements).filter((pp => (0, Tp.mb)(op.achievements[pp], gp))).map((gp => (0, Dp.n)(pp, op, gp))).filter((pp => null !== pp.unlockedAt)),
+         Op = Object.keys(op.counters).map((pp => ({
+           counter: pp,
+           ids: (0, Tp.P)(op, pp)
+         })));
+       return (0, zp.d)(Zp, Op)
```

#### 46. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L958-L962` → after: `L452-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L452-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L452-L474) · [Before (L958-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L958-L962)

```diff
-     function jE(xx) {
-       return 0 === xx.index(2) ? null : function(xx) {
-         return {
-           SH: xx.str(),
-           dH: xx.long()
+     function Vp(pp, op) {
+       const gp = [],
+         Zp = [];
+       for (const Tp of pp.shown.sets) {
+         const Op = dp(pp, Tp, op);
+         0 !== Op.length && ((0, zp.x)(Tp, op) ? gp.push(...Op) : Zp.push({
+           set: Tp,
+           badges: Op
+         }))
+       }
+       return gp.length > 0 ? [{
+         set: null,
+         badges: gp
+       }, ...Zp] : Zp
+     }
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L964-L969` → after: `L476-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L476-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L476-L484) · [Before (L964-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L964-L969)

```diff
-       }(xx)
-     }
- 
-     function YE(xx) {
-       const Ex = xx.index(3);
-       return 0 === Ex ? null : 1 === Ex ? xx.str() : qx(xx)
+       return (0, Zp.useEffect)((() => {
+         if (zp === Number.POSITIVE_INFINITY) return;
+         const pp = setTimeout((() => {
+           gp(Date.now())
+         }), Math.min(ap, zp - op));
+         return () => {
+           clearTimeout(pp)
+         }
+       }), [op, zp]), op
```

#### 48. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L973-L976` → after: `L510-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L510-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L510-L519) · [Before (L973-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L973-L976)

```diff
-       return {
-         QH: xx.str(),
-         nH: xx.str(),
-         wH: xx.str()
+       let op = Ip.get(pp);
+       if (!op) {
+         op = new Map;
+         for (const gp of (0, Tp.db)(pp)) gp.ids.forEach(((pp, Zp) => {
+           op.set(pp, {
+             index: Zp + 1,
+             count: gp.ids.length
+           })
+         }));
+         Ip.set(pp, op)
```

#### 49. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L980` → after: `L524-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L524-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L524-L540) · [Before (L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L980)

```diff
-     function dE(xx) {
+     function bp(pp, op) {
+       var gp;
+       const Zp = null === (gp = op.progress) || void 0 === gp ? void 0 : gp.counter;
+       return pp.scope === Tp.kb && void 0 !== Zp && Tp.E.includes(Zp)
+     }
+ 
+     function jp(pp, op, gp) {
+       var Dp, ap, Bp, Ip;
+       const jp = op.achievements[gp],
+         qp = (0, zp.h)(op.scope, gp),
+         Cp = Object.hasOwn(pp.unlocks, qp) ? pp.unlocks[qp] : null,
+         ip = null !== Cp && !Object.hasOwn(pp.claims, qp),
+         Up = null !== (Dp = null === (ap = jp.progress) || void 0 === ap ? void 0 : ap.target) && void 0 !== Dp ? Dp : 0,
+         rp = jp.progress && (0, zp.h)(op.scope, jp.progress.counter),
+         dp = rp && Object.hasOwn(pp.counters, rp) ? pp.counters[rp] : 0,
+         Vp = void 0 !== pp.otherPlayer,
+ ... (1 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L982-L993` → after: `L542-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L542-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L542-L570) · [Before (L982-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L982-L993)

```diff
-         KH: xx.str(),
-         rH: gx(xx),
-         vH: gx(xx),
-         BH: ex(xx)
-       }
-     }
- 
-     function GE(xx) {
-       return xx.np(dE)
-     }
- 
-     function uE(xx) {
+         key: qp,
+         scope: op.scope,
+         id: gp,
+         definition: jp,
+         difficulty: (0, Tp.M)(jp),
+         xp: (0, Tp.fb)(jp),
+         unlockedAt: Cp,
+         undated: Vp && null !== Cp,
+         toClaim: ip,
+         claimableHere: ip && Op.f.isClaimableIn(qp, pp.rewardScopes),
+         reward: Op.f.getReward(qp),
+         progress: vp ? {
+           value: Math.min(dp, Up),
+           target: Up
+         } : null,
+         tier: null !== (Bp = lp(op).get(gp)) && void 0 !== Bp ? Bp : null,
+ ... (13 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L995-L998` → after: `L572-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L572-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L572-L590) · [Before (L995-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L995-L998)

```diff
-         qK: xx.str(),
-         x: xx.long(),
-         y: xx.long(),
-         z: xx.long()
+         hasRecord: !0,
+         releasedScopes: gp,
+         shown: (0, Dp.c)(Op.f, gp).shown,
+         scopes: [],
+         rewardScopes: [],
+         unlocks: Bp,
+         claims: Bp,
+         counters: (0, Zp.i)(),
+         xp: null !== (Tp = pp.achXp) && void 0 !== Tp ? Tp : 0,
+         level: (0, ap.g)(null !== (zp = pp.achXp) && void 0 !== zp ? zp : 0),
+         unclaimed: [],
+         claimable: [],
+         showcase: pp.achShowcase,
+         creatorGames: [],
+         creatorSet: null,
+         companions: (0, Zp.i)(),
+ ... (3 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1002-L1003` → after: `L594-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L594-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L594-L596) · [Before (L1002-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L1002-L1003)

```diff
-     function aE(xx) {
-       return xx.np(uE)
+     function Cp(pp, op) {
+       var gp, Tp, zp;
+       return null !== (gp = (0, Zp.b)(null !== (Tp = null === (zp = pp.otherPlayer) || void 0 === zp ? void 0 : zp.secrets) && void 0 !== Tp ? Tp : {}, op)) && void 0 !== gp ? gp : 0
```

#### 53. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1007-L1011` → after: `L600-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L600-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L600-L602) · [Before (L1007-L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L1007-L1011)

```diff
-       return 0 === xx.index(2) ? null : function(xx) {
-         return {
-           Kr: xx.float(),
-           rr: xx.long(),
-           vr: xx.long()
+       const op = new Map;
+       for (const {
+           definition: Zp
```

#### 54. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1013-L1025` → after: `L604-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L604-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L604-L606) · [Before (L1013-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L1013-L1025)

```diff
-       }(xx)
-     }
- 
-     function tE(xx) {
-       return {
-         blockName: xx.str(),
-         WK: xx.bool(),
-         iK: xx.bool(),
-         zK: xx.bool(),
-         NK: xx.float(),
-         CK: xx.float(),
-         sK: xx.long(),
-         Er: RE(xx)
+         of pp) {
+         var gp;
+         if (Zp.hint) op.set(Zp.hint, (null !== (gp = op.get(Zp.hint)) && void 0 !== gp ? gp : 0) + 1)
```

#### 55. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1029-L1039` → after: `L611-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L611-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L611-L614) · [Before (L1029-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L1029-L1039)

```diff
-     function AE(xx) {
-       return 0 === xx.index(2) ? null : function(xx) {
-         return xx.np(tE)
-       }(xx)
-     }
- 
-     function bE(xx) {
-       return {
-         eK: xx.str(),
-         mK: AE(xx)
-       }
+     function Up(pp, op) {
+       const gp = (0, zp.o)(op),
+         Zp = gp && pp.shown.getAchievementSet(gp.scope);
+       return Zp && Object.hasOwn(Zp.achievements, gp.name) ? jp(pp, Zp, gp.name) : null
```

#### 56. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1042-L1046` → after: `L617-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L617-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L617-L618) · [Before (L1042-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L1042-L1046)

```diff
-     function QE(xx) {
-       return {
-         blockName: xx.str(),
-         frequency: xx.float()
-       }
+     function rp(pp, op) {
+       return (0, Bp.h)(op) || Object.hasOwn(pp.unlocks, op)
```

#### 57. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1049-L1050` → after: `L621-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L621-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L621-L623) · [Before (L1049-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L1049-L1050)

```diff
-     function nE(xx) {
-       return xx.np(QE)
+     function dp(pp, op) {
+       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
+       return Object.keys(op.achievements).map((gp => jp(pp, op, gp))).filter((op => rp(pp, op.key) && (!(0, Tp.mb)(op.definition, gp) || null !== op.unlockedAt)))
```

#### 58. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1053-L1058` → after: `L626-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L626-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L626-L637) · [Before (L1053-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L1053-L1058)

```diff
-     function wE(xx) {
-       return {
-         Tr: xx.str(),
-         pr: xx.str(),
-         frequency: xx.float(),
-         hr: nE(xx)
+     function Vp(pp, op) {
+       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
+         Zp = 0,
+         Op = 0,
+         Dp = 0;
+       const ap = [];
+       for (const Bp of (0, Tp.ib)(op, gp)) {
+         const gp = (0, zp.h)(op.scope, Bp);
+         if (!rp(pp, gp)) continue;
+         ap.push(Bp);
+         const Ip = (0, Tp.fb)(op.achievements[Bp]);
+         Dp += Ip, Object.hasOwn(pp.unlocks, gp) && (Zp++, Op += Object.hasOwn(pp.claims, gp) ? Ip : 0)
```

#### 59. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1060-L1073` → after: `L639-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L639-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L639-L650) · [Before (L1060-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L1060-L1073)

```diff
-     }
- 
-     function DE(xx) {
-       return xx.np(wE)
-     }
- 
-     function FE(xx) {
-       return {
-         blockName: xx.str(),
-         radius: xx.long(),
-         Yr: xx.long(),
-         lK: xx.long(),
-         yK: xx.long(),
-         Sr: xx.float()
+       return Zp = Math.min(ap.length, Zp + Cp(pp, op.scope)), {
+         scope: op.scope,
+         unlocked: Zp,
+         total: ap.length,
+         toClaim: pp.unclaimed.filter((pp => {
+           const gp = (0, zp.o)(pp);
+           return (null === gp || void 0 === gp ? void 0 : gp.scope) === op.scope && ap.includes(gp.name)
+         })).length,
+         earnedXp: Op,
+         totalXp: Dp,
+         fraction: 0 === ap.length ? 0 : Zp / ap.length,
+         mastered: ap.length > 0 && Zp === ap.length
```

#### 60. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1078` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L655) · [Before (L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L1078)

```diff
-       return xx.np(FE)
+       return null === pp.progress ? 0 : pp.progress.value / pp.progress.target
```

#### 61. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1082-L1090` → after: `L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L659) · [Before (L1082-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L1082-L1090)

```diff
-       return {
-         lK: xx.long(),
-         yK: xx.long(),
-         UK: xx.long(),
-         kK: xx.bool(),
-         MK: bE(xx),
-         Br: DE(xx),
-         Zr: XE(xx)
-       }
+       return null === pp.unlockedAt && !pp.hidden && !(0, Tp.mb)(pp.definition) && null !== pp.progress && pp.progress.value > 0
```

#### 62. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1093-L1094` → after: `L662-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L662-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L662-L663) · [Before (L1093-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L1093-L1094)

```diff
-     function gE(xx) {
-       return xx.np(qE)
+     function Rp(pp, op) {
+       return vp(op) - vp(pp) || pp.xp - op.xp
```

#### 63. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1098-L1103` → after: `L674-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L674-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L674-L678) · [Before (L1098-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L1098-L1103)

```diff
-       return 0 === xx.index(2) ? null : function(xx) {
-         return {
-           name: xx.str(),
-           ar: gx(xx)
-         }
-       }(xx)
+       let op = pp,
+         gp = "";
+       for (const [Zp, Tp] of Fp)
+         for (; op >= Zp;) gp += Tp, op -= Zp;
+       return gp
```

#### 64. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1107-L1112` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L692) · [Before (L1107-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L1107-L1112)

```diff
-       return 0 === xx.index(2) ? null : function(xx) {
-         return {
-           terrain: VE(xx),
-           Rr: XE(xx)
-         }
-       }(xx)
+       return "object" === typeof pp && null !== pp && !Array.isArray(pp)
```

#### 65. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1116-L1121` → after: `L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L696) · [Before (L1116-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L1116-L1121)

```diff
-       return 0 === xx.index(2) ? null : function(xx) {
-         return {
-           layers: gE(xx),
-           dr: IE(xx)
-         }
-       }(xx)
+       return Op(pp) && zp.includes(pp.achKind) ? pp : (console.warn("Ignored a malformed achievements message"), null)
```

#### 66. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1123` → after: `L698-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/314.js#L698-L699) · [Before (L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/314.js#L1123)

```diff
-   }
+   },
+   43406: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/315.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/315.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b)

#### 1. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L4-L9` → after: `L4-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L4-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/315.js#L4-L488) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/315.js#L4-L9)

```diff
-   42286: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => rx,
-       f: () => vx
-     });
-     let Kx = Number.NEGATIVE_INFINITY;
+   41894: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Bp
+     });
+     var Zp = gp(6937);
+     const Tp = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
+ 
+     function zp(pp) {
+       return new Promise(((op, gp) => {
+         pp.onsuccess = () => {
+           op(pp.result)
+         }, pp.onerror = () => {
+           gp(pp.error)
+         }
+       }))
+     }
+ ... (469 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L12-L35` → after: `L491-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L491-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/315.js#L491-L615) · [Before (L12-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/315.js#L12-L35)

```diff
-       Kx = performance.now()
-     }
- 
-     function vx(xx, Ex) {
-       return Ex - Kx <= xx
-     }
-   },
-   42256: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => Kx
-     });
-     const Kx = {
-       stop: () => Kx,
-       fade: () => Kx,
-       rate: () => Kx,
-       getVolume: () => 0,
- ... (8 more removed lines; see GitHub link above)
+       return Tp()('(()=>{var pp={14:(pp,op,gp)=>{function Zp(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function Tp(pp){return pp instanceof Uint8Array&&(!Zp()||!Buffer.isBuffer(pp))}function zp(pp){return pp  … [truncated]
+     }
+     class Op {
+       constructor() {
+         let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
+         this.quietMs = pp, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
+       }
+       pack(pp) {
+         return new Promise(((op, gp) => {
+           var Zp;
+           const Tp = null !== (Zp = this.worker) && void 0 !== Zp ? Zp : this.start();
+           if (null === Tp) return void gp(this.failure);
+           const zp = this.nextId++;
+           this.waiting.set(zp, {
+             resolve: op,
+             reject: gp
+ ... (109 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L39-L48` → after: `L619-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L619-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/315.js#L619-L682) · [Before (L39-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/315.js#L39-L48)

```diff
-       j: () => fx
-     });
-     var Kx = Hx(7158),
-       rx = Hx(3998),
-       vx = Hx(7166);
-     let Bx = !1,
-       ox = !1;
- 
-     function fx(xx) {
-       Bx = !0;
+       g: () => zp
+     });
+     var Zp = gp(2225);
+     const Tp = 32768;
+ 
+     function zp(pp) {
+       return (new TextEncoder).encode(pp).byteLength
+     }
+     const Op = new class {
+       constructor() {
+         this.inFlightBytes = 0, this.inFlightLabels = new Map
+       }
+       async fetch(pp, op, gp, Tp, zp) {
+         if (this.inFlightBytes + gp > 49152) return await fetch(pp, op);
+         this.inFlightBytes += gp, this.countLabel(Tp, 1), null === zp || void 0 === zp || zp(!0);
+         const Op = () => {
+ ... (48 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L50-L54` → after: `L684-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L684-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/315.js#L684-L710) · [Before (L50-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/315.js#L50-L54)

```diff
-         xx()
-       } finally {
-         Bx = !1
-       }
-     }
+         const op = await Zp.f.fetch(pp, {
+           method: "POST",
+           headers: {
+             "Content-Type": "text/plain"
+           },
+           body: gp,
+           signal: (0, Tp.u)(zp)
+         }, (0, Zp.g)(gp));
+         return await async function(pp) {
+           if (!pp.ok) return 413 === pp.status ? "refused" : "retryLater";
+           const op = await pp.json();
+           return "rejected" in op ? (console.warn(`Session replay manifest refused: ${op.reason}`), op.retryable ? "retryLater" : "refused") : "uploaded"
+         }(op)
+       } catch (Op) {
+         return console.warn("Session replay manifest upload failed.", Op), "retryLater"
+       }
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L57-L86` → after: `L713-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L713-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/315.js#L713-L787) · [Before (L57-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/315.js#L57-L86)

```diff
-       if (Bx) return !1;
-       switch (xx) {
-         case Kx.L.MouseDown:
-         case Kx.L.MouseUp:
-         case Kx.L.TouchStart:
-         case Kx.L.TouchEnd:
-         case Kx.L.TouchCancel:
-         case Kx.L.TouchButton:
-           return !0;
-         case Kx.L.KeyDown:
-         case Kx.L.KeyUp:
-           return 0 === (Ex & rx.f.Repeat) && !(0, vx.e)(document.activeElement);
-         default:
-           return !1
-       }
-     }
- ... (14 more removed lines; see GitHub link above)
+       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Tp;
+       const {
+         domSegments: Dp,
+         ...ap
+       } = pp.manifest, Bp = () => ({
+         ...pp,
+         manifest: {
+           ...ap,
+           videoSegments: [],
+           telemetrySegments: [],
+           games: []
+         },
+         creatorGrants: []
+       }), Ip = (0, Zp.g)(JSON.stringify(Bp())), lp = [];
+       let bp = {
+           request: Bp(),
+ ... (59 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L90-L124` → after: `L804-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L804-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/315.js#L804-L821) · [Before (L90-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/315.js#L90-L124)

```diff
-       g: () => rx
-     });
-     let Kx = null;
- 
-     function rx(xx) {
-       Kx = xx
-     }
- 
-     function vx(xx) {
-       Kx === xx && (Kx = null)
-     }
- 
-     function Bx() {
-       var xx;
-       null === (xx = Kx) || void 0 === xx || xx()
-     }
- ... (19 more removed lines; see GitHub link above)
+       f: () => ap,
+       i: () => Tp,
+       k: () => zp,
+       m: () => Zp,
+       p: () => Op
+     });
+     const Zp = "/index/replay/segment-upload-url",
+       Tp = "/index/replay/manifest";
+     const zp = 65536;
+ 
+     function Op(pp) {
+       return {
+         count: Math.ceil(pp.segmentDurationMs / pp.partDurationMs) + 1,
+         maxBytes: Math.ceil(1.5 * pp.bitrate / 8 * (pp.partDurationMs / 1e3)) + 32768
+       }
+     }
+ ... (2 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/316.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/316.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064)

#### 1. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/316.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/316.js#L4)

```diff
-   42407: (xx, Ex, Hx) => {
+   41910: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L6-L8` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/316.js#L6-L7) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/316.js#L6-L8)

```diff
-       d: () => hx,
-       f: () => fx,
-       g: () => Tx
+       c: () => rB,
+       e: () => xj
```

#### 3. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L10-L37` → after: `L9-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L9-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/316.js#L9-L157) · [Before (L10-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/316.js#L10-L37)

```diff
-     var Kx = Hx(2440),
-       rx = Hx(1518),
-       vx = Hx(42100),
-       Bx = Hx(42103),
-       ox = Hx(42115);
-     const fx = new class {
-       constructor() {
-         this.members = new Map
-       }
-       apply(xx) {
-         const Ex = {
-           added: [],
-           removed: [],
-           settingChanges: []
-         };
-         for (const Kx of xx.HH) {
- ... (12 more removed lines; see GitHub link above)
+     const Zp = "0.9.4",
+       Tp = {
+         DEBUG: !1,
+         LIB_VERSION: "1.438.7",
+         LIB_NAME: "web",
+         JS_SDK_VERSION: Zp
+       };
+     var zp = Tp;
+     const Op = "$early_access_features",
+       Dp = "$active_feature_flags",
+       ap = "$feature_flag_details",
+       Bp = "$feature_flag_errors",
+       Ip = "$feature_flag_evaluated_at",
+       lp = "$feature_flag_request_id",
+       bp = "$minimal_flag_called_events",
+       jp = "$enabled_feature_flags",
+ ... (133 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L40-L46` → after: `L161-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L161-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/316.js#L161-L175) · [Before (L40-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/316.js#L40-L46)

```diff
-         for (const Kx of xx.oH) {
-           const xx = this.members.get(Kx);
-           var Hx;
-           if (xx) this.members.delete(Kx), Ex.removed.push({
-             playerId: Kx,
-             name: null !== (Hx = xx.name) && void 0 !== Hx ? Hx : void 0
-           })
+       }))) && void 0 !== op ? op : "null"
+     }
+     const dg = Object.prototype,
+       Vg = dg.hasOwnProperty,
+       vg = dg.toString,
+       Sg = Array.isArray || function(pp) {
+         return "[object Array]" === vg.call(pp)
+       },
+       Rg = pp => "function" == typeof pp,
+       Fg = pp => pp === Object(pp) && !Sg(pp),
+       Ag = pp => {
+         if (Fg(pp)) {
+           for (const op in pp)
+             if (Vg.call(pp, op)) return !1;
+           return !0
```

#### 5. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L48` → after: `L177-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L177-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/316.js#L177-L207) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/316.js#L48)

```diff
-         return Ex
+         return !1
+       },
+       yg = pp => void 0 === pp,
+       sg = pp => "[object String]" == vg.call(pp),
+       Jg = pp => sg(pp) && 0 === pp.trim().length,
+       Lg = pp => null === pp,
+       kg = pp => yg(pp) || Lg(pp),
+       Mg = pp => "[object Number]" == vg.call(pp) && pp == pp,
+       ng = pp => Mg(pp) && pp > 0,
+       Xg = pp => "[object Boolean]" === vg.call(pp),
+       mg = pp => Cg(jg, pp),
+       Wg = pp => Cg(qg, pp);
+ 
+     function cg(pp) {
+       return null === pp || "object" != typeof pp
+     }
+ ... (15 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L50-L51` → after: `L209-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L209-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/316.js#L209-L219) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/316.js#L50-L51)

```diff
-       has(xx) {
-         return this.members.has(xx)
+     }
+ 
+     function Pg(pp) {
+       return "u" > typeof Event && Hg(pp, Event)
+     }
+ 
+     function Hg(pp, op) {
+       try {
+         return pp instanceof op
+       } catch (pp) {
+         return !1
```

#### 7. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L53-L54` → after: `L221-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L221-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/316.js#L221-L231) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/316.js#L53-L54)

```diff
-       ids() {
-         return [...this.members.keys()]
+     }
+     const ug = [!0, "true", 1, "1", "yes"],
+       Yg = pp => Cg(ug, pp),
+       xg = [!1, "false", 0, "0", "no"];
+ 
+     function Qg(pp, op, gp, Zp, Tp, zp, Op) {
+       try {
+         var Dp = pp[zp](Op),
+           ap = Dp.value
+       } catch (pp) {
+         return void gp(pp)
```

#### 8. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L56-L58` → after: `L233-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L233-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/316.js#L233-L283) · [Before (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/316.js#L56-L58)

```diff
-       getName(xx) {
-         var Ex, Hx;
-         return null !== (Ex = null === (Hx = this.members.get(xx)) || void 0 === Hx ? void 0 : Hx.name) && void 0 !== Ex ? Ex : void 0
+       Dp.done ? op(ap) : Promise.resolve(ap).then(Zp, Tp)
+     }
+ 
+     function Eg(pp) {
+       return function() {
+         var op = this,
+           gp = arguments;
+         return new Promise((function(Zp, Tp) {
+           var zp = pp.apply(op, gp);
+ 
+           function Op(pp) {
+             Qg(zp, Zp, Tp, Op, Dp, "next", pp)
+           }
+ 
+           function Dp(pp) {
+             Qg(zp, Zp, Tp, Op, Dp, "throw", pp)
+ ... (35 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L60` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/316.js#L285) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/316.js#L60)

```diff
-       getSettings(xx) {
+       consumeRateLimit(pp) {
```

#### 10. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L62` → after: `L287-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L287-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/316.js#L287-L293) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/316.js#L62)

```diff
-         return null === (Ex = this.members.get(xx)) || void 0 === Ex ? void 0 : Ex.settings
+         const gp = Date.now(),
+           Zp = String(pp);
+         let Tp = this._buckets[Zp];
+         return Tp ? this._applyRefill(Tp, gp) : (Tp = {
+           tokens: this._bucketSize,
+           lastAccess: gp
+         }, this._buckets[Zp] = Tp), 0 === Tp.tokens || (Tp.tokens--, 0 === Tp.tokens && (null === (op = this._onBucketRateLimited) || void 0 === op || op.call(this, pp)), 0 === Tp.tokens)
```

#### 11. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L64` → after: `L295-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L295-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/316.js#L295-L447) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/316.js#L64)

```diff
-       getSetting(xx, Ex) {
+       stop() {
+         this._buckets = {}
+       }
+     };
+     const Ng = "Mobile",
+       pZ = "Android",
+       oZ = "Tablet",
+       gZ = "Android Tablet",
+       ZZ = "iPad",
+       TZ = "Apple Watch",
+       zZ = "Safari",
+       OZ = "BlackBerry",
+       DZ = "Samsung Internet",
+       aZ = "Chrome",
+       BZ = "Chrome iOS",
+       IZ = "Internet Explorer",
+ ... (137 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L66` → after: `L449-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L449-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/316.js#L449-L484) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/316.js#L66)

```diff
-         return null === (Hx = this.members.get(xx)) || void 0 === Hx ? void 0 : Hx.settings[Ex]
+         const Zp = pT(pp);
+         return Zp === ZZ || Zp === gZ || "Kobo" === Zp || "Kindle Fire" === Zp || Zp === yZ ? oZ : Zp === iZ || Zp === rZ || Zp === UZ || Zp === FZ ? "Console" : Zp === TZ ? "Wearable" : Zp ? Ng : "Android" === (null == op ? void 0 : op.userAgentDataPlatform) && (null !== (gp = n … [truncated]
+         var Tp, zp, Op
+       },
+       gT = /\bFBAV\/(\d+(?:\.\d+)*)/i,
+       ZT = [
+         [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
+         [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
+         [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", gT],
+         [/\bFBAN\/EMA\b/i, "Facebook Lite", gT],
+         [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", gT],
+         [/\bLinkedInApp(?:\]?\/(\d+(?:\.\d+)*))?\b/i, "LinkedIn"],
+         [/\bTwitter(?:Android| for (?:iPhone|iPad|Android))(?:\/(\d+(?:\.\d+)*))?\b/i, "Twitter"],
+         [/\b(?:musical_ly|trill)(?:[_/](\d+\.\d+(?:\.\d+)*))?(?=\b|_)/i, "TikTok", /\bapp_version\/(\d+(?:\.\d+)*)/i],
+         [/\b(?:MicroMessenger|WeChat)\/(\d+(?:\.\d+)*)?/i, "WeChat"],
+         [/\bLine\/(\d+(?:\.\d+)*)?/i, "Line"],
+ ... (20 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L68-L69` → after: `L486-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L486-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/316.js#L486-L539) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/316.js#L68-L69)

```diff
-       clear() {
-         this.members.clear()
+       return op
+     }
+ 
+     function DT(pp, op) {
+       if (!op) return pp;
+       let gp = [];
+       try {
+         gp = Object.keys(op)
+       } catch (pp) {
+         gp = []
+       }
+       for (const Zp of gp) {
+         let gp;
+         try {
+           gp = op[Zp]
+         } catch (pp) {
+ ... (38 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L72` → after: `L542-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L542-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/316.js#L542-L560) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/316.js#L72)

```diff
-     let cx = {};
+     const IT = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
+ 
+     function lT(pp, op) {
+       return "string" == typeof(gp = pp) && IT.test(gp) ? pp : op();
+       var gp
+     }
+ 
+     function bT(pp, op) {
+       const gp = new Error(op);
+       try {
+         Object.defineProperty(gp, "name", {
+           value: pp,
+           writable: !0,
+           enumerable: !0,
+           configurable: !0
+         })
+ ... (3 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L75` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/316.js#L563) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/316.js#L75)

```diff
-       return cx[xx]
+       return pp ? pp.split("#")[0] : pp
```

#### 16. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L80` → after: `L567-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L567-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/316.js#L567-L599) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/316.js#L80)

```diff
-       return px.add(xx)
+       try {
+         return pp()
+       } catch (pp) {
+         return
+       }
+     }
+ 
+     function CT(pp, op) {
+       const gp = setTimeout(pp, op);
+       return null != gp && gp.unref && (null == gp || gp.unref()), gp
+     }
+ 
+     function iT(pp, op, gp) {
+       return UT.apply(this, arguments)
+     }
+ 
+ ... (17 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L84-L131` → after: `L603-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L603-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/316.js#L603-L734) · [Before (L84-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/316.js#L84-L131)

```diff
-       px.callEach(xx, "a roster listener")
-     }(0, ox.g)(vx._, (xx => {
-       const Ex = (0, Bx.f)(vx._, xx);
-       if (void 0 === Ex) return;
-       const Hx = Ex.HH.some((xx => {
-           let {
-             KH: Ex,
-             rH: Hx
-           } = xx;
-           return null !== Hx && fx.has(Ex) && fx.getName(Ex) !== Hx
-         })),
-         {
-           added: rx,
-           removed: ox,
-           settingChanges: cx
-         } = fx.apply(Ex),
- ... (32 more removed lines; see GitHub link above)
+       return rT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
+         return typeof pp
+       } : function(pp) {
+         return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
+       }, rT(pp)
+     }
+ 
+     function dT(pp, op, gp) {
+       return (op = function(pp) {
+         var op = function(pp) {
+           if ("object" != rT(pp) || !pp) return pp;
+           var op = pp[Symbol.toPrimitive];
+           if (void 0 !== op) {
+             var gp = op.call(pp, "string");
+             if ("object" != rT(gp)) return gp;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+ ... (116 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L134-L177` → after: `L737-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L737-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/316.js#L737-L738) · [Before (L134-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/316.js#L134-L177)

```diff
-     })), (0, ox.d)((() => {
-       fx.clear(), cx = {}, Kx.c.clear(), Px({
-         kind: "reset",
-         resume: !1
-       })
-     })), (0, ox.f)((() => {
-       fx.clear(), Px({
-         kind: "reset",
-         resume: !0
-       })
-     }))
-   },
-   54415: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       packetTapSource: () => hx
-     });
- ... (28 more removed lines; see GitHub link above)
+       applyChunkIds(pp, op) {
+         return pp.map((pp => (pp.filename && op && (pp.chunk_id = op[pp.filename]), pp)))
```

#### 19. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L179-L227` → after: `L740-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L740-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/316.js#L740-L805) · [Before (L179-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/316.js#L179-L227)

```diff
-       const Px = Bx ? 0 : 1;
-       return {
-         gameState: fx.d.get("gameState"),
-         playerChunkReady: Bx,
-         pendingChunks: Px,
-         pendingByQueue: {
-           playerChunk: Px
-         },
-         sceneReady: Tx,
-         notReady: Hx,
-         playerPosition: Kx,
-         playerSpeed: vx
-       }
-     }
-     const px = [
-       [0, 0, 0],
- ... (33 more removed lines; see GitHub link above)
+       applyCoercers(pp, op) {
+         for (const gp of this.coercers)
+           if (gp.match(pp)) return gp.coerce(pp, op);
+         return this.coerceFallback(op)
+       }
+       applyModifiers(pp) {
+         var op = this;
+         return Eg((function*() {
+           let gp = pp;
+           for (const pp of op.modifiers) gp = yield pp(gp);
+           return gp
+         }))()
+       }
+       convertToExceptionList(pp, op) {
+         const gp = [],
+           Zp = (pp, Tp, zp) => {
+ ... (50 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L230-L238` → after: `L808-L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L808-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/316.js#L808-L1008) · [Before (L230-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/316.js#L230-L238)

```diff
-         },
-         ticksRun: () => {
-           var Ex, Hx;
-           return null !== (Ex = null === (Hx = xx.header()) || void 0 === Hx ? void 0 : Hx.tickIndex) && void 0 !== Ex ? Ex : null
-         },
-         pose: () => {
-           const xx = Ex();
-           if (null === xx || void 0 === xx || !xx.api.readPosition(xx.api.localId, Hx)) return null;
-           const Kx = xx.api.apiView;
+         } catch (pp) {}
+       }
+       buildCoercingContext(pp, op) {
+         var gp = this;
+         let Zp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           Tp = 0,
+           zp = 0,
+           Op = !1;
+         const Dp = new Set,
+           ap = [],
+           Bp = {},
+           Ip = function(pp, op) {
+             let Zp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+             const Ip = lp(op, Zp),
+               bp = Ip.apply;
+             if (Ip.apply = op => {
+ ... (185 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L240-L242` → after: `L1010-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L1010-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/316.js#L1010-L1014) · [Before (L240-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/316.js#L240-L242)

```diff
-             p: [Hx[0], Hx[1], Hx[2]],
-             h: rx.y.heading(Kx, 0),
-             pi: rx.y.pitch(Kx, 0)
+             type: this.getType(pp),
+             value: this.getValue(pp),
+             stack: gp ? pp.stack : void 0,
+             cause: pp.cause ? op.next(pp.cause) : void 0,
+             synthetic: !1
```

#### 22. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L244-L255` → after: `L1016-L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L1016-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/316.js#L1016-L1035) · [Before (L244-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/316.js#L244-L255)

```diff
-         },
-         eye: () => {
-           const xx = Ex();
-           if (!xx) return null;
-           const Hx = xx.api.apiView;
-           return [rx.y.FEx(Hx, 0, 0), rx.y.FEx(Hx, 0, 1), rx.y.FEx(Hx, 0, 2)]
-         },
-         look: xx => {
-           const Hx = Ex();
-           return !!Hx && (Hx.clientApi.turnCamera([xx[0], xx[1], xx[2]], 0), !0)
-         },
-         move: xx => {
+         }
+         getType(pp) {
+           return this.isDOMError(pp) ? "DOMError" : "DOMException"
+         }
+         getValue(pp) {
+           const op = pp.name || (this.isDOMError(pp) ? "DOMError" : "DOMException");
+           return pp.message ? `${op}: ${pp.message}` : op
+         }
+         isDOMException(pp) {
+           return Gg(pp, "DOMException")
+         }
+         isDOMError(pp) {
+           return Gg(pp, "DOMError")
+         }
+       },
+       KT = class {
+ ... (4 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L257-L265` → after: `L1037-L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L1037-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/316.js#L1037-L1070) · [Before (L257-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/316.js#L257-L265)

```diff
-           const Kx = Ex();
-           return null !== (Hx = null === Kx || void 0 === Kx ? void 0 : Kx.padMove(xx.x, xx.y, xx.speed, xx.headingOffset, xx.padBits, 0)) && void 0 !== Hx && Hx
-         },
-         blockAt: (xx, Hx, Kx) => {
-           const rx = Ex();
-           return rx ? rx.chunks.fT(xx, Hx, Kx) : null
-         },
-         roomPlayers: () => Bx.f.ids().length,
-         otherPlayerNames: () => {
+           const Zp = this.getStack(pp),
+             Tp = void 0 === Zp ? null === (gp = op.syntheticException) || void 0 === gp ? void 0 : gp.stack : void 0,
+             zp = !!Tp;
+           return {
+             type: this.getType(pp),
+             value: this.getMessage(pp, op),
+             stack: null != Zp ? Zp : Tp,
+             cause: pp.cause ? op.next(pp.cause) : void 0,
+             synthetic: zp
+           }
+         }
+         getType(pp) {
+           return pp.name || pp.constructor.name
+         }
+         getMessage(pp, op) {
+           const gp = pp.message;
+ ... (18 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L267-L273` → after: `L1072-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L1072-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/316.js#L1072-L1109) · [Before (L267-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/316.js#L267-L273)

```diff
-           const Hx = null === (xx = Ex()) || void 0 === xx ? void 0 : xx.api.localId;
-           return Bx.f.ids().filter((xx => +xx !== Hx)).map((xx => Bx.f.getName(xx))).filter((xx => !!xx))
-         },
-         clientOption: xx => Kx.d.values[xx],
-         onTicks: xx => (0, vx.C)((Ex => {
-           Ex > 0 && xx()
-         }))
+           if (null != pp.error) return op.apply(pp.error);
+           const Zp = op.apply(pp.message);
+           return vT(vT({}, Zp), {}, {
+             stack: null !== (gp = this._buildLocationStack(pp)) && void 0 !== gp ? gp : Zp.stack,
+             synthetic: !0
+           })
+         }
+         _hasUsableMessage(pp) {
+           return sg(pp.message) && pp.message.length > 0
+         }
+         _buildLocationStack(pp) {
+           var op, gp;
+           const Zp = pp,
+             Tp = null !== (op = Zp.lineno) && void 0 !== op ? op : 0,
+             zp = null !== (gp = Zp.colno) && void 0 !== gp ? gp : 0;
+           if (sg(Zp.filename) && 0 !== Zp.filename.length && 0 !== Tp) return `Error\n    at ${Zp.filename}:${Tp}:${zp}`
+ ... (22 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/317.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/317.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9)

#### 1. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/317.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/317.js#L4)

```diff
-   42464: (xx, Ex, Hx) => {
+   42057: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L6-L9` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/317.js#L6-L10) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/317.js#L6-L9)

```diff
-       AchievementsMenuBody: () => bx,
-       AchievementsTabLabel: () => Gx,
-       AchievementsTabShown: () => tx,
-       default: () => ax
+       getBlockFaces: () => bp,
+       getIngameIconUrl: () => Cp,
+       getItemIconUrl: () => qp,
+       getItemTextureUrl: () => jp,
+       getParticleTextureUrl: () => ip
```

#### 3. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L11-L29` → after: `L12-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L12-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/317.js#L12-L34) · [Before (L11-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/317.js#L11-L29)

```diff
-     Hx(40204);
-     var Kx = Hx(76),
-       rx = Hx(452),
-       vx = Hx(25),
-       Bx = Hx(1391),
-       ox = Hx(1811),
-       fx = Hx(42469),
-       cx = Hx(42499),
-       Tx = Hx(42505),
-       px = Hx(42520),
-       hx = Hx(42581),
-       Px = Hx(42537),
-       Zx = Hx(42587),
-       jx = Hx(40234),
-       Yx = Hx(42605),
-       Sx = Hx(1482);
- ... (3 more removed lines; see GitHub link above)
+     var Zp = gp(12454),
+       Tp = gp(42061),
+       zp = gp(12350),
+       Op = gp(5936);
+     const Dp = new Set,
+       ap = new Set;
+     let Bp = null;
+ 
+     function Ip(pp) {
+       Dp.has(pp) || (Dp.add(pp), ap.add(pp), Bp ??= setTimeout((() => {
+         console.warn(`Docs gallery: no default texture for ${ap.size} names`, [...ap]), ap.clear(), Bp = null
+       }), 1e3))
+     }
+ 
+     function lp(pp, op) {
+       try {
+ ... (7 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L32-L49` → after: `L39-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L39-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/317.js#L39-L78) · [Before (L32-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/317.js#L32-L49)

```diff
-         t: Hx,
-         selectedLanguage: Kx
-       } = (0, Bx.J)(), {
-         claimable: rx
-       } = (0, cx.f)(), ox = (0, cx.j)(), {
-         openEverythingMenuName: fx
-       } = (0, vx.j)(["openEverythingMenuName"]), Tx = (0, jx.h)(ox || null === fx ? null : Zx.h), px = (0, Zx.j)("loaded" === Tx.status ? Tx.response : null, null), hx = ox ? rx.length : null !== (xx = null === (Ex = px.snapshot) || void 0 === Ex ? void 0 : Ex.claimable.length) & … [truncated]
-       return (0, Sx.jsxs)(Sx.Fragment, {
-         children: [Hx("achievements:tab"), hx > 0 && (0, Sx.jsx)("span", {
-           className: "AchievementsTabCount",
-           role: "img",
-           "aria-label": Hx("achievements:toClaim", {
-             count: hx.toLocaleString(Px)
-           }),
-           children: hx > dx ? `${dx.toLocaleString(Px)}+` : hx.toLocaleString(Px)
-         })]
- ... (2 more removed lines; see GitHub link above)
+         textureInfo: Dp,
+         texturePerSide: ap
+       } = zp, Bp = pp => {
+         return "string" === typeof(op = ap && Array.isArray(Dp) ? Dp[ap[pp]] : Dp) ? lp(op, Op.e.BLOCK) : op && "object" === typeof op && "animTextures" in op ? lp((0, Zp.l)(op), Op.e.BLOCK) : null;
+         var op
+       }, Ip = Bp(2);
+       return Ip ? {
+         top: Ip,
+         left: null !== (op = Bp(4)) && void 0 !== op ? op : Ip,
+         right: null !== (gp = Bp(0)) && void 0 !== gp ? gp : Ip
+       } : null
+     }
+ 
+     function jp(pp) {
+       var op;
+       const gp = Tp.k[pp];
+ ... (24 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L51-L57` → after: `L80-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L80-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/317.js#L80-L235) · [Before (L51-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/317.js#L51-L57)

```diff
-       claim: async xx => {
-         if (!fx.achievementClientState.claim(xx)) throw new Error("The claim request wasn't sent");
-         (0, jx.f)()
-       },
-       claimAll: async () => {
-         if (!fx.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
-         (0, jx.f)()
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+         damageMultiplier: 1.7,
+         cooldownMultiplier: .81,
+         ability: "eclipseField"
+       },
+       "skyblock:forged:astral-diamond-moonstone": {
+         name: "Starcutter",
+ ... (140 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/318.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/318.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c)

#### 1. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/318.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/318.js#L4-L8)

```diff
-   42471: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => vx,
-       f: () => Bx,
-       h: () => rx
+   42101: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       playDocsSound: () => ap
```

#### 2. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L10` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/318.js#L8-L12) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/318.js#L10)

```diff
-     var Kx = Hx(40244);
+     var Zp = gp(7501),
+       Tp = gp(12324),
+       zp = gp(1531),
+       Op = gp(12316);
+     const Dp = new Map;
```

#### 3. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L12-L16` → after: `L14-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L14-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/318.js#L14-L26) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/318.js#L12-L16)

```diff
-     function rx(xx) {
-       const Ex = new Map;
-       for (const Kx of xx) {
-         var Hx;
-         if (Kx) Ex.set(Kx.currency, (null !== (Hx = Ex.get(Kx.currency)) && void 0 !== Hx ? Hx : 0) + Kx.amount)
+     function ap(pp, op, gp, ap, Bp) {
+       let Ip, lp = 0;
+       if (op) Ip = new Zp.Howl({
+         src: [`${zp.clientSideServerUrls.staticUrl}/sounds/music/${pp}.mp3`],
+         html5: !0,
+         volume: gp
+       });
+       else {
+         const op = (0, Tp.u)(pp);
+         lp = op.ms / 1e3, Ip = Dp.get(pp), Ip || (Ip = new Zp.Howl({
+           src: [...op.src],
+           volume: 1
+         }), Dp.set(pp, Ip))
```

#### 4. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L18-L114` → after: `L28-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L28-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/318.js#L28-L71) · [Before (L18-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/318.js#L18-L114)

```diff
-       return [...Ex].map((xx => {
-         let [Ex, Hx] = xx;
-         return {
-           currency: Ex,
-           amount: Hx
-         }
-       }))
-     }
- 
-     function vx(xx) {
-       let Ex = 0;
-       for (const Hx of xx.achClaims) Ex += Hx.achXp;
-       return {
-         keys: xx.achClaims.map((xx => {
-           let {
-             achKey: Ex
- ... (81 more removed lines; see GitHub link above)
+       const bp = op ? Ip.play() : Ip.play(Op.e);
+       (0, Op.h)(Ip, gp, bp), ap > 0 && Ip.seek(ap, bp);
+       const jp = () => {
+         const pp = Ip.duration();
+         return op || pp > 0 ? pp : lp
+       };
+       let qp = !1;
+       const Cp = pp => {
+           qp || (qp = !0, Ip.off("play", ip, bp), Ip.off("end", Up, bp), Ip.off("loaderror", dp), Ip.off("playerror", rp, bp), op && Ip.unload(), Bp.onEnd(pp))
+         },
+         ip = () => {
+           Bp.onPlay(jp())
+         },
+         Up = () => {
+           Cp(!1)
+         },
+ ... (28 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/319.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/319.js` (62 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9)

#### 1. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4-L6` → after: `L5-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L5-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L5-L25) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L4-L6)

```diff
-   42505: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => tE
+   44320: pp => {
+     pp.exports = function(pp) {
+       return null != pp && null != pp.constructor && "function" === typeof pp.constructor.isBuffer && pp.constructor.isBuffer(pp)
+     }
+   },
+   44300: (pp, op, gp) => {
+     var Zp = gp(44302),
+       Tp = gp(44311),
+       zp = gp(44320);
+     gp.g.__TYPEDARRAY_POOL || (gp.g.__TYPEDARRAY_POOL = {
+       UINT8: Tp([32, 0]),
+       UINT16: Tp([32, 0]),
+       UINT32: Tp([32, 0]),
+       INT8: Tp([32, 0]),
+       INT16: Tp([32, 0]),
+       INT32: Tp([32, 0]),
+ ... (5 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L8-L18` → after: `L27-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L27-L31) · [Before (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L8-L18)

```diff
-     var Kx = Hx(76),
-       rx = Hx(1311),
-       vx = Hx.n(rx),
-       Bx = Hx(40228),
-       ox = Hx(1391),
-       fx = Hx(1700),
-       cx = Hx(6476),
-       Tx = Hx(42513),
-       px = Hx(40215),
-       hx = Hx(40225),
-       Px = Hx(1482);
+     var Op = "undefined" !== typeof Uint8ClampedArray,
+       Dp = gp.g.__TYPEDARRAY_POOL;
+     Dp.UINT8C || (Dp.UINT8C = Tp([32, 0])), Dp.BUFFER || (Dp.BUFFER = Tp([32, 0]));
+     var ap = Dp.DATA,
+       Bp = Dp.BUFFER;
```

#### 3. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L21-L87` → after: `L34-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L34-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L34-L38) · [Before (L21-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L21-L87)

```diff
-       let {
-         badge: Ex,
-         rarities: Hx,
-         picked: Kx,
-         onPick: rx,
-         dragProps: Bx,
-         endsIn: fx = null,
-         caption: cx = null
-       } = xx;
-       const {
-         t: Zx,
-         selectedLanguage: jx
-       } = (0, ox.J)(), {
-         face: Yx
-       } = Ex, Sx = Ex.tiers.length > 1, dx = Hx.get(Yx.key), Gx = (0, Tx.k)(Ex), ux = null !== Gx, ax = [(0, hx.C)(Zx, Yx), ...dx ? [(0, hx.p)(Zx, jx.code, dx)] : [], ...ux ? [Zx("achievements:toClaimTag")] : [], ...fx ? [(0, hx.m)(Zx, jx.code, fx)] : [], ...null !== cx ? [cx] :  … [truncated]
-       return (0, Px.jsxs)("button", {
- ... (51 more removed lines; see GitHub link above)
+       if (pp) {
+         var op = pp.length || pp.byteLength,
+           gp = Zp.log2(op);
+         ap[gp].push(pp)
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L96-L178` → after: `L42-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L42-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L42-L45) · [Before (L96-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L96-L178)

```diff
-       let {
-         friends: Ex,
-         achievementKey: Hx,
-         companion: rx
-       } = xx;
-       const {
-         t: Bx,
-         selectedLanguage: cx
-       } = (0, ox.J)(), {
-         userContext: Tx
-       } = (0, bx.c)(), [px, hx] = (0, Kx.useState)(null), [Zx, jx] = (0, Kx.useState)(null), Yx = (0, Kx.useRef)(!0);
-       (0, Kx.useEffect)((() => (Yx.current = !0, () => {
-         Yx.current = !1
-       })), []);
-       const Sx = function(xx, Ex, Hx) {
-         const Kx = (0, ux.b)(xx.achHeld, Ex);
- ... (67 more removed lines; see GitHub link above)
+       pp = Zp.nextPow2(pp);
+       var op = Zp.log2(pp),
+         gp = ap[op];
+       return gp.length > 0 ? gp.pop() : new ArrayBuffer(pp)
```

#### 5. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L182-L203` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L49) · [Before (L182-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L182-L203)

```diff
-       let {
-         friend: Ex
-       } = xx;
-       const Hx = (0, Kx.useRef)(null);
-       return (0, Kx.useEffect)((() => () => {
-         Ax.c.release(Hx)
-       }), []), (0, Px.jsx)("button", {
-         ref: Hx,
-         type: "button",
-         className: "AchievementFriendName",
-         [Ax.g]: !0,
-         onClick: () => {
-           const xx = (0, tx.c)(Ex.achName);
-           Ax.c.toggle(Hx, {
-             playerSocialPreview: null !== xx && void 0 !== xx ? xx : Xx(Ex),
-             isFriend: !0,
- ... (6 more removed lines; see GitHub link above)
+       return new Uint8Array(lp(pp), 0, pp)
```

#### 6. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L207-L217` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L53) · [Before (L207-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L207-L217)

```diff
-       return {
-         isError: !1,
-         name: xx.achName,
-         urlId: xx.achUrlId,
-         ranks: [],
-         cosmetics: {},
-         nameColour: Gx.b,
-         location: {
-           status: "offline"
-         }
-       }
+       return new Uint16Array(lp(2 * pp), 0, pp)
```

#### 7. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L226-L339` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L57) · [Before (L226-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L226-L339)

```diff
-       let {
-         badge: Ex,
-         snapshot: Hx,
-         context: rx,
-         shownKey: Bx,
-         onShowTier: Zx,
-         onClose: Yx,
-         nowMs: Gx
-       } = xx;
-       const {
-         t: ux,
-         selectedLanguage: ax
-       } = (0, ox.J)(), Rx = (0, Tx.y)(Ex, Bx), tx = (0, Tx.u)(Ex, Rx), Ax = null === Rx.unlockedAt, bx = (0, hx.g)(ux, Rx), Qx = Ax ? Rx : Ex.next, nx = null === Qx || null === Qx.countsIn || Qx.hidden ? null : (0, hx.e)(ux, Qx.countsIn, Qx.scope, Qx.countsInMaxPerMinute), Dx = r … [truncated]
-         after: yx
-       } = (0, cx.h)(gx, "y", Rx.key), ex = (0, Kx.useRef)(!0);
-       return (0, Kx.useEffect)((() => {
- ... (98 more removed lines; see GitHub link above)
+       return new Uint32Array(lp(4 * pp), 0, pp)
```

#### 8. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L343-L361` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L61) · [Before (L343-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L343-L361)

```diff
-       let {
-         view: Ex
-       } = xx;
-       const {
-         t: Hx,
-         selectedLanguage: Kx
-       } = (0, ox.J)();
-       return null !== Ex.unlockedAt ? (0, Px.jsx)("span", {
-         className: "AchievementCabinetDetailDate",
-         children: Ex.undated ? Hx("achievements:earned") : Hx("achievements:unlockedOn", {
-           date: (0, hx.c)(Kx.code, Ex.unlockedAt)
-         })
-       }) : Ex.hidden ? (0, Px.jsx)("span", {
-         className: "AchievementCabinetDetailSecret",
-         children: Hx("achievements:secretProgress")
-       }) : Ex.progress && (0, Px.jsx)(Vx.d, {
- ... (3 more removed lines; see GitHub link above)
+       return new Int8Array(lp(pp), 0, pp)
```

#### 9. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L365-L413` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L65) · [Before (L365-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L365-L413)

```diff
-       let {
-         view: Ex,
-         next: Hx,
-         onPick: Kx
-       } = xx;
-       const {
-         t: rx,
-         selectedLanguage: Bx
-       } = (0, ox.J)(), fx = null === Ex.unlockedAt, cx = fx ? (0, hx.I)(rx, Bx.code, Ex.xp) : Ex.undated ? rx("achievements:earned") : (0, hx.c)(Bx.code, Ex.unlockedAt);
-       return (0, Px.jsxs)("button", {
-         type: "button",
-         className: vx()("AchievementCabinetTier", (0, dx.f)(Ex.difficulty), {
-           Locked: fx,
-           Next: Hx
-         }),
-         onClick: Kx,
- ... (33 more removed lines; see GitHub link above)
+       return new Int16Array(lp(2 * pp), 0, pp)
```

#### 10. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L417-L436` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L69) · [Before (L417-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L417-L436)

```diff
-       let {
-         text: Ex
-       } = xx;
-       return (0, Px.jsx)(Yx.g, {
-         delayShow: 0,
-         tapToggles: !0,
-         edgeGap: 8,
-         tooltipInner: (0, Px.jsx)("div", {
-           className: "CircleInfoTooltip",
-           children: Ex
-         }),
-         children: (0, Px.jsx)("button", {
-           type: "button",
-           className: "AchievementCabinetDetailCountsIn",
-           "aria-label": Ex,
-           children: (0, Px.jsx)(fx.c, {
- ... (4 more removed lines; see GitHub link above)
+       return new Int32Array(lp(4 * pp), 0, pp)
```

#### 11. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L440-L472` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L73) · [Before (L440-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L440-L472)

```diff
-       let {
-         badge: Ex,
-         snapshot: Hx,
-         save: rx
-       } = xx;
-       const {
-         t: vx
-       } = (0, ox.J)(), [cx, px] = (0, Kx.useState)(!1), hx = (0, gx.e)(), [Zx, Sx] = (0, Kx.useState)(null), dx = xx => (0, Tx.e)(Ex, xx), Gx = Hx.showcase.some(dx), ux = !Gx && Hx.showcase.length >= Bx.f;
-       return (0, Px.jsxs)(Px.Fragment, {
-         children: [(0, Px.jsx)(Yx.g, {
-           tooltipInner: vx("achievements:showcaseFull"),
-           hideTooltip: !ux,
-           children: (0, Px.jsxs)(jx.ab, {
-             className: "AchievementCabinetDetailAction",
-             active: Gx,
-             disabled: ux || cx || hx,
- ... (17 more removed lines; see GitHub link above)
+       return new Float32Array(lp(4 * pp), 0, pp)
```

#### 12. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L476-L525` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L77) · [Before (L476-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L476-L525)

```diff
-       let {
-         groups: Ex,
-         rarities: Hx,
-         picked: Kx,
-         onPick: rx,
-         dragProps: vx
-       } = xx;
-       const {
-         t: Bx,
-         selectedLanguage: fx
-       } = (0, ox.J)();
-       return (0, Px.jsxs)("section", {
-         className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
-         children: [(0, Px.jsx)("div", {
-           className: "AchievementCabinetShelfLabel",
-           children: (0, Px.jsx)("span", {
- ... (34 more removed lines; see GitHub link above)
+       return new Float64Array(lp(8 * pp), 0, pp)
```

#### 13. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L532-L592` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L81) · [Before (L532-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L532-L592)

```diff
-       let {
-         snapshot: Ex,
-         sets: Hx,
-         onPick: rx,
-         onCreatorGames: Bx
-       } = xx;
-       const {
-         t: fx
-       } = (0, ox.J)(), Tx = (0, Ox.e)(Ex), px = (0, Kx.useRef)(null), Zx = `${Hx.map((xx=>xx.scope)).join()}/${Tx.length>0}`, {
-         before: jx,
-         after: Yx
-       } = (0, cx.h)(px, "x", Zx), Sx = (xx, Ex) => {
-         const Hx = px.current,
-           Kx = xx * Hx.clientWidth * .75,
-           rx = (0, cx.e)(Hx, "x", Hx.scrollLeft + Kx),
-           vx = xx < 0 ? Hx.firstElementChild : Hx.lastElementChild;
- ... (45 more removed lines; see GitHub link above)
+       return Op ? new Uint8ClampedArray(lp(pp), 0, pp) : bp(pp)
```

#### 14. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L596-L614` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L85) · [Before (L596-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L596-L614)

```diff
-       let {
-         direction: Ex,
-         onClick: Hx
-       } = xx;
-       const {
-         t: Kx
-       } = (0, ox.J)();
-       return (0, Px.jsx)("button", {
-         type: "button",
-         className: vx()("AchievementSetPickerArrow", Ex < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
-         "aria-label": Kx(Ex < 0 ? "achievements:setsBack" : "achievements:setsMore"),
-         "data-pad-ignore": !0,
-         onClick: xx => {
-           Hx(Ex, xx.currentTarget)
-         },
-         children: (0, Px.jsx)(fx.c, {
- ... (3 more removed lines; see GitHub link above)
+       return new DataView(lp(pp), 0, pp)
```

#### 15. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L616-L651` → after: `L87-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L87-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L87-L132) · [Before (L616-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L616-L651)

```diff
- 
-     function zx(xx) {
-       let {
-         name: Ex,
-         count: Hx,
-         toClaim: Kx = 0,
-         mastered: rx,
-         onClick: Bx
-       } = xx;
-       const {
-         t: fx,
-         selectedLanguage: cx
-       } = (0, ox.J)(), Tx = fx("achievements:toClaim", {
-         count: Kx.toLocaleString(cx.code)
-       });
-       return (0, Px.jsxs)("div", {
- ... (20 more removed lines; see GitHub link above)
+     op.free = function(pp) {
+       if (zp(pp)) Bp[Zp.log2(pp.length)].push(pp);
+       else {
+         if ("[object ArrayBuffer]" !== Object.prototype.toString.call(pp) && (pp = pp.buffer), !pp) return;
+         var op = pp.length || pp.byteLength,
+           gp = 0 | Zp.log2(op);
+         ap[gp].push(pp)
+       }
+     }, op.freeUint8 = op.freeUint16 = op.freeUint32 = op.freeInt8 = op.freeInt16 = op.freeInt32 = op.freeFloat32 = op.freeFloat = op.freeFloat64 = op.freeDouble = op.freeUint8Clamped = op.freeDataView = function(pp) {
+       Ip(pp.buffer)
+     }, op.freeArrayBuffer = Ip, op.freeBuffer = function(pp) {
+       Bp[Zp.log2(pp.length)].push(pp)
+     }, op.malloc = function(pp, op) {
+       if (void 0 === op || "arraybuffer" === op) return lp(pp);
+       switch (op) {
+         case "uint8":
+ ... (30 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L653-L656` → after: `L134-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L134-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L134-L138) · [Before (L653-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L653-L656)

```diff
- 
-     function Nx(xx, Ex, Hx) {
-       const Kx = [...xx];
-       return Hx < Kx.length ? [Kx[Ex], Kx[Hx]] = [Kx[Hx], Kx[Ex]] : Kx.push(...Kx.splice(Ex, 1)), Kx
+   },
+   44302: (pp, op) => {
+     function gp(pp) {
+       var op = 32;
+       return (pp &= -pp) && op--, 65535 & pp && (op -= 16), 16711935 & pp && (op -= 8), 252645135 & pp && (op -= 4), 858993459 & pp && (op -= 2), 1431655765 & pp && (op -= 1), op
```

#### 17. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L658-L694` → after: `L140-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L140-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L140-L172) · [Before (L658-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L658-L694)

```diff
- 
-     function Cx(xx, Ex, Hx) {
-       let Kx;
-       if ("shelf" === Ex.from) {
-         if (null === Ex.badge.face.unlockedAt || "off" === Hx) return null;
-         Kx = function(xx, Ex, Hx) {
-           const Kx = xx.findIndex((xx => (0, Tx.e)(Ex, xx))),
-             rx = [...xx];
-           return -1 !== Kx ? (rx[Kx] = Ex.face.key, Nx(rx, Kx, Hx)) : (Hx < rx.length ? rx[Hx] = Ex.face.key : rx.push(Ex.face.key), rx)
-         }(xx, Ex.badge, Hx)
-       } else {
-         if (Ex.index < 0 || Ex.index >= xx.length) return null;
-         const {
-           index: rx
-         } = Ex;
-         Kx = "off" === Hx ? xx.filter(((xx, Ex) => Ex !== rx)) : Nx(xx, rx, Hx)
- ... (21 more removed lines; see GitHub link above)
+     op.INT_BITS = 32, op.INT_MAX = 2147483647, op.INT_MIN = -1 << 31, op.sign = function(pp) {
+       return (pp > 0) - (pp < 0)
+     }, op.abs = function(pp) {
+       var op = pp >> 31;
+       return (pp ^ op) - op
+     }, op.min = function(pp, op) {
+       return op ^ (pp ^ op) & -(pp < op)
+     }, op.max = function(pp, op) {
+       return pp ^ (pp ^ op) & -(pp < op)
+     }, op.isPow2 = function(pp) {
+       return !(pp & pp - 1) && !!pp
+     }, op.log2 = function(pp) {
+       var op, gp;
+       return op = (pp > 65535) << 4, op |= gp = ((pp >>>= op) > 255) << 3, op |= gp = ((pp >>>= gp) > 15) << 2, (op |= gp = ((pp >>>= gp) > 3) << 1) | (pp >>>= gp) >> 1
+     }, op.log10 = function(pp) {
+       return pp >= 1e9 ? 9 : pp >= 1e8 ? 8 : pp >= 1e7 ? 7 : pp >= 1e6 ? 6 : pp >= 1e5 ? 5 : pp >= 1e4 ? 4 : pp >= 1e3 ? 3 : pp >= 100 ? 2 : pp >= 10 ? 1 : 0
+ ... (17 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L698-L703` → after: `L209-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L209-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L209-L212) · [Before (L698-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L698-L703)

```diff
-     function cE(xx) {
-       return fE(BE, "dragging" === xx.phase ? {
-         type: "cancel"
-       } : "pending" === xx.phase ? {
-         type: "release"
-       } : oE)
+     function Dp(pp, op) {
+       for (var gp = 0; gp < pp; ++gp)
+         if (!(op[gp] <= op[gp + pp])) return !0;
+       return !1
```

#### 19. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L706-L707` → after: `L215-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L215-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L215-L223) · [Before (L706-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L706-L707)

```diff
-     function TE(xx, Ex, Hx) {
-       return Math.hypot(Ex - xx.startX, Hx - xx.startY) > xE
+     function ap(pp, op, gp, Zp) {
+       for (var Tp = 0, zp = 0, Op = 0, ap = pp.length; Op < ap; ++Op) {
+         var Bp = pp[Op];
+         if (!Dp(op, Bp)) {
+           for (var Ip = 0; Ip < 2 * op; ++Ip) gp[Tp++] = Bp[Ip];
+           Zp[zp++] = Op
+         }
+       }
+       return zp
```

#### 20. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L710-L711` → after: `L226-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L226-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L226-L245) · [Before (L710-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L710-L711)

```diff
-     function pE(xx) {
-       return String(xx)
+     function Bp(pp, op, gp, Zp) {
+       var Dp = pp.length,
+         Bp = op.length;
+       if (!(Dp <= 0 || Bp <= 0)) {
+         var Ip = pp[0].length >>> 1;
+         if (!(Ip <= 0)) {
+           var lp, bp = Tp.mallocDouble(2 * Ip * Dp),
+             jp = Tp.mallocInt32(Dp);
+           if ((Dp = ap(pp, Ip, bp, jp)) > 0) {
+             if (1 === Ip && Zp) zp.init(Dp), lp = zp.sweepComplete(Ip, gp, 0, Dp, bp, jp, 0, Dp, bp, jp);
+             else {
+               var qp = Tp.mallocDouble(2 * Ip * Bp),
+                 Cp = Tp.mallocInt32(Bp);
+               (Bp = ap(op, Ip, qp, Cp)) > 0 && (zp.init(Dp + Bp), lp = 1 === Ip ? zp.sweepBipartite(Ip, gp, 0, Dp, bp, jp, 0, Bp, qp, Cp) : Op(Ip, gp, Zp, Dp, bp, jp, Bp, qp, Cp), Tp.free(qp), Tp.free(Cp))
+             }
+             Tp.free(bp), Tp.free(jp)
+ ... (4 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L718-L719` → after: `L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L249) · [Before (L718-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L718-L719)

```diff
-       var Hx, Kx, rx;
-       return "off" === (rx = null === (Hx = document.elementFromPoint(xx, Ex)) || void 0 === Hx || null === (Kx = Hx.closest(`[${vE}]`)) || void 0 === Kx ? void 0 : Kx.getAttribute(vE)) || "row" === rx ? rx : null !== rx && void 0 !== rx && /^\d+$/.test(rx) ? Number(rx) : null
+       Zp.push([pp, op])
```

#### 22. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L723-L732` → after: `L266-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L266-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L266-L270) · [Before (L723-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L723-L732)

```diff
-       const Ex = new AbortController;
-       window.addEventListener("click", (Hx => {
-         Hx.target instanceof Node && xx.contains(Hx.target) && (Hx.preventDefault(), Hx.stopPropagation()), Ex.abort()
-       }), {
-         capture: !0,
-         signal: Ex.signal
-       }), setTimeout((() => {
-         Ex.abort()
-       }), PE)
-     }
+       var op = "bruteForce" + (pp ? "Full" : "Partial"),
+         Zp = [],
+         Op = bp.slice();
+       pp || Op.splice(3, 0, Tp);
+       var Dp = ["function " + op + "(" + Op.join() + "){"];
```

#### 23. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L734-L825` → after: `L272-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L272-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L272-L326) · [Before (L734-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L734-L825)

```diff
-     function SE(xx, Ex, Hx, Kx, rx, vx, Bx) {
-       let ox, fx = BE,
-         cx = 0,
-         Tx = 0,
-         px = null,
-         hx = {
-           x: xx.clientX,
-           y: xx.clientY
-         },
-         Px = !1,
-         Zx = !1;
-       const jx = new AbortController,
-         Yx = xx.target instanceof Node && xx.target !== Ex ? xx.target : null;
-       null === Yx || void 0 === Yx || Yx.addEventListener("touchmove", rx, {
-         passive: !1,
-         signal: jx.signal
- ... (76 more removed lines; see GitHub link above)
+       function ap(op, Tp) {
+         var Op = function(pp, op, Zp) {
+           var Tp = "bruteForce" + (pp ? "Red" : "Blue") + (op ? "Flip" : "") + (Zp ? "Full" : ""),
+             Op = ["function ", Tp, "(", bp.join(), "){", "var ", zp, "=2*", gp, ";"],
+             Dp = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
+             ap = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (Zp ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
+           return pp ? Op.push(Dp, "Q", ":", ap) : Op.push(ap, "Q", ":", Dp), Zp ? Op.push("if(y1<x0||x1<y0)continue;") : op ? Op.push("if(y0<=x0||x1<y0)continue;") : Op.push("if(y0<x0||x1<y0)continue;"), Op.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b … [truncated]
+             name: Tp,
+             code: Op.join("")
+           }
+         }(op, Tp, pp);
+         Zp.push(Op.code), Dp.push("return " + Op.name + "(" + bp.join() + ");")
+       }
+       Dp.push("if(re-rs>be-bs){"), pp ? (ap(!0, !1), Dp.push("}else{"), ap(!1, !1)) : (Dp.push("if(fp){"), ap(!0, !0), Dp.push("}else{"), ap(!0, !1), Dp.push("}}else{if(fp){"), ap(!1, !0), Dp.push("}else{"), ap(!1, !1), Dp.push("}")), Dp.push("}}return " + op);
+       var Bp = Zp.join("") + Dp.join("");
+       return new Function(Bp)()
+ ... (39 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L827-L901` → after: `L328-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L328-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L328-L331) · [Before (L827-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L827-L901)

```diff
-             case "cancel":
-               return ux(!0), void vx().cancel();
-             case "tap":
-               return ux(!1), vx().cancel(), Ex.click(), void YE(Ex)
-           }
-         },
-         Rx = xx => {
-           const Ex = function(xx, Ex) {
-             switch (Ex.type) {
-               case "press": {
-                 if ("idle" !== xx.phase) return fE(xx, oE);
-                 const {
-                   pointerId: Hx,
-                   x: Kx,
-                   y: rx
-                 } = Ex;
- ... (59 more removed lines; see GitHub link above)
+           } else {
+             if (pp * Math.min(Np, po) < lp) {
+               if (void 0 !== (Mp = Op(pp, Wp, op, Ep, cp, Gp, tp, ep, wp, Pp, fp, Kp))) return Mp;
+               continue
```

#### 25. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L903-L966` → after: `L333-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L333-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L333-L364) · [Before (L903-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L903-L966)

```diff
-           }(fx, xx);
-           fx = Ex.state, ax(Ex.effect)
-         },
-         {
-           signal: tx
-         } = jx;
-       return window.addEventListener("pointerdown", (xx => {
-         Rx({
-           type: "pointerDown",
-           pointerId: xx.pointerId
-         })
-       }), {
-         capture: !0,
-         signal: tx
-       }), window.addEventListener("pointermove", (xx => {
-         Rx({
- ... (48 more removed lines; see GitHub link above)
+             if (pp * Np * po < bp) {
+               if (void 0 !== (Mp = ap.scanBipartite(pp, Wp, op, Ep, cp, Gp, tp, ep, wp, Pp, fp, Kp))) return Mp;
+               continue
+             }
+           }
+           var oo = qp(pp, Wp, cp, Gp, tp, ep, xp, Qp);
+           if (cp < oo)
+             if (pp * (oo - cp) < lp) {
+               if (void 0 !== (Mp = Dp(pp, Wp + 1, op, cp, oo, tp, ep, wp, Pp, fp, Kp))) return Mp
+             } else if (Wp === pp - 2) {
+             if (void 0 !== (Mp = Ep ? ap.sweepBipartite(pp, op, wp, Pp, fp, Kp, cp, oo, tp, ep) : ap.sweepBipartite(pp, op, cp, oo, tp, ep, wp, Pp, fp, Kp))) return Mp
+           } else Fp(np++, Wp + 1, cp, oo, wp, Pp, Ep, -1 / 0, 1 / 0), Fp(np++, Wp + 1, wp, Pp, cp, oo, 1 ^ Ep, -1 / 0, 1 / 0);
+           if (oo < Gp) {
+             var go = Bp(pp, Wp, wp, Pp, fp, Kp),
+               Zo = fp[Xp * go + Wp],
+               To = Cp(pp, Wp, go, Pp, fp, Kp, Zo);
+ ... (16 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L970-L1112` → after: `L396-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L396-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L396-L408) · [Before (L970-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L970-L1112)

```diff
-     function dE(xx, Ex, Hx) {
-       const [rx, vx] = (0, Kx.useState)(null), [Bx, ox] = (0, Kx.useState)(null), [fx, cx] = (0, Kx.useState)((() => window.matchMedia("(pointer: fine)").matches)), Tx = (0, Kx.useRef)(void 0), px = () => {
-         clearTimeout(Tx.current), vx(null), ox(null)
-       }, hx = function(xx, Ex) {
-         const Hx = (0, Kx.useRef)(Ex);
-         Hx.current = Ex;
-         const rx = (0, Kx.useRef)(null),
-           vx = (0, Kx.useCallback)((() => {
-             var xx;
-             null === (xx = rx.current) || void 0 === xx || xx.dispatch({
-               type: "cancel"
-             })
-           }), []);
-         (0, Kx.useEffect)((() => vx), [vx]);
-         const Bx = (0, Kx.useRef)({
-           swiped: !1,
- ... (127 more removed lines; see GitHub link above)
+     function Ap(pp, op, gp, Zp, Tp, zp, Op, Dp, ap, Bp, Ip) {
+       var lp = 2 * pp,
+         bp = ap * lp,
+         jp = Bp[bp + op];
+       pp: for (var qp = Tp, Cp = Tp * lp; qp < zp; ++qp, Cp += lp) {
+         var ip = Op[Cp + op],
+           Up = Op[Cp + op + pp];
+         if (!(jp < ip || Up < jp) && (!Zp || jp !== ip)) {
+           for (var rp, dp = Dp[qp], Vp = op + 1; Vp < pp; ++Vp) {
+             ip = Op[Cp + Vp], Up = Op[Cp + Vp + pp];
+             var vp = Bp[bp + Vp],
+               Sp = Bp[bp + Vp + pp];
+             if (Up < vp || Sp < ip) continue pp
```

#### 27. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1114-L1115` → after: `L410-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L410-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L410-L411) · [Before (L1114-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L1114-L1115)

```diff
-         },
-         off: () => null === Ex ? {} : Yx("off")
+           if (void 0 !== (rp = Zp ? gp(Ip, dp) : gp(dp, Ip))) return rp
+         }
```

#### 28. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1122-L1123` → after: `L415-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L415-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L415-L435) · [Before (L1122-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L1122-L1123)

```diff
-     function RE(xx, Ex) {
-       return Ex.offsetHeight + (parseFloat(getComputedStyle(xx).rowGap) || 0)
+     function yp(pp, op, gp, Zp, Tp, zp, Op, Dp, ap, Bp) {
+       var Ip = 2 * pp,
+         lp = Dp * Ip,
+         bp = ap[lp + op];
+       pp: for (var jp = Zp, qp = Zp * Ip; jp < Tp; ++jp, qp += Ip) {
+         var Cp = Op[jp];
+         if (Cp !== Bp) {
+           var ip = zp[qp + op],
+             Up = zp[qp + op + pp];
+           if (!(bp < ip || Up < bp)) {
+             for (var rp = op + 1; rp < pp; ++rp) {
+               ip = zp[qp + rp], Up = zp[qp + rp + pp];
+               var dp = ap[lp + rp],
+                 Vp = ap[lp + rp + pp];
+               if (Up < dp || Vp < ip) continue pp
+             }
+ ... (5 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1126-L1284` → after: `L484-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L484-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L484-L489) · [Before (L1126-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L1126-L1284)

```diff
-     function tE(xx) {
-       let {
-         snapshot: Ex,
-         context: Hx,
-         openOnKey: rx = null
-       } = xx;
-       const {
-         t: jx,
-         selectedLanguage: Yx
-       } = (0, ox.J)(), [Sx, dx] = (0, Kx.useState)(null), Gx = (0, Kx.useRef)(new Map), ux = (0, Kx.useRef)(null), ax = (0, Kx.useRef)(null), Rx = (0, Kx.useRef)(null), tx = (0, Kx.useRef)(null), Ax = (0, Kx.useRef)(null), bx = (0, qx.r)(Ex.shown.sets), Qx = (0, Kx.useMemo)((() = … [truncated]
-         const [Hx, rx] = (0, Kx.useState)(null), vx = Ex && !1 !== Hx, {
-           cabinet: Bx,
-           column: ox,
-           showcase: fx,
-           shelves: cx
-         } = xx;
- ... (143 more removed lines; see GitHub link above)
+     function zp(pp, op, gp, Zp, Tp, zp) {
+       for (var Op = 2 * pp, Dp = Op * (gp + 1) + op, ap = gp + 1; ap < Zp; ++ap, Dp += Op)
+         for (var Bp = Tp[Dp], Ip = ap, lp = Op * (ap - 1); Ip > gp && Tp[lp + op] > Bp; --Ip, lp -= Op) {
+           for (var bp = lp, jp = lp + Op, qp = 0; qp < Op; ++qp, ++bp, ++jp) {
+             var Cp = Tp[bp];
+             Tp[bp] = Tp[jp], Tp[jp] = Cp
```

#### 30. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1286-L1377` → after: `L491-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L491-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L491-L493) · [Before (L1286-L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L1286-L1377)

```diff
-         }), (0, Px.jsxs)("div", {
-           className: "AchievementCabinetPanes",
-           children: [(0, Px.jsxs)("div", {
-             ...Ux.off(),
-             ref: Rx,
-             className: "AchievementCabinetShelvesColumn",
-             children: [Dx && KE, (0, Px.jsxs)("div", {
-               ref: ax,
-               className: vx()("AchievementCabinetShelves", {
-                 MoreBelow: Xx
-               }),
-               children: [!Dx && KE, kx.map((xx => {
-                 let {
-                   set: Kx,
-                   badges: rx,
-                   mastered: vx,
- ... (76 more removed lines; see GitHub link above)
+           var ip = zp[Ip];
+           zp[Ip] = zp[Ip - 1], zp[Ip - 1] = ip
+         }
```

#### 31. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1380-L1391` → after: `L496-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L496-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L496-L510) · [Before (L1380-L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L1380-L1391)

```diff
-   42520: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => px,
-       g: () => Tx,
-       j: () => cx
-     });
-     var Kx = Hx(76),
-       rx = Hx(1391),
-       vx = Hx(1772),
-       Bx = Hx(42513),
-       ox = Hx(40225),
-       fx = Hx(1482);
+   44354: pp => {
+     pp.exports = function(pp, gp) {
+       var Zp = "abcdef".split("").concat(gp),
+         Tp = [];
+       pp.indexOf("lo") >= 0 && Tp.push("lo=e[k+n]");
+       pp.indexOf("hi") >= 0 && Tp.push("hi=e[k+o]");
+       return Zp.push(op.replace("_", Tp.join()).replace("$", pp)), Function.apply(void 0, Zp)
+     };
+     var op = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
+   },
+   44332: pp => {
+     pp.exports = function(pp, Zp) {
+       Zp <= 4 * op ? gp(0, Zp - 1, pp) : Bp(0, Zp - 1, pp)
+     };
+     var op = 32;
```

#### 32. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1393-L1403` → after: `L512-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L512-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L512-L519) · [Before (L1393-L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L1393-L1403)

```diff
-     function cx(xx) {
-       const [Ex, Hx] = (0, Kx.useState)(null), [rx, vx] = (0, Kx.useState)(null);
-       return {
-         claiming: Ex === xx,
-         failed: rx === xx,
-         send: Ex => {
-           Hx(xx), vx(null), Ex().catch((Ex => {
-             console.warn("Couldn't claim achievements", Ex), vx(xx)
-           })).finally((() => {
-             Hx((Ex => Ex === xx ? null : Ex))
-           }))
+     function gp(pp, op, gp) {
+       for (var Zp = 2 * (pp + 1), Tp = pp + 1; Tp <= op; ++Tp) {
+         for (var zp = gp[Zp++], Op = gp[Zp++], Dp = Tp, ap = Zp - 2; Dp-- > pp;) {
+           var Bp = gp[ap - 2],
+             Ip = gp[ap - 1];
+           if (Bp < zp) break;
+           if (Bp === zp && Ip < Op) break;
+           gp[ap] = Bp, gp[ap + 1] = Ip, ap -= 2
```

#### 33. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1408-L1437` → after: `L525-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L525-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L525-L529) · [Before (L1408-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L1408-L1437)

```diff
-     function Tx(xx) {
-       let {
-         badge: Ex,
-         claims: Hx,
-         className: Kx,
-         failedClassName: Tx
-       } = xx;
-       const {
-         t: px,
-         selectedLanguage: hx
-       } = (0, rx.J)(), Px = cx(Ex.key), Zx = (0, Bx.k)(Ex);
-       return Zx ? Zx.here ? (0, fx.jsxs)(fx.Fragment, {
-         children: [(0, fx.jsx)(vx.m, {
-           className: Kx,
-           disabled: Px.claiming,
-           onClick: () => {
- ... (14 more removed lines; see GitHub link above)
+     function Zp(pp, op, gp) {
+       op *= 2;
+       var Zp = gp[pp *= 2],
+         Tp = gp[pp + 1];
+       gp[pp] = gp[op], gp[pp + 1] = gp[op + 1], gp[op] = Zp, gp[op + 1] = Tp
```

#### 34. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1440-L1469` → after: `L532-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L532-L533) · [Before (L1440-L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L1440-L1469)

```diff
-     function px(xx) {
-       let {
-         snapshot: Ex,
-         claims: Hx,
-         className: Kx,
-         failedClassName: Bx
-       } = xx;
-       const {
-         t: ox,
-         selectedLanguage: Tx
-       } = (0, rx.J)(), px = cx("all"), hx = Ex.claimable.length;
-       return 0 === hx ? null : (0, fx.jsxs)(fx.Fragment, {
-         children: [(0, fx.jsx)(vx.m, {
-           className: Kx,
-           disabled: px.claiming,
-           analyticsClick: {
- ... (14 more removed lines; see GitHub link above)
+     function Tp(pp, op, gp) {
+       op *= 2, gp[pp *= 2] = gp[op], gp[pp + 1] = gp[op + 1]
```

#### 35. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1488-L1496` → after: `L536-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L536-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L536-L540) · [Before (L1488-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L1488-L1496)

```diff
-     function hx() {
-       const {
-         t: xx
-       } = (0, vx.J)();
-       return (0, px.jsx)("span", {
-         className: "AchievementUnverifiedBadge",
-         title: xx("achievements:unverifiedHint"),
-         children: xx("achievements:unverified")
-       })
+     function zp(pp, op, gp, Zp) {
+       op *= 2, gp *= 2;
+       var Tp = Zp[pp *= 2],
+         zp = Zp[pp + 1];
+       Zp[pp] = Zp[op], Zp[pp + 1] = Zp[op + 1], Zp[op] = Zp[gp], Zp[op + 1] = Zp[gp + 1], Zp[gp] = Tp, Zp[gp + 1] = zp
```

#### 36. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1499-L1534` → after: `L543-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L543-L544) · [Before (L1499-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L1499-L1534)

```diff
-     function Px(xx) {
-       let {
-         snapshot: Ex
-       } = xx;
-       const {
-         t: Hx,
-         selectedLanguage: Kx
-       } = (0, vx.J)(), Bx = Kx.code, ox = (0, Tx.e)(Ex);
-       return (0, px.jsxs)("div", {
-         className: "AchievementCreatorGames",
-         children: [(0, px.jsx)("p", {
-           className: "AchievementCreatorGamesNotice",
-           children: 0 === ox.length ? Hx("achievements:creatorGamesEmpty") : Hx("achievements:creatorGamesNotice")
-         }), ox.map((xx => (0, px.jsxs)("section", {
-           className: rx()("AchievementCreatorGame", {
-             Current: xx.current
- ... (20 more removed lines; see GitHub link above)
+     function Op(pp, op, gp, Zp, Tp) {
+       op *= 2, Tp[pp *= 2] = Tp[op], Tp[op] = gp, Tp[pp + 1] = Tp[op + 1], Tp[op + 1] = Zp
```

#### 37. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1537-L1552` → after: `L547-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L547-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L547-L551) · [Before (L1537-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L1537-L1552)

```diff
-     function Zx(xx) {
-       let {
-         snapshot: Ex
-       } = xx;
-       const {
-         t: Hx
-       } = (0, vx.J)();
-       return 0 === (0, Tx.e)(Ex).length ? null : (0, px.jsxs)("section", {
-         className: "AchievementCreatorGamesSection",
-         children: [(0, px.jsx)("h3", {
-           className: "AchievementCreatorGamesSectionTitle",
-           children: Hx("achievements:creatorGames")
-         }), (0, px.jsx)(Px, {
-           snapshot: Ex
-         })]
-       })
+     function Dp(pp, op, gp) {
+       op *= 2;
+       var Zp = gp[pp *= 2],
+         Tp = gp[op];
+       return !(Zp < Tp) && (Zp !== Tp || gp[pp + 1] > gp[op + 1])
```

#### 38. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1555-L1594` → after: `L554-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L554-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L554-L556) · [Before (L1555-L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L1555-L1594)

```diff
-     function jx(xx) {
-       let {
-         view: Ex
-       } = xx;
-       const {
-         t: Hx,
-         selectedLanguage: Kx
-       } = (0, vx.J)(), Tx = null === Ex.unlockedAt;
-       return (0, px.jsxs)(Bx.b, {
-         level: 2,
-         surface: Tx ? "panel" : "card",
-         className: rx()("AchievementRow", {
-           Locked: Tx
-         }),
-         children: [(0, px.jsx)(ox.e, {
-           className: "AchievementRowIcon",
- ... (24 more removed lines; see GitHub link above)
+     function ap(pp, op, gp, Zp) {
+       var Tp = Zp[pp *= 2];
+       return Tp < op || Tp === op && Zp[pp + 1] < gp
```

#### 39. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1609-L1655` → after: `L559-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L559-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L559-L592) · [Before (L1609-L1655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L1609-L1655)

```diff
-     function Tx(xx) {
-       let {
-         level: Ex,
-         totalXp: Hx,
-         wide: Kx = !1
-       } = xx;
-       const {
-         t: Tx,
-         selectedLanguage: px
-       } = (0, Bx.J)();
-       if (!vx.e) return null;
-       const hx = px.code,
-         Px = (0, fx.K)(Tx, hx, Ex);
-       let Zx;
-       return Kx ? Zx = Px : void 0 !== Hx && (Zx = Tx("achievements:xp", {
-         xp: Hx.toLocaleString(hx)
- ... (31 more removed lines; see GitHub link above)
+     function Bp(pp, Ip, lp) {
+       var bp = (Ip - pp + 1) / 6 | 0,
+         jp = pp + bp,
+         qp = Ip - bp,
+         Cp = pp + Ip >> 1,
+         ip = Cp - bp,
+         Up = Cp + bp,
+         rp = jp,
+         dp = ip,
+         Vp = Cp,
+         vp = Up,
+         Sp = qp,
+         Rp = pp + 1,
+         Fp = Ip - 1,
+         Ap = 0;
+       Dp(rp, dp, lp) && (Ap = rp, rp = dp, dp = Ap), Dp(vp, Sp, lp) && (Ap = vp, vp = Sp, Sp = Ap), Dp(rp, Vp, lp) && (Ap = rp, rp = Vp, Vp = Ap), Dp(dp, Vp, lp) && (Ap = dp, dp = Vp, Vp = Ap), Dp(rp, vp, lp) && (Ap = rp, rp = vp, vp = Ap), Dp(Vp, vp, lp) && (Ap = Vp, Vp = vp, vp … [truncated]
+ ... (18 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1658-L1684` → after: `L595-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L595-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L595-L768) · [Before (L1658-L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L1658-L1684)

```diff
-   42596: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => fx
-     });
-     const Kx = 64;
-     var rx = Hx(1834),
-       vx = Hx(1331),
-       Bx = Hx(4906),
-       ox = Hx(40234);
-     async function fx(xx) {
-       const Ex = await vx.userContextManager.getCurrentUserContext(),
-         Hx = [];
-       try {
-         for (let vx = 0; vx < xx.length; vx += Kx) {
-           const ox = {
-               achKeys: xx.slice(vx, vx + Kx)
- ... (11 more removed lines; see GitHub link above)
+   44324: (pp, op, gp) => {
+     pp.exports = {
+       init: function(pp) {
+         var op = Tp.nextPow2(pp);
+         ap.length < op && (Zp.free(ap), ap = Zp.mallocInt32(op));
+         Bp.length < op && (Zp.free(Bp), Bp = Zp.mallocInt32(op));
+         Ip.length < op && (Zp.free(Ip), Ip = Zp.mallocInt32(op));
+         lp.length < op && (Zp.free(lp), lp = Zp.mallocInt32(op));
+         bp.length < op && (Zp.free(bp), bp = Zp.mallocInt32(op));
+         jp.length < op && (Zp.free(jp), jp = Zp.mallocInt32(op));
+         var gp = 8 * op;
+         qp.length < gp && (Zp.free(qp), qp = Zp.mallocDouble(gp))
+       },
+       sweepBipartite: function(pp, op, gp, Zp, Tp, Dp, bp, jp, Up, rp) {
+         for (var dp = 0, Vp = 2 * pp, vp = pp - 1, Sp = Vp - 1, Rp = gp; Rp < Zp; ++Rp) {
+           var Fp = Dp[Rp],
+ ... (158 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1690-L1703` → after: `L772-L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L772-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L772-L784) · [Before (L1690-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L1690-L1703)

```diff
-       return Hx
-     }
-   },
-   42549: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => px,
-       e: () => Tx
-     });
-     var Kx = Hx(76),
-       rx = Hx(1834),
-       vx = Hx(1331),
-       Bx = Hx(40234);
-     let ox = 0;
-     const fx = new Set;
+     };
+     var Zp = gp(44300),
+       Tp = gp(44302),
+       zp = gp(44332),
+       Op = 1 << 28,
+       Dp = 1024,
+       ap = Zp.mallocInt32(Dp),
+       Bp = Zp.mallocInt32(Dp),
+       Ip = Zp.mallocInt32(Dp),
+       lp = Zp.mallocInt32(Dp),
+       bp = Zp.mallocInt32(Dp),
+       jp = Zp.mallocInt32(Dp),
+       qp = Zp.mallocDouble(8192);
```

#### 42. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1705-L1707` → after: `L786-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L786-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L786-L789) · [Before (L1705-L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L1705-L1707)

```diff
-     function cx(xx) {
-       ox = xx;
-       for (const Ex of fx) Ex()
+     function Cp(pp, op, gp, Zp) {
+       var Tp = op[Zp],
+         zp = pp[gp - 1];
+       pp[Tp] = zp, op[zp] = Tp
```

#### 43. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1710-L1719` → after: `L792-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L792-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L792-L793) · [Before (L1710-L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L1710-L1719)

```diff
-     function Tx() {
-       const [xx, Ex] = (0, Kx.useState)(ox > 0);
-       return (0, Kx.useEffect)((() => {
-         const xx = () => {
-           Ex(ox > 0)
-         };
-         return xx(), fx.add(xx), () => {
-           fx.delete(xx)
-         }
-       }), []), xx
+     function ip(pp, op, gp, Zp) {
+       pp[gp] = Zp, op[Zp] = gp
```

#### 44. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1721-L1732` → after: `L795-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L795-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L795-L817) · [Before (L1721-L1732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L1721-L1732)

```diff
-     async function px(xx) {
-       cx(ox + 1);
-       try {
-         const Ex = {
-             achKeys: [...xx]
-           },
-           Hx = await rx.d.makeSocialApiRequest("/social/set-achievement-showcase", await vx.userContextManager.getCurrentUserContext(), Ex, {
-             retries: 0
-           });
-         return (0, Bx.f)(), Hx.achShowcase
-       } finally {
-         cx(ox - 1)
+   },
+   44311: pp => {
+     function op(pp, gp, Zp) {
+       var Tp = 0 | pp[Zp];
+       if (Tp <= 0) return [];
+       var zp, Op = new Array(Tp);
+       if (Zp === pp.length - 1)
+         for (zp = 0; zp < Tp; ++zp) Op[zp] = gp;
+       else
+         for (zp = 0; zp < Tp; ++zp) Op[zp] = op(pp, gp, Zp + 1);
+       return Op
+     }
+     pp.exports = function(pp, gp) {
+       switch ("undefined" === typeof gp && (gp = 0), typeof pp) {
+         case "number":
+           if (pp > 0) return function(pp, op) {
+ ... (7 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1736-L1741` → after: `L822-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L822-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L822-L835) · [Before (L1736-L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L1736-L1741)

```diff
-   42579: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => Bx,
-       e: () => vx
-     });
-     var Kx = Hx(4199);
+   44257: (pp, op, gp) => {
+     pp.exports = function() {
+       var pp = this;
+       this.components = {}, this.comps = this.components;
+       var op = this.components,
+         gp = 1,
+         Tp = {},
+         zp = [],
+         Op = [],
+         Dp = {
+           timeout: !1,
+           removals: [],
+           multiComps: []
+         };
```

#### 46. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1743-L1747` → after: `L837-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L837-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L837-L843) · [Before (L1743-L1747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L1743-L1747)

```diff
-     function rx(xx, Ex) {
-       let Hx = 0;
-       for (const vx in xx.unlocks) {
-         var rx;
-         (null === (rx = (0, Kx.i)(vx)) || void 0 === rx ? void 0 : rx.scope) === Ex && Hx++
+       function ap(pp, gp) {
+         var Zp = op[gp],
+           zp = Tp[gp],
+           Op = zp.hash[pp];
+         Op && (zp.remove(pp), Zp.BX && (Zp.multi ? (Op.forEach((op => {
+           op && Zp.BX(pp, op)
+         })), Op.length = 0) : Zp.BX(pp, Op)), Dp.removals.push(zp), Bp())
```

#### 47. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1752-L1774` → after: `L846-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L846-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L846-L864) · [Before (L1752-L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L1752-L1774)

```diff
-     function vx(xx) {
-       const {
-         creatorSet: Ex
-       } = xx, Hx = [];
-       if (Ex) {
-         const {
-           scope: vx,
-           name: Bx
-         } = Ex.game, ox = Ex.achievements.map((Ex => {
-           const Hx = (0, Kx.f)(vx, Ex.id),
-             rx = Object.hasOwn(xx.unlocks, Hx) ? xx.unlocks[Hx] : null,
-             Bx = Object.hasOwn(xx.counters, Hx) ? xx.counters[Hx] : 0;
-           return {
-             key: Hx,
-             scope: vx,
-             id: Ex.id,
- ... (7 more removed lines; see GitHub link above)
+       function Bp() {
+         Dp.timeout || (Dp.timeout = !0, setTimeout(Ip, 1))
+       }
+ 
+       function Ip() {
+         Dp.timeout = !1, lp()
+       }
+ 
+       function lp() {
+         Dp.multiComps.length && function(pp) {
+           for (var op = 0; op < pp.length; op++) {
+             var {
+               entID: gp,
+               data: Zp
+             } = pp[op], Tp = Zp.hash[gp];
+             if (Tp) {
+ ... (3 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1777-L1784` → after: `L912-L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L912-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L912-L988) · [Before (L1777-L1784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L1777-L1784)

```diff
-         Hx.push({
-           scope: vx,
-           name: Bx,
-           current: !0,
-           unlocked: rx(xx, vx),
-           total: ox.length,
-           achievements: [...ox.filter((xx => null !== xx.unlockedAt)), ...ox.filter((xx => null === xx.unlockedAt))]
-         })
+         var Dp = zp.indexOf(gp),
+           Bp = Op.indexOf(gp);
+         return Dp > -1 && zp.splice(Dp, 1), Bp > -1 && Op.splice(Bp, 1), Tp[gp].dispose(), delete Tp[gp], delete op[gp], pp
+       }, this.YK = function(pp, gp, Zp) {
+         var zp, Op = op[gp],
+           Dp = Tp[gp];
+         if (!Dp) throw new Error(`Unknown component: ${gp}.`);
+         if (Dp.hash[pp] && !Op.multi) throw new Error(`Entity ${pp} already has component: ${gp}.`);
+         if (Op.stateConstructor) {
+           if (!(zp = new Op.stateConstructor).hasOwnProperty("TTp")) throw new Error(`Component ${Op.name} stateConstructor type does not have property __id`);
+           Object.assign(zp, Op.state, Zp)
+         } else zp = {
+           TTp: pp,
+           ...Op.state,
+           ...Zp
+         };
+ ... (61 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1786-L1796` → after: `L990-L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L990-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L990-L993) · [Before (L1786-L1796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L1786-L1796)

```diff
-       for (const Kx of xx.creatorGames) Kx.scope !== (null === Ex || void 0 === Ex ? void 0 : Ex.game.scope) && Hx.push({
-         scope: Kx.scope,
-         name: Kx.name,
-         current: !1,
-         unlocked: rx(xx, Kx.scope),
-         total: null,
-         achievements: []
-       });
-       return Hx
-     }
- 
+     };
+     var Zp = gp(44259)
+   },
+   44259: pp => {
```

#### 50. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1798-L1804` → after: `L995-L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L995-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L995-L1027) · [Before (L1798-L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L1798-L1804)

```diff
-       const Hx = (0, Kx.i)(Ex);
-       if (!Hx || !(0, Kx.g)(Hx.scope)) return null;
-       const [rx] = vx(xx), Bx = null !== rx && void 0 !== rx && rx.current && rx.scope === Hx.scope ? rx.achievements.find((xx => xx.key === Ex)) : void 0;
-       return Bx ? {
-         ...Bx,
-         gameName: rx.name
-       } : null
+       var gp = pp._map[op];
+       if (delete pp.hash[op], delete pp._map[op], gp === pp.list.length - 1) pp.list.pop(), pp._idList.pop();
+       else {
+         var Zp = pp.list.pop();
+         pp.list[gp] = Zp;
+         var Tp = pp._idList.pop();
+         pp._idList[gp] = Tp, pp._map[Tp] = gp
+       }
+     }
+     pp.exports = class {
+       constructor() {
+         this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
+       }
+       add(pp, op) {
+         if ("number" === typeof this._map[pp]) {
+           var gp = this._map[pp];
+ ... (17 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1807-L1810` → after: `L1030-L1477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1030-L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L1030-L1477) · [Before (L1807-L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L1807-L1810)

```diff
-   42537: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => Tx,
-       f: () => fx
+   44199: pp => {
+     pp.exports = function(pp) {
+       for (var op = new Array(pp), gp = 0; gp < pp; ++gp) op[gp] = gp;
+       return op
+     }
+   },
+   44201: pp => {
+     function op(pp) {
+       return !!pp.constructor && "function" === typeof pp.constructor.isBuffer && pp.constructor.isBuffer(pp)
+     }
+     pp.exports = function(pp) {
+       return null != pp && (op(pp) || function(pp) {
+         return "function" === typeof pp.readFloatLE && "function" === typeof pp.slice && op(pp.slice(0, 0))
+       }(pp) || !!pp._isBuffer)
+     }
+   },
+ ... (432 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1812-L1816` → after: `L1479-L1519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1479-L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L1479-L1519) · [Before (L1812-L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L1812-L1816)

```diff
-     var Kx = Hx(76),
-       rx = Hx(1834),
-       vx = Hx(1326);
-     const Bx = 6e4;
-     let ox = null;
+     var fo = Array.isArray;
+ 
+     function Ko(pp) {
+       return null != pp && function(pp) {
+         return "number" == typeof pp && pp > -1 && pp % 1 == 0 && pp <= Tp
+       }(pp.length) && !pg(pp)
+     }
+     var No = qo || function() {
+       return !1
+     };
+ 
+     function pg(pp) {
+       var op = og(pp) ? Zo.call(pp) : "";
+       return op == ap || op == Bp
+     }
+ 
+ ... (25 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1819-L1846` → after: `L1522-L1528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1522-L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L1522-L1528) · [Before (L1819-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L1819-L1846)

```diff
-       const {
-         userContext: xx,
-         isUserContextUpdating: Ex
-       } = (0, vx.c)(), [Hx, fx] = (0, Kx.useState)(null);
-       return (0, Kx.useEffect)((() => {
-         if (Ex) return;
-         let Hx = !0;
-         return fx(null),
-           function(xx, Ex) {
-             var Hx;
-             if ((null === (Hx = ox) || void 0 === Hx ? void 0 : Hx.userContext) === xx && Ex - ox.requestedAtMs < Bx) return ox.response;
-             const Kx = rx.d.makeSocialApiRequest("/social/get-friends-achievements", xx, {}),
-               vx = {
-                 userContext: xx,
-                 response: Kx,
-                 requestedAtMs: Ex
- ... (12 more removed lines; see GitHub link above)
+       var pp, op = this.stride,
+         gp = new Array(op.length);
+       for (pp = 0; pp < gp.length; ++pp) gp[pp] = [Math.abs(op[pp]), pp];
+       gp.sort(Op);
+       var Zp = new Array(gp.length);
+       for (pp = 0; pp < Zp.length; ++pp) Zp[pp] = gp[pp][1];
+       return Zp
```

#### 54. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1851-L1855` → after: `L1532-L1767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1532-L1767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L1532-L1767) · [Before (L1851-L1855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L1851-L1855)

```diff
-       if (cx) return cx(Ex);
-       const Hx = {
-         achKey: Ex
-       };
-       return rx.d.makeSocialApiRequest("/social/get-achievement-friends", xx, Hx).then((xx => xx.achFriends))
+       var gp = ["View", op, "d", pp].join("");
+       op < 0 && (gp = "View_Nil" + pp);
+       var Tp = "generic" === pp;
+       if (-1 === op) {
+         var zp = "function " + gp + "(a){this.data=a;};var proto=" + gp + ".prototype;proto.dtype='" + pp + "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return  … [truncated]
+         return new Function(zp)()
+       }
+       if (0 === op) {
+         zp = "function " + gp + "(a,d) {this.data = a;this.offset = d};var proto=" + gp + ".prototype;proto.dtype='" + pp + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto … [truncated]
+         return new Function("TrivialArray", zp)(Bp[pp][0])
+       }
+       zp = ["'use strict'"];
+       var Op = Zp(op),
+         ap = Op.map((function(pp) {
+           return "i" + pp
+         })),
+ ... (220 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1858` → after: `L1770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L1770) · [Before (L1858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L1858)

```diff
-   42587: (xx, Ex, Hx) => {
+   43557: (pp, op, gp) => {
```

#### 56. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1860-L1862` → after: `L1772-L1778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1772-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L1772-L1778) · [Before (L1860-L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L1860-L1862)

```diff
-       e: () => cx,
-       h: () => Tx,
-       j: () => px
+       c: () => Cp,
+       g: () => bp,
+       j: () => jp,
+       n: () => ap,
+       o: () => lp,
+       s: () => Ip,
+       v: () => Bp
```
