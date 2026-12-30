# Changed — Bundle Modifications Report (Part 007 / 092)

- **Updated at**: `2026-12-31T00:15 JST`
- **Part**: `7 / 92` (**321** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 006](part-006.md) · [Part 008 →](part-008.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/113.js` (vzkonn.8dead62b → f61kqq.249dffbe · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/113.js` (165 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1)

#### 98. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1252-L1281` → after: `L2739-L2747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2739-L2747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2739-L2747) · [Before (L1252-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1252-L1281)

```diff
-     function Rb(hh, bh, Bh) {
-       var xh, Vh;
-       const kh = null !== (xh = xb(hh.info)) && void 0 !== xh ? xh : {},
-         Oh = "string" === typeof hh.name ? hh.name : "",
-         vh = kh.subtitle;
-       if (Array.isArray(kh.content) && 0 === kh.content.length && !(Array.isArray(vh) && vh.length > 0)) return null;
-       const Zh = "number" === typeof hh.hideNameSeed ? hh.hideNameSeed : null,
-         Rh = "" === Oh || !0 === hh.mesh ? Oh : (0, yh.c)(Oh, !Bh.canSeeRealPlayerNames, Zh);
-       if (!Rh && !kh.content) return null;
-       const oh = "string" === typeof hh.colour ? hh.colour : "default",
-         Th = Object.hasOwn(nh.r, oh) ? nh.r[oh] : void 0,
-         Hh = kh.content ? ih(kh.content, th.DEFAULT_FONT_SIZE, Bh, Th) : [{
-           kind: "text",
-           text: Rh,
-           size: th.DEFAULT_FONT_SIZE,
-           colour: Th
- ... (14 more removed lines; see GitHub link above)
+       function lm() {
+         const {
+           innerWidth: mm,
+           innerHeight: xm
+         } = window, Qm = pm(), am = dm * mm / 100 + Qm.left, Xm = gm.current.offsetHeight || xm, Om = ((0, Jx.k)(mm, xm) ? Pa.j : Pa.i) + Qm.bottom;
+         return {
+           x: Math.min(mm - Im, Math.max(Im, am + Pa.n + fm * mm)),
+           y: Math.min(Xm - Im, Math.max(Im, Xm - Om + hm * Xm))
+         }
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1283-L1419` → after: `L2749-L2801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2749-L2801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2749-L2801) · [Before (L1283-L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1283-L1419)

```diff
-       fh.push(...Hh);
-       const mh = Xh && "" !== Oh ? Bh.socialBadge(Oh) : null;
-       null !== mh && fh.push({
-         kind: "rank",
-         rank: uh.j[mh]
-       }), "number" === typeof hh.cv && fh.push({
-         kind: "text",
-         text: ` ${hh.cv}m`,
-         size: th.DEFAULT_FONT_SIZE,
-         colour: "#cef3ff"
-       });
-       const wh = vh ? ih(vh, th.DEFAULT_SUBTITLE_FONT_SIZE, Bh) : null,
-         Ch = xb(kh.healthbar),
-         Yh = xb(kh.border),
-         Qh = Array.isArray(hh.effects) ? hh.effects.filter((hh => "string" === typeof hh && Vb.has(hh))) : [],
-         Lh = dh(fh, bh, Bh),
- ... (121 more removed lines; see GitHub link above)
+ 
+       function Mm(mm) {
+         cm.current.style.transform = `translate(${mm.x-Im}px, ${mm.y-Im}px)`
+       }
+ 
+       function im(mm) {
+         const xm = cm.current;
+         xm.classList.add("Resting"), xm.classList.remove("AutorunHome"), xm.classList.toggle("Returning", mm), xm.style.display = "fixed_hidden" === Qm ? "none" : "block", Mm(lm())
+       }
+ 
+       function Wm() {
+         var mm;
+         if (null !== (mm = Em.current) && void 0 !== mm && mm.locked) {
+           const mm = cm.current;
+           mm.classList.remove("Resting", "Returning"), mm.classList.add("AutorunHome"), mm.style.display = "block", Mm(lm())
+         } else im(!1)
+ ... (37 more added lines; see GitHub link above)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1421-L1437` → after: `L2803-L2842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2803-L2842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2803-L2842) · [Before (L1421-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1421-L1437)

```diff
-         },
-         bar: (hh, bh) => {
-           const {
-             y: Bh
-           } = Wb, xh = Math.round(nb);
-           if (!Hb || Yh || "never" === (null === Ch || void 0 === Ch ? void 0 : Ch.display) || Math.abs(xh - nb) > 1e-6 || !Number.isInteger(Bh) || !Number.isInteger(eh)) return null;
-           if (gh <= 0 || xh > 0 || xh + Rb < Math.ceil(jh)) return null;
-           if (Xb ??= Math.max(ah(fh, ob, Lh.height, bh), ah(null !== wh && void 0 !== wh ? wh : [], ob + Lh.height, ph.height, bh)), !(Xb <= Bh)) return null;
-           const Vh = {
-             top: Bh,
-             rows: gh
-           };
-           if (null === hh) return {
-             ...Vh,
-             split: 0,
-             fill: 0,
- ... (1 more removed lines; see GitHub link above)
+         } else {
+           em.current = {
+             x: mm.clientX,
+             y: mm.clientY
+           }, cm.current.classList.remove("Resting", "Returning", "AutorunHome"), cm.current.style.display = "block";
+           const xm = gm.current.getBoundingClientRect();
+           Mm({
+             x: mm.clientX - xm.left,
+             y: mm.clientY - xm.top
+           }), Xm && (om.current = {
+             clientX: mm.clientX,
+             clientY: mm.clientY
+           }, Bm())
+         }
+       }
+ 
+ ... (24 more added lines; see GitHub link above)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1439-L1447` → after: `L2844-L2845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2844-L2845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2844-L2845) · [Before (L1439-L1447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1439-L1447)

```diff
-           const kh = Tb(hh),
-             Oh = Dh(kh.fill, bh),
-             vh = kh.back ? Dh(kh.back, bh) : 0;
-           return null === Oh || null === vh ? null : {
-             ...Vh,
-             split: Math.max(0, xh + kh.filled),
-             fill: Oh,
-             back: vh
-           }
+           const mm = km.current;
+           km.current = LQ(Xm, Am.current), km.current !== mm && Om.target(km.current)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1451` → after: `L3003-L3004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3003-L3004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3003-L3004) · [Before (L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1451)

```diff
-     var nb = Bh(734);
+     const Ja = .35,
+       Aa = .22;
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1454-L1455` → after: `L3007-L3036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3007-L3036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3007-L3036) · [Before (L1454-L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1454-L1455)

```diff
-       const bh = /(\d*\.?\d+)px/.exec(hh);
-       return bh ? Number(bh[1]) : null
+       if (mm < .1) return 0;
+       if (mm < Ja) {
+         const xm = (mm - .1) / (Ja - .1);
+         return .06 + .16 * xm * xm
+       }
+       return mm < .85 ? Aa + .78 * (mm - Ja) / .5 : 1
+     }
+     var ka = Qm(42751);
+     class oa extends HQ {
+       constructor() {
+         super(...arguments), this.start = {
+           x: 0,
+           y: 0
+         }, this.moved = !1
+       }
+       press(mm, xm) {
+ ... (14 more added lines; see GitHub link above)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1458-L1459` → after: `L3040-L3041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3040-L3041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3040-L3041) · [Before (L1458-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1458-L1459)

```diff
-     function Wb(hh) {
-       return hh.split(/[\s,]+/).pop()
+     function Ta(mm, xm) {
+       return null === xm ? null : DQ(mm.nativeEvent.changedTouches, xm.id)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1461-L1475` → after: `L3043-L3065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3043-L3065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3043-L3065) · [Before (L1461-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1461-L1475)

```diff
-     let Tb = !1;
-     const Hb = {
-         debug: !1,
-         align: "center",
-         vAlign: "middle",
-         fontSize: 14,
-         fontWeight: "",
-         fontStyle: "",
-         fontVariant: "",
-         font: "Arial",
-         lineHeight: null,
-         justify: !1,
-         drawText: function(hh, bh, Bh, xh, Vh, kh) {
-           if (Vh <= 0 || kh <= 0 || this.fontSize <= 0) return {
-             height: 0
+ 
+     function ra(mm) {
+       let {
+         lockable: xm
+       } = mm;
+       const {
+         t: Qm
+       } = (0, Zm.A)(), am = (0, Om.useRef)(!1);
+       (0, ka.t)(pQ.q.Jump, am);
+       const Xm = (0, Om.useRef)(null),
+         nm = (0, Om.useRef)(null),
+         gm = (0, Om.useRef)(null),
+         Ym = (0, Om.useRef)(null),
+         cm = (0, Om.useRef)(null),
+         Km = (0, Om.useRef)(null),
+         em = (0, Om.useRef)(!1),
+ ... (7 more added lines; see GitHub link above)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1477-L1489` → after: `L3067-L3099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3067-L3099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3067-L3099) · [Before (L1477-L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1477-L1489)

```diff
-           const {
-             contextPx: Oh,
-             scale: vh
-           } = this.setFont(hh);
-           if (1 !== vh) {
-             hh.save();
-             try {
-               return hh.scale(vh, vh), {
-                 height: this.drawLines(hh, bh, Bh / vh, xh / vh, Vh / vh, kh / vh, Oh).height * vh
-               }
-             } finally {
-               hh.restore()
-             }
+           am.current && (Xm.current && (0, kx.j)(Xm.current, !1), Fm(!1, mm))
+         },
+         Vm = Ya(xm, {
+           create: mm => new oa(mm),
+           elementRef: Xm,
+           ringRef: nm,
+           classPrefix: "JumpLock",
+           keptBehindMovementPanels: !1,
+           resizeEnds: !1,
+           onArmed: () => {
+             const mm = Xm.current.getBoundingClientRect(),
+               xm = gm.current.parentElement,
+               Qm = xm.getBoundingClientRect(),
+               am = {
+                 left: Qm.left + xm.clientLeft,
+                 top: Qm.top + xm.clientTop,
+ ... (17 more added lines; see GitHub link above)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1491` → after: `L3101-L3104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3101-L3104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3101-L3104) · [Before (L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1491)

```diff
-           return this.drawLines(hh, bh, Bh, xh, Vh, kh, Oh)
+         }),
+         Dm = mm => {
+           var xm;
+           Ym.current = null, null === (xm = Vm.current) || void 0 === xm || xm.cancel(), bm(mm)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1493-L1529` → after: `L3106-L3136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3106-L3136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3106-L3136) · [Before (L1493-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1493-L1529)

```diff
-         setFont: function(hh) {
-           const {
-             fontStyle: bh,
-             fontVariant: xh,
-             fontWeight: Vh,
-             fontSize: kh,
-             font: Oh
-           } = this, vh = [bh, xh, Vh, `${kh}px`, Oh].filter(Boolean).join(" "), Zh = [
-             [Vh, `${kh}px`, Wb(Oh)].filter(Boolean).join(" "), `${kh}px sans-serif`
-           ], Rh = hh.font, nh = function(hh, bh, Bh) {
-             for (const xh of bh) {
-               hh.font = xh;
-               const bh = ob(hh.font),
-                 Vh = Wb(xh);
-               if (null !== bh && Math.abs(bh - Bh) <= .5 && hh.font.toLowerCase().includes(Vh.toLowerCase())) return xh
-             }
- ... (21 more removed lines; see GitHub link above)
+         um = (0, Sa.e)((() => {
+           Dm()
+         })),
+         Pm = mm => {
+           const xm = Ym.current;
+           var Qm;
+           return null === xm ? null !== (Qm = Vm.current) && void 0 !== Qm && Qm.locked ? null : "lifted" : Ta(mm, xm) ? "lifted" : uQ(mm.nativeEvent.touches, xm.id) ? null : "dropped"
+         };
+       return (0, ym.jsxs)(ka.e, {
+         ref: Xm,
+         slot: ka.h.Jump,
+         className: "JumpKey",
+         onTouchStart: mm => {
+           um.onTouchStart(mm), (0, kx.j)(mm.currentTarget, !0), null === Ym.current || uQ(mm.nativeEvent.touches, Ym.current.id) || Dm();
+           const xm = mm.changedTouches[0];
+           var Qm;
+ ... (15 more added lines; see GitHub link above)
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1532-L1536` → after: `L3140-L3206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3140-L3206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3140-L3206) · [Before (L1532-L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1532-L1536)

```diff
-         shrinkToFit: function(hh, bh, Bh, xh) {
-           const {
-             scale: Vh
-           } = this.setFont(hh), kh = bh => bh.split("\n").reduce(((bh, Bh) => Math.max(bh, hh.measureText(Bh).width * Vh)), 0);
-           if (kh((0, nb.E)(bh)) <= Bh) return 1;
+         onTouchEnd: mm => {
+           var xm;
+           um.onTouchEnd(mm);
+           const Qm = Pm(mm);
+           null !== Qm && ("dropped" !== Qm ? (Ym.current = null, null !== (xm = Vm.current) && void 0 !== xm && xm.lift() ? (0, kx.j)(mm.currentTarget, !1) : bm(mm.nativeEvent)) : Dm(mm.nativeEvent))
+         },
+         onTouchCancel: mm => {
+           um.onTouchCancel(mm), null !== Pm(mm) && Dm(mm.nativeEvent)
+         },
+         children: [(0, ym.jsx)(Nm.d, {
+           name: "arrow-up-from-line"
+         }), xm && (0, ym.jsxs)(ym.Fragment, {
+           children: [(0, ym.jsx)("span", {
+             className: "JumpLockBadge",
+             children: (0, ym.jsx)(Nm.d, {
+               name: "lock"
+ ... (51 more added lines; see GitHub link above)
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1538-L1550` → after: `L3208-L3221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3208-L3221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3208-L3221) · [Before (L1538-L1550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1538-L1550)

```diff
-             text: Oh,
-             rows: vh,
-             rowHeight: Zh
-           } = this.wrapLines(hh, bh, Bh / Vh), Rh = Oh.split("\n"), nh = hh => (hh + 1) * Zh * Vh, oh = hh => "" !== hh.trim(), Wh = vh.findIndex(oh), Th = [...vh].reverse().findIndex(oh), Hh = nh(vh.length - 2 * Wh) > xh + .8 * this.fontSize, th = nh(vh.length - 2 * Th - 2) > xh … [truncated]
-           if (vh.length === Rh.length || !Hh && !th) return 1;
-           const fh = Rh.map((hh => hh.trim()));
-           return 1 === new Set(fh.join("").replaceAll("\ufe0f", "")).size ? 1 : Math.max(.4, Math.min(.99 * Bh / kh(Oh), xh / nh(Rh.length)))
-         },
-         drawLines: function(hh, bh, Bh, xh, Vh, kh, Oh) {
-           const vh = Bh + Vh,
-             Zh = xh + kh;
-           let Rh, nh = xh + kh / 2 + Oh / 2;
-           "right" === this.align ? (Rh = vh, hh.textAlign = "right") : "left" === this.align ? (Rh = Bh, hh.textAlign = "left") : (Rh = Bh + Vh / 2, hh.textAlign = "center");
+             pointerId: Qm
+           } = xm, am = mm => {
+             mm.pointerId !== Qm && cm()
+           };
+           window.addEventListener("pointerdown", am, {
+             capture: !0
+           });
+           let Xm = () => {};
+           if (null === bm.gameBridge.untilState("hotbar")) {
+             const mm = bm.gameBridge.latest("hotbar").selectedSlot;
+             Xm = bm.gameBridge.subscribe("hotbar", (xm => {
+               xm.selectedSlot !== mm && cm()
+             }))
+           }
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1552-L1560` → after: `L3223-L3238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3223-L3238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3223-L3238) · [Before (L1552-L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1552-L1560)

```diff
-             rows: oh,
-             rowHeight: Wh
-           } = this.wrapLines(hh, bh, Vh), Th = Wh * (oh.length - 1), Hh = Th / 2;
-           let th = xh;
-           "top" === this.vAlign ? nh = xh + Oh : "bottom" === this.vAlign ? (nh = Zh - Th, th = Zh) : (th = xh + kh / 2, nh -= Hh), oh.forEach((bh => {
-             bh = bh.trim(), hh.fillText(bh, Rh, nh), nh += Wh
-           })), this.debug && (hh.lineWidth = 3, hh.strokeStyle = "#00909e", hh.strokeRect(Bh, xh, Vh, kh), hh.lineWidth = 2, hh.strokeStyle = "#f6d743", hh.beginPath(), hh.moveTo(Rh, xh), hh.lineTo(Rh, Zh), hh.stroke(), hh.strokeStyle = "#ff6363", hh.beginPath(), hh.moveTo(Bh, th … [truncated]
-           return {
-             height: Th + Wh
+             isTrusted: Om
+           } = xm;
+           gm.current = {
+             pointerId: Qm,
+             ring: Xa(nm.current),
+             stopWatching: () => {
+               window.removeEventListener("pointerdown", am, {
+                 capture: !0
+               }), Xm()
+             },
+             timer: setTimeout((() => {
+               Ym(), (0, lQ.d)(pQ.q.DropStack, {
+                 isTrusted: Om,
+                 timeStamp: performance.now()
+               }) && CQ.f.play("lockLocked")
+             }), RQ)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1563-L1565` → after: `L3241-L3280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3241-L3280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3241-L3280) · [Before (L1563-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1563-L1565)

```diff
-         wrapLines: function(hh, bh, Bh) {
-           for (const Oh of bh) {
-             hh.measureText(Oh).width >= Bh && (bh = bh.replace(Oh, ""))
+         onPointerUp: Km,
+         onPointerCancel: Km,
+         onPointerMove: mm => {
+           null !== gm.current && (gm.current.pointerId !== mm.pointerId || LQ(mm, mm.currentTarget.getBoundingClientRect()) || cm())
+         },
+         children: [(0, ym.jsx)(Nm.d, {
+           name: "hand-holding-box"
+         }), (0, ym.jsx)(Oa, {
+           ref: nm,
+           className: "DropKeyRing"
+         })]
+       }) : null
+     }
+     var Ga = Qm(13691);
+ 
+     function fa(mm) {
+ ... (24 more added lines; see GitHub link above)
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1567-L1589` → after: `L3282-L3343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3282-L3343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3282-L3343) · [Before (L1567-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1567-L1589)

```diff
-           bh = (0, nb.E)(bh);
-           const xh = [],
-             Vh = bh.split("\n"),
-             kh = this.justify ? hh.measureText("\u200a").width : 0;
-           return Vh.forEach((bh => {
-             let Vh = hh.measureText(bh).width;
-             if (Vh <= Bh) xh.push(bh);
-             else {
-               let Oh = bh;
-               const vh = Bh;
-               let Zh, Rh, nh;
-               for (Vh = hh.measureText(Oh).width; Vh > vh;) {
-                 for (Zh = 0, Rh = 0, nh = ""; Rh < vh;) Zh++, nh = Oh.substr(0, Zh), Rh = hh.measureText(nh).width;
-                 Zh--, nh = nh.substr(0, Zh);
-                 const bh = Zh;
-                 if (" " !== Oh.substr(Zh, 1)) {
- ... (7 more removed lines; see GitHub link above)
+         }), [xm, mm]), [xm, () => {
+           Qm(!0)
+         }]
+       }(em);
+       return (0, Om.useEffect)((() => {
+         am && !Xm || (0, Ga.i)(!0)
+       }), [am, Xm]), (0, Om.useEffect)((() => () => {
+         (0, Ga.i)(!0)
+       }), []), Km || Fm ? (0, ym.jsx)("div", {
+         ref: em,
+         className: Km ? gm()("TouchSprintHit", {
+           AtHome: xm
+         }) : void 0,
+         role: "switch",
+         "data-click-sound": "off",
+         "aria-checked": nm,
+ ... (46 more added lines; see GitHub link above)
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1591-L1594` → after: `L3345-L3353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3345-L3353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3345-L3353) · [Before (L1591-L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1591-L1594)

```diff
-           })), {
-             text: bh,
-             rows: xh,
-             rowHeight: this.lineHeight ? this.lineHeight : this.getTextHeight(hh, bh)
+         }, this.onMove = mm => {
+           this.releaseMissing(mm.touches);
+           for (let xm = 0; xm < mm.changedTouches.length; xm++) {
+             const {
+               identifier: Qm,
+               clientX: am,
+               clientY: Xm
+             } = mm.changedTouches[xm], Om = this.followed.get(Qm);
+             Om && Na(Om, am, Xm)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1596-L1619` → after: `L3355-L3358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3355-L3358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3355-L3358) · [Before (L1596-L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1596-L1619)

```diff
-         },
-         getTextHeight: function(hh, bh) {
-           const Bh = hh.textBaseline;
-           hh.textBaseline = "bottom";
-           const {
-             actualBoundingBoxAscent: xh
-           } = hh.measureText(bh);
-           return hh.textBaseline = Bh, xh
-         },
-         justifyLine: function(hh, bh, Bh, xh, Vh) {
-           const kh = bh.trim(),
-             Oh = hh.measureText(kh).width,
-             vh = kh.split(/\s+/).length - 1,
-             Zh = Math.floor((Vh - Oh) / Bh);
-           if (vh <= 0 || Zh <= 0) return kh;
-           const Rh = Math.floor(Zh / vh);
- ... (8 more removed lines; see GitHub link above)
+         }, this.onEnd = mm => {
+           for (let xm = 0; xm < mm.changedTouches.length; xm++) this.release(mm.changedTouches[xm].identifier)
+         }, this.onVisibilityChange = () => {
+           document.hidden && this.releaseAll()
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1621-L1623` → after: `L3360-L3407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3360-L3407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3360-L3407) · [Before (L1621-L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1621-L1623)

```diff
-       },
-       tb = 256,
-       fb = 1024,
+       }
+       start() {
+         const mm = {
+           passive: !0
+         };
+         return document.addEventListener("touchstart", this.onStart, mm), document.addEventListener("touchmove", this.onMove, mm), document.addEventListener("touchend", this.onEnd, mm), document.addEventListener("touchcancel", this.onEnd, mm), document.addEventListener("visibilit … [truncated]
+           document.removeEventListener("touchstart", this.onStart), document.removeEventListener("touchmove", this.onMove), document.removeEventListener("touchend", this.onEnd), document.removeEventListener("touchcancel", this.onEnd), document.removeEventListener("visibilitychang … [truncated]
+         }
+       }
+       releaseMissing(mm) {
+         for (const xm of [...this.followed.keys()]) uQ(mm, xm) || this.release(xm)
+       }
+       releaseAll() {
+         for (const mm of [...this.followed.keys()]) this.release(mm)
+       }
+       release(mm) {
+ ... (32 more added lines; see GitHub link above)
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1625-L1626` → after: `L3409-L3410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3409-L3410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3409-L3410) · [Before (L1625-L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1625-L1626)

```diff
-         width: 1,
-         height: 7 / 8
+         android: "touchHint:threeFingerAndroid",
+         ios: "touchHint:threeFingerIos"
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1628-L1645` → after: `L3412-L3413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3412-L3413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3412-L3413) · [Before (L1628-L1645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1628-L1645)

```diff
-     var Kb = Bh(8281);
-     const mb = {
-       leaderboard: ""
-     };
-     var wb = Bh(42162),
-       lb = Bh(42065);
-     const Cb = 2048,
-       ib = 256,
-       Yb = 10,
-       Qb = 4,
-       Lb = 65536,
-       pb = new TextDecoder;
-     let db = wb.r,
-       Ib = -1;
-     const Jb = new Map,
-       Sb = new Map;
- ... (2 more removed lines; see GitHub link above)
+     let Ba = 0,
+       pa = !1;
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1647-L1672` → after: `L3415-L3449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3415-L3449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3415-L3449) · [Before (L1647-L1672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1647-L1672)

```diff
-     function gb(hh, bh) {
-       const Bh = Nb.encode(JSON.stringify(bh)),
-         xh = new Uint8Array(Bh.length + 1);
-       return xh[0] = hh, xh.set(Bh, 1), xh
-     }
-     const Fb = {
-         name: "Ag",
-         info: null,
-         colour: "default",
-         ranks: [],
-         effects: [],
-         health: .5,
-         cv: null,
-         hideNameSeed: null
-       },
-       sb = [gb(lb.c.Nametag, Fb), gb(lb.c.Nametag, {
- ... (10 more removed lines; see GitHub link above)
+     function la() {
+       const mm = new Set;
+       let xm = -1 / 0,
+         Qm = -1 / 0,
+         am = null,
+         Om = 0;
+       const nm = () => {
+           mm.clear()
+         },
+         gm = nm => {
+           if (nm.touches.length > 0) return;
+           for (let xm = 0; xm < nm.changedTouches.length; xm++) mm.add(nm.changedTouches[xm].identifier);
+           const gm = mm.size;
+           if (gm < 3 || !(0, na.H)()) return;
+           if (Om = gm, null !== am) return;
+           const Ym = performance.now(),
+ ... (19 more added lines; see GitHub link above)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1674-L1678` → after: `L3451-L3452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3451-L3452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3451-L3452) · [Before (L1674-L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1674-L1678)

```diff
-         shown: null
-       }), ...xh.d.map(((hh, bh) => gb(lb.c.Board, {
-         shared: {
-           text: "Ag",
-           textSize: bh
+         Ym = () => {
+           Qm = performance.now()
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1680-L1682` → after: `L3454-L3471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3454-L3471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3454-L3471) · [Before (L1680-L1682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1680-L1682)

```diff
-         w: 0,
-         h: 0
-       })))];
+         cm = () => {
+           xm = performance.now()
+         },
+         Km = {
+           capture: !0,
+           passive: !0
+         };
+       return document.addEventListener("touchstart", nm, Km), document.addEventListener("touchcancel", gm, Km), document.addEventListener("visibilitychange", Ym), window.addEventListener("blur", cm), window.addEventListener("resize", Ym), window.addEventListener("orientationchang … [truncated]
+         document.removeEventListener("touchstart", nm, Km), document.removeEventListener("touchcancel", gm, Km), document.removeEventListener("visibilitychange", Ym), window.removeEventListener("blur", cm), window.removeEventListener("resize", Ym), window.removeEventListener("ori … [truncated]
+       }
+     }
+     var Ma = Qm(42761);
+     const ia = () => {
+       const mm = (0, sx.j)(),
+         xm = (0, Cm.z)(),
+         Qm = (0, Mm.i)();
+ ... (2 more added lines; see GitHub link above)
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1685-L1696` → after: `L3474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3474) · [Before (L1685-L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1685-L1696)

```diff
-       wb.k.load().then((() => {
-         if (hh()) return;
-         const bh = "undefined" === typeof document ? (0, Oh.f)(1, 1, {
-           willReadFrequently: !0
-         }) : document.createElement("canvas").getContext("2d", {
-           willReadFrequently: !0
-         });
-         bh && function(hh) {
-           const bh = sb.map((bh => rb(bh, hh)));
-           Mb(sb[0], Ub())
-         }(bh.canvas)
-       }))
+       (0, MQ.n)(mm.x, mm.y), 0 === mm.x && 0 === mm.y || Fm.k.LK("stickMoved")
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1698` → after: `L3476-L3532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3476-L3532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3476-L3532) · [Before (L1698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1698)

```diff
-     let zb = wb.w;
+     const ja = (0, Om.memo)((function() {
+         const mm = ia(),
+           xm = (0, Gx.b)(),
+           {
+             joystickMode: Qm,
+             touchSpeedCurve: am,
+             autorun: Xm
+           } = (0, tm.s)(["clientEscMenuOptions"]).clientEscMenuOptions;
+         return (0, Om.useEffect)((() => ((0, iQ.e)(pQ.t.TouchControls, pQ.t.TouchControls), () => {
+           (0, iQ.e)(pQ.t.TouchControls, 0), (0, MQ.n)(0, 0)
+         })), []), (0, Om.useEffect)(la, []), (0, ym.jsx)("div", {
+           className: gm()("TouchMovementWrapper", {
+             Hidden: mm,
+             UnderInventory: xm
+           }),
+           "data-camera-keeper": "",
+ ... (41 more added lines; see GitHub link above)
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1701` → after: `L3535-L3553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3535-L3553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3535-L3553) · [Before (L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1701)

```diff
-       Jb.clear(), Sb.clear()
+       const mm = (0, Jm.j)("canCrouch"),
+         xm = (0, qm.k)("crouching"),
+         {
+           keyRef: Qm,
+           handlers: am
+         } = (0, ka.r)(pQ.q.Crouch, !1 !== mm),
+         Xm = (0, Ma.g)();
+       return !1 === mm ? null : (0, ym.jsx)(ka.e, {
+         ref: Qm,
+         slot: ka.h.Crouch,
+         className: gm()("CrouchKey", {
+           CrouchKeyHinted: Xm
+         }),
+         lit: xm,
+         ...am,
+         children: (0, ym.jsx)(Nm.d, {
+ ... (3 more added lines; see GitHub link above)
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1704-L1706` → after: `L3556-L3573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3556-L3573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3556-L3573) · [Before (L1704-L1706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1704-L1706)

```diff
-     function Db(hh, bh) {
-       const Bh = hh.get(bh);
-       return void 0 !== Bh && (hh.delete(bh), hh.set(bh, Bh)), Bh
+     function La() {
+       const {
+         t: mm
+       } = (0, Zm.A)(), xm = (0, Jm.j)("canUseZoomKey"), {
+         keyRef: Qm,
+         handlers: am
+       } = (0, ka.r)(pQ.q.Zoom, !1 !== xm);
+       return !1 === xm ? null : (0, ym.jsx)(ka.e, {
+         ref: Qm,
+         slot: ka.h.Zoom,
+         className: "ZoomKey",
+         role: "img",
+         "aria-label": mm("touchKeys:zoom"),
+         ...am,
+         children: (0, ym.jsx)(Nm.d, {
+           name: "magnifying-glass-plus"
+ ... (2 more added lines; see GitHub link above)
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1709-L1710` → after: `L3594-L3604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3594-L3604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3594-L3604) · [Before (L1709-L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1709-L1710)

```diff
-     function jb(hh, bh, Bh) {
-       hh.set(bh, Bh), hh.size > ib && hh.delete(hh.keys().next().value)
+     function aX(mm, xm, Qm, am) {
+       return {
+         id: JSON.stringify(xm),
+         render: Xm => (0, ym.jsx)(gX, {
+           code: mm,
+           slot: Xm,
+           icon: xm,
+           label: am,
+           hidden: Qm
+         })
+       }
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1715-L1733` → after: `L3646-L22071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3646-L22071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3646-L22071) · [Before (L1715-L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1715-L1733)

```diff
-         rest: Bh,
-         health: xh
-       } = function(hh) {
-         const bh = hh.lastIndexOf(eh) + eh.length,
-           Bh = hh.indexOf(",", bh),
-           xh = hh.slice(bh, Bh),
-           Vh = "null" === xh ? null : Number(xh);
-         return bh < eh.length || Bh < 0 || Number.isNaN(Vh) ? {
-           rest: hh,
-           health: jh(JSON.parse(hh).health)
-         } : {
-           rest: hh.slice(0, bh) + hh.slice(Bh),
-           health: jh(Vh)
-         }
-       }(hh);
-       let Vh = Db(Jb, Bh);
- ... (3 more removed lines; see GitHub link above)
+         t: Km
+       } = (0, Zm.A)(), {
+         gun: em,
+         aimable: Fm,
+         chargeName: bm,
+         dashName: Vm
+       } = (0, qm.k)("heldItemAim"), Dm = (0, qm.k)("gliderBoostFuel"), {
+         canFly: um,
+         flying: Pm
+       } = (0, qm.k)("flight"), tm = (0, Jm.j)("touchscreenActionButton"), Am = (0, aa.E)((0, ya.c)().hudElements, "extra"), km = em ? Ca : tm, om = Fm ? {
+         icon: Ra,
+         label: Km("touchKeys:aim")
+       } : null, Sm = null !== bm ? {
+         icon: [{
+           icon: bm
+         }]
+ ... (18410 more added lines; see GitHub link above)
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1736-L1749` → after: `L22074-L22078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22074-L22078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22074-L22078) · [Before (L1736-L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1736-L1749)

```diff
- 
-     function Gb(hh, bh, Bh) {
-       if (hh === lb.c.Nametag) {
-         const {
-           layout: hh,
-           health: xh
-         } = eb(bh, Bh);
-         return hh && {
-           width: hh.width,
-           height: hh.height,
-           draw: bh => {
-             hh.draw(bh, xh)
-           }
-         }
+     const um = new class {
+       constructor() {
+         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Ym.k.subscribe("appManagerUpdated|soundVolume", (mm => {
+           for (const xm of Object.values(this.stereoSounds)) xm.setGlobalVolume(mm)
+         }))
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1751-L1766` → after: `L22080-L22081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22080-L22081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22080-L22081) · [Before (L1751-L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1751-L1766)

```diff
-       if (hh === lb.c.MultilineText) {
-         var Vh;
-         const hh = JSON.parse(bh),
-           xh = JSON.stringify(null !== (Vh = hh.box) && void 0 !== Vh ? Vh : null),
-           kh = "number" === typeof hh.shown ? hh.shown : null;
-         let Oh = Db(Sb, xh);
-         void 0 === Oh && (Oh = qh(hh.box, Bh, db), jb(Sb, xh, Oh));
-         const vh = null === kh ? null : Math.min(Math.max(0, Math.floor(kh)), Oh.chars),
-           Zh = Oh;
-         return {
-           width: Zh.width,
-           height: Zh.height,
-           draw: hh => {
-             Zh.draw(hh, vh)
-           }
-         }
+       play(mm, xm) {
+         return this.loadSound(this.stereoSounds, mm).play(xm)
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1768-L1822` → after: `L22083-L22102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22083-L22102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22083-L22102) · [Before (L1768-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1768-L1822)

```diff
-       if (hh === lb.c.Board) return function(hh, bh) {
-         var Bh;
-         if (!bh.canSeePlayerWrittenText) return null;
-         const {
-           shared: Vh,
-           w: kh = 0,
-           h: Oh = 0
-         } = hh, vh = !kh;
-         let Zh;
-         if (vh) {
-           var Rh, nh;
-           Zh = null !== (Rh = null === Vh || void 0 === Vh || null === (nh = Vh.text) || void 0 === nh ? void 0 : nh.toString()) && void 0 !== Rh ? Rh : ""
-         } else {
-           if ("string" !== typeof(null === Vh || void 0 === Vh ? void 0 : Vh.text)) return null;
-           Zh = Vh.text
-         }
- ... (39 more removed lines; see GitHub link above)
+       preload(mm) {
+         const xm = (0, am.n)(mm) ? [mm] : (0, am.u)(mm);
+         if (0 === xm.length) throw new Error(`Invalid sound name ${mm} (no sound has it or starts with it)`);
+         for (const Qm of xm) this.loadSound(this.stereoSounds, Qm)
+       }
+       preloadAtIdle(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : em.f;
+         const Qm = mm.filter((mm => !this.idlePreloads.has(mm)));
+         for (const Xm of Qm) this.idlePreloads.add(Xm);
+         const am = this.idlePreloadGeneration;
+         (0, ym.d)(Qm, {
+           ...xm,
+           bQ: () => am !== this.idlePreloadGeneration,
+           fetchFile: mm => {
+             this.idlePreloads.delete(mm);
+             try {
+ ... (4 more added lines; see GitHub link above)
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1825-L1826` → after: `L22114-L22126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22114-L22126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22114-L22126) · [Before (L1825-L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1825-L1826)

```diff
-       }(JSON.parse(bh), db, Cb);
-       throw new Error(`unknown text plane kind ${hh}`)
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
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1829-L1830` → after: `L22175-L22191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22175-L22191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22175-L22191) · [Before (L1829-L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1829-L1830)

```diff
-     function yb(hh, bh) {
-       ab < Yb && (ab++, console.warn(`[bloxd-wasm-client] ${hh}`, bh))
+     function km(mm) {
+       return `team-${mm.iconName}`
+     }
+     const om = new Map;
+     for (const [Gm, fm] of Object.entries(Am)) {
+       const mm = km(fm),
+         xm = Jm.s[Gm];
+       xm && om.set(xm.toLowerCase(), {
+         icon: mm,
+         mainRGB: "transparent",
+         chatTag: [],
+         nameTag: {
+           iconRGB: "white",
+           iconShadowRGB: "black"
+         },
+         visible: !0
+ ... (1 more added lines; see GitHub link above)
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1832` → after: `L22193-L22194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22193-L22194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22193-L22194) · [Before (L1832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1832)

```diff
-     const Pb = 2 ** Math.floor(Math.log2(Cb));
+     let Sm = !1;
+     const Tm = new Set;
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1834-L1884` → after: `L22196-L22199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22196-L22199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22196-L22199) · [Before (L1834-L1884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1834-L1884)

```diff
-     function rb(hh, bh) {
-       let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         xh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       try {
-         if (hh.length < 2) return [0, 0];
-         const Zh = (0, Oh.e)(bh);
-         if (!Zh) return [0, 0];
-         const Rh = zb();
-         Rh !== Ib && (Ib = Rh, cb());
-         const [nh] = hh, oh = pb.decode(hh.subarray(1));
-         nh !== lb.c.Board && nh !== lb.c.Leaderboard || (db.boardDrawn(oh, nh === lb.c.Leaderboard), db.canSeePlayerWrittenText && db.glyphsShown(oh));
-         const Wh = nh === lb.c.Leaderboard && (0, kh.m)("boards") ? performance.now() : null;
-         let Th;
-         Zh.save();
-         try {
-           Th = Gb(nh, oh, Zh)
- ... (35 more removed lines; see GitHub link above)
+     function rm(mm) {
+       if (mm !== Sm) {
+         Sm = mm;
+         for (const mm of Tm) mm()
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1888-L1889` → after: `L22203-L22205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22203-L22205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22203-L22205) · [Before (L1888-L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1888-L1889)

```diff
-     function Ub() {
-       return zb() >>> 0
+     function dm(mm) {
+       var xm;
+       return "string" === typeof mm && Sm && null !== (xm = om.get(mm.toLowerCase())) && void 0 !== xm ? xm : null
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1912-L1917` → after: `L22209-L22210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22209-L22210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22209-L22210) · [Before (L1912-L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1912-L1917)

```diff
-       let bh = kh[hh];
-       const Bh = hh.split(" ");
-       if (Bh.splice(Bh.length - 2, 2), Bh.length > 0) {
-         const hh = Bh.join(" "),
-           xh = Vh[hh];
-         xh && (bh = xh)
+       return Tm.add(mm), () => {
+         Tm.delete(mm)
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1922-L1923` → after: `L22216-L22217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22216-L22217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22216-L22217) · [Before (L1922-L1923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1922-L1923)

```diff
-       e: () => kh,
-       g: () => xh
+       c: () => nm,
+       e: () => Om
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1925-L1948` → after: `L22219-L22233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22219-L22233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22219-L22233) · [Before (L1925-L1948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1925-L1948)

```diff
-     const Vh = {
-         Black: [29, 29, 33],
-         Red: [176, 46, 38],
-         Green: [94, 124, 22],
-         Brown: [131, 84, 50],
-         Blue: [60, 68, 170],
-         Purple: [137, 50, 184],
-         Cyan: [22, 156, 156],
-         "Light Gray": [157, 157, 151],
-         Gray: [71, 79, 82],
-         Pink: [243, 139, 170],
-         Lime: [128, 199, 31],
-         Yellow: [254, 216, 61],
-         "Light Blue": [58, 179, 218],
-         Magenta: [199, 78, 189],
-         Orange: [249, 128, 29],
- ... (8 more removed lines; see GitHub link above)
+     var am = Qm(42145);
+     let Xm = null;
+ 
+     function Om(mm) {
+       Xm = mm
+     }
+ 
+     function nm() {
+       const mm = Xm;
+       if (void 0 === (null === mm || void 0 === mm ? void 0 : mm.Qp)) return null;
+       if ((0, am.j)(mm)) return !1;
+       try {
+         return mm.Qp()
+       } catch (xm) {
+         return (0, am.l)(mm, xm), !1
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1951` → after: `L22237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22237) · [Before (L1951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1951)

```diff
-   42156: (hh, bh, Bh) => {
+   41957: (mm, xm, Qm) => {
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1956-L1960` → after: `L22241-L22245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22241-L22245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22241-L22245) · [Before (L1956-L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1956-L1960)

```diff
-       I: () => lh,
-       d: () => Vh,
-       h: () => Hh,
-       k: () => Oh,
-       l: () => th,
+       G: () => om,
+       c: () => fm,
+       g: () => tm,
+       i: () => Gm,
+       m: () => Sm,
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1965-L1966` → after: `L22249-L22250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22249-L22250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22249-L22250) · [Before (L1965-L1966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1965-L1966)

```diff
-       t: () => nh,
-       w: () => oh
+       w: () => hm,
+       z: () => Tm
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1968-L1984` → after: `L22252-L22290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22252-L22290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22252-L22290) · [Before (L1968-L1984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1968-L1984)

```diff
-     var xh = Bh(2598);
-     const Vh = [{
-       numLines: 7,
-       charsPerLine: 16,
-       uiFontSize: 3.3,
-       ingameFontSize: 25
-     }, {
-       numLines: 5,
-       charsPerLine: 11,
-       uiFontSize: 4.6,
-       ingameFontSize: 36
-     }, {
-       numLines: 3,
-       charsPerLine: 7,
-       uiFontSize: 7.5,
-       ingameFontSize: 58
- ... (1 more removed lines; see GitHub link above)
+     var am = Qm(7826);
+     const Xm = 30,
+       Om = 4,
+       nm = 10,
+       gm = 5,
+       Ym = 3;
+     let cm = 0,
+       Km = [],
+       ym = !1,
+       em = !1,
+       Fm = null,
+       bm = !1,
+       Vm = Number.NEGATIVE_INFINITY,
+       Dm = [],
+       um = [],
+       Pm = [];
+ ... (23 more added lines; see GitHub link above)
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1987` → after: `L22293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22293) · [Before (L1987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1987)

```diff
-       return (0, xh.l)(hh.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
+       mm && !em && (em = !0, Fm = performance.now())
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1990-L1995` → after: `L22296-L22297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22296-L22297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22296-L22297) · [Before (L1990-L1995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1990-L1995)

```diff
-     function Oh(hh, bh) {
-       const {
-         numLines: Bh,
-         charsPerLine: xh
-       } = Vh[bh];
-       return Yh(hh, Bh, xh, !1)
+     function Zm() {
+       return Fm
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2001-L2005` → after: `L22300-L22301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22300-L22301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22300-L22301) · [Before (L2001-L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L2001-L2005)

```diff
-     function nh(hh, bh) {
-       return {
-         width: Math.min(hh, Rh) - 2 * Zh,
-         height: Math.min(bh, Rh) - 2 * Zh
-       }
+     function km(mm) {
+       bm = mm
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2008-L2017` → after: `L22304-L22305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22304-L22305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22304-L22305) · [Before (L2008-L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L2008-L2017)

```diff
-     function oh(hh, bh, Bh) {
-       const xh = nh(hh, bh),
-         {
-           numLines: kh,
-           charsPerLine: Oh
-         } = Vh[Bh];
-       return {
-         numLines: Math.max(1, Math.floor(kh / vh * xh.height)),
-         charsPerLine: Math.max(1, Math.floor(Oh * xh.width))
-       }
+     function om() {
+       return bm
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2020-L2025` → after: `L22308-L22313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22308-L22313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22308-L22313) · [Before (L2020-L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L2020-L2025)

```diff
-     function Wh(hh, bh, Bh, xh) {
-       const {
-         numLines: Vh,
-         charsPerLine: kh
-       } = oh(Bh, xh, bh);
-       return Yh(hh, Vh, kh, !1)
+     function Sm(mm) {
+       ym = mm
+     }
+ 
+     function Tm() {
+       return cm > 0
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2037` → after: `L22317-L22323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22317-L22323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22317-L22323) · [Before (L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L2037)

```diff
-       return hh.slice(0, Hh)
+       if ((0, am.c)(mm), cm + Km.length > 0) {
+         const xm = sm() ? um.length < Ym ? 0 : Math.min(...um) : 0;
+         if (ym || mm - Vm < function(mm, xm) {
+             return Math.max(1e3 / mm, nm * xm)
+           }(Math.min(cm > 0 ? Xm : 1 / 0, ...Km.map((mm => mm.fps))), xm) - Om) return !1
+       }
+       return Vm = mm, !0
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2044-L2045` → after: `L22327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22327) · [Before (L2044-L2045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L2044-L2045)

```diff
-       const bh = Math.max(0, Kh - hh);
-       return Math.min(fh, bh)
+       return mm.costAware
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2048-L2049` → after: `L22330-L22331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22330-L22331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22330-L22331) · [Before (L2048-L2049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L2048-L2049)

```diff
-     function wh(hh, bh) {
-       return hh.slice(0, mh(bh))
+     function sm() {
+       return 0 === cm && Km.length > 0 && Km.every(dm)
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2069-L2074` → after: `L22334-L22340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22334-L22340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22334-L22340) · [Before (L2069-L2074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L2069-L2074)

```diff
-     function Ch(hh, bh) {
-       const {
-         numLines: Bh,
-         charsPerLine: xh
-       } = lh[bh];
-       return Yh(hh, Bh, xh, !1)
+     function Gm() {
+       const mm = {
+         draws: 0,
+         costMs: 0,
+         maxMs: 0
+       };
+       return Pm.push(mm), () => (Pm = Pm.filter((xm => xm !== mm)), mm)
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2077-L2079` → after: `L22343-L22346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22343-L22346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22343-L22346) · [Before (L2077-L2079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L2077-L2079)

```diff
-     function ih(hh, bh) {
-       var Bh;
-       return (null !== (Bh = hh.codePointAt(bh)) && void 0 !== Bh ? Bh : 0) > 65535
+     function fm(mm) {
+       return Dm.push(mm), () => {
+         Dm = Dm.filter((xm => xm !== mm))
+       }
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2082-L2093` → after: `L22349-L22359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22349-L22359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22349-L22359) · [Before (L2082-L2093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L2082-L2093)

```diff
-     function Yh(hh, bh, Bh, xh, Vh) {
-       (Vh || xh) && (hh = hh.slice(0, null !== Vh && void 0 !== Vh ? Vh : bh * Bh));
-       const kh = hh.split("\n");
-       if (kh.length > bh && kh.splice(bh, kh.length - bh), !xh)
-         for (let Oh = 0; Oh < kh.length; Oh++) {
-           const hh = kh[Oh];
-           if (hh.length > Bh) {
-             const xh = Bh > 1 && ih(hh, Bh - 1) ? Bh - 1 : Bh;
-             kh[Oh] = hh.substring(0, xh), kh.length < bh && kh.splice(Oh + 1, 0, hh.substring(xh))
-           }
-         }
-       return kh.join("\n")
+     function hm(mm) {
+       sm() && (um.push(mm), um.length > gm && um.shift());
+       for (const am of Pm) am.draws++, am.costMs += mm, am.maxMs = Math.max(am.maxMs, mm);
+       if (0 === Dm.length) return;
+       const xm = Dm;
+       Dm = [];
+       for (const am of xm) try {
+         am()
+       } catch (Qm) {
+         console.warn("[bloxd-previews] an after-draw callback threw", Qm)
+       }
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2096-L2115` → after: `L22362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22362) · [Before (L2096-L2115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L2096-L2115)

```diff
-   42090: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => Vh,
-       e: () => th,
-       f: () => Hh,
-       j: () => oh
-     });
-     var xh = Bh(39936);
-     const Vh = !1,
-       kh = 12e3,
-       Oh = 101,
-       vh = xh.c,
-       Zh = (() => {
-         const hh = (kh / 1e3) ** (1 / (Oh - 2)),
-           bh = 1e3 / vh,
-           Bh = [0, 0];
- ... (4 more removed lines; see GitHub link above)
+   43048: (mm, xm, Qm) => {
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2117` → after: `L22364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22364) · [Before (L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L2117)

```diff
-       return hh < Oh ? Zh[hh + 1] - Zh[hh] : kh
+       return mm.includes("Leaf Bed")
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2121` → after: `L22368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22368) · [Before (L2121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L2121)

```diff
-       return hh <= Oh ? Zh[Math.max(hh, 1)] : Zh[Oh] + (hh - Oh) * kh
+       return / Bed(?: Head)?(?:\||$)/.test(mm) && !am(mm)
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2125-L2154` → after: `L22372-L22373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22372-L22373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22372-L22373) · [Before (L2125-L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L2125-L2154)

```diff
-       let bh;
-       if (hh >= Zh[Oh]) bh = Oh + Math.floor((hh - Zh[Oh]) / kh);
-       else
-         for (bh = 1; Zh[bh + 1] <= hh;) bh++;
-       return {
-         level: bh,
-         xpIntoLevel: hh - nh(bh),
-         xpForNextLevel: Rh(bh)
-       }
-     }
-     const Wh = [
-         ["plain", 1],
-         ["bronze", 10],
-         ["silver", 20],
-         ["gold", 30],
-         ["diamond", 40],
- ... (14 more removed lines; see GitHub link above)
+       return mm.includes(" Strongbed")
+     }
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2157-L2163` → after: `L22376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22376) · [Before (L2157-L2163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L2157-L2163)

```diff
-       return Th[function(hh) {
-         var bh;
-         return (null !== (bh = Wh.findLast((bh => {
-           let [, Bh] = bh;
-           return hh >= Bh
-         }))) && void 0 !== bh ? bh : Wh[0])[0]
-       }(hh)]
+       return am(mm) || Xm(mm) || Om(mm)
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2169-L2173` → after: `L22379-L22383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22379-L22383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22379-L22383) · [Before (L2169-L2173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L2169-L2173)

```diff
-       c: () => xh,
-       g: () => Vh
-     });
-     const xh = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
-       Vh = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
+       d: () => nm,
+       f: () => am,
+       j: () => Om,
+       k: () => Xm
+     })
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2175` → after: `L22385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22385) · [Before (L2175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L2175)

```diff
-   39936: (hh, bh, Bh) => {
+   43046: (mm, xm, Qm) => {
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2177` → after: `L22387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22387) · [Before (L2177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L2177)

```diff
-       c: () => xh
+       b: () => gm
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2179` → after: `L22389-L22425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22389-L22425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22389-L22425) · [Before (L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L2179)

```diff
-     const xh = 10
+     var am = Qm(43048),
+       Xm = Qm(10442);
+     let Om = null;
+ 
+     function nm() {
+       if (null !== Om) return Om;
+       const mm = [],
+         xm = [],
+         Qm = [],
+         nm = [];
+       for (const Om of Object.keys(Xm.m))(0, am.f)(Om) ? mm.push(Om) : (0, am.k)(Om) && xm.push(Om), (0, am.j)(Om) && Qm.push(Om), (Om.includes(" Bed Head") || Om.includes(" Strongbed Head")) && nm.push(Om);
+       return Om = {
+         leafBeds: mm,
+         woolBeds: xm,
+         strongBeds: Qm,
+         beds: [...mm, ...xm, ...Qm],
+ ... (21 more added lines; see GitHub link above)
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2181-L2185` → after: `L22427-L22440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22427-L22440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22427-L22440) · [Before (L2181-L2185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L2181-L2185)

```diff
-   8430: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => xh
-     });
-     const xh = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "R … [truncated]
+   14783: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
+   },
+   22884: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm … [truncated]
+   },
+   24780: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
+   },
+   24789: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
+   },
+   24794: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2187-L2188` → after: `L22442-L22443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22442-L22443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22442-L22443) · [Before (L2187-L2188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L2187-L2188)

```diff
-   42179: (hh, bh, Bh) => {
-     hh.exports = Bh.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
+   24798: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAMUlEQVR4nGMwsIpkIAYzoAn8R8MM2BSiK/qPrJiQov8wxWQrxMkm2USiPUNS8OANcADc3H37DfNNQQAAAABJRU5ErkJggg=="
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2190-L2191` → after: `L22445-L22446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22445-L22446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22445-L22446) · [Before (L2190-L2191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L2190-L2191)

```diff
-   42181: (hh, bh, Bh) => {
-     hh.exports = Bh.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+   24800: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAKElEQVR4nGMwsIpkIAYzIHH+48AMyApxKfoPU0yRQgZsYkNJIcEABwCQU3/5LLo7QwAAAABJRU5ErkJggg=="
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/114.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/114.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/114.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/114.js#L2)

```diff
- export const ids = [114];
+ export const ids = [114, 298, 317];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L4-L6` → after: `L4-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L4-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/114.js#L4-L24) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/114.js#L4-L6)

```diff
-   8290: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       reportCarriedGlLossWait: () => Vh
+   42086: (mm, xm, Qm) => {
+     function am(mm) {
+       return "CubeBlock" === mm || "SlabBlock" === mm || "StairsBlock" === mm
+     }
+ 
+     function Xm(mm) {
+       return am(mm) || "TwoDBlock" === mm
+     }
+     Qm.d(xm, {
+       e: () => am,
+       f: () => Xm
+     })
+   },
+   8415: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => gm,
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L8` → after: `L26-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L26-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/114.js#L26-L128) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/114.js#L8)

```diff
-     var xh = Bh(7370);
+     var am = Qm(1747),
+       Xm = Qm(8420);
+     const Om = "skyblock_hub";
+ 
+     function nm() {
+       var mm;
+       const xm = (0, am.e)();
+       return xm.gameNameWithVariation !== Om || null === xm.websocketUrl ? null : `${xm.websocketUrl} ${null!==(mm=xm.lobbyName)&&void 0!==mm?mm:""}`
+     }
+     const gm = new Map([
+         ["richest", "rich"],
+         ["skill_level_v2_foraging", "forag"],
+         ["skill_level_v2_combat", "combat"],
+         ["skill_level_v2_mining", "mining"],
+         ["skill_level_v2_farming", "farm"],
+         ["skill_level_v2_fishing", "fish"]
+ ... (87 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L12` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/114.js#L192-L193) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/114.js#L12)

```diff
-         (0, xh.b)(hh.message, hh.code, void 0, {}, {})
+         const Qm = JSON.parse(mm);
+         return Qm && "object" === typeof Qm ? Qm : xm
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L14` → after: `L195-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L195-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/114.js#L195-L425) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/114.js#L14)

```diff
-         console.warn("Couldn't report the last page's WebGL context wait", bh)
+         return void 0 !== Qm && console.error(`Couldn't parse ${Qm}`, am), xm
+       }
+     }
+ 
+     function ym(mm) {
+       return Km(mm, null, "a leaderboard's rows")
+     }
+ 
+     function em(mm, xm) {
+       var Qm, am;
+       return null !== xm && void 0 !== xm ? xm : {
+         status: null !== (Qm = mm.status) && void 0 !== Qm ? Qm : "loading",
+         entries: null !== (am = mm.entries) && void 0 !== am ? am : []
+       }
+     }
+ 
+ ... (215 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/115.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/115.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L4-L332` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/115.js#L4-L6) · [Before (L4-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/115.js#L4-L332)

```diff
-   8306: hh => {
-     function bh(hh) {
-       return hh instanceof Map ? hh.clear = hh.delete = hh.set = function() {
-         throw new Error("map is read-only")
-       } : hh instanceof Set && (hh.add = hh.clear = hh.delete = function() {
-         throw new Error("set is read-only")
-       }), Object.freeze(hh), Object.getOwnPropertyNames(hh).forEach((Bh => {
-         const xh = hh[Bh],
-           Vh = typeof xh;
-         "object" !== Vh && "function" !== Vh || Object.isFrozen(xh) || bh(xh)
-       })), hh
-     }
-     class Bh {
-       constructor(hh) {
-         void 0 === hh.data && (hh.data = {}), this.data = hh.data, this.isMatchIgnored = !1
-       }
- ... (313 more removed lines; see GitHub link above)
+   8429: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       reportCarriedGlLossWait: () => Xm
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L334-L450` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/115.js#L8) · [Before (L334-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/115.js#L334-L450)

```diff
- 
-     function ch(hh, bh) {
-       "." === hh.input[hh.index - 1] && bh.ignoreMatch()
-     }
- 
-     function Dh(hh, bh) {
-       void 0 !== hh.className && (hh.scope = hh.className, delete hh.className)
-     }
- 
-     function jh(hh, bh) {
-       bh && hh.beginKeywords && (hh.wW = "\\b(" + hh.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", hh.__beforeBegin = ch, hh.keywords = hh.keywords || hh.beginKeywords, delete hh.beginKeywords, void 0 === hh.relevance && (hh.relevance = 0))
-     }
- 
-     function eh(hh, bh) {
-       Array.isArray(hh.illegal) && (hh.illegal = th(...hh.illegal))
-     }
- ... (101 more removed lines; see GitHub link above)
+     var am = Qm(7534);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L453-L477` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/115.js#L11-L14) · [Before (L453-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/115.js#L453-L477)

```diff
-       function bh(bh, Bh) {
-         return new RegExp(nh(bh), "m" + (hh.case_insensitive ? "i" : "") + (hh.unicodeRegex ? "u" : "") + (Bh ? "g" : ""))
-       }
-       class Bh {
-         constructor() {
-           this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
-         }
-         addRule(hh, bh) {
-           bh.position = this.position++, this.matchIndexes[this.matchAt] = bh, this.regexes.push([bh, hh]), this.matchAt += fh(hh) + 1
-         }
-         compile() {
-           0 === this.regexes.length && (this.exec = () => null);
-           const hh = this.regexes.map((hh => hh[1]));
-           this.matcherRe = bh(Kh(hh, {
-             joinWith: "|"
-           }), !0), this.lastIndex = 0
- ... (9 more removed lines; see GitHub link above)
+       try {
+         (0, am.b)(mm.message, mm.code, void 0, {}, {})
+       } catch (xm) {
+         console.warn("Couldn't report the last page's WebGL context wait", xm)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/116.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/116.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L4-L18` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L4) · [Before (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/116.js#L4-L18)

```diff
-   8318: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => th
-     });
-     const xh = '# Callbacks\n\nPlayers can use World Code in custom worlds get functions they\'ve written to run when game events happen. These special functions are called callbacks. The world code can be viewed by pressing F8 by default. Initially the world code will have this  … [truncated]
-       Vh = '# Client Options\n\nA player\'s "Client Options" impact what they are capable of doing in the world. For example you can give them a double jump by setting the player\'s `airJumpCount` to `1`. Alternatively their health bar can be increased by setting their `maxHealth … [truncated]
-       kh = '# Entity Settings\n\nAn "Entity Setting" impacts how a player sees or interacts with another player or entity.\nE.g. Player 1 could have an otherEntitySetting for entity 2 as opacity set to 0.5. This means player 1 sees entity 2 as partly see-through. Player1 is the r … [truncated]
-       Oh = '# Mob Settings\n\nThese impact the behaviour of mobs, what they look like, and how they sound. These can either be set on a per-mob basis or the default can be set for all mobs of a particular type.\nThese API methods allow you to modify mob settings:\n\n```js\n/**\n  … [truncated]
-       vh = '# Vehicle Settings\n\nA vehicle is something you get into and ride, like a boat or a kart. A physics type is a list of settings describing how something moves - its weight, speed, steering, and so on. The two are separate: riding a vehicle normally changes your physic … [truncated]
-       Zh = "# API Reference\n\n## addCustomKillfeedMessage\nAdd a custom killfeed message to the killfeed\n\n### Parameters:\n| Parameter | Type | Description |\n|-----------|------|-------------|\n| killer | ` { eId: EntityId } \\| { name: string; colour: string } ` | The entity … [truncated]
-     var Rh = Bh(8320),
-       nh = Bh(8327);
-     const oh = '# How-Tos\n\nThis contains a quick list of tutorials for some features that may be harder to understand on first glance.\n\n## Variations\n\nCustom games now support *variations*, which allow you to create your own alterations of gameplay.\n\n### Custom Games\n\nI … [truncated]
-       Wh = '# Snippets\n\nShort pieces of code to copy into a code block and change to suit your world. In a code block or board, `myId` is the player who ran it. In World Code, use the player ID a callback is given instead.\n\n## Make the player jump\n\nSets the player\'s veloci … [truncated]
- 
+   8443: mm => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L20` → after: `L6-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L6-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L6-L22) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/116.js#L20)

```diff
-       return hh.split("\n").filter((hh => hh.startsWith("## "))).map((hh => hh.replace(/^## (.+)$/gm, "$1").trim()))
+       return mm instanceof Map ? mm.clear = mm.delete = mm.set = function() {
+         throw new Error("map is read-only")
+       } : mm instanceof Set && (mm.add = mm.clear = mm.delete = function() {
+         throw new Error("set is read-only")
+       }), Object.freeze(mm), Object.getOwnPropertyNames(mm).forEach((Qm => {
+         const am = mm[Qm],
+           Xm = typeof am;
+         "object" !== Xm && "function" !== Xm || Object.isFrozen(am) || xm(am)
+       })), mm
+     }
+     class Qm {
+       constructor(mm) {
+         void 0 === mm.data && (mm.data = {}), this.data = mm.data, this.isMatchIgnored = !1
+       }
+       ignoreMatch() {
+         this.isMatchIgnored = !0
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L24` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L26) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/116.js#L24)

```diff
-       return hh.split("\n").map(((hh, bh) => 0 === bh ? hh.trim() : hh.trim().replace(/^# ?/gm, " "))).join("\n\n")
+       return mm.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L131-L134` → after: `L30-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L30-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L30-L140) · [Before (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/116.js#L131-L134)

```diff
-       try {
-         return decodeURIComponent(hh.slice(1))
-       } catch {
-         return hh.slice(1)
+       const xm = Object.create(null);
+       for (const Om in mm) xm[Om] = mm[Om];
+       for (var Qm = arguments.length, am = new Array(Qm > 1 ? Qm - 1 : 0), Xm = 1; Xm < Qm; Xm++) am[Xm - 1] = arguments[Xm];
+       return am.forEach((function(mm) {
+         for (const Qm in mm) xm[Qm] = mm[Qm]
+       })), xm
+     }
+     const Om = mm => !!mm.scope;
+     class nm {
+       constructor(mm, xm) {
+         this.buffer = "", this.classPrefix = xm.classPrefix, mm.walk(this)
+       }
+       addText(mm) {
+         this.buffer += am(mm)
+       }
+       openNode(mm) {
+ ... (95 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L139` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L145) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/116.js#L139)

```diff
-       return hh.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
+       return mm ? "string" === typeof mm ? mm : mm.source : null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L143-L144` → after: `L148-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L148-L149) · [Before (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/116.js#L143-L144)

```diff
-     function vh(hh, bh) {
-       return 2 === hh.length ? bh.replace(/^ (.*) $/, "$1") : bh
+     function ym(mm) {
+       return bm("(?=", mm, ")")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L148` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L153) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/116.js#L148)

```diff
-       return "" === hh.trim()
+       return bm("(?:", mm, ")*")
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L152-L154` → after: `L157-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L157-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L157-L171) · [Before (L152-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/116.js#L152-L154)

```diff
-       const bh = [];
-       for (const Bh of hh.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) bh.length > 0 && bh[bh.length - 1].endsWith("\\") ? bh[bh.length - 1] += `|${Bh}` : bh.push(Bh);
-       return bh.map((hh => hh.trim().replaceAll("\\|", "|")))
+       return bm("(?:", mm, ")?")
+     }
+ 
+     function bm() {
+       for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
+       return xm.map((mm => Km(mm))).join("")
+     }
+ 
+     function Vm() {
+       for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
+       const am = function(mm) {
+         const xm = mm[mm.length - 1];
+         return "object" === typeof xm && xm.constructor === Object ? (mm.splice(mm.length - 1, 1), xm) : {}
+       }(xm);
+       return "(" + (am.capture ? "" : "?:") + xm.map((mm => Km(mm))).join("|") + ")"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L160-L170` → after: `L175-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L175-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L175-L194) · [Before (L160-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/116.js#L160-L170)

```diff
-       const bh = [],
-         Bh = [{
-           indent: -1,
-           items: bh
-         }];
-       let xh = null;
-       for (const Vh of hh) {
-         const hh = Vh.match(nh);
-         if (!hh) {
-           xh && (xh.text += ` ${Vh.trim()}`);
-           continue
+       return new RegExp(mm.toString() + "|").exec("").length - 1
+     }
+     const um = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;
+ 
+     function Pm(mm, xm) {
+       let {
+         joinWith: Qm
+       } = xm, am = 0;
+       return mm.map((mm => {
+         am += 1;
+         const xm = am;
+         let Qm = Km(mm),
+           Xm = "";
+         for (; Qm.length > 0;) {
+           const mm = um.exec(Qm);
+           if (!mm) {
+ ... (4 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L172-L179` → after: `L196-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L196-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L196-L302) · [Before (L172-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/116.js#L172-L179)

```diff
-         const bh = hh[1].replace(/\t/g, "  ").length;
-         for (; bh <= Bh[Bh.length - 1].indent;) Bh.pop();
-         xh = {
-           text: hh[3].trim(),
-           children: []
-         }, Bh[Bh.length - 1].items.push(xh), Bh.push({
-           indent: bh,
-           items: xh.children
+         return Xm
+       })).map((mm => `(${mm})`)).join(Qm)
+     }
+     const tm = "[a-zA-Z]\\w*",
+       Jm = "[a-zA-Z_]\\w*",
+       Am = "\\b\\d+(\\.\\d+)?",
+       Zm = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
+       km = "\\b(0b[01]+)",
+       om = {
+         yy: "\\\\[\\s\\S]",
+         relevance: 0
+       },
+       Sm = {
+         scope: "string",
+         yy: "'",
+         end: "'",
+ ... (91 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L182` → after: `L356-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L356-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L356-L449) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/116.js#L182)

```diff
-       return bh
+     }
+ 
+     function jm(mm, xm) {
+       void 0 === mm.relevance && (mm.relevance = 1)
+     }
+     const qm = (mm, xm) => {
+         if (!mm.beforeMatch) return;
+         if (mm.starts) throw new Error("beforeMatch cannot be used with starts");
+         const Qm = Object.assign({}, mm);
+         Object.keys(mm).forEach((xm => {
+           delete mm[xm]
+         })), mm.keywords = Qm.keywords, mm.yy = bm(Qm.beforeMatch, ym(Qm.yy)), mm.starts = {
+           relevance: 0,
+           contains: [Object.assign(Qm, {
+             endsParent: !0
+           })]
+ ... (78 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L186-L193` → after: `L453-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L453-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L453-L458) · [Before (L186-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/116.js#L186-L193)

```diff
-       const bh = hh.replace(/\r\n/g, "\n").split("\n"),
-         Bh = [];
-       let xh = 0;
-       for (; xh < bh.length;) {
-         const hh = bh[xh];
-         if (Zh(hh)) {
-           xh++;
-           continue
+       function xm(xm, Qm) {
+         return new RegExp(Km(xm), "m" + (mm.case_insensitive ? "i" : "") + (mm.unicodeRegex ? "u" : "") + (Qm ? "g" : ""))
+       }
+       class Qm {
+         constructor() {
+           this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L195-L204` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L460-L461) · [Before (L195-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/116.js#L195-L204)

```diff
-         const Vh = hh.match(/^\s*```\s*(\w*)\s*$/);
-         if (Vh) {
-           const hh = [];
-           for (xh++; xh < bh.length && !/^\s*```\s*$/.test(bh[xh]);) hh.push(bh[xh]), xh++;
-           xh++, Bh.push({
-             kind: "code",
-             lang: Vh[1] || "text",
-             code: hh.join("\n").replace(/\s+$/, "")
-           });
-           continue
+         addRule(mm, xm) {
+           xm.position = this.position++, this.matchIndexes[this.matchAt] = xm, this.regexes.push([xm, mm]), this.matchAt += Dm(mm) + 1
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L206-L215` → after: `L463-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L463-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L463-L468) · [Before (L206-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/116.js#L206-L215)

```diff
-         const Oh = hh.match(/^(#{1,6})\s+(.+?)\s*#*$/);
-         if (Oh) {
-           const hh = Oh[2].trim();
-           Bh.push({
-             kind: "heading",
-             level: Oh[1].length,
-             text: hh,
-             anchor: kh(hh)
-           }), xh++;
-           continue
+         compile() {
+           0 === this.regexes.length && (this.exec = () => null);
+           const mm = this.regexes.map((mm => mm[1]));
+           this.matcherRe = xm(Pm(mm, {
+             joinWith: "|"
+           }), !0), this.lastIndex = 0
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L217-L221` → after: `L470-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L470-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L470-L476) · [Before (L217-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/116.js#L217-L221)

```diff
-         if (/^\s*(-{3,}|\*{3,})\s*$/.test(hh)) {
-           Bh.push({
-             kind: "rule"
-           }), xh++;
-           continue
+         exec(mm) {
+           this.matcherRe.lastIndex = this.lastIndex;
+           const xm = this.matcherRe.exec(mm);
+           if (!xm) return null;
+           const Qm = xm.findIndex(((mm, xm) => xm > 0 && void 0 !== mm)),
+             am = this.matchIndexes[Qm];
+           return xm.splice(0, Qm), Object.assign(xm, am)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L223-L232` → after: `L478-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L478-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L478-L481) · [Before (L223-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/116.js#L223-L232)

```diff
-         if (hh.trim().startsWith("|") && xh + 1 < bh.length && /^\s*\|[\s:|-]+\|\s*$/.test(bh[xh + 1])) {
-           const Vh = Rh(hh),
-             kh = [];
-           for (xh += 2; xh < bh.length && bh[xh].trim().startsWith("|");) kh.push(Rh(bh[xh])), xh++;
-           Bh.push({
-             kind: "table",
-             header: Vh,
-             rows: kh
-           });
-           continue
+       }
+       class am {
+         constructor() {
+           this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L234-L241` → after: `L483-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L483-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L483-L489) · [Before (L234-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/116.js#L234-L241)

```diff
-         if (hh.startsWith(">")) {
-           const hh = [];
-           for (; xh < bh.length && bh[xh].startsWith(">");) hh.push(bh[xh].replace(/^>\s?/, "")), xh++;
-           Bh.push({
-             kind: "quote",
-             blocks: Th(hh.join("\n"))
-           });
-           continue
+         getMatcher(mm) {
+           if (this.multiRegexes[mm]) return this.multiRegexes[mm];
+           const xm = new Qm;
+           return this.rules.slice(mm).forEach((mm => {
+             let [Qm, am] = mm;
+             return xm.addRule(Qm, am)
+           })), xm.compile(), this.multiRegexes[mm] = xm, xm
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L243-L250` → after: `L491-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L491-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L491-L492) · [Before (L243-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/116.js#L243-L250)

```diff
-         const vh = hh.match(oh);
-         if (vh) {
-           Bh.push({
-             kind: "image",
-             alt: vh[1],
-             src: vh[2]
-           }), xh++;
-           continue
+         resumingScanAtSamePosition() {
+           return 0 !== this.regexIndex
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L252-L261` → after: `L494-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L494-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L494-L509) · [Before (L252-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/116.js#L252-L261)

```diff
-         if (nh.test(hh)) {
-           const Vh = [],
-             kh = /^\s*\d+\./.test(hh);
-           for (; xh < bh.length && !Zh(bh[xh]) && (nh.test(bh[xh]) || /^\s+\S/.test(bh[xh]));) Vh.push(bh[xh]), xh++;
-           Bh.push({
-             kind: "list",
-             ordered: kh,
-             items: Wh(Vh)
-           });
-           continue
+         considerAll() {
+           this.regexIndex = 0
+         }
+         addRule(mm, xm) {
+           this.rules.push([mm, xm]), "yy" === xm.type && this.count++
+         }
+         exec(mm) {
+           const xm = this.getMatcher(this.regexIndex);
+           xm.lastIndex = this.lastIndex;
+           let Qm = xm.exec(mm);
+           if (this.resumingScanAtSamePosition())
+             if (Qm && Qm.index === this.lastIndex);
+             else {
+               const xm = this.getMatcher(0);
+               xm.lastIndex = this.lastIndex + 1, Qm = xm.exec(mm)
+             } return Qm && (this.regexIndex += Qm.position + 1, this.regexIndex === this.count && this.considerAll()), Qm
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L270` → after: `L512-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L512-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L512-L546) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/116.js#L270)

```diff
-       return Bh
+       if (mm.compilerExtensions || (mm.compilerExtensions = []), mm.contains && mm.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
+       return mm.classNameAliases = Xm(mm.classNameAliases || {}),
+         function Qm(Om, nm) {
+           const gm = Om;
+           if (Om.isCompiled) return gm;
+           [lm, Wm, Xx, qm].forEach((mm => mm(Om, nm))), mm.compilerExtensions.forEach((mm => mm(Om, nm))), Om.__beforeBegin = null, [Mm, im, jm].forEach((mm => mm(Om, nm))), Om.isCompiled = !0;
+           let Ym = null;
+           return "object" === typeof Om.keywords && Om.keywords.$pattern && (Om.keywords = Object.assign({}, Om.keywords), Ym = Om.keywords.$pattern, delete Om.keywords.$pattern), Ym = Ym || /\w+/, Om.keywords && (Om.keywords = Lm(Om.keywords, mm.case_insensitive)), gm.keywordPat … [truncated]
+             return function(mm) {
+               mm.variants && !mm.cachedVariants && (mm.cachedVariants = mm.variants.map((function(xm) {
+                 return Xm(mm, {
+                   variants: null
+                 }, xm)
+               })));
+               if (mm.cachedVariants) return mm.cachedVariants;
+               if (nx(mm)) return Xm(mm, {
+ ... (19 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L274-L284` → after: `L550-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L550-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L550-L583) · [Before (L274-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/116.js#L274-L284)

```diff
-       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
-       const Bh = Th(hh);
-       let xh = "";
-       const Vh = [],
-         kh = [],
-         Oh = new Map;
-       for (const Rh of Bh) {
-         if ("heading" === Rh.kind) {
-           var vh;
-           const hh = (null !== (vh = Oh.get(Rh.anchor)) && void 0 !== vh ? vh : 0) + 1;
-           Oh.set(Rh.anchor, hh), hh > 1 && (Rh.anchor = `${Rh.anchor}-${hh}`)
+       return !!mm && (mm.endsWithParent || nx(mm.starts))
+     }
+     class gx extends Error {
+       constructor(mm, xm) {
+         super(mm), this.name = "HTMLInjectionError", this.html = xm
+       }
+     }
+     const Yx = am,
+       vx = Xm,
+       cx = Symbol("nomatch"),
+       Kx = function(mm) {
+         const am = Object.create(null),
+           Xm = Object.create(null),
+           Om = [];
+         let nm = !0;
+         const gm = "Could not find the language '{}', did you forget to load/include a language module?",
+ ... (18 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L286-L288` → after: `L585-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L585-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L585-L596) · [Before (L286-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/116.js#L286-L288)

```diff
-         if ("heading" === Rh.kind && 1 === Rh.level && !xh) {
-           xh = Rh.text;
-           continue
+ 
+         function um(mm, xm, Qm) {
+           let am = "",
+             Xm = "";
+           "object" === typeof xm ? (am = mm, Qm = xm.ignoreIllegals, Xm = xm.language) : (xx("10.7.0", "highlight(lang, code, ...args) has been deprecated."), xx("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), Xm … [truncated]
+           const Om = {
+             code: am,
+             language: Xm
+           };
+           Tm("before:highlight", Om);
+           const nm = Om.result ? Om.result : Pm(Om.language, Om.code, Qm);
+           return nm.code = Om.code, Tm("after:highlight", nm), nm
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L290-L295` → after: `L598-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L598-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L598-L795) · [Before (L290-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/116.js#L290-L295)

```diff
-         if ("heading" === Rh.kind && Rh.level <= bh) {
-           kh.push({
-             heading: Rh,
-             blocks: []
-           });
-           continue
+ 
+         function Pm(mm, xm, Xm, Om) {
+           const Ym = Object.create(null);
+ 
+           function cm() {
+             if (!Tm.keywords) return void dm.addText(sm);
+             let mm = 0;
+             Tm.keywordPatternRe.lastIndex = 0;
+             let xm = Tm.keywordPatternRe.exec(sm),
+               Qm = "";
+             for (; xm;) {
+               Qm += sm.substring(mm, xm.index);
+               const Xm = Zm.case_insensitive ? xm[0].toLowerCase() : xm[0],
+                 Om = (am = Xm, Tm.keywords[am]);
+               if (Om) {
+                 const [mm, am] = Om;
+ ... (182 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L297-L304` → after: `L797-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L797-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L797-L874) · [Before (L297-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/116.js#L297-L304)

```diff
-         const hh = kh.at(-1);
-         hh ? hh.blocks.push(Rh) : Vh.push(Rh)
-       }
-       const Zh = hh => {
-         for (;
-           "rule" === (null === (bh = hh.at(-1)) || void 0 === bh ? void 0 : bh.kind);) {
-           var bh;
-           hh.pop()
+ 
+         function tm(mm, xm) {
+           xm = xm || Km.languages || Object.keys(am);
+           const Qm = function(mm) {
+               const xm = {
+                 value: Yx(mm),
+                 illegal: !1,
+                 relevance: 0,
+                 _top: Ym,
+                 _emitter: new Km.__emitter(Km)
+               };
+               return xm._emitter.addText(mm), xm
+             }(mm),
+             Xm = xm.filter(km).filter(Sm).map((xm => Pm(xm, mm, !1)));
+           Xm.unshift(Qm);
+           const Om = Xm.sort(((mm, xm) => {
+ ... (62 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L307-L308` → after: `L1189-L1217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R1189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L1189-L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L1189-L1217) · [Before (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/116.js#L307-L308)

```diff
-       Zh(Vh);
-       for (const Rh of kh) Zh(Rh.blocks);
+       var Um;
+       const Nm = {
+           yy: xm.concat(/\./, xm.lookahead(xm.concat(Qm, /(?![0-9A-Za-z$_(])/))),
+           end: Qm,
+           excludeBegin: !0,
+           keywords: "prototype",
+           className: "property",
+           relevance: 0
+         },
+         wm = {
+           match: [/get|set/, /\s+/, Qm, /(?=\()/],
+           className: {
+             1: "keyword",
+             3: "title.function"
+           },
+           contains: [{
+ ... (13 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L310-L312` → after: `L1219-L1322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R1219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L1219-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L1219-L1322) · [Before (L310-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/116.js#L310-L312)

```diff
-         title: xh,
-         intro: Vh,
-         sections: kh
+         name: "JavaScript",
+         aliases: ["js", "jsx", "mjs", "cjs"],
+         keywords: bm,
+         exports: {
+           PARAMS_CONTAINS: rm,
+           CLASS_REFERENCE: Gm
+         },
+         illegal: /#(?![$_A-z])/,
+         contains: [mm.SHEBANG({
+           label: "shebang",
+           binary: "node",
+           relevance: 5
+         }), {
+           label: "use_strict",
+           className: "meta",
+           relevance: 10,
+ ... (88 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L317-L327` → after: `L1340-L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R1340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L1340-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L1340-L1669) · [Before (L317-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/116.js#L317-L327)

```diff
-       return [{
-         heading: null,
-         blocks: hh.intro
-       }, ...hh.sections.map((hh => ({
-         heading: hh.heading,
-         blocks: hh.blocks
-       })))]
-     }
- 
-     function fh(hh) {
-       return hh.flatMap((hh => "code" === hh.kind ? [hh] : "quote" === hh.kind ? fh(hh.blocks) : []))
+       const xm = mm.regex,
+         Qm = am,
+         ym = "<>",
+         em = "</>",
+         Fm = {
+           yy: /<[A-Za-z0-9\\._:-]+/,
+           end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
+           isTrulyOpeningTag: (mm, xm) => {
+             const Qm = mm[0].length + mm.index,
+               am = mm.input[Qm];
+             if ("<" === am || "," === am) return void xm.ignoreMatch();
+             let Xm;
+             ">" === am && (((mm, xm) => {
+               let {
+                 after: Qm
+               } = xm;
+ ... (314 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L331-L349` → after: `L1673-L1723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R1673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L1673-L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L1673-L1723) · [Before (L331-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/116.js#L331-L349)

```diff
-       switch (hh.kind) {
-         case "heading":
-         case "paragraph":
-           return hh.text;
-         case "code":
-           return hh.code;
-         case "table":
-           return [hh.header, ...hh.rows].map((hh => hh.join(" "))).join(" ");
-         case "list": {
-           const bh = hh => hh.map((hh => `${hh.text} ${bh(hh.children)}`)).join(" ");
-           return bh(hh.items)
-         }
-         case "quote":
-           return hh.blocks.map(Xh).join(" ");
-         case "image":
-           return hh.alt;
- ... (3 more removed lines; see GitHub link above)
+       const xm = mm.regex,
+         Qm = ym(mm),
+         nm = am,
+         gm = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
+         Ym = {
+           yy: [/namespace/, /\s+/, mm.IDENT_RE],
+           beginScope: {
+             1: "keyword",
+             3: "title.class"
+           }
+         },
+         em = {
+           beginKeywords: "interface",
+           end: /\{/,
+           excludeEnd: !0,
+           keywords: {
+ ... (35 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/117.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/117.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L4-L5` → after: `L4-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L4-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/117.js#L4-L350) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/117.js#L4-L5)

```diff
-   8320: hh => {
-     hh.exports = '# Block Names (1641 blocks)\n#\n# Each block name listed below is the ROOT block - use it exactly as shown (no suffix).\n# Some blocks also have meta variants, indicated by codes in brackets.\n#\n# ROOT BLOCK: Use the block name exactly as listed (e.g. "Maple Do … [truncated]
+   8462: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Vm
+     });
+     const am = '# Callbacks\n\nPlayers can use World Code in custom worlds get functions they\'ve written to run when game events happen. These special functions are called callbacks. The world code can be viewed by pressing F8 by default. Initially the world code will have this  … [truncated]
+       Xm = '# Client Options\n\nA player\'s "Client Options" impact what they are capable of doing in the world. For example you can give them a double jump by setting the player\'s `airJumpCount` to `1`. Alternatively their health bar can be increased by setting their `maxHealth … [truncated]
+       Om = '# Entity Settings\n\nAn "Entity Setting" impacts how a player sees or interacts with another player or entity.\nE.g. Player 1 could have an otherEntitySetting for entity 2 as opacity set to 0.5. This means player 1 sees entity 2 as partly see-through. Player1 is the r … [truncated]
+       nm = '# Mob Settings\n\nThese impact the behaviour of mobs, what they look like, and how they sound. These can either be set on a per-mob basis or the default can be set for all mobs of a particular type.\nThese API methods allow you to modify mob settings:\n\n```js\n/**\n  … [truncated]
+       gm = '# Vehicle Settings\n\nA vehicle is something you get into and ride, like a boat or a kart. A physics type is a list of settings describing how something moves - its weight, speed, steering, and so on. The two are separate: riding a vehicle normally changes your physic … [truncated]
+       Ym = "# API Reference\n\n## addCustomKillfeedMessage\nAdd a custom killfeed message to the killfeed\n\n### Parameters:\n| Parameter | Type | Description |\n|-----------|------|-------------|\n| killer | ` { eId: EntityId } \\| { name: string; colour: string } ` | The entity … [truncated]
+     var cm = Qm(8470),
+       Km = Qm(8475);
+     const ym = '# How-Tos\n\nThis contains a quick list of tutorials for some features that may be harder to understand on first glance.\n\n## Variations\n\nCustom games now support *variations*, which allow you to create your own alterations of gameplay.\n\n### Custom Games\n\nI … [truncated]
+       em = '# Snippets\n\nShort pieces of code to copy into a code block and change to suit your world. In a code block or board, `myId` is the player who ran it. In World Code, use the player ID a callback is given instead.\n\n## Make the player jump\n\nSets the player\'s veloci … [truncated]
+ 
+     function Fm(mm) {
+ ... (331 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/118.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/118.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/118.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/118.js#L4-L5)

```diff
-   8327: hh => {
-     hh.exports = "# Item Names (1572 items)\n\nWood Pickaxe\nStone Pickaxe\nIron Pickaxe\nGold Pickaxe\nDiamond Pickaxe\nMoonstone Pickaxe\nGolem Pickaxe\nWood Axe\nStone Axe\nIron Axe\nGold Axe\nDiamond Axe\nMoonstone Axe\nArtisan Axe\nWood Spade\nStone Spade\nIron Spade\nGold S … [truncated]
+   8470: mm => {
+     mm.exports = '# Block Names (1641 blocks)\n#\n# Each block name listed below is the ROOT block - use it exactly as shown (no suffix).\n# Some blocks also have meta variants, indicated by codes in brackets.\n#\n# ROOT BLOCK: Use the block name exactly as listed (e.g. "Maple Do … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/119.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/119.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/119.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/119.js#L2)

```diff
- export const ids = [119, 150];
+ export const ids = [119];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L4-L32636` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/119.js#L4-L9) · [Before (L4-L32636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/119.js#L4-L32636)

```diff
-     10168: (hh, bh, Bh) => {
-       Bh.d(bh, {
-         c: () => mh
-       });
-       var xh = Bh(52),
-         Vh = Bh(1924),
-         kh = Bh(1965),
-         Oh = Bh(3026),
-         vh = Bh(1388),
-         Zh = Bh(1937),
-         Rh = Bh(1815),
-         nh = Bh(1835),
-         oh = Bh(1326),
-         Wh = Bh.n(oh),
-         Th = Bh(10163),
-         Hh = Bh(1364);
- ... (32617 more removed lines; see GitHub link above)
+   8475: mm => {
+     mm.exports = "# Item Names (1572 items)\n\nWood Pickaxe\nStone Pickaxe\nIron Pickaxe\nGold Pickaxe\nDiamond Pickaxe\nMoonstone Pickaxe\nGolem Pickaxe\nWood Axe\nStone Axe\nIron Axe\nGold Axe\nDiamond Axe\nMoonstone Axe\nArtisan Axe\nWood Spade\nStone Spade\nIron Spade\nGold S … [truncated]
+   }
+ };
+ Object.freeze(modules);
+ for (const mm in modules) Object.freeze(modules[mm]);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/120.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/120.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/120.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/120.js#L2)

```diff
- export const ids = [120];
+ export const ids = [120, 151];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L4-L4704` → after: `L4-L32636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L4-L32636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/120.js#L4-L32636) · [Before (L4-L4704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/120.js#L4-L4704)

```diff
-   8351: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       default: () => xh
-     });
-     const xh = String.raw`export interface GameApi {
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
- ... (4685 more removed lines; see GitHub link above)
+     10288: (mm, xm, Qm) => {
+       Qm.d(xm, {
+         b: () => tm
+       });
+       var am = Qm(54),
+         Xm = Qm(1934),
+         Om = Qm(1994),
+         nm = Qm(3112),
+         gm = Qm(1394),
+         Ym = Qm(1949),
+         cm = Qm(1809),
+         Km = Qm(1835),
+         ym = Qm(1349),
+         em = Qm.n(ym),
+         Fm = Qm(10277),
+         bm = Qm(1375);
+ ... (32617 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/121.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/121.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/121.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/121.js#L4-L7)

```diff
-   8437: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => fh,
-       i: () => Xh
+   8491: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       default: () => am
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L9-L1284` → after: `L8-L4700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8-L4700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/121.js#L8-L4700) · [Before (L9-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/121.js#L9-L1284)

```diff
-     var xh = Bh(1326),
-       Vh = Bh.n(xh),
-       kh = Bh(52),
-       Oh = Bh(1467),
-       vh = Bh(8443),
-       Zh = Bh(2601),
-       Rh = Bh(4869),
-       nh = Bh(8451),
-       oh = Bh(1364);
-     const Wh = new WeakMap;
-     let Th = 0;
- 
-     function Hh(hh) {
-       let bh = Wh.get(hh);
-       return void 0 === bh && (bh = Th++, Wh.set(hh, bh)), bh
-     }
- ... (1260 more removed lines; see GitHub link above)
+     const am = String.raw`export interface GameApi {
+ 		/** The ID of the player running the code.
+ 		 *
+ 		 * Lobby code usually has nobody running it, so this is null.
+ 		 */
+ 		myId: string | null
+ 		/** The position of the code block or press to code board */
+ 		thisPos: [number, number, number]
+ 		/** The owner of the current custom lobby */
+ 		lobbyOwnerId: string | null
+ 		/**
+  * Get position of a player / entity.
+  * @param entityId
+  */
+ getPosition(entityId: EntityId): Pos
+ /**
+ ... (4677 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/122.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/122.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994)

#### 1. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/122.js#L4)

```diff
-   8389: (hh, bh, Bh) => {
+   8570: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L6-L110` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L6-L7) · [Before (L6-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/122.js#L6-L110)

```diff
-       $b: () => Tb,
-       $c: () => Hb,
-       Ac: () => wh,
-       Ad: () => ph,
-       Bb: () => xh.Z,
-       Bc: () => tb,
-       Be: () => Zh,
-       C: () => Yh,
-       Cb: () => Dh,
-       Cd: () => xh.Cc,
-       Ce: () => sh,
-       D: () => xh.y,
-       Ec: () => Vh.n,
-       Ed: () => xh.Ec,
-       Ee: () => wb,
-       Fd: () => bb,
- ... (89 more removed lines; see GitHub link above)
+       c: () => Dm,
+       g: () => um
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L112-L116` → after: `L9-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L9-L19) · [Before (L112-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/122.js#L112-L116)

```diff
-     var xh = Bh(8393),
-       Vh = Bh(4835);
-     const kh = Math.round(1e3 / xh.Ic),
-       Oh = 4,
-       vh = 2;
+     var am = Qm(1349),
+       Xm = Qm.n(am),
+       Om = Qm(54),
+       nm = Qm(1469),
+       gm = Qm(8578),
+       Ym = Qm(2653),
+       cm = Qm(5067),
+       Km = Qm(8583),
+       ym = Qm(1375);
+     const em = new WeakMap;
+     let Fm = 0;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L118-L119` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L21-L23) · [Before (L118-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/122.js#L118-L119)

```diff
-     function Zh() {
-       return crypto.getRandomValues(new Uint32Array(vh))
+     function bm(mm) {
+       let xm = em.get(mm);
+       return void 0 === xm && (xm = Fm++, em.set(mm, xm)), xm
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L142` → after: `L27-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L27-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L27-L40) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/122.js#L142)

```diff
-       return (hh.nametagsHidden ? ih.NametagsHidden : 0) | (hh.crouchToggle ? ih.CrouchToggle : 0) | (hh.bhopDisabled ? ih.BhopDisabled : 0) | (hh.disableBobbing ? ih.DisableBobbing : 0) | (hh.ezTowering ? ih.EzTowering | ih.EzTowerJump : 0) | (hh.ezBridging ? ih.EzBridging : 0)  … [truncated]
+       let {
+         piece: xm
+       } = mm;
+       return "space" === xm.kind ? (0, ym.jsx)(ym.Fragment, {
+         children: xm.text
+       }) : (0, ym.jsx)("span", {
+         className: "DialogueWord",
+         style: {
+           "--word-delay": `${xm.delayMs}ms`
+         },
+         children: (0, ym.jsx)(gm.b, {
+           text: "icon" === xm.kind ? `[[${xm.icon}]]` : xm.text
+         })
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L181-L186` → after: `L44-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L44-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L44-L116) · [Before (L181-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/122.js#L181-L186)

```diff
-       const bh = {
-         off: 0,
-         lit: Th.CellLight,
-         all: Th.CellLight | Th.CellLightUnlit
-       } [hh.cellLight];
-       return (hh.showFog ? Th.ShowFog : 0) | (hh.lighting ? Th.Lighting : 0) | (hh.chunkFade ? Th.ChunkFade : 0) | bh
+       let {
+         display: xm
+       } = mm;
+       const {
+         selectedLanguage: Qm
+       } = (0, nm.A)(), am = (0, Om.useMemo)((() => (0, Km.e)((0, Km.i)(xm).plan.pieces)), [xm, Qm.code]);
+       return (0, ym.jsxs)("div", {
+         className: Xm()("Dialogue", {
+           DialogueAnimateIn: !1 !== xm.animateIn
+         }),
+         children: [xm.speakerName && (0, ym.jsx)(Ym.b, {
+           text: xm.speakerName,
+           className: "DialogueSpeaker"
+         }), (0, ym.jsx)("p", {
+           className: "DialogueLine",
+           children: am.map(((mm, xm) => 1 === mm.length && "space" === mm[0].kind ? mm[0].text : (0, ym.jsx)("span", {
+ ... (57 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L189-L193` → after: `L560-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L560-L561) · [Before (L189-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/122.js#L189-L193)

```diff
-         ResetFirst: 1,
-         AdStart: 2,
-         PreventMovement: 4,
-         AdEnd: 8,
-         PayloadMaxBytes: 1 << 20
+         getState: () => Om.c.getCurrentState(),
+         onFrame: Xm.ib
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L195-L222` → after: `L563-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L563-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L563-L583) · [Before (L195-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/122.js#L195-L222)

```diff
-       ih = {
-         NametagsHidden: 1,
-         CrouchToggle: 2,
-         BhopDisabled: 4,
-         DisableBobbing: 8,
-         EzTowering: 16,
-         EzBridging: 32,
-         ShowChunkBorders: 64,
-         TouchWalk: 128,
-         EdgeGuard: 256,
-         EdgeGuardLong: 512,
-         EzTowerJump: 1024,
-         PlainOthers: 2048,
-         All: 4095
-       },
-       Yh = {
- ... (12 more removed lines; see GitHub link above)
+       gm = (0, am.createContext)(nm);
+ 
+     function Ym() {
+       return (0, am.useContext)(gm)
+     }
+   },
+   8583: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Um,
+       i: () => hm
+     });
+     var am = Qm(8591),
+       Xm = Qm(454);
+     const Om = 120,
+       nm = 260,
+       gm = 1.15,
+ ... (5 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L224-L231` → after: `L585-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L585-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L585-L593) · [Before (L224-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/122.js#L224-L231)

```diff
-       Ih = 16777215,
-       Jh = 4,
-       Sh = {
-         Resume: 1
-       },
-       ah = {
-         Held: 1
-       };
+       bm = "[\"')\\]\u300d\u300f\uff09]*",
+       Vm = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${bm}$`),
+       Dm = new RegExp(`[?\uff1f]${bm}$`),
+       um = new RegExp(`[!\uff01]${bm}$`),
+       Pm = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
+       tm = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
+       Jm = new RegExp(`[${tm}]`),
+       Am = new RegExp(`[${tm}]|[^${tm}]+`, "g"),
+       Zm = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L233-L234` → after: `L595-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L595-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L595-L598) · [Before (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/122.js#L233-L234)

```diff
-     function Nh(hh, bh) {
-       return (hh | bh << 8) >>> 0
+     function km(mm) {
+       let xm = 2166136261;
+       for (let Qm = 0; Qm < mm.length; Qm++) xm ^= mm.charCodeAt(Qm), xm = Math.imul(xm, 16777619);
+       return (xm >>> 0) / 4294967295 * 2 - 1
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L238` → after: `L602-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L602-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L602-L615) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/122.js#L238)

```diff
-       return 255 & hh
+       var xm;
+       if (Jm.test(mm)) return 1;
+       const Qm = mm.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
+         am = Qm.replace(/[^0-9]/g, "");
+       if (am.length > 0 && !/\p{L}/u.test(Qm)) return Math.min(am.length, 4);
+       const Xm = null !== (xm = Qm.match(Zm)) && void 0 !== xm ? xm : [];
+       if (0 === Xm.length) {
+         var Om, nm;
+         const mm = null !== (Om = null === (nm = Qm.match(/\p{L}/gu)) || void 0 === nm ? void 0 : nm.length) && void 0 !== Om ? Om : 0;
+         return 0 === mm ? 0 : Math.min(Math.max(1, Math.round(mm / 2.5)), Fm)
+       }
+       const gm = Qm.replace(/[^\p{L}]/gu, ""),
+         Ym = Xm.length > 1 && "e" === Xm.at(-1) && gm.endsWith("e") && !gm.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(mm.replace(/[^\p{L}]/gu, ""));
+       return Math.min(Xm.length - (Ym ? 1 : 0), Fm)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L242` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L619) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/122.js#L242)

```diff
-       return hh >>> 8
+       return mm.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L246` → after: `L623-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L623-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L623-L624) · [Before (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/122.js#L246)

```diff
-       return hh + 3 & -4
+       const xm = mm.replace(/[^\p{L}]/gu, "");
+       return xm.length >= 2 && xm === xm.toUpperCase() && xm !== xm.toLowerCase()
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L248-L279` → after: `L626-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L626-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L626-L724) · [Before (L248-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/122.js#L248-L279)

```diff
-     const qh = 16777216,
-       zh = 20;
-     const ch = 8,
-       Dh = 8,
-       jh = 16777216,
-       eh = {
-         JobResult: 1,
-         WorkerStarted: 2,
-         WorkerLost: 3,
-         WorldgenResult: 4,
-         WorldgenStarted: 5,
-         WorldgenLost: 6
-       },
-       Gh = {
-         Ok: 0,
-         Refused: 1,
- ... (16 more removed lines; see GitHub link above)
+ 
+     function rm(mm, xm) {
+       var Qm;
+       const Fm = xm && (0, am.l)(xm),
+         bm = null !== (Qm = null === Fm || void 0 === Fm ? void 0 : Fm.syllableMs) && void 0 !== Qm ? Qm : am.c,
+         tm = function(mm) {
+           const xm = [];
+           for (const am of (0, Xm.Nc)(mm))
+             if ("string" === typeof am)
+               for (const mm of am.split(/(\s+)/)) {
+                 if ("" === mm) continue;
+                 if (/^\s+$/.test(mm)) {
+                   xm.push({
+                     kind: "space",
+                     text: mm
+                   });
+ ... (83 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L282` → after: `L727-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L727-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L727-L729) · [Before (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/122.js#L282)

```diff
-       return hh === rh.WorldgenSeed || hh === rh.Generate
+       if ("string" === typeof mm) return mm;
+       const xm = sm.g.get().getCurrentLanguageCode();
+       return (0, dm.s)(xm, mm.translationKey, (0, dm.q)(mm.params, Gm.e.shown))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L284-L346` → after: `L731-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L731-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L731-L845) · [Before (L284-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/122.js#L284-L346)

```diff
-     const Ah = 4,
-       Mh = 99,
-       Eh = {
-         PAIRS_MAX: 16,
-         FIXED_WORDS: 2,
-         PAIR_WORDS: 2,
-         WORDS_MAX: 34
-       },
-       uh = {
-         BYTES: 12,
-         WEBGPU: 1,
-         GL: 2,
-         WEBGPU_LOSSES_MAX: 2,
-         LOST: 0,
-         PIPELINE_FAILED: 1,
-         RESTORE_LOST: 2
- ... (47 more removed lines; see GitHub link above)
+ 
+     function hm(mm) {
+       const xm = void 0 === mm.voice ? null : (0, am.p)(mm.voice),
+         Qm = xm && (0, am.l)(xm);
+       return {
+         plan: rm(fm(mm.line), Qm),
+         synth: Qm
+       }
+     }
+ 
+     function Um(mm) {
+       const xm = [];
+       let Qm = [];
+       for (const [Xm, Om] of mm.entries()) {
+         var am;
+         "space" === Om.kind && (" " !== Om.text || "icon" !== (null === (am = mm[Xm + 1]) || void 0 === am ? void 0 : am.kind)) ? (Qm.length > 0 && xm.push(Qm), xm.push([Om]), Qm = []) : Qm.push(Om)
+ ... (99 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L348-L352` → after: `L847-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L847-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L847-L878) · [Before (L348-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/122.js#L348-L352)

```diff
-       Hb = {
-         BYTES: 16,
-         STRING_TYPE_BYTES: 24,
-         STRING_TYPE: 65535,
-         ERROR: 65534
+       timedClick: class {
+         constructor(mm, xm, Qm) {
+           var am;
+           this.resolveRequest = xm, this.tearDownNotification = Qm, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = mm, this.timeWindowMs = null !== (am = this.parameters.mn) && void … [truncated]
+         }
+         handleMouseInput(mm) {
+           if (!mm || this.isCompleted) return;
+           Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
+         }
+         handleTick() {
+           if (this.isCompleted) return;
+           Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
+         }
+         complete(mm) {
+           this.isCompleted = !0, this.resolveRequest(mm)
+         }
+ ... (16 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L354-L358` → after: `L880-L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L880-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L880-L941) · [Before (L354-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/122.js#L354-L358)

```diff
-       tb = {
-         None: 0,
-         Bytes: 1,
-         Msgpack: 2,
-         MsgpackBin: 3
+       gravityBar: class {
+         constructor(mm, xm, Qm) {
+           var am;
+           this.resolveRequest = xm, this.tearDownNotification = Qm, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirect … [truncated]
+           const Xm = mm;
+           this.parameters = {
+             ...Xm,
+             nn: Om.c.clamp(Xm.nn, .05, 1)
+           }, this.progress = null !== (am = Xm.qO) && void 0 !== am ? am : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
+         }
+         handleMouseInput(mm) {
+           this.isMouseDown = mm
+         }
+         handleTick(mm) {
+           this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(mm))
+         }
+ ... (46 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L360-L368` → after: `L943-L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L943-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L943-L989) · [Before (L360-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/122.js#L360-L368)

```diff
-       fb = 12,
-       Xb = {
-         Activated: 1,
-         Error: 2,
-         Left: 3,
-         Closed: 4,
-         Held: 5,
-         Resumed: 6,
-         ResumeRefused: 7
+       precisionBar: class {
+         constructor(mm, xm, Qm) {
+           var am, Xm, nm, gm, Ym;
+           this.resolveRequest = xm, this.tearDownNotification = Qm, this.startTime = void 0, this.speed = void 0, this.Fn = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
+           const cm = mm;
+           this.parameters = {
+             ...cm,
+             speed: null !== (am = cm.speed) && void 0 !== am ? am : .5,
+             Fn: Om.c.clamp(cm.Fn, .05, 1),
+             label: null !== (Xm = cm.label) && void 0 !== Xm ? Xm : [{
+               str: "Click when the marker is within the green zone."
+             }],
+             icon: null !== (nm = cm.icon) && void 0 !== nm ? nm : null,
+             scale: null !== (gm = cm.scale) && void 0 !== gm ? gm : 1,
+             rotation: null !== (Ym = cm.rotation) && void 0 !== Ym ? Ym : 0
+           }, this.speed = this.parameters.speed, this.Fn = this.parameters.Fn, this.startTime = Date.now()
+ ... (31 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L370` → after: `L991-L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L991-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L991-L1034) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/122.js#L370)

```diff
-       Kb = 67108864;
+       rhythmClick: class {
+         constructor(mm, xm, Qm) {
+           this.resolveRequest = xm, this.tearDownNotification = Qm, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = mm, this.shrinkStartT … [truncated]
+         }
+         handleMouseInput(mm) {
+           if (!mm || this.isCompleted) return;
+           const xm = this.getOuterCircleProgress();
+           if (xm <= this.parameters.un && xm >= -this.parameters.un) {
+             if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Vn) return void this.complete(!0)
+           } else this.handleMiss();
+           this.shrinkStartTime = Date.now()
+         }
+         handleMiss() {
+           this.misses++, this.lastClickResult = !1, !(0, nm.F)(this.parameters.Pn) && this.misses > this.parameters.Pn ? this.complete(!1) : this.shrinkStartTime = Date.now()
+         }
+         handleTick() {
+ ... (28 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L372-L375` → after: `L1036-L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L1036-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L1036-L1041) · [Before (L372-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/122.js#L372-L375)

```diff
-     function mb(hh) {
-       for (const [bh, Bh] of Object.entries(xh.G))
-         if (Bh === hh) return bh;
-       return `Unknown${hh}`
+     function Pm() {
+       (0, Km.e)(gm.t.Qte, Dm ? gm.t.Qte : 0), Dm ? Xm.k.LK("qteStateUpdated", Dm.getState()) : Xm.k.LK("qteStateUpdated", {
+         type: null,
+         typeSpecificParameters: null,
+         isActive: !1
+       })
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L377-L388` → after: `L1043-L1100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L1043-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L1043-L1100) · [Before (L377-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/122.js#L377-L388)

```diff
- 
-     function wb(hh) {
-       return {
-         status: hh[xh.Z.Status],
-         lastError: hh[xh.Z.LastError],
-         lastErrorDetail: hh[xh.Z.LastErrorDetail],
-         errorCount: hh[xh.Z.ErrorCount],
-         frameIndex: hh[xh.Z.FrameIndex],
-         tickIndex: hh[xh.Z.TickIndex],
-         renderPending: hh[xh.Z.RenderPending],
-         firstView: hh[xh.Z.FirstView],
-         chunksCancelled: hh[xh.Z.ChunksCancelled]
+     class tm {
+       constructor(mm, xm) {
+         this.resultPromise = mm, this.tearDownQTE = xm
+       }
+       static create(mm, xm, Qm) {
+         const am = Promise.race([mm, xm]);
+         return new tm(am, Qm)
+       }
+       async getResult() {
+         return await this.resultPromise
+       }
+     }
+     class Jm {
+       static queueQTE(mm, xm, Qm) {
+         let am, Xm;
+         const Om = new Promise((mm => {
+ ... (42 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L392` → after: `L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L1104) · [Before (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/122.js#L392)

```diff
-   8387: (hh, bh, Bh) => {
+   8591: (mm, xm, Qm) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L394-L396` → after: `L1106-L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R1106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L1106-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L1106-L1110) · [Before (L394-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/122.js#L394-L396)

```diff
-       d: () => Oh,
-       h: () => kh,
-       k: () => Vh
+       c: () => Xm,
+       g: () => am,
+       i: () => Om,
+       l: () => Ym,
+       p: () => nm
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L398` → after: `L1112-L1251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L1112-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L1112-L1251) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/122.js#L398)

```diff
-     var xh = Bh(8389);
+     const am = ["sine", "triangle", "square", "sawtooth"],
+       Xm = 55,
+       Om = {
+         soft: {
+           waveform: "sine",
+           pitchHz: 300,
+           glideSemitones: -.5,
+           durationMs: 80,
+           attackMs: 6,
+           releaseMs: 18,
+           lowpassHz: null,
+           volume: .6,
+           intonation: {
+             variationSemitones: 1.2,
+             declineSemitones: 1.5,
+             questionRiseSemitones: 3.5,
+ ... (124 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L401` → after: `L1254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L1254) · [Before (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/122.js#L401)

```diff
-       return "none" !== hh
+       return "string" !== typeof mm ? mm : Object.hasOwn(Om, mm) ? Om[mm] : null
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L404-L413` → after: `L1257-L1258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R1257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L1257-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L1257-L1258) · [Before (L404-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/122.js#L404-L413)

```diff
-     function kh(hh, bh) {
-       if (!hh) return "none";
-       switch (bh) {
-         case xh.rb.Drawn:
-           return "drawn";
-         case xh.rb.Paced:
-           return "paced";
-         default:
-           return "skipped"
-       }
+     function gm(mm, xm, Qm) {
+       return Math.min(Qm, Math.max(xm, mm))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L417` → after: `L1262-L1283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R1262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L1262-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L1262-L1283) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/122.js#L417)

```diff
-       return "drawn" === hh
+       const xm = gm(mm.durationMs, 10, 500),
+         Qm = gm(mm.attackMs, 0, xm),
+         {
+           intonation: Xm
+         } = mm;
+       return {
+         waveform: am.includes(mm.waveform) ? mm.waveform : "sine",
+         pitchHz: gm(mm.pitchHz, 20, 4e3),
+         glideSemitones: gm(mm.glideSemitones, -24, 24),
+         durationMs: xm,
+         attackMs: Qm,
+         releaseMs: gm(mm.releaseMs, 0, xm - Qm),
+         lowpassHz: null === mm.lowpassHz ? null : gm(mm.lowpassHz, 20, 2e4),
+         volume: gm(mm.volume, 0, 2),
+         intonation: {
+           variationSemitones: gm(Xm.variationSemitones, 0, 6),
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/123.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/123.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/123.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/123.js#L4)

```diff
-   8393: (hh, bh, Bh) => {
+   8528: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/123.js#L6-L12) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/123.js#L6)

```diff
-       $: () => nb,
+       $: () => am.N,
+       $b: () => Em,
+       $c: () => am.jc,
+       $d: () => Bm,
+       Ab: () => Km,
+       Ac: () => am.Sb,
+       Ad: () => am.Kc,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L8-L13` → after: `L14-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L14-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/123.js#L14-L20) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/123.js#L8-L13)

```diff
-       Cb: () => jh,
-       Cc: () => qh,
-       D: () => Xh,
-       Eb: () => Gh,
-       Ec: () => zh,
-       F: () => Sh,
+       C: () => am.v,
+       Cb: () => am.kb,
+       Ce: () => Um,
+       Dc: () => am.Vb,
+       De: () => Ym,
+       Ed: () => am.Nc,
+       Fb: () => Wm,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L15` → after: `L22-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L22-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/123.js#L22-L27) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/123.js#L15)

```diff
-       Hc: () => kb,
+       Gb: () => ax,
+       H: () => sm,
+       Hc: () => am.Yb,
+       Hd: () => Qx,
+       He: () => Im,
+       I: () => nm,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L17` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/123.js#L29) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/123.js#L17)

```diff
-       Ic: () => Vh,
+       Ie: () => Jx,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L19-L23` → after: `L31-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L31-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/123.js#L31-L34) · [Before (L19-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/123.js#L19-L23)

```diff
-       K: () => sh,
-       Kb: () => eh,
-       Lb: () => Ph,
-       M: () => Ob,
-       Mc: () => Rb,
+       Lb: () => am.nb,
+       Lc: () => am.fc,
+       Ld: () => am.Tc,
+       Le: () => bm,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L26-L33` → after: `L39-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L39-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/123.js#L39-L53) · [Before (L26-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/123.js#L26-L33)

```diff
-       Q: () => Fh,
-       R: () => gh,
-       Rb: () => Bb,
-       Ub: () => uh,
-       V: () => Oh,
-       W: () => vh,
-       Wb: () => rh,
-       Y: () => xh,
+       Oc: () => Px,
+       Od: () => Om,
+       Pb: () => am.rb,
+       Pd: () => um,
+       R: () => am.I,
+       Rc: () => bx,
+       Sb: () => Fx,
+       Sd: () => yx,
+       U: () => cm,
+       Vc: () => Yx,
+       Wb: () => am.yb,
+       Wd: () => pm,
+       X: () => am.L,
+       Xb: () => Xm.e,
+       Yd: () => Mm,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L35-L36` → after: `L55-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L55-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/123.js#L55-L59) · [Before (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/123.js#L35-L36)

```diff
-       Zb: () => Mh,
-       _: () => ah,
+       Zc: () => am.gc,
+       _b: () => Sm,
+       _c: () => am.ic,
+       ab: () => Cm,
+       ae: () => jm,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L38-L40` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/123.js#L61-L64) · [Before (L38-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/123.js#L38-L40)

```diff
-       cb: () => Wh,
-       d: () => Yh,
-       eb: () => Th,
+       c: () => am.b,
+       cb: () => am.Z,
+       dd: () => mx,
+       eb: () => am.$,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L42` → after: `L66-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L66-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/123.js#L66-L394) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/123.js#L42)

```diff
-       fb: () => oh,
+       ed: () => am.oc,
+       ee: () => im,
+       f: () => am.e,
+       gc: () => am.Bb,
+       gd: () => am.rc,
+       h: () => am.h,
+       hc: () => fm,
+       hd: () => am.vc,
+       he: () => zm,
+       ib: () => am.bb,
+       jc: () => Zm,
+       k: () => am.i,
+       ke: () => qm,
+       lb: () => ym,
+       lc: () => cx,
+       ld: () => am.Cc,
+ ... (313 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L44-L65` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/123.js#L396) · [Before (L44-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/123.js#L44-L65)

```diff
-       ic: () => dh,
-       jb: () => nh,
-       k: () => lh,
-       l: () => Ch,
-       lb: () => Zh,
-       mc: () => Dh,
-       n: () => mh,
-       nc: () => ch,
-       o: () => wh,
-       pb: () => Nh,
-       pc: () => Ah,
-       q: () => th,
-       t: () => Jh,
-       tb: () => Rh,
-       tc: () => xb,
-       v: () => Ih,
- ... (6 more removed lines; see GitHub link above)
+       i: () => Xm
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L67-L742` → after: `L398-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L398-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/123.js#L398-L401) · [Before (L67-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/123.js#L67-L742)

```diff
-     const xh = 42,
-       Vh = 33.333333333333336,
-       kh = {
-         AbiVersion: 0,
-         Status: 1,
-         LastError: 2,
-         ErrorCount: 3,
-         FrameIndex: 4,
-         TicksRun: 5,
-         TicksDropped: 6,
-         Alpha: 7,
-         NetOutPtr: 8,
-         NetOutLen: 9,
-         WorkerOutPtr: 10,
-         WorkerOutLen: 11,
-         EventsPtr: 12,
- ... (660 more removed lines; see GitHub link above)
+     var am = Qm(8528);
+ 
+     function Xm(mm) {
+       return "none" !== mm
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L746-L769` → after: `L405-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L405-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/123.js#L405-L412) · [Before (L746-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/123.js#L746-L769)

```diff
-       return "transferControlToOffscreen" in bh ? "webgl" === hh ? bh.getContext("webgl2") : bh.getContext("webgl") : bh.getContext("webgl2")
-     }
-   },
-   39674: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => Rh,
-       h: () => Wh,
-       j: () => oh
-     });
-     var xh = Bh(933),
-       Vh = Bh(6377),
-       kh = Bh(87),
-       Oh = Bh(768),
-       vh = Bh(1020);
-     const Zh = new Set;
- 
- ... (8 more removed lines; see GitHub link above)
+       if (!mm) return "none";
+       switch (xm) {
+         case am.ib.Drawn:
+           return "drawn";
+         case am.ib.Paced:
+           return "paced";
+         default:
+           return "skipped"
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L771-L802` → after: `L414-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L414-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/123.js#L414-L417) · [Before (L771-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/123.js#L771-L802)

```diff
-       const Bh = (0, xh.t)();
-       return null !== Bh && hh.has(Bh) ? hh => (0, xh.s)((0, Oh.e)(hh).vendor, Bh) : "compat" === (0, Vh.f)() ? function(hh) {
-         if (null !== hh && Vh.b.has(hh)) return;
-         return bh => {
-           const {
-             vendor: Bh,
-             architecture: vh
-           } = (0, Oh.e)(bh);
-           return null !== hh ? function(hh, bh) {
-             return (0, xh.s)(hh, bh) || (0, xh.m)(hh, "") === bh
-           }(Bh, hh) : !nh.has((0, kh.normaliseGpuVendor)(Bh)) && !Vh.b.has((0, xh.m)(Bh, vh))
-         }
-       }(Bh) : void 0
-     }
-     const nh = new Set(["arm", "powervr"]);
- 
- ... (16 more removed lines; see GitHub link above)
+     }
+ 
+     function nm(mm) {
+       return "drawn" === mm
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/124.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/124.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851)

#### 1. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/124.js#L4)

```diff
-   8393: (hh, bh, Bh) => {
+   8532: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/124.js#L8)

```diff
-       Cb: () => jh,
+       Bb: () => Um,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L10-L12` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L10) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/124.js#L10-L12)

```diff
-       D: () => Xh,
-       Eb: () => Gh,
-       Ec: () => zh,
+       Db: () => cm,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L14-L20` → after: `L12-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L12-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L12-L17) · [Before (L14-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/124.js#L14-L20)

```diff
-       G: () => vb,
-       Hc: () => kb,
-       Ib: () => yh,
-       Ic: () => Vh,
-       J: () => Hh,
-       K: () => sh,
-       Kb: () => eh,
+       Fc: () => xx,
+       Hb: () => Tm,
+       I: () => Yx,
+       Jc: () => Qx,
+       Kc: () => Em,
+       L: () => bm,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L25-L26` → after: `L20-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L20-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L20-L23) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/124.js#L25-L26)

```diff
-       Ob: () => Vb,
-       Q: () => Fh,
+       Nb: () => Mm,
+       Nc: () => Bm,
+       P: () => gx,
+       Qb: () => Wm,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L28-L29` → after: `L25-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L25-L27) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/124.js#L28-L29)

```diff
-       Rb: () => Bb,
-       Ub: () => uh,
+       Rc: () => nx,
+       Sb: () => jm,
+       Tc: () => Xm,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L31-L33` → after: `L29-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L29-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L29-L31) · [Before (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/124.js#L31-L33)

```diff
-       W: () => vh,
-       Wb: () => rh,
-       Y: () => xh,
+       Vb: () => im,
+       Wc: () => cx,
+       Yb: () => qm,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L35-L36` → after: `L33-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L33-L35) · [Before (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/124.js#L35-L36)

```diff
-       Zb: () => Mh,
-       _: () => ah,
+       ac: () => Ox,
+       b: () => om,
+       bb: () => gm,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L38-L39` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L37) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/124.js#L38-L39)

```diff
-       cb: () => Wh,
-       d: () => Yh,
+       e: () => km,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L41-L43` → after: `L39-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L39-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L39-L43) · [Before (L41-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/124.js#L41-L43)

```diff
-       ec: () => ph,
-       fb: () => oh,
-       g: () => ih,
+       fc: () => mx,
+       gb: () => Om,
+       gc: () => zm,
+       h: () => Am,
+       i: () => Zm,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L45-L48` → after: `L45-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L45-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L45-L48) · [Before (L45-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/124.js#L45-L48)

```diff
-       jb: () => nh,
-       k: () => lh,
-       l: () => Ch,
-       lb: () => Zh,
+       jc: () => Lm,
+       kb: () => hm,
+       m: () => tm,
+       mb: () => Kx,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L53-L55` → after: `L54-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L54-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L54-L57) · [Before (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/124.js#L53-L55)

```diff
-       pb: () => Nh,
-       pc: () => Ah,
-       q: () => th,
+       oc: () => lm,
+       rb: () => Fm,
+       rc: () => pm,
+       s: () => Gm,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L57-L58` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L59) · [Before (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/124.js#L57-L58)

```diff
-       tb: () => Rh,
-       tc: () => xb,
+       ub: () => ym,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L60-L63` → after: `L61-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L61-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L61-L63) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/124.js#L60-L63)

```diff
-       vb: () => Lh,
-       wc: () => Eh,
-       xc: () => hb,
-       y: () => Zb,
+       vc: () => Cm,
+       wb: () => Km,
+       x: () => Pm,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/124.js#L65)

```diff
-       yc: () => bb
+       zc: () => Xx
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L693` → after: `L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L693) · [Before (L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/124.js#L693)

```diff
-   44396: (hh, bh, Bh) => {
+   39642: (mm, xm, Qm) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L695-L696` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L695) · [Before (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/124.js#L695-L696)

```diff
-       e: () => th,
-       f: () => mh,
+       c: () => cm,
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L698` → after: `L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L697) · [Before (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/124.js#L698)

```diff
-       k: () => fh
+       j: () => nm
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L700-L706` → after: `L699-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L699-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L699-L701) · [Before (L700-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/124.js#L700-L706)

```diff
-     var xh = Bh(23),
-       Vh = Bh(44404),
-       kh = Bh(42390),
-       Oh = Bh(44411),
-       vh = Bh(44393),
-       Zh = Bh(44414),
-       Rh = Bh(44431);
+     var am = Qm(89),
+       Xm = Qm(785),
+       Om = Qm(6702);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L708-L711` → after: `L703-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L703-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L703-L722) · [Before (L708-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/124.js#L708-L711)

```diff
-     function nh(hh) {
-       var bh, Bh;
-       const xh = (0, kh.h)();
-       return xh ? null === (bh = (0, Vh.c)(xh.api, hh[0], hh[1], hh[2])) || void 0 === bh || null === (Bh = bh.persisted) || void 0 === Bh ? void 0 : Bh.shared : void 0
+     function nm(mm, xm, Qm) {
+       if ("webgpu" === mm) return Qm ? ((0, am.seedGpuVendor)(Qm), {
+         vendor: Qm,
+         renderer: ""
+       }) : null;
+       try {
+         const Qm = ym(mm, xm);
+         "webgl" === mm && Qm && (0, Xm.C)(Qm);
+         const nm = null === Qm || void 0 === Qm ? void 0 : Qm.getExtension("WEBGL_debug_renderer_info");
+         if (Qm && nm) {
+           const mm = String(Qm.getParameter(nm.UNMASKED_VENDOR_WEBGL)),
+             xm = String(Qm.getParameter(nm.UNMASKED_RENDERER_WEBGL));
+           return (0, am.seedGpuVendor)(mm), (0, Xm.F)(mm, xm), (0, Om.m)(xm), {
+             vendor: mm,
+             renderer: xm
+           }
+ ... (4 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L715` → after: `L728-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L728-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L728-L738) · [Before (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/124.js#L715)

```diff
-       return `${hh[0]},${hh[1]},${hh[2]}`
+       const xm = [];
+       try {
+         const Qm = ym("webgl", mm);
+         if (Qm) {
+           const mm = Qm.getExtension("WEBGL_debug_renderer_info"),
+             am = [Qm.VENDOR, Qm.RENDERER, ...mm ? [mm.UNMASKED_VENDOR_WEBGL, mm.UNMASKED_RENDERER_WEBGL] : []];
+           xm.push(...am.map((mm => String(Qm.getParameter(mm)))))
+         }
+       } catch {}
+       const Qm = xm.join(" ");
+       Ym = gm && /PowerVR|Imagination/.test(Qm) && Qm.includes("ANGLE"), Ym && console.info("[rendererGpu] a PowerVR GPU through ANGLE: images come with their mip levels")
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L725-L743` → after: `L745-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L745-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L745-L746) · [Before (L725-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/124.js#L725-L743)

```diff
-     function fh(hh) {
-       const bh = null !== Th && Th.key === oh(hh.pos) ? Th.type : null;
-       if (null === bh) return hh;
-       let Bh = null;
-       if ("Iron" === bh) {
-         const {
-           cachedPasskey: bh,
-           ...xh
-         } = Xh(hh.pos);
-         Bh = {
-           fZ: null !== bh && void 0 !== bh ? bh : [0, 0, 0, 0],
-           ...xh
-         }
-       }
-       return {
-         ...hh,
- ... (3 more removed lines; see GitHub link above)
+     function ym(mm, xm) {
+       return "transferControlToOffscreen" in xm ? "webgl" === mm ? xm.getContext("webgl2") : xm.getContext("webgl") : xm.getContext("webgl2")
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L852` → after: `L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L749) · [Before (L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/124.js#L852)

```diff
-   44438: (hh, bh, Bh) => {
+   39655: (mm, xm, Qm) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L858-L866` → after: `L755-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L755-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L755-L759) · [Before (L858-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/124.js#L858-L866)

```diff
-     var xh = Bh(44382),
-       Vh = Bh(8378),
-       kh = Bh(42390);
- 
-     function Oh() {
-       var hh;
-       const bh = null === (hh = (0, kh.h)()) || void 0 === hh ? void 0 : hh.api.localId;
-       return void 0 === bh || bh === xh.dd ? null : String(bh)
-     }
+     var am = Qm(941),
+       Xm = Qm(6586),
+       Om = Qm(89),
+       nm = Qm(779),
+       gm = Qm(1036);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L871-L879` → after: `L763-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L763-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L763-L769) · [Before (L871-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/124.js#L871-L879)

```diff
-       const hh = (0, kh.h)();
-       if (null === hh) return;
-       let bh = null;
-       for (const xh of vh) try {
-         xh.follow(hh)
-       } catch (Bh) {
-         bh ??= {
-           error: Bh
-         }
+       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ym;
+       if (gm.e) return;
+       const xm = (0, Om.pageOperatingSystem)();
+       if ("android" !== xm && "windows" !== xm) return;
+       if ("windows" === xm) {
+         if ((0, gm.c)("webgl_default")) return;
+         return mm => "qualcomm" === (0, Om.normaliseGpuVendor)((0, nm.b)(mm).vendor)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L881-L894` → after: `L771-L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L771-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L771-L781) · [Before (L881-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/124.js#L881-L894)

```diff
-       if (null !== bh) throw bh.error
-     }
- 
-     function nh(hh) {
-       let bh = null,
-         Bh = null,
-         xh = !1;
-       const Oh = {
-         follow(Vh) {
-           if (xh || Vh === bh) return;
-           const kh = Bh;
-           if (bh = Vh, Bh = null, null === kh || void 0 === kh || kh(), xh) return;
-           const Oh = hh(Vh);
-           xh ? Oh() : Bh = Oh
+       const Qm = (0, am.u)();
+       return null !== Qm && mm.has(Qm) ? mm => (0, am.q)((0, nm.b)(mm).vendor, Qm) : "compat" === (0, Xm.h)() ? function(mm) {
+         if (null !== mm && Xm.e.has(mm)) return;
+         return xm => {
+           const {
+             vendor: Qm,
+             architecture: gm
+           } = (0, nm.b)(xm);
+           return null !== mm ? function(mm, xm) {
+             return (0, am.q)(mm, xm) || (0, am.j)(mm, "") === xm
+           }(Qm, mm) : !Km.has((0, Om.normaliseGpuVendor)(Qm)) && !Xm.e.has((0, am.j)(Qm, gm))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L896-L950` → after: `L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L783) · [Before (L896-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/124.js#L896-L950)

```diff
-       };
-       vh.add(Oh), Zh ??= (0, Vh.p)(Rh);
-       const nh = () => {
-           var hh;
-           (xh = !0, vh.delete(Oh), 0 === vh.size) && (null === (hh = Zh) || void 0 === hh || hh(), Zh = null);
-           const Vh = Bh;
-           bh = null, Bh = null, null === Vh || void 0 === Vh || Vh()
-         },
-         oh = (0, kh.h)();
-       if (null !== oh) try {
-         Oh.follow(oh)
-       } catch (Wh) {
-         throw nh(), Wh
-       }
-       return nh
-     }
- ... (39 more removed lines; see GitHub link above)
+       }(Qm) : void 0
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L952-L1184` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L785) · [Before (L952-L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/124.js#L952-L1184)

```diff
- 
-     function Zh(hh) {
-       return {
-         watch: bh => (0, Vh.f)((Bh => Bh.itemBridgeSources.events[hh].watch(bh)))
-       }
-     }
-     const Rh = {
-       states: {
-         inventory: vh("inventory"),
-         hotbar: vh("hotbar"),
-         crafting: vh("crafting"),
-         heldItemAim: vh("heldItemAim")
-       },
-       events: {
-         hotbarSlotRequested: Zh("hotbarSlotRequested"),
-         hotbarScrolled: Zh("hotbarScrolled"),
- ... (217 more removed lines; see GitHub link above)
+     const Km = new Set(["arm", "powervr"]);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1187-L1193` → after: `L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L788) · [Before (L1187-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/124.js#L1187-L1193)

```diff
-       const Bh = hh.queries.entityName(bh);
-       if (Bh === Vh.Hc) return;
-       const Oh = hh.memoryData(hh.scratch(), 4 + Bh, 4, "entity_name's answer");
-       if (!Oh) return;
-       const vh = Oh.getUint32(0, !0),
-         Zh = kh.decode(new Uint8Array(Oh.buffer, Oh.byteOffset + 4, Bh));
-       return (0, xh.c)(Zh, !1, vh === Vh.Vd ? null : vh)
+       return "override" === mm ? () => !0 : xm()
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1195-L1302` → after: `L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L790) · [Before (L1195-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/124.js#L1195-L1302)

```diff
- 
-     function Zh(hh, bh, Bh) {
-       const xh = Oh.encode(Bh);
-       if (xh.length > Vh.ub) return !1;
-       const kh = hh.memoryView(Uint8Array, hh.scratch(), xh.length, "has_effect's name");
-       return !!kh && (kh.set(xh), 1 === hh.queries.hasEffect(bh, xh.length))
-     }
- 
-     function Rh(hh, bh, Bh, xh) {
-       const Oh = hh.queries.blockData(bh, Bh, xh);
-       if (Oh === Vh.Hc) return;
-       const vh = hh.memoryView(Uint8Array, hh.scratch(), Oh, "block_data's answer");
-       return vh ? JSON.parse(kh.decode(vh)) : void 0
-     }
-   },
-   42340: (hh, bh, Bh) => {
- ... (92 more removed lines; see GitHub link above)
+     async function em() {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1304-L1305` → after: `L792-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L792-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L792-L799) · [Before (L1304-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/124.js#L1304-L1305)

```diff
-         const Bh = await Wh(hh);
-         await Bh.loadClientGame(bh)
+         const mm = cm(),
+           xm = navigator.gpu;
+         if (void 0 === mm || void 0 === xm) return !1;
+         const Qm = await (0, nm.p)(xm, {
+           seed: !1,
+           compatibility: mm
+         });
+         return "string" !== typeof Qm && Qm.compatibility && !(0, nm.i)(Qm.adapter)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1307` → after: `L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L801) · [Before (L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/124.js#L1307)

```diff
-         throw new xh(Bh)
+         return console.error("WebGPU compatibility-mode adapter request failed.", mm), !1
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/125.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/125.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L4-L374` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/125.js#L4) · [Before (L4-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/125.js#L4-L374)

```diff
-   42588: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => nh,
-       e: () => vh,
-       f: () => Rh,
-       g: () => Zh,
-       k: () => mh
-     });
-     var xh = Bh(423),
-       Vh = Bh(2382),
-       kh = Bh(8393);
-     class Oh {
-       constructor(hh, bh) {
-         this.width = hh, this.capacity = bh, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(hh * bh)
-       }
-       push(hh) {
- ... (355 more removed lines; see GitHub link above)
+   8532: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L378` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/125.js#L8) · [Before (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/125.js#L378)

```diff
-       Cb: () => jh,
+       Bb: () => Um,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L380-L382` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/125.js#L10) · [Before (L380-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/125.js#L380-L382)

```diff
-       D: () => Xh,
-       Eb: () => Gh,
-       Ec: () => zh,
+       Db: () => cm,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L384-L390` → after: `L12-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L12-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/125.js#L12-L17) · [Before (L384-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/125.js#L384-L390)

```diff
-       G: () => vb,
-       Hc: () => kb,
-       Ib: () => yh,
-       Ic: () => Vh,
-       J: () => Hh,
-       K: () => sh,
-       Kb: () => eh,
+       Fc: () => xx,
+       Hb: () => Tm,
+       I: () => Yx,
+       Jc: () => Qx,
+       Kc: () => Em,
+       L: () => bm,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L395-L396` → after: `L20-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L20-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/125.js#L20-L23) · [Before (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/125.js#L395-L396)

```diff
-       Ob: () => Vb,
-       Q: () => Fh,
+       Nb: () => Mm,
+       Nc: () => Bm,
+       P: () => gx,
+       Qb: () => Wm,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L398-L399` → after: `L25-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/125.js#L25-L27) · [Before (L398-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/125.js#L398-L399)

```diff
-       Rb: () => Bb,
-       Ub: () => uh,
+       Rc: () => nx,
+       Sb: () => jm,
+       Tc: () => Xm,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L401-L403` → after: `L29-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L29-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/125.js#L29-L31) · [Before (L401-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/125.js#L401-L403)

```diff
-       W: () => vh,
-       Wb: () => rh,
-       Y: () => xh,
+       Vb: () => im,
+       Wc: () => cx,
+       Yb: () => qm,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L405-L406` → after: `L33-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/125.js#L33-L35) · [Before (L405-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/125.js#L405-L406)

```diff
-       Zb: () => Mh,
-       _: () => ah,
+       ac: () => Ox,
+       b: () => om,
+       bb: () => gm,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L408-L409` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/125.js#L37) · [Before (L408-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/125.js#L408-L409)

```diff
-       cb: () => Wh,
-       d: () => Yh,
+       e: () => km,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L411-L413` → after: `L39-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L39-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/125.js#L39-L43) · [Before (L411-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/125.js#L411-L413)

```diff
-       ec: () => ph,
-       fb: () => oh,
-       g: () => ih,
+       fc: () => mx,
+       gb: () => Om,
+       gc: () => zm,
+       h: () => Am,
+       i: () => Zm,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L415-L418` → after: `L45-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L45-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/125.js#L45-L48) · [Before (L415-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/125.js#L415-L418)

```diff
-       jb: () => nh,
-       k: () => lh,
-       l: () => Ch,
-       lb: () => Zh,
+       jc: () => Lm,
+       kb: () => hm,
+       m: () => tm,
+       mb: () => Kx,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L423-L425` → after: `L54-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L54-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/125.js#L54-L57) · [Before (L423-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/125.js#L423-L425)

```diff
-       pb: () => Nh,
-       pc: () => Ah,
-       q: () => th,
+       oc: () => lm,
+       rb: () => Fm,
+       rc: () => pm,
+       s: () => Gm,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L427-L428` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/125.js#L59) · [Before (L427-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/125.js#L427-L428)

```diff
-       tb: () => Rh,
-       tc: () => xb,
+       ub: () => ym,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L430-L433` → after: `L61-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L61-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/125.js#L61-L63) · [Before (L430-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/125.js#L430-L433)

```diff
-       vb: () => Lh,
-       wc: () => Eh,
-       xc: () => hb,
-       y: () => Zb,
+       vc: () => Cm,
+       wb: () => Km,
+       x: () => Pm,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L435` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/125.js#L65) · [Before (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/125.js#L435)

```diff
-       yc: () => bb
+       zc: () => Xx
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/126.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/126.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/126.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/126.js#L4)

```diff
-   44536: (hh, bh, Bh) => {
+   42492: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L6-L135` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/126.js#L6) · [Before (L6-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/126.js#L6-L135)

```diff
-       d: () => kh,
-       e: () => Oh
-     });
-     var xh = Bh(23);
-     let Vh = !1;
- 
-     function kh() {
-       return Vh
-     }
- 
-     function Oh(hh) {
-       Vh !== hh && (Vh = hh, xh.i.OW("replayViewer|videoExportChanged"))
-     }
-   },
-   44582: (hh, bh, Bh) => {
-     Bh.d(bh, {
- ... (114 more removed lines; see GitHub link above)
+       e: () => Km,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L142-L144` → after: `L12-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L12-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/126.js#L12-L200) · [Before (L142-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/126.js#L142-L144)

```diff
-     var xh = Bh(6360);
-     let Vh = null,
-       kh = null;
+     var am = Qm(451),
+       Xm = Qm(2411),
+       Om = Qm(8532);
+     class nm {
+       constructor(mm, xm) {
+         this.width = mm, this.capacity = xm, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(mm * xm)
+       }
+       push(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const Qm = this.data,
+           am = this.next * this.width;
+         for (let Xm = 0; Xm < this.width; Xm++) Qm[am + Xm] = mm[xm + Xm];
+         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
+       }
+       rows() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+ ... (173 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L147-L149` → after: `L203-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L203-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/126.js#L203-L354) · [Before (L147-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/126.js#L147-L149)

```diff
-       return Vh = hh, kh = null, Zh(bh), () => {
-         Vh === hh && (Vh = null, kh = null)
-       }
+       return `camera set by ${nm.get(mm[xm+1])}: heading ${`${gm(mm[xm+2])} -> ${gm(mm[xm+4])}`} deg, pitch ${`${gm(mm[xm+3])} -> ${gm(mm[xm+5])}`} deg, at ${mm[xm].toFixed(1)} ms`
+     }
+     var cm = Qm(42492),
+       Km = Qm(1203);
+     const ym = 2;
+ 
+     function em(mm) {
+       return Number.isFinite(mm) ? String(Math.round(10 * mm) / 10) : String(mm)
+     }
+ 
+     function Fm(mm) {
+       return Number.isFinite(mm) ? mm.toFixed(1) : String(mm)
+     }
+     class bm {
+       constructor() {
+         this.frames = 0, this.looked = 0, this.idle = 0, this.iN = 0, this.pastLimit = 0, this.lockSkips = 0, this.oF = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned  … [truncated]
+ ... (136 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L160-L161` → after: `L359-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L359-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/126.js#L359-L370) · [Before (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/126.js#L160-L161)

```diff
-       null !== (bh = Vh) && void 0 !== bh && bh(hh) && (kh = {
-         ...hh
+       null === (mm = Dm) || void 0 === mm || mm.endTake()
+     }
+     async function tm(mm) {
+       var xm;
+       null === (xm = Dm) || void 0 === xm || xm.takeRecords();
+       const {
+         clientHintsRead: am,
+         debugDeviceLines: Xm
+       } = await Qm.e(38).then((() => Qm(14139)));
+       await am, cm.m.save({
+         ...mm,
+         device: Xm()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L191` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/126.js#L374) · [Before (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/126.js#L191)

```diff
-   8399: (hh, bh, Bh) => {
+   8532: (mm, xm, Qm) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L194-L195` → after: `L408-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L408-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/126.js#L408-L435) · [Before (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/126.js#L194-L195)

```diff
-       f: () => kh,
-       i: () => vh
+       eb: () => am,
+       fc: () => mx,
+       gb: () => Om,
+       gc: () => zm,
+       h: () => Am,
+       i: () => Zm,
+       ic: () => Rm,
+       jc: () => Lm,
+       kb: () => hm,
+       m: () => tm,
+       mb: () => Kx,
+       mc: () => rm,
+       n: () => Jm,
+       nb: () => em,
+       nc: () => dm,
+       o: () => Vm,
+ ... (12 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L197-L293` → after: `L437-L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L437-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/126.js#L437-L1061) · [Before (L197-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/126.js#L197-L293)

```diff
-     var xh = Bh(4835),
-       Vh = Bh(8408);
- 
-     function kh(hh) {
-       let {
-         action: bh,
-         flags: Bh
-       } = hh;
-       return "mid-fire" === bh && 0 !== (Bh & xh.b.AltLeftClick)
-     }
-     const Oh = new Set;
- 
-     function vh(hh) {
-       return Oh.add(hh), () => {
-         Oh.delete(hh)
-       }
- ... (81 more removed lines; see GitHub link above)
+     const am = 42,
+       Xm = 33.333333333333336,
+       Om = {
+         AbiVersion: 0,
+         Status: 1,
+         LastError: 2,
+         ErrorCount: 3,
+         FrameIndex: 4,
+         TicksRun: 5,
+         TicksDropped: 6,
+         Alpha: 7,
+         NetOutPtr: 8,
+         NetOutLen: 9,
+         WorkerOutPtr: 10,
+         WorkerOutLen: 11,
+         EventsPtr: 12,
+ ... (609 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/127.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/127.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596)

#### 1. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L4-L42` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L4) · [Before (L4-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L4-L42)

```diff
-   39837: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => Rh,
-       g: () => Zh,
-       h: () => vh
-     });
-     var xh = Bh(119);
-     const Vh = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2]," … [truncated]
-     let kh = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
-       Oh = Vh;
-     new Map, new Map, new Map;
- 
-     function vh(hh) {
-       var bh;
-       return null !== (bh = (0, xh.c)(kh, hh)) && void 0 !== bh ? bh : null
-     }
- ... (23 more removed lines; see GitHub link above)
+   44517: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L54-L87` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L9-L10) · [Before (L54-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L54-L87)

```diff
-     let xh = null;
-     const Vh = {
-         crosshairAccuracy: [],
-         turnDamageIndicators: [],
-         turnSoundCues: []
-       },
-       kh = {
-         crosshairAccuracy: hh => {
-           const bh = Vh.crosshairAccuracy.at(-1);
-           bh ? bh.hook(hh) : xh = hh
-         },
-         turnDamageIndicators: hh => {
-           var bh;
-           null === (bh = Vh.turnDamageIndicators.at(-1)) || void 0 === bh || bh.hook(hh)
-         },
-         turnSoundCues: hh => {
- ... (18 more removed lines; see GitHub link above)
+     var am = Qm(23);
+     let Xm = !1;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L115-L133` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L17) · [Before (L115-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L115-L133)

```diff
-       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vh();
-       return (0, Vh.e)(new Blob([hh], {
-         type: Oh
-       }), bh), bh
-     }
-   },
-   39681: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => kh,
-       g: () => Vh
-     });
-     var xh = Bh(19);
- 
-     function Vh(hh, bh) {
-       return hh && !bh
-     }
- ... (3 more removed lines; see GitHub link above)
+       Xm !== mm && (Xm = mm, am.k.LK("replayViewer|videoExportChanged"))
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L136` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L20) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L136)

```diff
-   13467: (hh, bh, Bh) => {
+   44544: (mm, xm, Qm) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L138-L143` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L22) · [Before (L138-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L138-L143)

```diff
-       e: () => vh,
-       h: () => nh,
-       k: () => Oh,
-       m: () => Zh,
-       o: () => Rh,
-       s: () => oh
+       e: () => Xm
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L145-L155` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L24) · [Before (L145-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L145-L155)

```diff
-     var xh = Bh(23),
-       Vh = Bh(2678);
- 
-     function kh() {
-       var hh, bh;
-       return null !== (hh = null === (bh = Vh.c.get("_spectatorHud")) || void 0 === bh ? void 0 : bh.watchingId) && void 0 !== hh ? hh : null
-     }
- 
-     function Oh() {
-       return null !== kh()
-     }
+     let am = null;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L158-L196` → after: `L27-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L27-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L27-L34) · [Before (L158-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L158-L196)

```diff
-       var hh;
-       return null !== (null !== (hh = Vh.c.get("_spectatorHud")) && void 0 !== hh ? hh : null)
-     }
- 
-     function Zh(hh) {
-       return function() {
-         Oh() || hh(...arguments)
-       }
-     }
- 
-     function Rh(hh) {
-       const bh = Zh(hh),
-         Bh = [(0, xh.m)("yourAttackHit", bh), (0, xh.m)("damagedByOtherPlayer", bh), (0, xh.m)("localGunHitmarker", hh)];
-       return () => {
-         for (const hh of Bh) hh()
-       }
- ... (23 more removed lines; see GitHub link above)
+       return am ??= Qm.e(78).then((() => Qm(55979))).then((mm => {
+         let {
+           TEXTURE_NAMES: xm
+         } = mm;
+         return xm
+       }), (mm => {
+         throw am = null, mm
+       })), am
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L203` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L37) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L203)

```diff
-   13577: (hh, bh, Bh) => {
+   10917: (mm, xm, Qm) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L211-L218` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L40-L41) · [Before (L211-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L211-L218)

```diff
-       g: () => sh,
-       j: () => Xh,
-       m: () => Nh,
-       o: () => Fh,
-       p: () => Yh,
-       t: () => Kh,
-       u: () => mh,
-       y: () => Hh
+       f: () => Om,
+       j: () => Xm
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L220-L312` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L43) · [Before (L220-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L220-L312)

```diff
-     var xh = Bh(23),
-       Vh = Bh(13586),
-       kh = Bh(13590),
-       Oh = Bh(2275);
-     const vh = 40;
-     let Zh = !1,
-       Rh = null,
-       nh = null,
-       oh = 0;
- 
-     function Wh() {
-       let hh = 0;
-       return bh => {
-         hh >= vh || (hh++, (0, Oh.h)("frame", `${bh} at ${(0,kh.b)(performance.now())} ms${hh===vh?" (last of these lines)":""}`))
-       }
-     }
- ... (77 more removed lines; see GitHub link above)
+     let am = "/";
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L327-L358` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L50) · [Before (L327-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L327-L358)

```diff
-       var hh;
-       const bh = ph;
-       if (null === bh) return;
-       ph = null, null !== bh.timer && clearTimeout(bh.timer);
-       const {
-         longestMs: Bh,
-         frames: xh
-       } = ih;
-       ih.watching = !1;
-       const Vh = performance.now(),
-         Zh = null !== (hh = bh.closedMs) && void 0 !== hh ? hh : Vh,
-         Rh = `to ${Math.round(Vh-Zh)} ms after its close ${Math.round(Zh-bh.openedMs)} ms in`,
-         nh = 0 === xh ? "no drawn frames counted" : `longest frame ${(0,kh.b)(Bh)} ms of ${xh}`;
-       dh++, (0, Oh.h)("frame", `${bh.text}; ${nh} ${Rh}${dh===vh?" (last of these lines)":""}`)
-     }
- 
- ... (16 more removed lines; see GitHub link above)
+       return am
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L360-L366` → after: `L52-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L52-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L52-L74) · [Before (L360-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L360-L366)

```diff
- 
-     function sh(hh) {
-       Nh("open", hh);
-       const bh = ph;
-       null !== bh && null === bh.closedMs && (bh.closedMs = performance.now(), bh.timer = setTimeout((() => {
-         bh.tailOver = !0, bh.timer = setTimeout(gh, Ch)
-       }), lh))
+     let nm = !1;
+     async function gm(mm, xm) {
+       if (!nm) {
+         nm = !0;
+         try {
+           const [{
+             reloadBloxd: am
+           }, {
+             NotificationProvider: Xm
+           }] = await Promise.all([Promise.resolve().then((() => Qm(2403))), Promise.resolve().then((() => Qm(1805)))]);
+           if (!mm || !0 === await Xm.showPromptPopup({
+               title: "Unsaved changes",
+               subtitle: "Exit and lose your unsaved changes?",
+               confirmText: "Exit",
+               tone: "destructive",
+               cancelText: "Cancel",
+ ... (7 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L369` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L77) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L369)

```diff
-   42930: (hh, bh, Bh) => {
+   42596: (mm, xm, Qm) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L371-L372` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L79) · [Before (L371-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L371-L372)

```diff
-       d: () => Rh,
-       f: () => th,
+       e: () => em,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L376-L382` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L82) · [Before (L376-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L376-L382)

```diff
-       l: () => lh,
-       o: () => fh,
-       q: () => Hh,
-       t: () => Kh,
-       u: () => Yh,
-       v: () => ih,
-       w: () => Qh
+       m: () => ym
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L384-L452` → after: `L84-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L84-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L84-L94) · [Before (L384-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L384-L452)

```diff
-     var xh = Bh(1857),
-       Vh = Bh(42937),
-       kh = Bh(23);
-     const Oh = "clientGameCraftableMarksChanged",
-       vh = "clientGameCraftableLocksChanged",
-       Zh = "clientGameCraftableOrderChanged",
-       Rh = "selectCraftable";
-     let nh = new Set,
-       oh = new Map,
-       Wh = new Map;
- 
-     function Th() {
-       return nh
-     }
- 
-     function Hh(hh) {
- ... (53 more removed lines; see GitHub link above)
+     var am = Qm(135),
+       Xm = Qm(1108),
+       Om = Qm(1197),
+       nm = Qm(32);
+     const gm = {
+         idStorageKey: "playSessionId",
+         lastActivityStorageKey: "playSessionLastActivityMs",
+         expiryMs: 3e5
+       },
+       Ym = "playSessionGameNameWithVariation",
+       cm = "wasMatchmakePlayer";
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L455` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L97-L98) · [Before (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L455)

```diff
-       Hh([]), fh(new Map), Kh([])
+       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nm.i;
+       (0, Om.i)(mm, gm)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L459` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L102) · [Before (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L459)

```diff
-       return (0, xh.c)(Oh, Th)
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nm.i).setItem(cm, !0)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L466-L467` → after: `L110-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L110-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L110-L130) · [Before (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L466-L467)

```diff
-     function Qh() {
-       return (0, xh.c)(Zh, Xh)
+     function Fm(mm) {
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nm.i;
+       const Qm = (0, Om.c)(xm, gm),
+         Km = function(mm) {
+           const xm = mm.getItem(Ym);
+           return "string" !== typeof xm ? null : xm
+         }(xm),
+         ym = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nm.i).getItem(cm)
+         }(xm);
+       let em;
+       return em = null !== Qm && null !== Km && (0, Om.e)(xm, gm) && function(mm, xm, Qm) {
+           const Xm = (0, am.qb)(mm),
+             Om = (0, am.qb)(xm),
+             nm = (0, am.ob)(mm),
+             gm = (0, am.ob)(xm);
+ ... (5 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L470` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L133) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L470)

```diff
-   42866: (hh, bh, Bh) => {
+   44594: (mm, xm, Qm) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L473-L474` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L137-L138) · [Before (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L473-L474)

```diff
-       e: () => Vh,
-       f: () => Wh,
+       g: () => Km,
+       h: () => nm,
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L476-L481` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L140) · [Before (L476-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L476-L481)

```diff
-       j: () => vh,
-       n: () => Hh,
-       o: () => th,
-       r: () => Rh,
-       u: () => Zh,
-       v: () => nh
+       m: () => ym
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L483-L486` → after: `L142-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L142-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L142-L144) · [Before (L483-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L483-L486)

```diff
-     const xh = Math.PI / 2 - .001,
-       Vh = .0066 * Math.PI / 180,
-       kh = 2 * Math.PI,
-       Oh = 1e-9;
+     var am = Qm(6571);
+     let Xm = null,
+       Om = null;
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L489-L557` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L147-L148) · [Before (L489-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L489-L557)

```diff
-       bh.heading = hh.heading, bh.pitch = hh.pitch
-     }
- 
-     function Zh(hh, bh) {
-       const Bh = bh - hh;
-       return Bh - kh * Math.floor((Bh + Math.PI) / kh)
-     }
- 
-     function Rh(hh) {
-       if (!Number.isFinite(hh)) return hh;
-       const bh = hh - kh * Math.floor(hh / kh);
-       return bh < kh ? bh : 0
-     }
- 
-     function nh(hh, bh) {
-       return hh + Zh(hh, bh)
- ... (53 more removed lines; see GitHub link above)
+       return Xm = mm, Om = null, Ym(xm), () => {
+         Xm === mm && (Xm = null, Om = null)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L626-L659` → after: `L152-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L152-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L152-L154) · [Before (L626-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L626-L659)

```diff
-     function Rh(hh, bh, Bh) {
-       const xh = 1 - Bh;
-       return 3 * (xh * xh) * hh + 6 * xh * Bh * (bh - hh) + 3 * (Bh * Bh) * (1 - bh)
-     }
- 
-     function nh(hh, bh) {
-       const Bh = vh(hh);
-       if (0 === Bh || 1 === Bh) return Bh;
-       const xh = vh(bh[0]),
-         Vh = bh[1],
-         kh = vh(bh[2]),
-         Oh = bh[3];
-       if (xh === Vh && kh === Oh) return Bh;
-       let nh = Bh,
-         oh = !1;
-       for (let Wh = 0; Wh < 8; Wh++) {
- ... (18 more removed lines; see GitHub link above)
+     function gm() {
+       return null === Om ? null : {
+         ...Om
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L665-L676` → after: `L159-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L159-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L159-L162) · [Before (L665-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L665-L676)

```diff
-       switch (hh) {
-         case "linear":
-           return xh;
-         case "easeIn":
-           return Vh;
-         case "easeOut":
-           return kh;
-         case "easeInOut":
-           return Oh;
-         default:
-           return hh
-       }
+       var xm;
+       null !== (xm = Xm) && void 0 !== xm && xm(mm) && (Om = {
+         ...mm
+       })
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L678-L688` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L164) · [Before (L678-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L678-L688)

```diff
-   },
-   42740: (hh, bh, Bh) => {
-     const xh = JSON.parse('{"classicGame":{"loseItemsIfLogOutTip":"You will lose your items if you log out when less than 80hp and hit by a player within the last 8 seconds.","protectLandWithProtectorsTip":"Protect your land and chests with protectors - craft them from diamonds", … [truncated]
-     (0, Bh(1467).c)(xh)
-   },
-   13586: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => kh,
-       g: () => Vh
-     });
-     let xh = null;
+     const cm = 1;
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L691` → after: `L167-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L167-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L167-L174) · [Before (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L691)

```diff
-       xh = performance.now()
+       return function(mm, xm) {
+         return null === mm ? xm : null === xm ? mm : Math.min(mm, xm)
+       }("undefined" === typeof location ? null : function(mm) {
+         const xm = new URLSearchParams(mm).get("renderDistanceMax");
+         if (null === xm || !/^\d{1,2}$/.test(xm)) return null;
+         const Qm = Number(xm);
+         return Qm >= 1 && Qm <= 64 ? Qm : null
+       }(location.search), (0, am.l)() ? cm : null)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L700-L717` → after: `L178-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L178-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L178-L180) · [Before (L700-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L700-L717)

```diff
-       return hh.size === bh.size && [...hh].every((hh => bh.has(hh)))
-     }
-     Bh.d(bh, {
-       d: () => xh
-     })
-   },
-   42871: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => kh,
-       f: () => vh,
-       i: () => Oh
-     });
-     const xh = 4;
-     let Vh = null;
- 
-     function kh(hh) {
- ... (2 more removed lines; see GitHub link above)
+       return null === xm ? mm : {
+         horizontal: Math.min(mm.horizontal, xm),
+         vertical: mm.vertical
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L753` → after: `L185-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L185-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L185-L188) · [Before (L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L753)

```diff
-       return null !== hh && null !== bh && hh > bh
+       return null === xm ? mm : ym(null !== mm && void 0 !== mm ? mm : {
+         horizontal: 1 / 0,
+         vertical: 1 / 0
+       }, xm)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L756` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L191) · [Before (L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L756)

```diff
-   8399: (hh, bh, Bh) => {
+   8541: (mm, xm, Qm) => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L758-L760` → after: `L193-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L193-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L193-L195) · [Before (L758-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L758-L760)

```diff
-       e: () => Zh,
-       f: () => kh,
-       i: () => vh
+       b: () => Ym,
+       d: () => Om,
+       f: () => gm
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L762-L763` → after: `L197-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L197-L198) · [Before (L762-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L762-L763)

```diff
-     var xh = Bh(4835),
-       Vh = Bh(8408);
+     var am = Qm(5031),
+       Xm = Qm(8546);
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L770` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L205) · [Before (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L770)

```diff
-       return "mid-fire" === bh && 0 !== (Bh & xh.b.AltLeftClick)
+       return "mid-fire" === xm && 0 !== (Qm & am.c.AltLeftClick)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L781` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L216) · [Before (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L781)

```diff
-       const bh = Vh.b[255 & hh];
+       const xm = Xm.e[255 & mm];
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L786` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L221) · [Before (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L786)

```diff
-           down: 0 !== (Bh & xh.b.Down),
+           down: 0 !== (Qm & am.c.Down),
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L793` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L228) · [Before (L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L793)

```diff
-   42815: (hh, bh, Bh) => {
+   44618: (mm, xm, Qm) => {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L796-L799` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L231) · [Before (L796-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L796-L799)

```diff
-       f: () => Wh,
-       i: () => th,
-       j: () => wh,
-       m: () => oh
+       f: () => Om
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L801-L808` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L233) · [Before (L801-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L801-L808)

```diff
-     var xh = Bh(19),
-       Vh = Bh(4835),
-       kh = Bh(4843),
-       Oh = Bh(4848),
-       vh = Bh(5002),
-       Zh = Bh(23);
-     let Rh = !1;
-     const nh = [0, 0];
+     let am = null;
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L811-L817` → after: `L236-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L236-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L236-L239) · [Before (L811-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L811-L817)

```diff
-       if (Rh = 0 !== hh || 0 !== bh, (0, Oh.d)() && Rh) return !1;
-       const Bh = (0, kh.w)(Vh.j.Joystick, 0, hh, bh, 0);
-       return Bh && (nh[0] = hh, nh[1] = bh), Bh
-     }
- 
-     function Wh() {
-       return Rh
+       am = {
+         conn: mm,
+         reason: xm
+       }
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L830` → after: `L243-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L243-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L243-L245) · [Before (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L830)

```diff
-       return hh.classList.contains("TouchKeyHit") && fh() ? null : hh.firstElementChild
+       var xm;
+       const Qm = (null === (xm = am) || void 0 === xm ? void 0 : xm.conn) === mm ? am.reason : null;
+       return am = null, Qm
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L833-L840` → after: `L260-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L260-L261) · [Before (L833-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L833-L840)

```diff
-     function th(hh) {
-       return hh.classList.contains("TouchKeyHit") && !hh.classList.contains("CanvasZone") ? {
-         whole: !fh(),
-         keyBox: null
-       } : {
-         whole: !1,
-         keyBox: Xh(Hh(hh))
-       }
+     function gm() {
+       return Xm
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L844` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L265) · [Before (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L844)

```diff
-       return document.documentElement.classList.contains(vh.o)
+       return Om
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L848-L856` → after: `L269-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L269-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L269-L270) · [Before (L848-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L848-L856)

```diff
-       return !(hh instanceof HTMLElement) || hh.offsetWidth <= 0 || hh.offsetHeight <= 0 ? null : {
-         width: hh.offsetWidth,
-         height: hh.offsetHeight
-       }
-     }
- 
-     function Kh(hh, bh) {
-       const Bh = hh => Math.min(65535, Math.round(4 * hh));
-       return (Bh(hh) | Bh(bh) << 16) >>> 0
+       Xm = mm, Om++, (0, am.e)();
+       for (const xm of nm) xm()
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L860-L864` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L274) · [Before (L860-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L860-L864)

```diff
-       return {
-         x: hh.left + hh.width / 2,
-         y: hh.top + hh.height / 2,
-         radius: Math.min(hh.width, hh.height) / 2
-       }
+       nm.add(mm)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L932` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L277) · [Before (L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L932)

```diff
-   39766: (hh, bh, Bh) => {
+   44723: (mm, xm, Qm) => {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L934-L938` → after: `L279-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L279-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L279-L280) · [Before (L934-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L934-L938)

```diff
-       d: () => Wh,
-       g: () => Oh,
-       k: () => oh,
-       m: () => Rh,
-       n: () => Zh
+       b: () => Om,
+       d: () => Xm
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L940-L1073` → after: `L282-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L282-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L282-L284) · [Before (L940-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L940-L1073)

```diff
-     var xh = Bh(133);
-     const Vh = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
-       kh = {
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
- ... (118 more removed lines; see GitHub link above)
+     let am = {
+       fire: () => {},
+       close: () => {}
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1077-L1138` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L288) · [Before (L1077-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L1077-L1138)

```diff
-       return Vh.includes(hh)
-     }
- 
-     function Rh(hh) {
-       var bh;
-       return !0 === (null === hh || void 0 === hh || null === (bh = hh.customAttributes) || void 0 === bh ? void 0 : bh.cannotEnchant)
-     }
- 
-     function nh(hh) {
-       const bh = Math.sin(hh / 80),
-         Bh = hh => {
-           if (hh <= 0) return 0;
-           if (hh > 1) return 1;
-           let bh = 0;
-           const Bh = [1, 7, 21, 35, 35, 21, 7, 1];
-           for (let xh = 0; xh < Bh.length; xh++) {
- ... (46 more removed lines; see GitHub link above)
+       am = mm
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1141-L1149` → after: `L291-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L291-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L291-L292) · [Before (L1141-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/127.js#L1141-L1149)

```diff
-     function Wh(hh, bh) {
-       const {
-         min: Bh,
-         max: Vh
-       } = vh[hh][bh], kh = xh.e.sampleUniformIntDistribution(Bh, Vh, "includeMax");
-       return {
-         ...nh(kh),
-         level: kh
-       }
+     function Om() {
+       return am
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/128.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/128.js` (127 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L4)

```diff
-   10226: (hh, bh, Bh) => {
+   39816: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L6)

```diff
-       b: () => Wh
+       e: () => cm,
+       i: () => Ym,
+       l: () => gm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L8-L16` → after: `L10-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L10-L14) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L8-L16)

```diff
-     var xh = Bh(52),
-       Vh = Bh(1467),
-       kh = Bh(1937),
-       Oh = Bh(1806),
-       vh = Bh(1924),
-       Zh = Bh(8547),
-       Rh = Bh(1388),
-       nh = Bh(7804),
-       oh = Bh(1364);
+     var am = Qm(123);
+     const Xm = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2]," … [truncated]
+     let Om = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
+       nm = Xm;
+     new Map, new Map, new Map;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L19-L118` → after: `L17-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L17-L18) · [Before (L19-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L19-L118)

```diff
-       let {
-         close: bh,
-         mode: Bh
-       } = hh;
-       const {
-         t: Wh,
-         selectedLanguage: Th
-       } = (0, Vh.D)(), {
-         userContext: Hh
-       } = (0, Rh.e)(), [th, fh] = (0, xh.useState)(null), [Xh, Kh] = (0, xh.useState)(0), [mh, wh] = (0, xh.useState)(null), [lh, Ch] = (0, xh.useState)(!1), [ih, Yh] = (0, xh.useState)(null), Qh = "ok" === (null === th || void 0 === th ? void 0 : th.outcome) ? th.agreement.versi … [truncated]
-         wh(Qh)
-       }), [Qh]), Ih = () => {
-         Kh((hh => hh + 1))
-       }, Jh = "refused" === (null === ih || void 0 === ih ? void 0 : ih.kind) ? "ok" === (null === th || void 0 === th ? void 0 : th.outcome) && (th.agreement.version === ih.version ? "creatorMonetise:acceptFailed" : "creatorMonetise:agreementReplaced") : ih && "creatorMonetise:a … [truncated]
-       (0, xh.useEffect)((() => {
-         let hh = !0;
- ... (84 more removed lines; see GitHub link above)
+       var xm;
+       return null !== (xm = (0, am.b)(Om, mm)) && void 0 !== xm ? xm : null
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L130-L135` → after: `L21-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L21-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L21-L33) · [Before (L130-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L130-L135)

```diff
-     function Oh(hh, bh, Bh) {
-       return "deletionPending" === Bh.reason ? hh("creatorMonetise:heldDeletionPending") : null === Bh.until ? hh("creatorMonetise:heldBanned") : hh("creatorMonetise:heldBannedUntil", {
-         date: (0, xh.g)(bh, "creatorMonetise:heldBannedUntil", Bh.until, {
-           dateStyle: "medium"
-         })
-       })
+     function Ym(mm) {
+       var xm;
+       return null !== (xm = (0, am.b)(nm, mm)) && void 0 !== xm ? xm : null
+     }
+ 
+     function cm(mm, xm) {
+       const Qm = mm[xm];
+       return void 0 === Qm || null === ("pet" === xm ? gm(Qm) : Ym(Qm)) ? null : Qm
+     }
+   },
+   42787: (mm, xm, Qm) => {
+     function am(mm, xm, Qm, am) {
+       return !(Qm && !mm.aimable) && (!xm || mm.gun && "head" !== am)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L139-L154` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L37-L41) · [Before (L139-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L139-L154)

```diff
-       let {
-         status: bh
-       } = hh;
-       const {
-         t: Bh,
-         selectedLanguage: vh
-       } = (0, xh.D)();
-       return null === bh.revokedAt && null !== bh.hold ? (0, kh.jsx)("div", {
-         className: "StudioPageMessage",
-         children: Oh(Bh, vh.code, bh.hold)
-       }) : (null === bh.revokedAt && console.warn("Monetise tab off with neither a revoke nor a hold", bh.dbId), (0, kh.jsx)("div", {
-         className: "StudioPageMessage",
-         children: (0, kh.jsx)(Vh.b, {
-           translationKey: "creatorMonetise:revokedLine"
-         })
-       }))
+       return Math.max(.1 * mm, 1)
+     }
+ 
+     function Om(mm, xm) {
+       return !mm && xm
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L157` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L49) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L157)

```diff
-   10484: (hh, bh, Bh) => {
+   42792: (mm, xm, Qm) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L159` → after: `L51-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L51-L52) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L159)

```diff
-       e: () => Zh
+       d: () => gm,
+       g: () => nm
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L161-L196` → after: `L54-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L54-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L54-L91) · [Before (L161-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L161-L196)

```diff
-     var xh = Bh(52),
-       Vh = Bh(10266),
-       kh = Bh(1835),
-       Oh = Bh(2819),
-       vh = Bh(1364);
-     const Zh = (0, xh.memo)((function(hh) {
-       var bh;
-       let {
-         name: Bh,
-         assets: Zh
-       } = hh;
-       const Rh = (0, Vh.j)(Bh),
-         nh = Rh ? null : null !== (bh = null === Zh || void 0 === Zh ? void 0 : Zh.getItemIconUrl(Bh)) && void 0 !== bh ? bh : null,
-         oh = (0, Vh.g)(Bh),
-         [Wh, Th] = (0, xh.useState)(null),
-         Hh = null !== nh && nh !== Wh ? nh : null,
- ... (20 more removed lines; see GitHub link above)
+     let am = null;
+     const Xm = {
+         crosshairAccuracy: [],
+         turnDamageIndicators: [],
+         turnSoundCues: []
+       },
+       Om = {
+         crosshairAccuracy: mm => {
+           const xm = Xm.crosshairAccuracy.at(-1);
+           xm ? xm.hook(mm) : am = mm
+         },
+         turnDamageIndicators: mm => {
+           var xm;
+           null === (xm = Xm.turnDamageIndicators.at(-1)) || void 0 === xm || xm.hook(mm)
+         },
+         turnSoundCues: mm => {
+ ... (22 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L198` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L93) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L198)

```diff
-   10464: (hh, bh, Bh) => {
+   39705: (mm, xm, Qm) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L201` → after: `L96-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L96-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L96-L99) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L201)

```diff
-       g: () => Oh
+       f: () => nm,
+       j: () => Ym,
+       n: () => cm,
+       p: () => gm
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L203-L204` → after: `L101-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L101-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L101-L104) · [Before (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L203-L204)

```diff
-     var xh = Bh(4803),
-       Vh = Bh(1364);
+     var am = Qm(89),
+       Xm = Qm(2411);
+     const Om = ".bloxdreplay",
+       nm = "application/octet-stream";
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L206-L210` → after: `L106-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L106-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L106-L111) · [Before (L206-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L206-L210)

```diff
-     function kh(hh) {
-       let {
-         kind: bh
-       } = hh;
-       return "product" === bh ? (0, Vh.jsx)(xh.n, {}) : (0, Vh.jsx)(xh.f, {})
+     function gm() {
+       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Om}`
+     }
+ 
+     function Ym() {
+       return !(0, am.isMobileApp)()
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L214-L223` → after: `L115-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L115-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L115-L118) · [Before (L214-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L214-L223)

```diff
-       let {
-         kind: bh,
-         price: Bh
-       } = hh;
-       return (0, Vh.jsxs)("span", {
-         className: "CreatorProductPrice",
-         children: [(0, Vh.jsx)(kh, {
-           kind: bh
-         }), Bh.toLocaleString()]
-       })
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gm();
+       return (0, Xm.e)(new Blob([mm], {
+         type: nm
+       }), xm), xm
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L226` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L121) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L226)

```diff
-   10460: (hh, bh, Bh) => {
+   39661: (mm, xm, Qm) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L228` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L123-L124) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L228)

```diff
-       e: () => yh
+       b: () => Om,
+       f: () => Xm
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L230-L249` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L126) · [Before (L230-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L230-L249)

```diff
-     var xh = Bh(1326),
-       Vh = Bh.n(xh),
-       kh = Bh(52),
-       Oh = Bh(10251),
-       vh = Bh(1467),
-       Zh = Bh(1835),
-       Rh = Bh(1546),
-       nh = Bh(1924),
-       oh = Bh(1388),
-       Wh = Bh(133),
-       Th = Bh(1950),
-       Hh = Bh(1937),
-       th = Bh(1806),
-       fh = Bh(3853),
-       Xh = Bh(8547),
-       Kh = Bh(10051),
- ... (4 more removed lines; see GitHub link above)
+     var am = Qm(16);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L252-L255` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L129) · [Before (L252-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L252-L255)

```diff
-       const Bh = Math.floor((Date.now() - bh) / Wh.g);
-       return Bh < 1 ? hh("creatorMonetise:memberJoinedToday") : hh(1 === Bh ? "creatorMonetise:memberForDays_one" : "creatorMonetise:memberForDays_other", {
-         count: Bh
-       })
+       return mm && !xm
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L294-L340` → after: `L132-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L132-L133) · [Before (L294-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L294-L340)

```diff
-     function Qh(hh) {
-       let {
-         close: bh,
-         membershipName: Bh,
-         isOwn: xh,
-         firstLoad: Vh,
-         load: Oh
-       } = hh;
-       const {
-         t: Zh
-       } = (0, vh.D)(), [Rh, oh] = (0, kh.useState)(0), Wh = (0, Kh.d)((() => 0 === Rh ? Vh : Oh()), [Rh], !0, "Failed to load a membership's members"), Th = "loaded" === Wh.status && Wh.data.length > 0 ? Wh.data : null;
-       return (0, Ch.jsxs)(th.h, {
-         close: bh,
-         className: "CreatorMembersPopup",
-         title: "creatorMonetise:membersTitle",
-         textOpts: {
- ... (31 more removed lines; see GitHub link above)
+     function Om() {
+       return Xm(am.e.get("isTouchScreen"), am.e.get("clientEscMenuOptions").touchActionButtons)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L343` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L148) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L343)

```diff
-     function Lh(hh) {
+     function Om() {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L345-L413` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L150) · [Before (L345-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L345-L413)

```diff
-       let {
-         product: xh,
-         label: Vh,
-         isOwn: Oh
-       } = hh;
-       const {
-         userContext: vh
-       } = (0, oh.e)(), [Zh, Rh] = (0, kh.useState)(null), {
-         schematicId: nh,
-         sku: Wh
-       } = xh, Hh = (0, kh.useCallback)((() => (0, wh.r)(vh, nh, Wh)), [vh, nh, Wh]), th = (0, kh.useCallback)((() => {
-         Rh(null)
-       }), []);
-       return (0, Ch.jsxs)(Ch.Fragment, {
-         children: [(0, Ch.jsx)("button", {
-           type: "button",
- ... (53 more removed lines; see GitHub link above)
+       return null !== (mm = null === (xm = Xm.d.get("_spectatorHud")) || void 0 === xm ? void 0 : xm.watchingId) && void 0 !== mm ? mm : null
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L416-L439` → after: `L153-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L153-L154) · [Before (L416-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L416-L439)

```diff
-     function gh(hh) {
-       let {
-         product: bh,
-         draft: Bh,
-         write: xh
-       } = hh;
-       const {
-         t: Vh
-       } = (0, vh.D)(), {
-         userContext: kh
-       } = (0, oh.e)(), {
-         busy: Oh,
-         asking: Rh,
-         act: Wh
-       } = xh;
-       return (0, Ch.jsxs)(nh._, {
- ... (8 more removed lines; see GitHub link above)
+     function nm() {
+       return null !== Om()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L442-L475` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L157) · [Before (L442-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L442-L475)

```diff
-     function Fh(hh) {
-       let {
-         product: bh,
-         write: Bh,
-         onEdit: xh
-       } = hh;
-       const {
-         t: kh
-       } = (0, vh.D)(), Rh = (0, ah.l)(), oh = "rejected" === bh.status ? bh.draft : null;
-       return (0, Ch.jsxs)("div", {
-         className: Vh()("CreatorProductRowOwner", {
-           CreatorProductRowOwnerRejected: null !== oh
-         }),
-         children: [(0, Oh.e)(bh) && (0, Ch.jsx)(Nh, {
-           product: bh,
-           write: Bh
- ... (18 more removed lines; see GitHub link above)
+     function gm() {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L477-L498` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L159) · [Before (L477-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L477-L498)

```diff
-       let {
-         listing: Bh,
-         sku: xh
-       } = hh;
-       const {
-         t: Vh
-       } = (0, vh.D)();
-       return (0, Ch.jsxs)("div", {
-         className: "CreatorProductRowText",
-         children: [(0, Ch.jsx)("div", {
-           className: "CreatorProductRowName",
-           children: null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.name) && void 0 !== bh ? bh : xh
-         }), null !== Bh && "" !== Bh.description && (0, Ch.jsx)("div", {
-           className: "CreatorProductRowDescription",
-           children: Bh.description
-         }), (0, Ch.jsx)("div", {
- ... (6 more removed lines; see GitHub link above)
+       return null !== (null !== (mm = Xm.d.get("_spectatorHud")) && void 0 !== mm ? mm : null)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L502-L529` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L163-L164) · [Before (L502-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L502-L529)

```diff
-       let {
-         field: bh,
-         kind: Bh,
-         draft: xh,
-         assets: Vh
-       } = hh;
-       const {
-         t: kh
-       } = (0, vh.D)();
-       switch (bh) {
-         case "name":
-           return (0, Ch.jsx)(Ch.Fragment, {
-             children: xh.name
-           });
-         case "description":
-           return (0, Ch.jsx)(Ch.Fragment, {
- ... (12 more removed lines; see GitHub link above)
+       return function() {
+         nm() || mm(...arguments)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L534-L606` → after: `L169-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L169-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L169-L173) · [Before (L534-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L534-L606)

```diff
-       let {
-         kind: bh,
-         live: Bh,
-         draft: xh,
-         assets: Vh
-       } = hh;
-       const {
-         t: Oh
-       } = (0, vh.D)();
-       return (0, Ch.jsx)("dl", {
-         className: "CreatorProductDevChange",
-         children: (0, sh.g)(Bh, xh).map((hh => (0, Ch.jsxs)(kh.Fragment, {
-           children: [(0, Ch.jsx)("dt", {
-             children: Oh(`creatorMonetise:devNew_${hh}`)
-           }), (0, Ch.jsx)("dd", {
-             children: (0, Ch.jsx)(zh, {
- ... (57 more removed lines; see GitHub link above)
+       const xm = Ym(mm),
+         Qm = [(0, am.n)("yourAttackHit", xm), (0, am.n)("damagedByOtherPlayer", xm), (0, am.n)("localGunHitmarker", mm)];
+       return () => {
+         for (const mm of Qm) mm()
+       }
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L609-L610` → after: `L176-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L176-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L176-L179) · [Before (L609-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L609-L610)

```diff
-     function jh(hh, bh, Bh, xh) {
-       return !bh || xh || Bh && !hh.disabledByDeveloper ? Bh && (0, sh.e)(hh, !1) ? "owner" : null : "developer"
+     function Km(mm, xm) {
+       if (null === mm || void 0 === mm) return !1;
+       const Qm = Om();
+       return null === Qm ? xm(mm) : `${mm}` === `${Qm}`
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L614-L637` → after: `L183-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L183-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L183-L192) · [Before (L614-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L614-L637)

```diff
-       let {
-         product: bh,
-         seller: Bh,
-         write: xh
-       } = hh;
-       const {
-         userContext: Vh
-       } = (0, oh.e)(), {
-         busy: kh,
-         asking: Oh,
-         act: vh,
-         ask: Zh
-       } = xh;
-       return null === Bh ? null : (0, Ch.jsx)(ph.d, {
-         product: bh,
-         disabled: kh || Oh,
- ... (8 more removed lines; see GitHub link above)
+       let xm = Om();
+       return Xm.d.subscribe("_spectatorHud", (() => {
+         const Qm = Om();
+         Qm !== xm && (xm = Qm, mm(Qm))
+       }))
+     }
+   },
+   13624: (mm, xm, Qm) => {
+     function am(mm, xm) {
+       return 0 === mm.length ? 0 : mm[Math.min(mm.length - 1, Math.floor(xm * mm.length))]
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L641-L755` → after: `L196-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L196-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L196-L201) · [Before (L641-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L641-L755)

```diff
-       let {
-         product: bh,
-         count: Bh,
-         isOwn: xh
-       } = hh;
-       const {
-         t: Vh
-       } = (0, vh.D)();
-       if (null === bh.live) return null;
-       if ("product" === bh.kind) return (0, Ch.jsx)(Ih.f, {
-         schematicId: bh.schematicId,
-         sku: bh.sku,
-         name: bh.live.name,
-         count: Bh,
-         isOwn: xh
-       });
- ... (99 more removed lines; see GitHub link above)
+       return mm.toFixed(1)
+     }
+     Qm.d(xm, {
+       e: () => Xm,
+       g: () => am
+     })
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L757` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L203) · [Before (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L757)

```diff
-   10477: (hh, bh, Bh) => {
+   13611: (mm, xm, Qm) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L759-L760` → after: `L205-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L205-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L205-L219) · [Before (L759-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L759-L760)

```diff
-       d: () => Wh,
-       e: () => Th
+       A: () => om,
+       D: () => Pm,
+       E: () => tm,
+       F: () => bm,
+       I: () => Nm,
+       J: () => sm,
+       K: () => Fm,
+       c: () => Um,
+       e: () => Dm,
+       i: () => Vm,
+       k: () => Jm,
+       o: () => Bm,
+       r: () => um,
+       v: () => wm,
+       z: () => Em
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L762-L769` → after: `L221-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L221-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L221-L229) · [Before (L762-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L762-L769)

```diff
-     var xh = Bh(1467),
-       Vh = Bh(1806),
-       kh = Bh(1924),
-       Oh = Bh(1388),
-       vh = Bh(10479),
-       Zh = Bh(10453),
-       Rh = Bh(10183),
-       nh = Bh(1364);
+     var am = Qm(23),
+       Xm = Qm(13619),
+       Om = Qm(13624),
+       nm = Qm(2338);
+     const gm = 40;
+     let Ym = !1,
+       cm = null,
+       Km = null,
+       ym = 0;
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L771-L788` → after: `L231-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L231-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L231-L235) · [Before (L771-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L771-L788)

```diff
-     function oh(hh) {
-       let {
-         product: bh,
-         disabled: Bh,
-         act: Vh
-       } = hh;
-       const {
-         t: Zh
-       } = (0, xh.D)(), {
-         userContext: oh
-       } = (0, Oh.e)(), Wh = (0, Rh.l)();
-       return (0, nh.jsx)(kh.c, {
-         disabled: Bh || Wh,
-         onClick: Wh ? void 0 : () => {
-           Vh((0, vh.u)(oh, bh, !0))
-         },
- ... (2 more removed lines; see GitHub link above)
+     function em() {
+       let mm = 0;
+       return xm => {
+         mm >= gm || (mm++, (0, nm.j)("frame", `${xm} at ${(0,Om.e)(performance.now())} ms${mm===gm?" (last of these lines)":""}`))
+       }
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L791-L823` → after: `L238-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L238-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L238-L256) · [Before (L791-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L791-L823)

```diff
-     function Wh(hh) {
-       let {
-         product: bh,
-         disabled: Bh,
-         asDeveloper: Vh,
-         askStop: Rh,
-         act: Wh
-       } = hh;
-       const {
-         t: Th
-       } = (0, xh.D)(), {
-         userContext: Hh
-       } = (0, Oh.e)();
-       return (0, Zh.o)(bh, Vh) ? (0, nh.jsxs)("div", {
-         className: "CreatorProductSaleActions",
-         children: ["approved" === bh.status && (0, nh.jsx)(kh.U, {
- ... (17 more removed lines; see GitHub link above)
+     function Fm() {
+       if (ym = 0, Ym) return;
+       Ym = !0, document.hidden && (cm = performance.now()), document.addEventListener("visibilitychange", (() => {
+         document.hidden ? (cm = performance.now(), Km = null) : Km = performance.now()
+       }));
+       const mm = em();
+       am.k.subscribe("cameraZoomSet", (xm => {
+         0 === ym && xm > 0 ? mm(`zoom left first person (to ${xm.toFixed(1)})`) : ym > 0 && 0 === xm && mm("zoom back to first person"), ym = xm
+       }));
+       const xm = em(),
+         Qm = {
+           requestEmoteWheelHoldOpen: "held key",
+           requestToggleEmoteWheel: "toggle",
+           requestEmoteWheelPadOpen: "pad",
+           requestEmoteRepeatLast: "pad tap, or the last emote"
+         };
+ ... (3 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L826-L859` → after: `L259-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L259-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L259-L275) · [Before (L826-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L826-L859)

```diff
-     function Th(hh) {
-       let {
-         product: bh,
-         saving: Bh,
-         answer: xh,
-         act: kh,
-         onKeep: Zh
-       } = hh;
-       const {
-         userContext: Rh
-       } = (0, Oh.e)(), {
-         confirmText: oh,
-         cancelText: Wh,
-         ...Th
-       } = (0, vh.m)(bh, !1);
-       return (0, nh.jsx)(Vh.h, {
- ... (18 more removed lines; see GitHub link above)
+     function bm(mm, xm, Qm) {
+       (0, nm.o)("frame") && (0, nm.j)("frame", `${mm} prewarm ${xm} after ${Math.round(Qm)} ms, at ${(0,Om.e)(performance.now())} ms`)
+     }
+ 
+     function Vm(mm, xm) {
+       (0, nm.o)("frame") && (0, nm.j)("frame", `chat effect prewarm scope ${mm}, worn in the room: [${xm.join(", ")}], at ${(0,Om.e)(performance.now())} ms`)
+     }
+ 
+     function Dm(mm, xm, Qm) {
+       if ((0, nm.o)("frame")) {
+         const am = "menu" === Qm ? "for the menu's tiles" : "for a player present";
+         (0, nm.j)("frame", `chat effect prewarm drew ${mm} ${am} after ${Math.round(xm)} ms, at ${(0,Om.e)(performance.now())} ms`)
+       }
+     }
+ 
+     function um(mm, xm, Qm) {
+ ... (1 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L861-L934` → after: `L277-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L277-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L277-L295) · [Before (L861-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L861-L934)

```diff
-   },
-   10488: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => dh,
-       f: () => ph
-     });
-     Bh(10190);
-     var xh = Bh(52),
-       Vh = Bh(1950),
-       kh = Bh(1467),
-       Oh = Bh(1326),
-       vh = Bh.n(Oh),
-       Zh = Bh(10251),
-       Rh = Bh(1835),
-       nh = Bh(1937),
-       oh = Bh(1806),
- ... (58 more removed lines; see GitHub link above)
+ 
+     function Pm(mm, xm, Qm) {
+       (0, nm.o)("frame") && (0, nm.j)("frame", `join wait prewarm ${mm} ${xm} after ${Math.round(Qm)} ms, at ${(0,Om.e)(performance.now())} ms`)
+     }
+ 
+     function tm() {
+       (0, nm.o)("frame") && (0, nm.j)("frame", `join wait prewarm off (joinWarm=off), at ${(0,Om.e)(performance.now())} ms`)
+     }
+ 
+     function Jm() {
+       (0, nm.o)("frame") && (0, nm.j)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,Om.e)(performance.now())} ms`)
+     }
+     const Am = 1e3,
+       Zm = 5e3,
+       km = {
+         watching: !1,
+ ... (3 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L938-L1022` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L299) · [Before (L938-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L938-L1022)

```diff
-       let {
-         name: Bh,
-         isOwn: Vh,
-         getPage: Oh,
-         close: vh
-       } = hh;
-       const {
-         t: Wh
-       } = (0, kh.D)(), {
-         isUserContextUpdating: Th
-       } = (0, th.e)(), [Xh, Kh] = (0, xh.useState)(0), [mh, wh] = (0, fh.g)((async () => await Oh(null)), [Oh, Xh], !Th, "Failed to load a creator's sales"), [ih, Yh] = (0, xh.useState)(!1), [Qh, Lh] = (0, xh.useState)(!1), ph = "loaded" === mh.status ? mh.data : null, dh = null  … [truncated]
-       return (0, lh.jsx)(oh.h, {
-         close: vh,
-         className: "CreatorSkuSalesPopup",
-         title: "creatorMonetise:salesOfTitle",
-         textOpts: {
- ... (69 more removed lines; see GitHub link above)
+       km.watching && (km.frames++, km.longestMs = Math.max(km.longestMs, mm), null !== (xm = rm) && void 0 !== xm && xm.tailOver && Im())
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1026-L1041` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L307) · [Before (L1026-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1026-L1041)

```diff
-       let {
-         schematicId: bh,
-         sku: Bh,
-         name: Vh,
-         isOwn: kh,
-         close: Oh
-       } = hh;
-       const {
-         userContext: vh
-       } = (0, th.e)(), Zh = (0, xh.useCallback)((hh => (0, Kh.z)(vh, bh, Bh, hh)), [vh, bh, Bh]);
-       return (0, lh.jsx)(ih, {
-         name: Vh,
-         isOwn: kh,
-         getPage: Zh,
-         close: Oh
-       })
+       Sm = mm
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1045-L1075` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L311) · [Before (L1045-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1045-L1075)

```diff
-       let {
-         schematicId: bh,
-         name: Bh,
-         onSold: Vh,
-         close: kh
-       } = hh;
-       const {
-         userContext: Oh
-       } = (0, th.e)(), vh = (0, xh.useCallback)((async hh => {
-         const Bh = await (0, Kh.i)(Oh, bh, hh);
-         return null === hh && (Vh(Bh.sold), (0, Xh.b)(Oh, bh, Bh.sold)), {
-           sales: Bh.sales.map((hh => {
-             var bh;
-             return {
-               ...hh,
-               title: null !== (bh = hh.productName) && void 0 !== bh ? bh : hh.sku
- ... (15 more removed lines; see GitHub link above)
+       return mm.join(",")
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1078-L1103` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L316-L317) · [Before (L1078-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1078-L1103)

```diff
-     function Lh(hh) {
-       let {
-         count: bh,
-         analyticsId: Bh,
-         renderPopup: Oh
-       } = hh;
-       const {
-         t: vh
-       } = (0, kh.D)(), [Zh, Rh] = (0, xh.useState)(!1);
-       return (0, lh.jsxs)(lh.Fragment, {
-         children: [null !== bh && (0, lh.jsx)("button", {
-           type: "button",
-           className: "CreatorProductRowCount StudioMonetiseLink",
-           ...(0, Vh.getAnalyticsClickAttributes)({
-             id: Bh
-           }),
- ... (10 more removed lines; see GitHub link above)
+     function Um() {
+       return hm
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1107-L1112` → after: `L321-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L321-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L321-L339) · [Before (L1107-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1107-L1112)

```diff
-       let {
-         schematicId: bh,
-         sku: Bh,
-         name: xh,
-         count: Vh,
-         isOwn: kh
+       fm = mm
+     }
+ 
+     function wm(mm, xm) {
+       Tm = {
+         atMs: performance.now(),
+         by: mm,
+         slots: Gm(xm)
+       }
+     }
+ 
+     function Im() {
+       var mm;
+       const xm = rm;
+       if (null === xm) return;
+       rm = null, null !== xm.timer && clearTimeout(xm.timer);
+ ... (3 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1114-L1124` → after: `L341-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L341-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L341-L364) · [Before (L1114-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1114-L1124)

```diff
-       return (0, lh.jsx)(Lh, {
-         count: Vh,
-         analyticsId: "studio_monetise.product_sales",
-         renderPopup: hh => (0, lh.jsx)(Yh, {
-           schematicId: bh,
-           sku: Bh,
-           name: xh,
-           isOwn: kh,
-           close: hh
-         })
-       })
+       km.watching = !1;
+       const Xm = performance.now(),
+         Ym = null !== (mm = xm.closedMs) && void 0 !== mm ? mm : Xm,
+         cm = `to ${Math.round(Xm-Ym)} ms after its close ${Math.round(Ym-xm.openedMs)} ms in`,
+         Km = 0 === am ? "no drawn frames counted" : `longest frame ${(0,Om.e)(Qm)} ms of ${am}`;
+       dm++, (0, nm.j)("frame", `${xm.text}; ${Km} ${cm}${dm===gm?" (last of these lines)":""}`)
+     }
+ 
+     function Em(mm, xm, Qm) {
+       var am;
+       if (hm = !0, null === (am = fm) || void 0 === am || am(null === Tm ? null : performance.now() - Tm.atMs), null !== rm && null === rm.closedMs) return;
+       if (Im(), !(0, nm.o)("frame") || dm >= gm) return;
+       const Ym = performance.now(),
+         ym = (0, Xm.b)(),
+         em = [`emote wheel opened (${mm}) at ${(0,Om.e)(Ym)} ms`];
+       null === Tm ? em.push("never drawn before", null === ym ? "no render loss" : "a render loss before") : em.push(`last drawn ${Math.round(Ym-Tm.atMs)} ms before (${Tm.by})`, Tm.slots === Gm(xm) ? "slots same" : "slots changed", null !== ym && ym >= Tm.atMs ? "a render loss si … [truncated]
+ ... (8 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1128-L1145` → after: `L368-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L368-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L368-L372) · [Before (L1128-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1128-L1145)

```diff
-       let {
-         schematicId: bh,
-         name: Bh,
-         count: Vh
-       } = hh;
-       const [kh, Oh] = (0, xh.useState)(Vh);
-       return (0, xh.useEffect)((() => {
-         Oh(Vh)
-       }), [Vh]), (0, lh.jsx)(Lh, {
-         count: kh,
-         analyticsId: "studio_monetise.game_sales",
-         renderPopup: hh => (0, lh.jsx)(Qh, {
-           schematicId: bh,
-           name: Bh,
-           onSold: Oh,
-           close: hh
- ... (2 more removed lines; see GitHub link above)
+       hm = !1, wm("open", mm);
+       const xm = rm;
+       null !== xm && null === xm.closedMs && (xm.closedMs = performance.now(), xm.timer = setTimeout((() => {
+         xm.tailOver = !0, xm.timer = setTimeout(Im, Zm)
+       }), Am))
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1148` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L375) · [Before (L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1148)

```diff
-   10501: (hh, bh, Bh) => {
+   42878: (mm, xm, Qm) => {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1152` → after: `L385-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L385-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L385-L388) · [Before (L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1152)

```diff
-       j: () => Wh
+       l: () => Jm,
+       p: () => tm,
+       s: () => Zm,
+       w: () => Am
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1154-L1160` → after: `L390-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L390-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L390-L399) · [Before (L1154-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1154-L1160)

```diff
-     var xh = Bh(1326),
-       Vh = Bh.n(xh),
-       kh = Bh(1467),
-       Oh = Bh(10453),
-       vh = Bh(10464),
-       Zh = Bh(10232),
-       Rh = Bh(1364);
+     var am = Qm(1858),
+       Xm = Qm(42883),
+       Om = Qm(23);
+     const nm = "clientGameCraftableMarksChanged",
+       gm = "clientGameCraftableLocksChanged",
+       Ym = "clientGameCraftableOrderChanged",
+       cm = "selectCraftable";
+     let Km = new Set,
+       ym = new Map,
+       em = new Map;
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1162-L1176` → after: `L401-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L401-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L401-L402) · [Before (L1162-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1162-L1176)

```diff
-     function nh(hh) {
-       let {
-         product: bh,
-         inReviewQueue: Bh
-       } = hh;
-       const {
-         t: xh
-       } = (0, kh.D)();
-       return (0, Rh.jsx)("span", {
-         className: "CreatorProductBadges",
-         children: (0, Oh.h)(bh, Bh).map((hh => (0, Rh.jsx)("span", {
-           className: Vh()("CreatorProductBadge", `CreatorProductBadge_${hh}`),
-           children: xh(`creatorMonetise:badge_${hh}`)
-         }, hh)))
-       })
+     function Fm() {
+       return Km
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1180-L1191` → after: `L406-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L406-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L406-L407) · [Before (L1180-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1180-L1191)

```diff
-       let {
-         product: bh
-       } = hh;
-       const {
-         t: Bh
-       } = (0, kh.D)();
-       return null === bh.rejectionReason ? null : (0, Rh.jsx)("div", {
-         className: "CreatorProductRejection",
-         children: "" === bh.rejectionReason ? Bh("creatorMonetise:rejectedNoReason") : Bh("creatorMonetise:rejectedBecause", {
-           reason: bh.rejectionReason
-         })
-       })
+       const xm = new Set(mm);
+       (0, Xm.e)(xm, Km) || (Km = xm, Om.k.LK(nm, Km))
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1194-L1225` → after: `L410-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L410-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L410-L411) · [Before (L1194-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1194-L1225)

```diff
-     function Wh(hh) {
-       let {
-         product: bh,
-         action: Bh
-       } = hh;
-       const {
-         t: xh
-       } = (0, kh.D)(), Vh = function(hh) {
-         return "approved" === hh.status ? null !== hh.draft ? null : (0, Oh.k)(hh) ? "creatorMonetise:statusLine_changeRejected" : "creatorMonetise:statusLine_approved" : (0, Oh.w)(hh) ? "creatorMonetise:statusLine_disabledByDeveloper" : "rejected" === hh.status ? "creatorMonetis … [truncated]
-       }(bh), Wh = (0, Oh.w)(bh);
-       return (0, Rh.jsxs)("div", {
-         className: "CreatorProductStatusLine",
-         children: [(0, Rh.jsx)(nh, {
-           product: bh,
-           inReviewQueue: !1
-         }), null !== Vh && (0, Rh.jsxs)("span", {
- ... (16 more removed lines; see GitHub link above)
+     function Vm() {
+       return ym
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1240-L1255` → after: `L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L415) · [Before (L1240-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1240-L1255)

```diff
-       let {
-         translationKey: bh
-       } = hh;
-       const {
-         t: Bh
-       } = (0, xh.D)(), Zh = (0, kh.l)(), [Rh, nh] = (0, Vh.c)(Bh, bh, "email");
-       return (0, Oh.jsxs)(Oh.Fragment, {
-         children: [Rh, Zh && (0, Oh.jsx)("span", {
-           className: "StudioMonetiseLink StudioMonetiseLinkOff",
-           children: vh
-         }), !Zh && (0, Oh.jsx)("a", {
-           className: "StudioMonetiseLink",
-           href: `mailto:${vh}`,
-           children: vh
-         }), nh]
-       })
+       0 === mm.size && 0 === ym.size || (ym = new Map(mm), Om.k.LK(gm, ym))
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1270-L1272` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L418) · [Before (L1270-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1270-L1272)

```diff
-     function Rh(hh) {
-       const bh = [];
-       for (let Bh = 0; Bh < hh.length; Bh += Vh.i) bh.push(hh.slice(Bh, Bh + Vh.i));
+     function um() {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1284-L1352` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L423) · [Before (L1284-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1284-L1352)

```diff
-       const {
-         userContext: bh
-       } = (0, kh.e)(), [Bh, Vh] = (0, xh.useState)(new Map), [oh, Wh] = (0, xh.useState)(new Map), Th = hh.map((hh => {
-         let {
-           schematicId: bh
-         } = hh;
-         return bh
-       })).join(",");
-       return (0, xh.useEffect)((() => {
-         if ("" === Th) return;
-         const hh = Th.split(",");
-         let Bh = !1;
-         for (const vh of function(hh, bh) {
-             var Bh;
-             const xh = Date.now(),
-               Vh = null !== (Bh = nh.get(hh)) && void 0 !== Bh ? Bh : new Map;
- ... (53 more removed lines; see GitHub link above)
+       mm.length === em.size && mm.every(((mm, xm) => em.get(mm) === xm)) || (em = new Map(mm.map(((mm, xm) => [mm, xm]))), Om.k.LK(Ym, em))
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1354-L1387` → after: `L425-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L425-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L425-L439) · [Before (L1354-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1354-L1387)

```diff
-   },
-   10479: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => th,
-       f: () => Wh,
-       j: () => nh,
-       k: () => Hh,
-       l: () => Zh,
-       m: () => Th,
-       o: () => Rh,
-       r: () => oh,
-       u: () => vh
-     });
-     var xh = Bh(1804),
-       Vh = Bh(10256),
-       kh = Bh(10240);
- ... (18 more removed lines; see GitHub link above)
+ 
+     function tm(mm, xm, Qm, am) {
+       if (! function(mm, xm, Qm) {
+           return mm.size > 0 || xm.size > 0 || Qm.size > 0
+         }(xm, Qm, am)) return mm;
+       const Xm = mm => {
+         const am = Qm.get(mm.name);
+         var Xm;
+         return am ? null !== (Xm = am.stepsAway) && void 0 !== Xm ? Xm : 1 : xm.has(mm.name) ? -1 : 0
+       };
+       return [...mm].sort(((mm, xm) => Xm(mm) - Xm(xm) || ((mm, xm) => {
+         const Qm = am.get(mm.name),
+           Xm = am.get(xm.name);
+         return void 0 === Qm || void 0 === Xm ? (void 0 === Qm ? 1 : 0) - (void 0 === Xm ? 1 : 0) : Number(xm.haveIngredients) - Number(mm.haveIngredients) || Qm - Xm
+       })(mm, xm)))
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1389-L1457` → after: `L441-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L441-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L441-L449) · [Before (L1389-L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1389-L1457)

```diff
-     async function vh(hh, bh, Bh) {
-       return await Oh("turn on or off", bh, (() => (0, kh.D)(hh, {
-         schematicId: bh.schematicId,
-         sku: bh.sku,
-         enabled: Bh,
-         expectedVersion: bh.version
-       })))
-     }
-     async function Zh(hh, bh) {
-       return await Oh("delete", bh, (() => (0, kh.c)(hh, {
-         schematicId: bh.schematicId,
-         sku: bh.sku,
-         expectedVersion: bh.version,
-         submittedAt: bh.submittedAt,
-         reviewedAt: bh.reviewedAt
-       })))
- ... (53 more removed lines; see GitHub link above)
+ 
+     function Jm(mm, xm, Qm) {
+       const am = [...xm.keys()].sort(((mm, Qm) => xm.get(mm) - xm.get(Qm)));
+       return mm.forEach(((Xm, Om) => {
+         const nm = Qm(Xm);
+         xm.has(nm) || (am.splice(0 === Om ? 0 : am.indexOf(Qm(mm[Om - 1])) + 1, 0, nm), xm.set(nm, -1))
+       })), am.forEach(((mm, Qm) => {
+         xm.set(mm, Qm)
+       })), [...mm].sort(((mm, am) => xm.get(Qm(mm)) - xm.get(Qm(am))))
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1461-L1473` → after: `L453-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L453-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L453-L461) · [Before (L1461-L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1461-L1473)

```diff
-       var Bh, xh;
-       return {
-         title: "creatorMonetise:stopTitle",
-         subtitle: `creatorMonetise:${bh?"stopLineDev":"stopLine"}_${hh.kind}`,
-         textOpts: {
-           title: {
-             name: null !== (Bh = null === (xh = hh.live) || void 0 === xh ? void 0 : xh.name) && void 0 !== Bh ? Bh : hh.sku
-           }
-         },
-         confirmText: "creatorMonetise:stop",
-         cancelText: "creatorMonetise:keepSelling",
-         tone: "destructive"
-       }
+       const Qm = {
+         variation: mm,
+         itemName: xm
+       };
+       Om.k.LK(cm, Qm)
+     }
+ 
+     function Zm() {
+       bm([]), Dm(new Map), Pm([])
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1475-L1476` → after: `L463-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L463-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L463-L465) · [Before (L1475-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1475-L1476)

```diff
-     async function Hh(hh) {
-       return !0 === await xh.NotificationProvider.showPromptPopup(Th(hh, !0)).getResult()
+ 
+     function km() {
+       return (0, am.d)(nm, Fm)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1479-L1482` → after: `L468-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L468-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L468-L473) · [Before (L1479-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1479-L1482)

```diff
-     function th(hh) {
-       xh.NotificationProvider.showAlertPopup({
-         title: hh
-       })
+     function om() {
+       return (0, am.d)(gm, Vm)
+     }
+ 
+     function Sm() {
+       return (0, am.d)(Ym, um)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1485` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L476) · [Before (L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1485)

```diff
-   10256: (hh, bh, Bh) => {
+   42797: (mm, xm, Qm) => {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1487-L1488` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L478-L479) · [Before (L1487-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1487-L1488)

```diff
-       A: () => nh,
-       e: () => Wh,
+       b: () => am,
+       f: () => Xm,
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1490-L1491` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L481) · [Before (L1490-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1490-L1491)

```diff
-       j: () => fh,
-       k: () => th,
+       l: () => ym,
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1493-L1494` → after: `L483-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L483-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L483-L485) · [Before (L1493-L1494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1493-L1494)

```diff
-       q: () => Th,
-       s: () => wh,
+       n: () => bm,
+       o: () => Vm,
+       r: () => cm,
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1498-L1515` → after: `L489-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L489-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L489-L492) · [Before (L1498-L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1498-L1515)

```diff
-     var xh = Bh(10251),
-       Vh = Bh(10266),
-       kh = Bh(10262),
-       Oh = Bh(10453);
-     const vh = {
-         nameMax: xh.A,
-         descriptionMax: xh.o,
-         productMin: xh.C.product.min.toLocaleString(),
-         productMax: xh.C.product.max.toLocaleString(),
-         membershipMin: xh.C.membership.min,
-         membershipMax: xh.C.membership.max,
-         skusMax: xh.x,
-         pendingMax: xh.r
-       },
-       Zh = {
-         product: "Gold Coin",
- ... (2 more removed lines; see GitHub link above)
+     const am = Math.PI / 2 - .001,
+       Xm = .0066 * Math.PI / 180,
+       Om = 2 * Math.PI,
+       nm = 1e-9;
```
