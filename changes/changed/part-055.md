# Changed — Bundle Modifications Report (Part 055 / 134)

- **Updated at**: `2026-12-02T03:48 JST`
- **Part**: `55 / 134` (**318** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 054](part-054.md) · [Part 056 →](part-056.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/291.js` (1zrnn8.1a81ae0c → 31brog.767ccb17 · continued)

- **File**: `bundles/bloxd.io/chunks/js/291.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4)

#### 11. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L623-L628` → after: `L74-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L74-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/291.js#L74-L97) · [Before (L623-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/291.js#L623-L628)

```diff
-     const Ke = {
-         x: 0,
-         y: 0,
-         z: 0,
-         sU(ee, Me) {
-           return this.x = ee[Me], this.y = ee[Me + 1], this.z = ee[Me + 2], this
+     class Sr {
+       constructor(rr, Lr) {
+         this._points = new Array, this._length = 0, this.closed = !1, this._points.push(new Kr.n(rr, Lr))
+       }
+       addLineTo(rr, Lr) {
+         if (this.closed) return this;
+         const tr = new Kr.n(rr, Lr),
+           pr = this._points[this._points.length - 1];
+         return this._points.push(tr), this._length += tr.subtract(pr).length(), this
+       }
+       addArcTo(rr, Lr, tr, pr) {
+         let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
+         if (this.closed) return this;
+         const Cr = this._points[this._points.length - 1],
+           br = new Kr.n(rr, Lr),
+           Sr = new Kr.n(tr, pr),
+ ... (8 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L630-L661` → after: `L99-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L99-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/291.js#L99-L110) · [Before (L630-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/291.js#L630-L661)

```diff
-       },
-       ke = {
-         name: "Cape",
-         className: "CapeMaterialPlugin",
-         priority: 200,
-         defines: (ee, Me) => ({
-           ...(0, Be.d)("CAPE"),
-           BLOXD_CAPE_BONES: `${ee}`,
-           BLOXD_CAPE_MAX_Y: (0, fe.tb)(Me)
-         }),
-         getUniforms(ee) {
-           return (0, Ee.c)(function(ee) {
-             const Me = [];
-             for (let Pe = 0; Pe < ee; Pe++) Me.push({
-               name: `skele${Pe}`,
-               type: "highp vec3"
- ... (16 more removed lines; see GitHub link above)
+         return this
+       }
+       addQuadraticCurveTo(rr, Lr, tr, pr) {
+         let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
+         if (this.closed) return this;
+         const Kr = (rr, Lr, tr, pr) => (1 - rr) * (1 - rr) * Lr + 2 * rr * (1 - rr) * tr + rr * rr * pr,
+           Cr = this._points[this._points.length - 1];
+         for (let br = 0; br <= sr; br++) {
+           const kr = br / sr,
+             Sr = Kr(kr, Cr.x, rr, tr),
+             Rr = Kr(kr, Cr.y, Lr, pr);
+           this.addLineTo(Sr, Rr)
```

#### 13. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L663-L704` → after: `L112-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L112-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/291.js#L112-L123) · [Before (L663-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/291.js#L663-L704)

```diff
-       };
-     (0, Ne.m)(ke)
-   },
-   41295: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       b: () => Ue,
-       e: () => Ke
-     });
-     var Be = Pe(39681),
-       fe = Pe(39771),
-       Ee = Pe(39686),
-       Ne = Pe(39693);
-     const Qe = "bloxdTextLodBias",
-       Fe = [{
-         name: Qe,
-         type: "float"
- ... (26 more removed lines; see GitHub link above)
+         return this
+       }
+       addBezierCurveTo(rr, Lr, tr, pr, sr, Kr) {
+         let Cr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 36;
+         if (this.closed) return this;
+         const br = (rr, Lr, tr, pr, sr) => (1 - rr) * (1 - rr) * (1 - rr) * Lr + 3 * rr * (1 - rr) * (1 - rr) * tr + 3 * rr * rr * (1 - rr) * pr + rr * rr * rr * sr,
+           kr = this._points[this._points.length - 1];
+         for (let Sr = 0; Sr <= Cr; Sr++) {
+           const Rr = Sr / Cr,
+             Nr = br(Rr, kr.x, rr, tr, sr),
+             yr = br(Rr, kr.y, Lr, pr, Kr);
+           this.addLineTo(Nr, yr)
```

#### 14. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L706-L842` → after: `L125-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L125-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/291.js#L125-L146) · [Before (L706-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/291.js#L706-L842)

```diff
-       };
-     (0, Ne.m)(Ke)
-   },
-   41340: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       c: () => ge,
-       g: () => Qe,
-       h: () => Fe
-     });
-     var Be = Pe(39822),
-       fe = Pe(39712);
-     const Ee = new Set;
-     let Ne = null;
- 
-     function Qe(ee) {
-       Ne = ee
- ... (121 more removed lines; see GitHub link above)
+         return this
+       }
+       isPointInside(rr) {
+         let Lr = !1;
+         const tr = this._points.length;
+         for (let pr = tr - 1, sr = 0; sr < tr; pr = sr++) {
+           let tr = this._points[pr],
+             Kr = this._points[sr],
+             Cr = Kr.x - tr.x,
+             br = Kr.y - tr.y;
+           if (Math.abs(br) > Number.EPSILON) {
+             if (br < 0 && (tr = this._points[sr], Cr = -Cr, Kr = this._points[pr], br = -br), rr.y < tr.y || rr.y > Kr.y) continue;
+             if (rr.y === tr.y && rr.x === tr.x) return !0;
+             {
+               const pr = br * (rr.x - tr.x) - Cr * (rr.y - tr.y);
+               if (0 === pr) return !0;
+ ... (6 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L845-L875` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/291.js#L149) · [Before (L845-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/291.js#L845-L875)

```diff
-         let Qe;
-         return Qe = "string" !== typeof ee && "str" in ee ? ee : {
-             str: ee
-           }, null !== (Pe = Qe.style) && void 0 !== Pe && Pe.fontSize ? Qe.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : Qe.style ? Qe.style.fontSize = `${Me}px` : Qe.style = {
-             fontSize: `${Me}px`
-           },
-           function(ee) {
-             if ("object" !== typeof ee.str || !("translationKey" in ee.str)) return [ee];
-             const Me = fe.e.get().getCurrentLanguageCode(),
-               Pe = (0, Be.m)(ee.str.params, ve.c.shown),
-               Ee = (0, Be.u)(Me, ee.str.translationKey, Pe);
-             if (Ee.every((ee => "string" === typeof ee))) return [ee];
-             return Ee.map((Me => "string" === typeof Me ? {
-               str: Me,
-               style: ee.style
-             } : {
- ... (15 more removed lines; see GitHub link above)
+         return Lr
```

#### 16. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L877-L913` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/291.js#L151-L152) · [Before (L877-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/291.js#L877-L913)

```diff
-     }
- 
-     function pe(ee) {
-       return ee && void 0 !== ee.str
-     }
- 
-     function ce(ee) {
-       return ee && "object" === typeof ee && "icon" in ee && !("mainRGB" in ee)
-     }
- 
-     function je(ee) {
-       return ee && "object" === typeof ee && "mainRGB" in ee
-     }
- 
-     function se(ee) {
-       var Me, Pe;
- ... (21 more removed lines; see GitHub link above)
+       close() {
+         return this.closed = !0, this
```

#### 17. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L915-L927` → after: `L154-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L154-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/291.js#L154-L160) · [Before (L915-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/291.js#L915-L927)

```diff
-       return "entityName" in ee.str ? (0, be.g)(ee.str.entityName, ve.c.shown) : ""
-     }
- 
-     function MM(ee, Me) {
-       if ((0, De.M)(ee) || 0 === ee.length) return {
-         width: 0,
-         height: 0,
-         sizeCache: []
-       };
-       let Pe = 0;
-       for (const Ne of ee) {
-         const ee = kM(Ne);
-         Pe = Math.max(Pe, ee)
+       length() {
+         let rr = this._length;
+         if (this.closed) {
+           const Lr = this._points[this._points.length - 1];
+           rr += this._points[0].subtract(Lr).length()
+         }
+         return rr
```

#### 18. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L929-L939` → after: `L162-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L162-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/291.js#L162-L166) · [Before (L929-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/291.js#L929-L939)

```diff
-       const Be = Pe + Ye.VERTICAL_PADDING,
-         fe = [];
-       let Ee = 0;
-       Ee += fM(void 0, ee[0]);
-       for (let Ne = 0; Ne < ee.length; Ne++) {
-         const Pe = ee[Ne],
-           Be = {
-             x: Ee,
-             width: 0
-           };
-         Ee += PM(Pe, Me), Ee += fM(Pe, ee[Ne + 1]), Be.width = Ee - Be.x, fe.push(Be)
+       area() {
+         const rr = this._points.length;
+         let Lr = 0;
+         for (let tr = rr - 1, pr = 0; pr < rr; tr = pr++) Lr += this._points[tr].x * this._points[pr].y - this._points[pr].x * this._points[tr].y;
+         return .5 * Lr
```

#### 19. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L941-L944` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/291.js#L168-L169) · [Before (L941-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/291.js#L941-L944)

```diff
-       return {
-         width: Ee,
-         height: Be,
-         sizeCache: fe
+       getPoints() {
+         return this._points
```

#### 20. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L946-L984` → after: `L171-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L171-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/291.js#L171-L190) · [Before (L946-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/291.js#L946-L984)

```diff
-     }
- 
-     function PM(ee, Me) {
-       if (ce(ee)) return kM(ee);
-       if (je(ee)) return ee.icon === Ne.k ? He * Qe.e : function(ee) {
-         const Me = he(ee);
-         if (!Me) return xe;
-         const [Pe, Be] = Me.icon;
-         return xe * (Pe / Be)
-       }(ee.icon) + Ye.HORIZONTAL_PADDING;
-       const Pe = se(ee);
-       return function(ee, Me, Pe) {
-         return Pe.font = Me, Pe.measureText(ee).width
-       }(eM(ee), Pe, Me)
-     }
- 
- ... (23 more removed lines; see GitHub link above)
+       getPointAtLengthPosition(rr) {
+         if (rr < 0 || rr > 1) return Kr.n.Zero();
+         const Lr = rr * this.length();
+         let tr = 0;
+         for (let pr = 0; pr < this._points.length; pr++) {
+           const rr = (pr + 1) % this._points.length,
+             sr = this._points[pr],
+             Cr = this._points[rr].subtract(sr),
+             br = Cr.length() + tr;
+           if (Lr >= tr && Lr <= br) {
+             const rr = Cr.normalize(),
+               pr = Lr - tr;
+             return new Kr.n(sr.x + rr.x * pr, sr.y + rr.y * pr)
+           }
+           tr = br
+         }
+ ... (4 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L987-L1065` → after: `L193-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L193-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/291.js#L193-L222) · [Before (L987-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/291.js#L987-L1065)

```diff
- 
-     function gM(ee, Me, Pe, Be, fe, Fe) {
-       var ie;
-       let de = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : QM;
-       if (ce(ee)) {
-         const Be = kM(ee);
-         return function(ee, Me, Pe, Be, fe) {
-           var Ne;
-           let Qe = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : QM;
-           const Fe = (0, ke.f)(fe);
-           Pe += Ye.VERTICAL_PADDING / 2;
-           const ie = Qe(),
-             de = (0, we.g)(ee.icon),
-             me = (0, ye.i)(ee.icon);
-           if (me) {
-             var Oe;
- ... (63 more removed lines; see GitHub link above)
+     class Rr {
+       static CreateQuadraticBezier(rr, Lr, tr, pr) {
+         pr = pr > 2 ? pr : 3;
+         const sr = [],
+           Cr = (rr, Lr, tr, pr) => (1 - rr) * (1 - rr) * Lr + 2 * rr * (1 - rr) * tr + rr * rr * pr;
+         for (let br = 0; br <= pr; br++) sr.push(new Kr.r(Cr(br / pr, rr.x, Lr.x, tr.x), Cr(br / pr, rr.y, Lr.y, tr.y), Cr(br / pr, rr.z, Lr.z, tr.z)));
+         return new Rr(sr)
+       }
+       static CreateCubicBezier(rr, Lr, tr, pr, sr) {
+         sr = sr > 3 ? sr : 4;
+         const Cr = [],
+           br = (rr, Lr, tr, pr, sr) => (1 - rr) * (1 - rr) * (1 - rr) * Lr + 3 * rr * (1 - rr) * (1 - rr) * tr + 3 * rr * rr * (1 - rr) * pr + rr * rr * rr * sr;
+         for (let kr = 0; kr <= sr; kr++) Cr.push(new Kr.r(br(kr / sr, rr.x, Lr.x, tr.x, pr.x), br(kr / sr, rr.y, Lr.y, tr.y, pr.y), br(kr / sr, rr.z, Lr.z, tr.z, pr.z)));
+         return new Rr(Cr)
+       }
+       static CreateHermiteSpline(rr, Lr, tr, pr, sr) {
+ ... (14 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L1067-L1083` → after: `L224-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L224-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/291.js#L224-L231) · [Before (L1067-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/291.js#L1067-L1083)

```diff
-           if (!Ie) return;
-           const De = new Image;
-           de && (De.crossOrigin = "anonymous");
-           if (De.src = Ie, re) return void(De.onload = () => {
-             const Me = function(ee, Me) {
-               let [Pe, Be, fe] = Me;
-               const Ee = document.createElement("canvas");
-               Ee.width = ee.naturalWidth, Ee.height = ee.naturalHeight;
-               const Ne = Ee.getContext("2d", {
-                 willReadFrequently: !0
-               });
-               return Ne.drawImage(ee, 0, 0), Ne.globalCompositeOperation = "multiply", Ne.fillStyle = `rgb(${Pe}, ${Be}, ${fe})`, Ne.fillRect(0, 0, Ee.width, Ee.height), Ne.globalCompositeOperation = "destination-in", Ne.drawImage(ee, 0, 0), Ee
-             }(De, re);
-             We[ee.icon] = Me, Re(Me), (0, Se.m)(fe)
-           });
-           Ce[ee.icon] = De, De.onload = () => {
- ... (1 more removed lines; see GitHub link above)
+           pr.push(pr[0])
+         } else {
+           const tr = [];
+           tr.push(rr[0].clone()), tr.push(...rr), tr.push(rr[rr.length - 1].clone());
+           let br = 0;
+           for (; br < tr.length - 3; br++) {
+             Cr = 0;
+             for (let rr = 0; rr < Lr; rr++) pr.push(Kr.r.CatmullRom(tr[br], tr[br + 1], tr[br + 2], tr[br + 3], Cr)), Cr += sr
```

#### 23. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L1085` → after: `L233-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L233-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/291.js#L233-L271) · [Before (L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/291.js#L1085)

```diff
-         }(ee, Me, Pe, Be, fe, de), Be
+           br--, pr.push(Kr.r.CatmullRom(tr[br], tr[br + 1], tr[br + 2], tr[br + 3], Cr))
+         }
+         return new Rr(pr)
+       }
+       static ArcThru3Points(rr, Lr, tr) {
+         let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 32,
+           sr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           Cr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+         const br = [],
+           kr = Lr.subtract(rr),
+           Sr = tr.subtract(Lr),
+           Nr = rr.subtract(tr),
+           yr = Kr.r.Cross(kr, Sr),
+           qr = yr.length();
+         if (qr < Math.pow(10, -8)) return new Rr(br);
+         const Br = kr.lengthSquared(),
+ ... (23 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L1087-L1105` → after: `L273-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/291.js#L273-L274) · [Before (L1087-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/291.js#L1087-L1105)

```diff
-       const me = (0, ke.f)(fe);
-       if (je(ee)) {
-         const fe = null !== Fe && void 0 !== Fe ? Fe : PM(ee, me);
-         return function(ee, Me, Pe, Be, fe, Ee) {
-           var Fe, ge;
-           if (ee.icon === Ne.k) return void(0, Qe.i)(Ee, Me, Pe + (fe - He) / 2, He);
-           Ee.fillStyle = ee.mainRGB, Ee.fillRect(Me, Pe, Be, fe);
-           const Ue = he(ee.icon);
-           if (!Ue) return;
-           const Ke = (null === (Fe = ee.nameTag) || void 0 === Fe ? void 0 : Fe.iconRGB) || "white",
-             ke = (null === (ge = ee.nameTag) || void 0 === ge ? void 0 : ge.iconShadowRGB) || "black",
-             [ie, de, , , me] = Ue.icon,
-             Oe = "string" === typeof me ? me : me.join(" "),
-             Re = xe / de,
-             ue = Me + (Be - ie * Re) / 2,
-             Ze = Pe + (fe - xe) / 2,
- ... (3 more removed lines; see GitHub link above)
+       constructor(rr) {
+         this._length = 0, this._points = rr, this._length = this._computeLength(rr)
```

#### 25. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L1107-L1132` → after: `L276-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/291.js#L276-L277) · [Before (L1107-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/291.js#L1107-L1132)

```diff
-       const Oe = eM(ee);
-       if (0 === Oe.length) return 0;
-       const Re = se(ee);
-       me.font = Re;
-       const ue = null !== Fe && void 0 !== Fe ? Fe : PM(ee, me),
-         Ze = pe(ee) && null !== (ie = (0, Ee.rc)(ee.style)) && void 0 !== ie ? ie : "white";
-       let re = Pe + Be;
-       return re -= Ye.VERTICAL_PADDING, re += pe(ee) ? 5 : 0,
-         function(ee, Me, Pe, Be, fe, Ee, Ne) {
-           let Qe = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Ye.TEXT_SHADOW_WIDTH;
-           for (const Fe of [-1, 1])
-             for (const fe of [-1, 1]) UM(Ne, ee, Me + Qe * Fe, Pe + Qe * fe, Be, Ee);
-           UM(Ne, ee, Me, Pe, Be, fe)
-         }(Oe, Me, re, Re, Ze, "black", me), ue
-     }
- 
- ... (10 more removed lines; see GitHub link above)
+       getPoints() {
+         return this._points
```

#### 26. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L1134-L1184` → after: `L279-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L279-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/291.js#L279-L292) · [Before (L1134-L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/291.js#L1134-L1184)

```diff
-       return Ye.DEFAULT_FONT_SIZE
-     }
- 
-     function iM(ee, Me, Pe) {
-       let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-         fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
-         Ee = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-       const Ne = ee.SK.oW(),
-         Qe = (0, Se.h)(ee, `${Pe}Tex`, Be, fe, {
-           mipped: ie.f.nearestLinearMipLinear,
-           unmipped: ie.f.nearestLinearMipNearest
-         }),
-         Fe = (0, de.o)(ee.SK, Pe, (0, me.g)({
-           width: 1,
-           height: 1
-         }));
- ... (35 more removed lines; see GitHub link above)
+       length() {
+         return this._length
+       }
+       continue (rr) {
+         const Lr = this._points[this._points.length - 1],
+           tr = this._points.slice(),
+           pr = rr.getPoints();
+         for (let sr = 1; sr < pr.length; sr++) tr.push(pr[sr].subtract(pr[0]).add(Lr));
+         return new Rr(tr)
+       }
+       _computeLength(rr) {
+         let Lr = 0;
+         for (let tr = 1; tr < rr.length; tr++) Lr += rr[tr].subtract(rr[tr - 1]).length();
+         return Lr
```

#### 27. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L1195` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/291.js#L296) · [Before (L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/291.js#L1195)

```diff
-   41292: (ee, Me, Pe) => {
+   41024: (rr, Lr, tr) => {
```

#### 28. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L1197-L1200` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/291.js#L298) · [Before (L1197-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/291.js#L1197-L1200)

```diff
-       e: () => ge,
-       h: () => Ne,
-       i: () => Fe,
-       m: () => Qe
+       e: () => Kr
```

#### 29. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L1202-L1231` → after: `L300-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L300-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/291.js#L300-L335) · [Before (L1202-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/291.js#L1202-L1231)

```diff
-     var Be = Pe(39738),
-       fe = Pe(39712),
-       Ee = Pe(41295);
- 
-     function Ne(ee, Me, Pe, fe, Ee) {
-       const Ne = function(ee) {
-           return !ee.SK.engine.needPOTTextures
-         }(ee),
-         Qe = Ne ? Ee.mipped : Ee.unmipped;
-       return (0, Be.i)(ee.SK.oW(), Me, {
-         width: Pe,
-         height: fe,
-         mipmaps: Ne,
-         samplingMode: Qe,
-         hasAlpha: !0
-       })
- ... (14 more removed lines; see GitHub link above)
+     var pr = tr(41029);
+     const sr = (rr, Lr, tr) => rr ? rr.getClassName && "Mesh" === rr.getClassName() ? null : !rr.getClassName || "SubMesh" !== rr.getClassName() && "PhysicsBody" !== rr.getClassName() ? rr.clone ? rr.clone() : Array.isArray(rr) ? rr.slice() : tr && "object" === typeof rr ? {
+       ...rr
+     } : null : rr.clone(Lr) : null;
+     class Kr {
+       static DeepCopy(rr, Lr, tr, Kr) {
+         let Cr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const br = function(rr) {
+           const Lr = [];
+           do {
+             const tr = Object.getOwnPropertyNames(rr);
+             for (const rr of tr) - 1 === Lr.indexOf(rr) && Lr.push(rr)
+           } while (rr = Object.getPrototypeOf(rr));
+           return Lr
+         }(rr);
+         for (const Sr of br) {
+ ... (20 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L1241-L1250` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/291.js#L339) · [Before (L1241-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/291.js#L1241-L1250)

```diff
-   41350: (ee, Me, Pe) => {
-     function Be(ee, Me) {
-       return "object" === typeof ee && null !== ee ? Object.assign(ee, {
-         startStep: Me
-       }) : ee
-     }
- 
-     function fe(ee) {
-       return "object" === typeof ee && null !== ee && "startStep" in ee ? ee.startStep : null
-     }
+   41029: (rr, Lr, tr) => {
```

#### 31. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L1252-L1254` → after: `L341-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L341-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/291.js#L341-L408) · [Before (L1252-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/291.js#L1252-L1254)

```diff
-       c: () => fe,
-       g: () => Be
-     })
+       b: () => pr
+     });
+     class pr {
+       static _CheckLimit(rr, Lr) {
+         let tr = pr._LogLimitOutputs[rr];
+         return tr ? tr.current++ : (tr = {
+           limit: Lr,
+           current: 1
+         }, pr._LogLimitOutputs[rr] = tr), tr.current <= tr.limit
+       }
+       static _GenerateLimitMessage(rr) {
+         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const tr = pr._LogLimitOutputs[rr];
+         if (!tr || !pr.MessageLimitReached) return;
+         const sr = this._Levels[Lr];
+         tr.current === tr.limit && pr[sr.name](pr.MessageLimitReached.replace(/%LIMIT%/g, "" + tr.limit).replace(/%TYPE%/g, sr.name ?? ""))
+ ... (52 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/292.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/292.js` (71 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76)

#### 1. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L4` → after: `L4-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L4-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L4-L190) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L4)

```diff
-   43847: (ee, Me, Pe) => {
+   41526: (rr, Lr, tr) => {
+     function pr(rr) {
+       return void 0 === rr ? void 0 : [rr[0], rr[1], rr[2]]
+     }
+ 
+     function sr(rr) {
+       const Lr = rr.particles;
+       return {
+         opts: {
+           texture: Lr.texture,
+           Ky: Lr.Ky,
+           minLifeTime: Lr.minLifeTime,
+           maxLifeTime: Lr.maxLifeTime,
+           minSize: Lr.minSize,
+           maxSize: Lr.maxSize,
+           minEmitPower: Lr.minEmitPower,
+ ... (171 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L7` → after: `L193-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L193-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L193-L195) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L7)

```diff
-       f: () => Ne
+       f: () => Sr,
+       h: () => kr,
+       j: () => Cr
```

#### 3. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L9-L10` → after: `L197-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L197-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L197-L202) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L9-L10)

```diff
-     var Be = Pe(2277);
-     let fe = !1;
+     var pr = tr(205);
+     const sr = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2" … [truncated]
+       Kr = "PetRoot";
+     let Cr = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
+       br = sr;
+     new Map, new Map;
```

#### 4. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L12-L13` → after: `L204-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L204-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L204-L206) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L12-L13)

```diff
-     function Ee() {
-       fe = !0
+     function kr(rr) {
+       var Lr;
+       return null !== (Lr = (0, pr.c)(Cr, rr)) && void 0 !== Lr ? Lr : null
```

#### 5. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L16-L17` → after: `L209-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L209-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L209-L211) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L16-L17)

```diff
-     function Ne() {
-       fe && (fe = !1, (0, Be.c)())
+     function Sr(rr) {
+       var Lr;
+       return null !== (Lr = (0, pr.c)(br, rr)) && void 0 !== Lr ? Lr : null
```

#### 6. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L20` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L214) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L20)

```diff
-   43698: (ee, Me, Pe) => {
+   41516: (rr, Lr, tr) => {
```

#### 7. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L22-L32` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L216) · [Before (L22-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L22-L32)

```diff
-       B: () => Ge,
-       D: () => le,
-       H: () => je,
-       L: () => ye,
-       O: () => we,
-       R: () => Ve,
-       V: () => oe,
-       X: () => He,
-       Z: () => xe,
-       bb: () => Xe,
-       c: () => qe,
+       d: () => br,
```

#### 8. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L35-L39` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L219) · [Before (L35-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L35-L39)

```diff
-       n: () => ze,
-       r: () => ae,
-       s: () => ne,
-       t: () => Le,
-       x: () => Je
+       o: () => Nr
```

#### 9. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L41-L62` → after: `L221-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L221-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L221-L274) · [Before (L41-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L41-L62)

```diff
-     var Be = Pe(1646),
-       fe = Pe(26),
-       Ee = Pe(1465),
-       Ne = Pe(3501),
-       Qe = Pe(5964),
-       Fe = Pe(5934),
-       ge = Pe(4895);
-     let Ue, Ke = !1,
-       ke = !1,
-       ie = !1,
-       de = !1;
-     const me = 1300,
-       Oe = 3e3;
-     let Re = 0,
-       ue = !1,
-       Ze = !1,
- ... (6 more removed lines; see GitHub link above)
+     var pr = tr(205),
+       sr = tr(3299),
+       Kr = tr(41520);
+     const Cr = ["hat", "head"];
+     class br {
+       constructor() {
+         this.pose = {
+           pos: [0, 0, 0],
+           yaw: 0,
+           mode: "flying",
+           seated: !1,
+           clip: void 0
+         }, this.De = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0
+       }
+       step(rr) {
+         var Lr;
+ ... (38 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L64-L65` → after: `L276-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L276-L277) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L64-L65)

```diff
-     function ne() {
-       return Ke
+     function kr(rr, Lr) {
+       return rr.bobAmplitude * Math.sin(2 * Math.PI * rr.bobHz * Lr)
```

#### 11. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L68-L69` → after: `L280-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L280-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L280-L288) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L68-L69)

```diff
-     function Ae() {
-       return Ze
+     function Sr(rr, Lr) {
+       let tr = Kr.i;
+       for (const br of Cr) {
+         const Cr = rr[br];
+         if (void 0 === Cr) continue;
+         const kr = (0, pr.c)(Kr.e[br], Cr);
+         void 0 !== kr && kr > tr && !Rr((0, pr.c)(sr.e[br], Cr), Lr) && (tr = kr)
+       }
+       return (tr - Kr.i) / 64
```

#### 12. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L72-L73` → after: `L291-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L291-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L291-L297) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L72-L73)

```diff
-     function ae() {
-       return De
+     function Rr(rr, Lr) {
+       var tr;
+       const pr = null !== (tr = null === rr || void 0 === rr ? void 0 : rr.attachments) && void 0 !== tr ? tr : [];
+       return pr.length > 0 && pr.every((rr => {
+         var tr, pr;
+         return null !== (tr = null === (pr = rr.hideOnArmourPartsEquip) || void 0 === pr ? void 0 : pr.some(Lr)) && void 0 !== tr && tr
+       }))
```

#### 13. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L76-L77` → after: `L300-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L300-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L300-L302) · [Before (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L76-L77)

```diff
-     function oe() {
-       return (0, Ee.z)() && !De
+     function Nr(rr, Lr, tr, pr, sr) {
+       const [Kr, Cr, br] = tr;
+       rr[0] = Lr[0] + Kr * sr + br * pr, rr[1] = Lr[1] + Cr, rr[2] = Lr[2] - Kr * pr + br * sr
```

#### 14. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L80-L86` → after: `L312-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L312-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L312-L317) · [Before (L80-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L80-L86)

```diff
-     function we(ee) {
-       let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-       if (ee !== De) {
-         De = ee;
-         for (const ee of [...ve]) ee(De);
-         Me && xe()
-       }
+     function Kr(rr, Lr) {
+       var tr;
+       rr.blendMode = Lr.blendMode, rr.minLifeTime = Lr.minLifeTime, rr.maxLifeTime = Lr.maxLifeTime, rr.minSize = Lr.minSize, rr.maxSize = Lr.maxSize, rr.minEmitPower = Lr.minEmitPower, rr.maxEmitPower = Lr.maxEmitPower;
+       const Kr = null !== (tr = Lr.gravity) && void 0 !== tr ? tr : [0, 0, 0];
+       rr.gravity = new pr.ra(Kr[0], Kr[1], Kr[2]);
+       for (const pr of Lr.colorGradients) rr.addColorGradient(pr.timeFraction, (0, sr.k)(pr.minColor), pr.maxColor ? (0, sr.k)(pr.maxColor) : void 0)
```

#### 15. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L90-L91` → after: `L350-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L350-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L350-L404) · [Before (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L90-L91)

```diff
-       return ve.add(ee), () => {
-         ve.delete(ee)
+       var Lr;
+       const tr = null !== (Lr = Rr.currentUrl.getSearchParam(rr)) && void 0 !== Lr ? Lr : Br.h.getItem(rr);
+       return null === tr || void 0 === tr || "" === tr ? null : "0" !== tr && "false" !== tr && !1 !== tr && 0 !== tr
+     }
+     async function xr(rr, Lr) {
+       (0, Kr.C)(null);
+       const tr = (0, Cr.o)((0, Cr.k)(Lr.useWebGpu, !0));
+       (0, yr.setWebGpuRequested)("lite" === tr.requested && (0, yr.getWebGpuSupported)());
+       const br = (0, Cr.f)(tr.source);
+       null !== br && console.info(`Renderer: ${tr.requested} from ${br}`), null !== tr.fallbackReason && console.warn(`Renderer: ${tr.fallbackReason}`);
+       let Rr = tr.fallbackReason;
+       if ("webgl2" !== tr.choice) {
+         const br = await async function(rr, Lr, tr, Cr) {
+           const br = await (0, yr.probeWebGpuAdapter)();
+           if ("usable" !== br) return (0, yr.setWebGpuFallbackReason)(br), console.info("No usable WebGPU adapter, rendering with WebGL."), "no usable WebGPU adapter";
+           if (tr && !0 !== Br.h.getItem(pr.cc)) {
+ ... (39 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L96` → after: `L409-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L409-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L409-L419) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L96)

```diff
-       (0, Qe.h)(Ne.A.Menu, (0, Ee.z)() ? 0 : Ne.A.Menu)
+       return Promise.all([tr.e(303), tr.e(304), tr.e(301), tr.e(311), tr.e(305), tr.e(310), tr.e(308), tr.e(300), tr.e(313), tr.e(323), tr.e(312), tr.e(306), tr.e(307), tr.e(290), tr.e(0)]).then((() => tr(54841)))
+     }
+     async function gr() {
+       return (await jr()).createSceneParticleSystem
+     }
+     async function cr() {
+       Promise.all([tr.e(303), tr.e(638)]).then((() => tr(54919))).then((rr => {
+         rr.installImageBitmapTextureLoader()
+       })).catch((() => {}));
+       const [rr, Lr] = await Promise.all([jr(), Promise.all([tr.e(303), tr.e(304), tr.e(301), tr.e(311), tr.e(305), tr.e(310), tr.e(308), tr.e(300), tr.e(313), tr.e(323), tr.e(312), tr.e(306), tr.e(307), tr.e(290), tr.e(0)]).then((() => tr(54934))), Promise.all([tr.e(303), tr.e(3 … [truncated]
+       return (0, br.e)(Lr.SkyMaterial), rr.default
```

#### 17. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L99-L100` → after: `L422-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L422-L423) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L99-L100)

```diff
-     function le() {
-       Ze = !1, Se = 0, Xe(), xe()
+     function lr(rr) {
+       return "lite" === (0, Cr.o)((0, Cr.k)(rr, !1)).choice && (0, yr.getWebGpuSupported)() && !Br.h.getItem(Zr.C)
```

#### 18. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L104-L106` → after: `L427-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L427-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L427-L429) · [Before (L104-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L104-L106)

```diff
-       return be.add(ee), () => {
-         be.delete(ee)
-       }
+       lr(rr) || cr().catch((rr => {
+         console.warn("Failed to prefetch noa's Babylon backend.", rr)
+       }))
```

#### 19. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L110` → after: `L433-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L433-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L433-L437) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L110)

```diff
-       ke = !1, ee !== Ke && (Ke = ee, de = !1, clearTimeout(Ue), ie = !Ke && Ie, Ke ? (ue = !1, Ze = !1, Se = 0) : oe() && !Ie && (Ze = !0), Ie = !1, Ke && !oe() && ce(), se(), ie && xe())
+       (0, er.f)((() => {
+         lr(rr) ? (0, Kr.o)().load().catch((rr => {
+           console.warn("Failed to prefetch the Lite renderer.", rr)
+         })) : fr(rr)
+       }))
```

#### 20. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L114` → after: `L450-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L450-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L450-L451) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L114)

```diff
-       ee !== ue && (ue = ee, ee || xe())
+       var Lr;
+       return null !== (Lr = rr.parentElement) && void 0 !== Lr ? Lr : rr
```

#### 21. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L117-L118` → after: `L454-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L454-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L454-L458) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L117-L118)

```diff
-     function Le() {
-       ke = !1, de || !0 !== (0, ge.i)() || (de = !0, clearTimeout(Ue), Ue = setTimeout(We, me))
+     function br(rr, Lr) {
+       if (rr.clientWidth <= 0 || rr.clientHeight <= 0 || sr.b.isHeld()) return null;
+       const tr = (0, Kr.k)(),
+         [Cr, br] = Lr.size(tr);
+       return (0, Kr.s)(Cr, br, tr, pr.d.get("clientEscMenuOptions").pixelScale)
```

#### 22. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L121-L122` → after: `L468-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L468-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L468-L470) · [Before (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L121-L122)

```diff
-     function Ce() {
-       return (!ke || performance.now() - Re > Oe) && (ke = (0, Fe.G)().lockPointer(), Re = performance.now()), ke
+     function sr(rr) {
+       let Lr = 0;
+       return rr > 5 && (Lr = .12 * Math.min(rr - 5, 15), rr > 20 && (Lr += .01 * (rr - 20))), 1.4 + Lr
```

#### 23. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L125-L126` → after: `L490-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L490-L491) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L125-L126)

```diff
-     function We() {
-       Ye() && Te() && Ce()
+     function kr(rr) {
+       return !1 !== rr && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
```

#### 24. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L129-L130` → after: `L494-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L494-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L494-L495) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L129-L130)

```diff
-     function Ye() {
-       return oe() && !Ke && !ue && !(0, Be.j)()
+     function Sr(rr, Lr) {
+       return null !== rr && void 0 !== rr ? rr : Lr
```

#### 25. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L133-L134` → after: `L498-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L498-L499) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L133-L134)

```diff
-     function Te() {
-       return ie && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, ge.e)()
+     function Rr(rr, Lr, tr) {
+       return Lr && !tr ? Math.max(1, rr / br) : 1
```

#### 26. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L137-L138` → after: `L503-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L503-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L503-L547) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L137-L138)

```diff
-     function xe() {
-       oe() ? Ye() && !Ze && Te() && Ce() : Ke && !Ie && ce()
+     function yr(rr, Lr, tr, sr) {
+       const Kr = rr.vY.Gpr(tr),
+         Cr = Kr.offset;
+       Cr[0] = Cr[1] = Cr[2] = 0;
+       const br = rr.vY.Gpr(Lr);
+       if (sr || !br || !Kr.mesh.isEnabled() || !Kr.mesh.isVisible) return 1;
+       const kr = rr.vY.A4(tr).Srr,
+         Sr = rr.camera.Rrr(),
+         Rr = rr.camera.jrr(),
+         yr = Sr[0] - kr[0],
+         qr = Sr[1] - kr[1],
+         Br = Sr[2] - kr[2];
+       if (-(Rr[0] * yr + Rr[1] * qr + Rr[2] * Br) <= 0 || Math.hypot(yr, qr, Br) < .1) return 1;
+       const ar = rr.PN.rM().getFrameId();
+       let er = Nr.get(br);
+       if (er || (er = {
+ ... (29 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L141-L142` → after: `L550-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L550-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L550-L555) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L141-L142)

```diff
-     function He() {
-       Ze ? (0, ge.f)() ? pe() : Se = re : xe()
+     function qr(rr, Lr) {
+       const {
+         mesh: tr,
+         offset: pr
+       } = rr.vY.Gpr(Lr), Kr = rr.vY.A4(Lr).Srr, Cr = Kr[0] + pr[0], br = Kr[1] + pr[1], kr = Kr[2] + pr[2];
+       (0, sr.s)(tr, Cr, br, kr)
```

#### 28. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L145-L146` → after: `L568-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L568-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L568-L579) · [Before (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L145-L146)

```diff
-     function qe() {
-       Se > 0 && 0 === --Se && pe()
+     function kr(rr) {
+       return `\n\t\t\t\t${(0,br.w)(rr,"mat2","rotate",[{name:"ang",type:"float"}],`\
+       n\ t\ t\ t\ t\ t$ {
+         (0, br.z)(rr, "float", "s", "sin(ang)")
+       }\
+       n\ t\ t\ t\ t\ t$ {
+         (0, br.z)(rr, "float", "c", "cos(ang)")
+       }\
+       n\ t\ t\ t\ t\ treturn $ {
+         (0, br.p)(rr, "mat2", "c", "s", "-s", "c")
+       };\
+       n\ t\ t\ t\ t`)}\n\t\t\t`
```

#### 29. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L149-L150` → after: `L582-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L582-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L582-L586) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L149-L150)

```diff
-     function ze() {
-       Se = 0
+     function Sr(rr, Lr) {
+       let tr = (0, br.Bb)(rr, "skele" + (Lr - 1));
+       for (let sr = Lr - 2; sr >= 0; sr--) tr = (0, br.rb)(rr, `boneIdx == ${sr}`, (0, br.Bb)(rr, `skele${sr}`), tr);
+       const pr = "bone.yz + rotate(bone.x) * pivot - pivot";
+       return `\n\t\t\t\t${(0,br.z)(rr,"int","boneIdx",(0,br.wb)(rr,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,br.z)(rr,"vec3","bone",tr)}\n\t\t\t\t${(0,br.z)(rr,"vec2","pivot",(0,br.p)(rr,"vec2","0.0",`${(0,br.Jb)(rr,"position")}.z`))}\n\t\t\t\t${(0,br._)(rr)?`positi … [truncated]
```

#### 30. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L153-L154` → after: `L589-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L589-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L589-L590) · [Before (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L153-L154)

```diff
-     function pe() {
-       Ye() && !0 === (0, ge.i)() && Ce()
+     function Rr(rr) {
+       return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,br.p)(rr,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
```

#### 31. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L157-L158` → after: `L689-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L689-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L689-L690) · [Before (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L157-L158)

```diff
-     function ce() {
-       Ie = !0, (0, Fe.G)().unlockPointer()
+     function br(rr) {
+       Cr = rr
```

#### 32. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L161-L164` → after: `L693-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L693-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L693-L695) · [Before (L161-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L161-L164)

```diff
-     function je() {
-       ke = !1, ie = !1, de = !1, clearTimeout(Ue), ue = !1, Ze = !1, Se = 0, Ie = !1;
-       const ee = Ke;
-       Ke = !1, ee && se()
+     function kr(rr) {
+       if (!Cr) throw new Error("No SkyMaterial: WebGL2's backend installs it");
+       return new Cr("sky", rr)
```

#### 33. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L167-L169` → after: `L698-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L698-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L698-L706) · [Before (L167-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L167-L169)

```diff
-     function se() {
-       for (const ee of [...be]) ee(Ke);
-       fe.i.cU("pointerLockUpdate", Ke)
+     function Sr(rr, Lr, tr) {
+       if (!(0, pr.f)(rr)) return void rr.material.forceCompilation(rr, Lr);
+       const Cr = () => {
+         if (rr.fn()) return void Kr.delete(rr);
+         const pr = (0, sr.db)(rr.material);
+         if (![null === pr || void 0 === pr ? void 0 : pr.diffuseTexture, null === pr || void 0 === pr ? void 0 : pr.opacityTexture, null === pr || void 0 === pr ? void 0 : pr.emissiveTexture, null === pr || void 0 === pr ? void 0 : pr.reflectionTexture].every((rr => !rr || tr.pre … [truncated]
+         Kr.delete(rr), Lr()
+       };
+       Cr()
```

#### 34. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L172` → after: `L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L709) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L172)

```diff
-   43683: (ee, Me, Pe) => {
+   41205: (rr, Lr, tr) => {
```

#### 35. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L179-L180` → after: `L719-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L719-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L719-L721) · [Before (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L179-L180)

```diff
-       q: () => Ue,
-       t: () => Fe
+       r: () => mr,
+       u: () => CL,
+       w: () => BL
```

#### 36. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L182-L184` → after: `L723-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L723-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L723-L753) · [Before (L182-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L182-L184)

```diff
-     let Be = null,
-       fe = null,
-       Ee = null;
+     var pr = tr(1317),
+       sr = tr(1389),
+       Kr = tr(375),
+       Cr = tr(655),
+       br = tr(2377),
+       kr = tr(1563),
+       Sr = tr(5598),
+       Rr = tr(5618),
+       Nr = tr(2600),
+       yr = tr(39492),
+       qr = tr(39483),
+       Br = tr(40142),
+       ar = tr(39751),
+       er = tr(39620),
+       Zr = tr(39399),
+       vr = tr(41209),
+ ... (15 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L186-L187` → after: `L755-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L755-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L755-L758) · [Before (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L186-L187)

```diff
-     function Ne(ee) {
-       Be = ee
+     function Tr(rr, Lr, tr, pr, sr, Kr, Cr, br) {
+       for (const kr of [-1, 1])
+         for (const Kr of [-1, 1]) Jr(rr, Lr, tr + br * kr, pr + br * Kr, sr, Cr);
+       Jr(rr, Lr, tr, pr, sr, Kr)
```

#### 38. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L190-L191` → after: `L761-L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L761-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L761-L837) · [Before (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L190-L191)

```diff
-     function Qe() {
-       return Be
+     function Jr(rr, Lr, tr, pr, sr, Kr) {
+       rr.save(), rr.translate(tr, pr), rr.scale(sr, sr), rr.fillStyle = Kr, rr.fill(Lr), rr.restore()
+     }
+     var Wr = tr(38154),
+       Pr = tr(38162);
+     const or = Object.create(null),
+       Or = Object.create(null),
+       Ar = {
+         DEFAULT_FONT_SIZE: 47,
+         DEFAULT_SUBTITLE_FONT_SIZE: 30,
+         HORIZONTAL_PADDING: 30,
+         VERTICAL_PADDING: 22,
+         TEXT_SHADOW_WIDTH: 2,
+         TEXT_PLANE_RATIO: .2 / 64,
+         LINE_SPACING: 8,
+         ICON_PADDING: 6,
+ ... (61 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L195` → after: `L841-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L841-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L841-L845) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L195)

```diff
-       fe = ee
+       const Lr = Object.keys(rr).length;
+       return {
+         width: Ar.EFFECT_ICON_SIZE * Lr,
+         height: Lr > 0 ? Ar.EFFECT_ICON_SIZE : 0
+       }
```

#### 40. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L198-L199` → after: `L848-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L848-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L848-L849) · [Before (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L198-L199)

```diff
-     function ge() {
-       return fe
+     function mr(rr) {
+       return rr && void 0 !== rr.str
```

#### 41. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L203` → after: `L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L853) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L203)

```diff
-       Ee = ee
+       return rr && "object" === typeof rr && "icon" in rr && !("mainRGB" in rr)
```

#### 42. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L206-L207` → after: `L856-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L856-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L856-L857) · [Before (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L206-L207)

```diff
-     function Ke() {
-       return Ee
+     function Qr(rr) {
+       return rr && "object" === typeof rr && "mainRGB" in rr
```

#### 43. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L210` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L860) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L210)

```diff
-     function ke() {
+     function Vr(rr) {
```

#### 44. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L212` → after: `L862-L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L862-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L862-L863) · [Before (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L212)

```diff
-       return !0 === (null === (ee = fe) || void 0 === ee || null === (Me = ee.currentViewer) || void 0 === Me ? void 0 : Me.inPlayback)
+       const pr = null !== (Lr = mr(rr) ? null === (tr = rr.style) || void 0 === tr ? void 0 : tr.fontSize : void 0) && void 0 !== Lr ? Lr : `${Ar.DEFAULT_FONT_SIZE}px`;
+       return dr.text(Number(pr.replace("px", "")))
```

#### 45. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L225-L254` → after: `L867-L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L867-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L867-L869) · [Before (L225-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L225-L254)

```diff
-       if (ee.queries.drawCensus() < Be.Db.BYTES) return null;
-       const Me = ee.memoryData(ee.scratch(), Be.Db.BYTES, 4, "the draw census");
-       return null === Me ? null : {
-         terrainOpaque: Be.Db.terrainOpaque(Me, 0),
-         terrainTransparent: Be.Db.terrainTransparent(Me, 0),
-         terrainPack: Be.Db.terrainPack(Me, 0),
-         earthSky: Be.Db.earthSky(Me, 0),
-         skyMeshes: Be.Db.skyMeshes(Me, 0),
-         regular: Be.Db.regular(Me, 0),
-         thin: Be.Db.thin(Me, 0),
-         line: Be.Db.line(Me, 0),
-         text: Be.Db.text(Me, 0),
-         particles: Be.Db.particles(Me, 0),
-         terrainParts: Be.Db.terrainParts(Me, 0),
-         terrainCompiling: Be.Db.terrainCompiling(Me, 0),
-         ringCopiesMax: Be.Db.ringCopiesMax(Me, 0),
- ... (14 more removed lines; see GitHub link above)
+       var Lr;
+       const tr = null !== (Lr = Object.hasOwn(Pr.e, rr) ? Pr.e[rr] : null) && void 0 !== Lr ? Lr : (0, kr.c)(rr, (0, kr.j)(rr));
+       return tr || console.warn(`Unknown rank icon "${rr}" \u2014 not in the bundled Font Awesome subset.`), tr
```

#### 46. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L258-L269` → after: `L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L873) · [Before (L258-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L258-L269)

```diff
-       const {
-         terrainOpaque: Me,
-         terrainTransparent: Pe,
-         earthSky: Be,
-         skyMeshes: fe,
-         regular: Ee,
-         thin: Ne,
-         line: Qe,
-         text: Fe,
-         particles: ge
-       } = ee;
-       return Me + Pe + Be + fe + Ee + Ne + Qe + Fe + ge
+       return Qr(rr) ? "" : rL(rr)
```

#### 47. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L272-L274` → after: `L876-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L876-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L876-L894) · [Before (L272-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L272-L274)

```diff
-     function Qe() {
-       const ee = (0, fe.e)();
-       return !0 === (null === ee || void 0 === ee ? void 0 : ee.isCoreRunning) ? function(ee) {
+     function rL(rr) {
+       if (!mr(rr)) return "";
+       if ("string" === typeof rr.str) return rr.str;
+       if ("translationKey" in rr.str) {
+         const Lr = sr.d.get().getCurrentLanguageCode(),
+           tr = (0, pr.n)(rr.str.params, fr.e.shown);
+         return (0, pr.v)(Lr, rr.str.translationKey, tr)
+       }
+       return "entityName" in rr.str ? (0, lr.e)(rr.str.entityName, fr.e.shown) : ""
+     }
+ 
+     function LL(rr, Lr) {
+       if ((0, cr.R)(rr) || 0 === rr.length) return {
+         width: 0,
+         height: 0,
+         sizeCache: []
+ ... (3 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L276-L305` → after: `L896-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L896-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L896-L914) · [Before (L276-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L276-L305)

```diff
-         if (null === Me) return [];
-         const {
-           terrainOpaque: Pe,
-           terrainTransparent: Be,
-           terrainPack: fe,
-           earthSky: Qe,
-           skyMeshes: Fe,
-           regular: ge,
-           thin: Ue,
-           line: Ke,
-           text: ke,
-           particles: ie
-         } = Me;
-         return [{
-           label: "Drawn",
-           value: `${Ne(Me)}`
- ... (14 more removed lines; see GitHub link above)
+         tr = Math.max(tr, rr)
+       }
+       const pr = tr + Ar.VERTICAL_PADDING,
+         sr = [];
+       let Kr = 0;
+       Kr += sL(void 0, rr[0]);
+       for (let Cr = 0; Cr < rr.length; Cr++) {
+         const tr = rr[Cr],
+           pr = {
+             x: Kr,
+             width: 0
+           };
+         Kr += tL(tr, Lr), Kr += sL(tr, rr[Cr + 1]), pr.width = Kr - pr.x, sr.push(pr)
+       }
+       return {
+         width: Kr,
+ ... (3 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L323-L325` → after: `L917-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L917-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L917-L928) · [Before (L323-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L323-L325)

```diff
-     function Ke(ee) {
-       const Me = (0, Ee.e)();
-       return null !== Me && +ee === Me.api.localId
+     function tL(rr, Lr) {
+       if (Gr(rr)) return yL(rr);
+       if (Qr(rr)) return rr.icon === Cr.t ? Xr * br.d : function(rr) {
+         const Lr = zr(rr);
+         if (!Lr) return Ir;
+         const [tr, pr] = Lr.icon;
+         return Ir * (tr / pr)
+       }(rr.icon) + Ar.HORIZONTAL_PADDING;
+       const tr = Vr(rr);
+       return function(rr, Lr, tr) {
+         return tr.font = Lr, tr.measureText(rr).width
+       }(rL(rr), tr, Lr)
```

#### 50. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L328-L347` → after: `L931-L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L931-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L931-L932) · [Before (L328-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L328-L347)

```diff
-     function ke() {
-       Ue || (Ue = !0, (0, Fe.j)(Ne.n, (ee => {
-         var Me, Pe;
-         const Be = (0, Qe.g)(Ne.n, ee);
-         if (!(0, Qe.e)(Be)) return;
-         const fe = Be;
-         Ke(fe.Ue) && ie(fe.Ke, {
-           icon: fe.ie,
-           level: fe.Oe,
-           displayName: null !== (Me = fe.ke) && void 0 !== Me ? Me : null,
-           durationMs: null !== (Pe = fe.de) && void 0 !== Pe ? Pe : null
-         })
-       })), (0, Fe.j)(Ne.P, (ee => {
-         const Me = (0, Qe.g)(Ne.P, ee);
-         if (!(0, Qe.e)(Me)) return;
-         const Pe = Me;
- ... (4 more removed lines; see GitHub link above)
+     function pL(rr) {
+       return mr(rr) || Gr(rr)
```

#### 51. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L351-L353` → after: `L936-L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L936-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L936-L938) · [Before (L351-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L351-L353)

```diff
-       Be.c.update(ee, Me), ge.forEach((Me => {
-         Me(ee)
-       }))
+       const tr = pL(rr),
+         pr = pL(Lr);
+       return void 0 === rr && !pr || !tr && void 0 === Lr ? 0 : tr !== pr ? .5 * Ar.HORIZONTAL_PADDING : 0
```

#### 52. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L355-L357` → after: `L940-L953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L940-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L940-L953) · [Before (L355-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L355-L357)

```diff
-     const de = {
-       localEffectUpdated: {
-         watch: ee => ge.add(ee)
+     let KL;
+ 
+     function CL() {
+       return KL ??= document.createElement("canvas").getContext("2d"), KL
+     }
+     const bL = () => 0;
+ 
+     function kL(rr, Lr, tr, pr, sr) {
+       let Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : bL;
+       Lr += sL(void 0, rr[0]);
+       for (let Cr = 0; Cr < rr.length; Cr++) {
+         const br = rr[Cr],
+           kr = SL(br, Lr, tr, pr, sr, void 0, Kr);
+         Lr += 0 === kr ? 0 : kr + sL(br, rr[Cr + 1])
```

#### 53. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L373` → after: `L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L957) · [Before (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L373)

```diff
-     function Ue(ee, Me) {
+     function SL(rr, Lr, tr, pr, sr, kr) {
```

#### 54. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L375-L414` → after: `L959-L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L959-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L959-L1090) · [Before (L375-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L375-L414)

```diff
-       return null === (Pe = ge.get(ee)) || void 0 === Pe ? void 0 : Pe[Me]
-     }(0, Ne.j)(Be.kc.NewOtherEntitySettings, (ee => {
-       ee.payloadKind === fe.dc.Msgpack && Fe.some((Me => function(ee, Me) {
-         const Pe = Me[0];
-         for (let Be = ee.indexOf(Pe); - 1 !== Be && Be + Me.length <= ee.length; Be = ee.indexOf(Pe, Be + 1)) {
-           let Pe = 1;
-           for (; Pe < Me.length && ee[Be + Pe] === Me[Pe];) Pe++;
-           if (Pe === Me.length) return !0
-         }
-         return !1
-       }(ee.payload, Me))) && function(ee) {
-         if (null === ee || "object" !== typeof ee || null === ee.settings || "object" !== typeof ee.settings) return;
-         const Me = String(ee.eId),
-           Pe = ee.settings;
-         let Be = ge.get(Me);
-         for (const fe in Pe) {
- ... (24 more removed lines; see GitHub link above)
+       let Br = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : bL;
+       if (Gr(rr)) {
+         const pr = yL(rr);
+         return function(rr, Lr, tr, pr, sr) {
+           var Cr;
+           let br = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : bL;
+           const kr = (0, yr.g)(sr);
+           tr += Ar.VERTICAL_PADDING / 2;
+           const qr = br(),
+             Br = (0, Fr.m)(rr.icon),
+             ar = (0, Wr.f)(rr.icon);
+           if (ar) {
+             var er;
+             const sr = null !== (er = (0, Kr.Tb)(rr.style)) && void 0 !== er ? er : "white";
+             return void
+             function(rr, Lr, tr, pr, sr, Kr, Cr) {
+ ... (116 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L416-L417` → after: `L1092-L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R1092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L1092-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L1092-L1093) · [Before (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L416-L417)

```diff
-     function Ke(ee) {
-       return Ue[ee]
+     function RL(rr, Lr, tr, pr, sr, Kr) {
+       rr.font = sr, rr.fillStyle = Kr, rr.fillText(Lr, tr, pr)
```

#### 56. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L419` → after: `L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L1095) · [Before (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L419)

```diff
-     const ke = new Ee.c;
+     const NL = ["Gun"];
```

#### 57. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L422` → after: `L1098-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L1098-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L1098-L1103) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L422)

```diff
-       return ke.add(ee)
+       if (mr(rr) || Gr(rr)) {
+         var Lr, tr;
+         const pr = null !== (Lr = null === (tr = rr.style) || void 0 === tr ? void 0 : tr.fontSize) && void 0 !== Lr ? Lr : `${Ar.DEFAULT_FONT_SIZE}px`;
+         return Number(pr.replace("px", "")) || Ar.DEFAULT_FONT_SIZE
+       }
+       return Ar.DEFAULT_FONT_SIZE
```

#### 58. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L425-L474` → after: `L1106-L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R1106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L1106-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L1106-L1153) · [Before (L425-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L425-L474)

```diff
-     function de(ee) {
-       ke.callEach(ee, "a roster listener")
-     }(0, Fe.j)(Ne.W, (ee => {
-       const Me = (0, Qe.g)(Ne.W, ee);
-       if (void 0 === Me) return;
-       const Pe = Me.Ze.some((ee => {
-           let {
-             Se: Me,
-             Ie: Pe
-           } = ee;
-           return null !== Pe && ge.has(Me) && ge.getName(Me) !== Pe
-         })),
-         {
-           added: Be,
-           removed: Ee,
-           settingChanges: Fe
- ... (34 more removed lines; see GitHub link above)
+     function qL(rr, Lr, tr) {
+       let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
+         sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
+         Kr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       const Cr = rr.PN.rM(),
+         br = (0, xr.d)(rr, `${tr}Tex`, pr, sr, {
+           mipped: qr.h.nearestLinearMipLinear,
+           unmipped: qr.h.nearestLinearMipNearest
+         }),
+         kr = (0, Br.q)(rr.PN, tr, (0, ar.e)({
+           width: 1,
+           height: 1
+         }));
+       kr.metadata = new rr.PN.qe, kr.metadata[er.C] = !0, kr.billboardMode = Zr.d.BILLBOARDMODE_ALL, kr.renderingGroupId = vr.c;
+       const Sr = rr.vY.add([0, 0, 0], 1, 1, kr, [0, 0, 0]);
+       let Rr;
+ ... (32 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L476-L484` → after: `L1155-L1162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R1155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L1155-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L1155-L1162) · [Before (L476-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L476-L484)

```diff
-     })), (0, Fe.f)((() => {
-       ge.clear(), Ue = {}, fe.c.clear(), de({
-         kind: "reset"
-       })
-     })), (0, Fe.h)((() => {
-       ge.clear(), de({
-         kind: "reset"
-       })
-     }))
+     }
+ 
+     function BL(rr, Lr) {
+       let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const sr = (0, vr.n)(Lr, tr, pr);
+       return rr.renderingGroupId = sr ? vr.c : vr.f, sr
+     }
```

#### 60. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L486` → after: `L1164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R1164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L1164) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L486)

```diff
-   43834: (ee, Me, Pe) => {
+   41035: (rr, Lr, tr) => {
```

#### 61. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L489-L491` → after: `L1168-L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R1168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L1168-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L1168-L1169) · [Before (L489-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L489-L491)

```diff
-       f: () => Oe,
-       j: () => Je,
-       k: () => Xe
+       e: () => kr,
+       f: () => br
```

#### 62. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L493-L503` → after: `L1171-L1187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L1171-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L1171-L1187) · [Before (L493-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L493-L503)

```diff
-     var Be = Pe(1433),
-       fe = Pe(659),
-       Ee = Pe(105),
-       Ne = Pe(5949),
-       Qe = Pe(43585),
-       Fe = Pe(43607),
-       ge = Pe(38712),
-       Ue = Pe(43831),
-       Ke = Pe(43822),
-       ke = Pe(43611),
-       ie = Pe(43622);
+     var pr = tr(39492),
+       sr = tr(39457),
+       Kr = tr(41039);
+ 
+     function Cr(rr, Lr, tr, sr, Kr) {
+       const Cr = function(rr) {
+           return !rr.PN.engine.needPOTTextures
+         }(rr),
+         br = Cr ? Kr.mipped : Kr.unmipped;
+       return (0, pr.j)(rr.PN.rM(), Lr, {
+         width: tr,
+         height: sr,
+         mipmaps: Cr,
+         samplingMode: br,
+         hasAlpha: !0
+       })
+ ... (1 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L506-L523` → after: `L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R1190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L1190) · [Before (L506-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L506-L523)

```diff
-       let {
-         deadEId: Me,
-         killerEId: Pe,
-         killerLifeformType: Be,
-         withItem: fe,
-         killstreak: Ee
-       } = ee;
-       return {
-         killer: Se({
-           eId: Pe,
-           lifeformType: Be
-         }),
-         victim: Se({
-           eId: Me
-         }),
-         withItem: fe,
- ... (2 more removed lines; see GitHub link above)
+       (0, pr.M)(rr, !0, !rr.sampler.noMipmap)
```

#### 64. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L533-L536` → after: `L1195-L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R1195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L1195-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L1195-L1200) · [Before (L533-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L533-L536)

```diff
-         killer: Se(Me),
-         victim: Se(Pe),
-         withItem: Be,
-         killstreak: 0
+         diffuseTexture: rr,
+         useAlphaFromDiffuseTexture: !0,
+         transparencyMode: sr.t.alphaTestAndBlend,
+         alphaCutOff: .05,
+         alphaMode: sr.d.premultiplied,
+         forceDepthWrite: !0
```

#### 65. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L540-L541` → after: `L1204-L1207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L1204-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L1204-L1207) · [Before (L540-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L540-L541)

```diff
-     function Oe(ee) {
-       be && ne((() => "killed" === ee.kind ? de(ee.body) : me(ee.body)))
+     function Sr(rr, Lr) {
+       rr.diffuseTexture.sampler.noMipmap || (0, sr.x)(rr, Kr.i, {
+         lodBias: Kr.e[Lr]
+       })
```

#### 66. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L543-L545` → after: `L1209-L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R1209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L1209-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L1209-L1210) · [Before (L543-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L543-L545)

```diff
-     const Re = "#2727f1",
-       ue = "#912c2c";
- 
+   },
+   41099: (rr, Lr, tr) => {
```

#### 67. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L547-L548` → after: `L1212-L1214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L1212-L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L1212-L1214) · [Before (L547-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L547-L548)

```diff
-       var Pe;
-       return Ke.g.has(ee) ? null === (Pe = Ke.g.getSettings(ee)) || void 0 === Pe ? void 0 : Pe[Me] : (0, Ue.b)(ee, Me)
+       return "object" === typeof rr && null !== rr ? Object.assign(rr, {
+         startStep: Lr
+       }) : rr
```

#### 68. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L552-L588` → after: `L1218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R1218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L1218) · [Before (L552-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L552-L588)

```diff
-       var Me, Pe, Ne, Qe, Ue;
-       let {
-         eId: ke,
-         name: ie,
-         colour: de,
-         lifeformType: me
-       } = ee;
-       if (void 0 === ke || null === ke || "" === ke) {
-         const ee = ie || null;
-         return {
-           id: null,
-           shownName: ee,
-           lifeformType: null === ee && null !== me && void 0 !== me ? me : null,
-           colour: de || null,
-           local: !1,
-           realName: null
- ... (21 more removed lines; see GitHub link above)
+       return "object" === typeof rr && null !== rr && "startStep" in rr ? rr.startStep : null
```

#### 69. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L590-L594` → after: `L1220-L1238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R1220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L1220-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L1220-L1238) · [Before (L590-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L590-L594)

```diff
-     const re = 32;
-     let Ie = [],
-       De = null,
-       be = !1,
-       ve = !1;
+     tr.d(Lr, {
+       b: () => sr,
+       f: () => pr
+     })
+   },
+   41146: (rr, Lr, tr) => {
+     var pr = {
+       "./cape_cow_cream.png": 29525,
+       "./cape_cow_normal.png": 29534,
+       "./cape_creator_level1.png": 29537,
+       "./cape_creator_level2.png": 29545,
+       "./cape_creator_level3.png": 29548,
+       "./cape_none.png": 29557,
+       "./cape_pig.png": 29565,
+       "./cape_sheep.png": 29574,
+       "./cape_super.png": 29577,
+ ... (3 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L597` → after: `L1241-L1242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R1241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L1241-L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L1241-L1242) · [Before (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L597)

```diff
-       null === De ? (Ie.length === re && Ie.shift(), Ie.push(ee)) : De(ee())
+       var Lr = Kr(rr);
+       return tr(Lr)
```

#### 71. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L600-L709` → after: `L1245-L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L1245-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/292.js#L1245-L1248) · [Before (L600-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/292.js#L600-L709)

```diff
-     function Ae() {
-       ve || (ve = !0, (0, ie.j)(Ne.kc.PlayerKilled, (ee => {
-         const Me = (0, ke.j)(ee);
-         (0, ke.e)(Me) && ne((() => de(Me)))
-       })), (0, ie.j)(Ne.kc.CustomKillfeed, (ee => {
-         const Me = (0, ke.j)(ee);
-         (0, ke.e)(Me) && (0, ke.e)(Me.killer) && (0, ke.e)(Me.victim) && ne((() => me(Me)))
-       })), (0, ie.f)((() => {
-         Ie = []
-       })))
-     }
-     const ae = Object.freeze([0, 0, 0]),
-       oe = [0, 0, 0],
-       we = [0, 0, 0],
-       Je = {
-         kill: {
- ... (94 more removed lines; see GitHub link above)
+     function Kr(rr) {
+       if (!tr.o(pr, rr)) {
+         var Lr = new Error("Cannot find module '" + rr + "'");
+         throw Lr.code = "MODULE_NOT_FOUND", Lr
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/293.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/293.js` (75 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663)

#### 1. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L4)

```diff
-   41887: (ee, Me, Pe) => {
+   43643: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L6)

```diff
-       e: () => fe
+       e: () => Kr,
+       i: () => Cr
```

#### 3. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L8` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L9-L10) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L8)

```diff
-     const Be = 1e3;
+     var pr = tr(2252);
+     let sr = !1;
```

#### 4. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L10-L38` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L12-L13) · [Before (L10-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L10-L38)

```diff
-     function fe(ee, Me) {
-       const Pe = performance.now() + ee;
-       return 0 !== Me && Math.abs(Pe - Me) < Be ? Me : Pe
-     }
-   },
-   41883: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       b: () => Ee,
-       c: () => Ne
-     });
-     var Be = Pe(26),
-       fe = Pe(1650);
-     class Ee {
-       constructor(ee, Me) {
-         this.sliceEvent = ee, this.slices = Me, this.seq = 0
-       }
- ... (13 more removed lines; see GitHub link above)
+     function Kr() {
+       sr = !0
```

#### 5. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L41-L42` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L16-L17) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L41-L42)

```diff
-     function Ne(ee, Me) {
-       return (0, fe.b)(ee.sliceEvent(Me), (() => ee.get(Me)))
+     function Cr() {
+       sr && (sr = !1, (0, pr.e)())
```

#### 6. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L45-L47` → after: `L20-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L20-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L20-L39) · [Before (L45-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L45-L47)

```diff
-   42306: (ee, Me, Pe) => {
-     Pe.r(Me), Pe.d(Me, {
-       default: () => xM
+   43493: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       B: () => Tr,
+       D: () => Dr,
+       F: () => Qr,
+       G: () => Wr,
+       J: () => Fr,
+       M: () => Jr,
+       P: () => Yr,
+       T: () => Xr,
+       W: () => Ir,
+       Y: () => nr,
+       d: () => Mr,
+       f: () => or,
+       j: () => Hr,
+       l: () => hr,
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L49-L72` → after: `L41-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L41-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L41-L62) · [Before (L49-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L49-L72)

```diff
-     var Be = Pe(59);
-     const fe = "shootingLobby",
-       Ee = {
-         Red: "#fc6464",
-         Blue: "#4f94f1"
-       };
-     var Ne = Pe(3547),
-       Qe = Pe(42123),
-       Fe = Pe(42117),
-       ge = Pe(41857),
-       Ue = Pe(1251),
-       Ke = Pe.n(Ue),
-       ke = Pe(1585),
-       ie = Pe(39165),
-       de = Pe(1355),
-       me = Pe(41871),
- ... (8 more removed lines; see GitHub link above)
+     var pr = tr(1622),
+       sr = tr(33),
+       Kr = tr(1429),
+       Cr = tr(3609),
+       br = tr(6096),
+       kr = tr(6067),
+       Sr = tr(5012);
+     let Rr, Nr = !1,
+       yr = !1,
+       qr = !1,
+       Br = !1;
+     const ar = 1300,
+       er = 3e3;
+     let Zr = 0,
+       vr = !1,
+       wr = !1,
+ ... (6 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L74-L90` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L64-L65) · [Before (L74-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L74-L90)

```diff
-     function Se(ee, Me) {
-       return {
-         "--team": Ze(ee, Me)
-       }
-     }
-     const re = {
-         Red: `${ue}teamRed`,
-         Blue: `${ue}teamBlue`
-       },
-       Ie = {
-         diamonds: `${ue}mutation_diamonds`,
-         explosives: `${ue}mutation_explosives`,
-         gungame: `${ue}mutation_gungame`
-       };
- 
-     function De(ee) {
- ... (1 more removed lines; see GitHub link above)
+     function ur() {
+       return Nr
```

#### 9. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L99-L100` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L68-L69) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L99-L100)

```diff
-     function ve(ee) {
-       return be[ee]
+     function Hr() {
+       return wr
```

#### 10. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L111-L157` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L72-L73) · [Before (L111-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L111-L157)

```diff
-     function we(ee) {
-       var Me;
-       let {
-         store: Pe,
-         variation: Be
-       } = ee;
-       const {
-         t: fe
-       } = (0, de.A)(), Ee = (0, ne.c)(Pe, "leaderboard"), Ne = (0, ne.c)(Pe, "hud"), [, Qe = "lobby", , Fe = "normal", , , ge = "", , , Ue = null] = null !== (Me = Ne.wire) && void 0 !== Me ? Me : [], Re = (0, ie.g)("match" === Qe ? Ne.endsAt : 0), Ze = (0, Oe.n)(), Se = "tdm" == … [truncated]
-       return (0, Ae.jsxs)(me.j, {
-         titleId: "shootingBoardTitle",
-         title: fe(Se ? `${ue}teamDeathmatch` : `${ue}freeForAll`),
-         className: Ke()({
-           ShootingBoardFfa: !Se
-         }),
-         meta: (0, Ae.jsxs)(Ae.Fragment, {
- ... (31 more removed lines; see GitHub link above)
+     function Er() {
+       return cr
```

#### 11. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L160-L218` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L76-L77) · [Before (L160-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L160-L218)

```diff
-     function Je(ee) {
-       let {
-         title: Me,
-         team: Pe,
-         rows: Be,
-         localId: fe
-       } = ee;
-       const {
-         t: Ee
-       } = (0, de.A)(), Ne = (0, Oe.s)(), Qe = [{
-         key: "name",
-         header: (0, Ae.jsxs)("span", {
-           className: "MatchBoardTeam",
-           children: [(0, Ae.jsxs)("span", {
-             children: [Me, (null === Pe || void 0 === Pe ? void 0 : Pe.mine) && (0, Ae.jsxs)("span", {
-               className: "MatchBoardYou",
- ... (43 more removed lines; see GitHub link above)
+     function Yr() {
+       return (0, Kr.y)() && !cr
```

#### 12. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L223-L296` → after: `L81-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L81-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L81-L85) · [Before (L223-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L223-L296)

```diff
-       return `shooting:${ee}`
-     }
-     class Ge extends ne.b {
-       constructor() {
-         super(le, {
-           hud: {
-             wire: null,
-             endsAt: 0,
-             spawnProtectionEndsAt: 0
-           },
-           lobby: {
-             wire: ["none"],
-             startsAt: 0
-           },
-           roundEnd: {
-             wire: ["none"],
- ... (58 more removed lines; see GitHub link above)
+       let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+       if (rr !== cr) {
+         cr = rr;
+         for (const rr of [...fr]) rr(cr);
+         Lr && Ir()
```

#### 13. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L483-L797` → after: `L90-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L90-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L90-L92) · [Before (L483-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L483-L797)

```diff
-       const {
-         t: Me
-       } = (0, de.A)(), Pe = Me => ee.leaderboard.filter((ee => ee[2] === Me)), Be = {
-         team: "Red",
-         name: Me(re.Red),
-         score: ee.redScore,
-         members: Pe("Red")
-       }, fe = {
-         team: "Blue",
-         name: Me(re.Blue),
-         score: ee.blueScore,
-         members: Pe("Blue")
-       }, [Ee, Ne] = "Blue" === ee.myTeam ? [fe, Be] : [Be, fe], Qe = (Pe, Be) => (0, Ae.jsxs)("div", {
-         className: Ke()("CubeWarfareSide", Be, `Team-${Pe.team}`, {
-           Mine: Pe.team === ee.myTeam
-         }),
- ... (299 more removed lines; see GitHub link above)
+       return fr.add(rr), () => {
+         fr.delete(rr)
+       }
```

#### 14. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L802-L863` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L96) · [Before (L802-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L802-L863)

```diff
-       var ee, Me;
-       const Pe = null === (ee = (0, gM.k)("currencyAmounts")) || void 0 === ee || null === (Me = ee.gold) || void 0 === Me ? void 0 : Me.amount,
-         [fe, Ee] = (0, Be.useState)(0),
-         Ne = (0, Be.useRef)(Pe);
-       return (0, Be.useEffect)((() => {
-         void 0 !== Pe && void 0 !== Ne.current && Pe > Ne.current && Ee((ee => ee + 1)), Ne.current = Pe
-       }), [Pe]), void 0 === Pe ? null : (0, Ae.jsx)(te.i, {
-         placement: "statBars",
-         children: (0, Ae.jsxs)("div", {
-           className: Ke()("CubeWarfareWallet SmallTextBold", {
-             Bump: fe > 0
-           }),
-           children: [(0, Ae.jsx)(ke.c, {
-             name: "coins",
-             className: "CubeWarfareCoin"
-           }), Pe]
- ... (46 more removed lines; see GitHub link above)
+       (0, br.i)(Cr.v.Menu, (0, Kr.y)() ? 0 : Cr.v.Menu)
```

#### 15. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L877-L1000` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L99-L100) · [Before (L877-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L877-L1000)

```diff
-     function RM(ee) {
-       let {
-         item: Me,
-         shotsLeft: Pe,
-         clipSize: fe
-       } = ee;
-       const {
-         t: Ee
-       } = (0, de.A)(), Ne = function(ee, Me, Pe) {
-         const [fe, Ee] = (0, Be.useState)(null), Ne = (0, Be.useRef)(ee), Qe = (0, Be.useRef)(0);
-         return (0, Te.h)("middleScreenBarInitiate", (ee => {
-           let {
-             duration: Pe
-           } = ee;
-           Pe >= 400 && Ne.current < Me && Ee({
-             key: ++Qe.current,
- ... (108 more removed lines; see GitHub link above)
+     function Dr() {
+       wr = !1, xr = 0, nr(), Ir()
```

#### 16. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1004-L1032` → after: `L104-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L104-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L104-L106) · [Before (L1004-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L1004-L1032)

```diff
-       let {
-         store: Me,
-         protectionEndsAt: Pe
-       } = ee;
-       const {
-         isTouchScreen: Be
-       } = (0, Ye.o)(["isTouchScreen"]), fe = (0, Te.i)("aimingOverlay", "none"), Ee = (0, Ae.jsx)(KM, {
-         endsAt: Pe
-       }), Ne = (0, Ae.jsx)(EM, {
-         store: Me
-       }), Qe = (0, Ae.jsx)(fM, {
-         store: Me
-       });
-       if (!Be) return (0, Ae.jsxs)(dM.b, {
-         place: "OverHotbar",
-         children: [Ee, Ne, Qe]
- ... (13 more removed lines; see GitHub link above)
+       return lr.add(rr), () => {
+         lr.delete(rr)
+       }
```

#### 17. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1041-L1118` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L110) · [Before (L1041-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L1041-L1118)

```diff
-       var Me;
-       let {
-         store: Pe,
-         variation: Be,
-         state: fe
-       } = ee;
-       const {
-         t: Ee
-       } = (0, de.A)(), Ne = (0, ne.c)(Pe, "death"), Qe = (0, ne.c)(Pe, "leaderboard"), Fe = (0, Oe.s)(), ge = (0, bM.b)(Ne, fe.alive), [, Ue, Ke, ie, me, Re, Se, re, Ie] = null !== ge && void 0 !== ge ? ge : [], De = "player" === Ue && "" !== Ke, be = null === (Me = Qe.find((ee = … [truncated]
-       return (0, Ae.jsxs)("div", {
-         className: "ShootingDeathCard MatchDeathCard",
-         style: {
-           "--team": De && be ? Ze(be, Be) : void 0
-         },
-         children: [(0, Ae.jsx)(DM.c, {
-           killerId: De && null !== Ke && void 0 !== Ke ? Ke : null,
- ... (62 more removed lines; see GitHub link above)
+       yr = !1, rr !== Nr && (Nr = rr, Br = !1, clearTimeout(Rr), qr = !Nr && gr, Nr ? (vr = !1, wr = !1, xr = 0) : Yr() && !gr && (wr = !0), gr = !1, Nr && !Yr() && Gr(), Vr(), qr && Ir())
```

#### 18. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1122-L1129` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L114) · [Before (L1122-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L1122-L1129)

```diff
-       switch (ee) {
-         case "self":
-           return `${ue}diedSelf`;
-         case "void":
-           return `${ue}diedVoid`;
-         default:
-           return "respawnPage:youDied"
-       }
+       rr !== vr && (vr = rr, rr || Ir())
```

#### 19. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1146-L1267` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L117-L118) · [Before (L1146-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L1146-L1267)

```diff
-     function lM(ee) {
-       let {
-         store: Me
-       } = ee;
-       const Pe = (0, ne.c)(Me, "roundEnd"),
-         Be = (0, ne.c)(Me, "hud").wire,
-         fe = (0, AM.h)("localPlayerAlive"),
-         Ee = (0, ie.g)(Pe.lobbyAt),
-         Ne = (0, Oe.o)();
-       return "roundEnd" !== Pe.wire[0] || !Be || !fe || Ee <= 0 || Ne ? null : (0, Ae.jsx)(GM, {
-         wire: Pe.wire,
-         hud: Be,
-         lobbyAt: Pe.lobbyAt,
-         secondsLeft: Ee
-       }, Pe.lobbyAt)
-     }
- ... (106 more removed lines; see GitHub link above)
+     function Pr() {
+       yr = !1, Br || !0 !== (0, Sr.h)() || (Br = !0, clearTimeout(Rr), Rr = setTimeout(Or, ar))
```

#### 20. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1270-L1282` → after: `L121-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L121-L122) · [Before (L1270-L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L1270-L1282)

```diff
-     function yM(ee, Me, Pe, Be, fe) {
-       switch (Me) {
-         case "timeUp":
-           return ee(JM[Be]);
-         case "target": {
-           const Me = XM[Be];
-           return Me && fe > 0 ? ee(Me, {
-             target: String(fe)
-           }) : ee(`${ue}reasonTarget`)
-         }
-         case "lastTeam":
-           return ee(Pe ? `${ue}reasonLastTeam` : `${ue}reasonLastPlayer`)
-       }
+     function or() {
+       return (!yr || performance.now() - Zr > er) && (yr = (0, kr.H)().lockPointer(), Zr = performance.now()), yr
```

#### 21. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1285-L1325` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L125-L126) · [Before (L1285-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L1285-L1325)

```diff
-     function LM(ee) {
-       let {
-         entry: Me,
-         place: Pe,
-         mvp: Be,
-         tdm: fe
-       } = ee;
-       const {
-         t: Ee
-       } = (0, de.A)(), Ne = (0, Oe.s)(), [Qe, Fe, ge, Ue, ie] = Me, me = (0, Oe.n)();
-       return (0, Ae.jsxs)("div", {
-         className: Ke()("ShootingPodiumCard", `Place${Pe+1}`, {
-           Mvp: Be,
-           Mine: Qe === me,
-           Team: fe
-         }),
- ... (25 more removed lines; see GitHub link above)
+     function Or() {
+       Ar() && dr() && or()
```

#### 22. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1328-L1341` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L129-L130) · [Before (L1328-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L1328-L1341)

```diff
-     function CM(ee) {
-       var Me, Pe;
-       let {
-         store: fe,
-         variation: Ee
-       } = ee;
-       const Qe = "lobby" !== (null !== (Me = null === (Pe = (0, ne.c)(fe, "hud").wire) || void 0 === Pe ? void 0 : Pe[1]) && void 0 !== Me ? Me : "lobby");
-       return (0, SM.d)(Qe), (0, Be.useEffect)((() => (0, Ne.R)((ee => (0, Ae.jsx)(vM, {
-         store: fe,
-         variation: Ee,
-         state: ee
-       })))), [fe, Ee]), (0, Ae.jsx)(lM, {
-         store: fe
-       })
+     function Ar() {
+       return Yr() && !Nr && !vr && !(0, pr.j)()
```

#### 23. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1344-L1353` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L133-L134) · [Before (L1344-L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L1344-L1353)

```diff
-     function WM(ee) {
-       return (0, Ae.jsxs)(Ae.Fragment, {
-         children: [(0, Ae.jsx)(uM, {
-           ...ee
-         }), (0, Ae.jsx)(CM, {
-           ...ee
-         }), (0, Ae.jsx)(Ce, {
-           ...ee
-         })]
-       })
+     function dr() {
+       return qr && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, Sr.b)()
```

#### 24. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1408-L1689` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L137-L138) · [Before (L1408-L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L1408-L1689)

```diff
-     function Qe(ee) {
-       let {
-         place: Me,
-         hidden: Pe = !1,
-         children: Be
-       } = ee;
-       return "OverHotbar" !== Me ? (0, Ne.jsx)("div", {
-         className: fe()("ClientGameCentreSlot", Me, {
-           Hidden: Pe
-         }),
-         children: Be
-       }) : (0, Ne.jsx)(Ee.i, {
-         children: (0, Ne.jsx)("div", {
-           className: "ClientGameOverHotbar",
-           children: (0, Ne.jsx)("div", {
-             className: "ClientGameCentreSlot OverHotbar",
- ... (266 more removed lines; see GitHub link above)
+     function Ir() {
+       Yr() ? Ar() && !wr && dr() && or() : Nr && !gr && Gr()
```

#### 25. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1692-L1693` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L141-L142) · [Before (L1692-L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L1692-L1693)

```diff
-     function Fe(ee, Me) {
-       return Math.abs(Math.atan2(Math.sin(ee - Me), Math.cos(ee - Me)))
+     function Xr() {
+       wr ? (0, Sr.d)() ? mr() : xr = jr : Ir()
```

#### 26. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1696-L1697` → after: `L145-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L145-L146) · [Before (L1696-L1697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L1696-L1697)

```diff
-     function ge(ee) {
-       return Math.max(0, Math.min(1, ee))
+     function Mr() {
+       xr > 0 && 0 === --xr && mr()
```

#### 27. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1700-L1701` → after: `L149-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L149-L150) · [Before (L1700-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L1700-L1701)

```diff
-     function Ue(ee, Me) {
-       const Pe = ee.indexOf(Me); - 1 !== Pe && ee.splice(Pe, 1)
+     function hr() {
+       xr = 0
```

#### 28. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1713-L1723` → after: `L153-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L153-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L153-L169) · [Before (L1713-L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L1713-L1723)

```diff
-     function Qe(ee) {
-       let {
-         status: Me,
-         cards: Pe
-       } = ee;
-       const Qe = (0, fe.h)("localPlayerAlive");
-       return (0, Ee.o)() ? null : (0, Ne.jsxs)(Ne.Fragment, {
-         children: [Me, Qe && Pe && (0, Ne.jsx)(Be.i, {
-           children: Pe
-         })]
-       })
+     function mr() {
+       Ar() && !0 === (0, Sr.h)() && or()
+     }
+ 
+     function Gr() {
+       gr = !0, (0, kr.H)().unlockPointer()
+     }
+ 
+     function Qr() {
+       yr = !1, qr = !1, Br = !1, clearTimeout(Rr), vr = !1, wr = !1, xr = 0, gr = !1;
+       const rr = Nr;
+       Nr = !1, rr && Vr()
+     }
+ 
+     function Vr() {
+       for (const rr of [...lr]) rr(Nr);
+ ... (1 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1726` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L172) · [Before (L1726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L1726)

```diff
-   41895: (ee, Me, Pe) => {
+   43476: (rr, Lr, tr) => {
```

#### 30. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1728` → after: `L174-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L174-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L174-L177) · [Before (L1728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L1728)

```diff
-       e: () => me,
+       b: () => yr,
+       c: () => br,
+       f: () => Nr,
+       h: () => Sr,
```

#### 31. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1730-L1731` → after: `L179-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L179-L180) · [Before (L1730-L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L1730-L1731)

```diff
-       l: () => ie,
-       m: () => Oe
+       j: () => Rr,
+       k: () => kr
```

#### 32. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1733-L1742` → after: `L182-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L182-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L182-L184) · [Before (L1733-L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L1733-L1742)

```diff
-     var Be = Pe(59),
-       fe = Pe(1251),
-       Ee = Pe.n(fe),
-       Ne = Pe(1585),
-       Qe = Pe(36302),
-       Fe = Pe(39165),
-       ge = Pe(24),
-       Ue = Pe(1355),
-       Ke = Pe(1456);
-     const ke = 10;
+     let pr = null,
+       sr = null,
+       Kr = null;
```

#### 33. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1745-L1768` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L187) · [Before (L1745-L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L1745-L1768)

```diff
-       let {
-         waiting: Me,
-         startsAt: Pe,
-         children: fe
-       } = ee;
-       const [Ee, Ne] = (0, Be.useState)(null), [Fe, ge] = (0, Be.useState)(null), Ue = (0, Qe.p)(Ee, Fe);
-       return (0, Ke.jsx)("div", {
-         ref: ge,
-         className: "LobbyStatusContainer",
-         style: null === Ue ? void 0 : {
-           top: Ue
-         },
-         children: (0, Ke.jsxs)("div", {
-           ref: Ne,
-           className: "LobbyStatus",
-           children: [(0, Ke.jsx)(de, {
- ... (8 more removed lines; see GitHub link above)
+       pr = rr
```

#### 34. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1771-L1795` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L190-L191) · [Before (L1771-L1795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L1771-L1795)

```diff
-     function de(ee) {
-       let {
-         waiting: Me,
-         startsAt: Pe
-       } = ee;
-       const {
-         t: Be
-       } = (0, Ue.A)(), fe = (0, Fe.g)(Me ? 0 : Pe);
-       return (0, Ke.jsxs)("div", {
-         className: "LobbyCountdown",
-         children: [Me && (0, Ke.jsx)("span", {
-           className: "LobbyCountdownLabel",
-           children: Be("clientGameLobby:waiting")
-         }), !Me && (0, Ke.jsxs)(Ke.Fragment, {
-           children: [(0, Ke.jsx)("span", {
-             className: "LobbyCountdownLabel",
- ... (9 more removed lines; see GitHub link above)
+     function br() {
+       return pr
```

#### 35. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1799-L1825` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L195) · [Before (L1799-L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L1799-L1825)

```diff
-       let {
-         count: Me,
-         cap: Pe,
-         mine: Be,
-         style: fe,
-         label: Ne,
-         className: Qe,
-         title: Fe
-       } = ee;
-       const {
-         t: ge
-       } = (0, Ue.A)();
-       return (0, Ke.jsxs)("span", {
-         className: Ee()("LobbyPad", Qe, {
-           Mine: Be,
-           Full: Me >= Pe
- ... (11 more removed lines; see GitHub link above)
+       sr = rr
```

#### 36. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1828-L1840` → after: `L198-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L198-L199) · [Before (L1828-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L1828-L1840)

```diff
-     function Oe(ee) {
-       let {
-         onPad: Me
-       } = ee;
-       const {
-         t: Pe
-       } = (0, Ue.A)(), {
-         isTouchScreen: Be
-       } = (0, ge.o)(["isTouchScreen"]);
-       return (0, Ke.jsx)("span", {
-         className: "LobbyTeamHint",
-         children: Pe(Be ? "clientGameLobby:teamHintTouch" : Me ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
-       })
+     function Sr() {
+       return sr
```

#### 37. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1844-L1859` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L203) · [Before (L1844-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L1844-L1859)

```diff
-       let {
-         count: Me,
-         max: Pe
-       } = ee;
-       const {
-         t: Be
-       } = (0, Ue.A)();
-       return (0, Ke.jsxs)("span", {
-         className: "LobbyPlayers",
-         children: [(0, Ke.jsx)(Ne.c, {
-           name: "user-group"
-         }), Be("clientGameLobby:players", {
-           count: Me,
-           max: Pe
-         })]
-       })
+       Kr = rr
```

#### 38. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1861-L1922` → after: `L205-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L205-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L205-L207) · [Before (L1861-L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L1861-L1922)

```diff
-   },
-   41857: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       b: () => Ne,
-       d: () => Fe
-     });
-     var Be = Pe(41863),
-       fe = Pe(26),
-       Ee = Pe(41147);
-     const Ne = "clientGame:mapVote";
-     class Qe {
-       constructor(ee, Me) {
-         let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ee.d;
-         this.cU = ee, this.sendCommand = Me, this.pacer = Pe, this.view = {
-           hidden: !1,
-           pending: null
- ... (46 more removed lines; see GitHub link above)
+ 
+     function Nr() {
+       return Kr
```

#### 39. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1925-L1930` → after: `L210-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L210-L212) · [Before (L1925-L1930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L1925-L1930)

```diff
-     function Fe(ee) {
-       return new Qe((ee => {
-         fe.i.cU(Ne, ee, !0)
-       }), (Me => {
-         ee.sendCommand(Me)
-       }))
+     function yr() {
+       var rr, Lr;
+       return !0 === (null === (rr = sr) || void 0 === rr || null === (Lr = rr.currentViewer) || void 0 === Lr ? void 0 : Lr.inPlayback)
```

#### 40. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1933` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L215) · [Before (L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L1933)

```diff
-   41904: (ee, Me, Pe) => {
+   43640: (rr, Lr, tr) => {
```

#### 41. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1935` → after: `L217-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L217-L219) · [Before (L1935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L1935)

```diff
-       b: () => ae
+       c: () => Cr,
+       e: () => Kr,
+       i: () => br
```

#### 42. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1937-L2057` → after: `L221-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L221-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L221-L254) · [Before (L1937-L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L1937-L2057)

```diff
-     var Be = Pe(59),
-       fe = Pe(1251),
-       Ee = Pe.n(fe),
-       Ne = Pe(3276),
-       Qe = Pe(41863),
-       Fe = Pe(3168),
-       ge = Pe(1585),
-       Ue = Pe(3191),
-       Ke = Pe(2381),
-       ke = Pe(3186),
-       ie = Pe(1702),
-       de = Pe(6053),
-       me = Pe(3448),
-       Oe = Pe(2317),
-       Re = Pe(5533),
-       ue = Pe(3817),
- ... (105 more removed lines; see GitHub link above)
+     var pr = tr(43357),
+       sr = tr(38416);
+ 
+     function Kr(rr) {
+       if (rr.queries.drawCensus() < pr.Bb.BYTES) return null;
+       const Lr = rr.memoryData(rr.scratch(), pr.Bb.BYTES, 4, "the draw census");
+       return null === Lr ? null : {
+         terrainOpaque: pr.Bb.terrainOpaque(Lr, 0),
+         terrainTransparent: pr.Bb.terrainTransparent(Lr, 0),
+         terrainPack: pr.Bb.terrainPack(Lr, 0),
+         earthSky: pr.Bb.earthSky(Lr, 0),
+         skyMeshes: pr.Bb.skyMeshes(Lr, 0),
+         regular: pr.Bb.regular(Lr, 0),
+         thin: pr.Bb.thin(Lr, 0),
+         line: pr.Bb.line(Lr, 0),
+         text: pr.Bb.text(Lr, 0),
+ ... (18 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2072-L2144` → after: `L259-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L259-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L259-L269) · [Before (L2072-L2144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L2072-L2144)

```diff
-         t: me
-       } = (0, Ie.A)(), [Oe, Re, ue, , Ze, , , Se, re] = Me, [be, ne] = (0, Be.useState)(!1);
-       return (0, ve.jsxs)("button", {
-         type: "button",
-         className: Ee()("MapVoteCard", {
-           Mine: fe
-         }),
-         "aria-pressed": fe,
-         ...(0, De.d)((() => {
-           fe || Fe(Oe)
-         }), "pointerup"),
-         children: [(0, ve.jsxs)("div", {
-           className: "MapVoteCardImage",
-           children: [null !== re && (0, ve.jsx)(de.b, {
-             game: {
-               schematicId: re
- ... (57 more removed lines; see GitHub link above)
+         terrainOpaque: Lr,
+         terrainTransparent: tr,
+         earthSky: pr,
+         skyMeshes: sr,
+         regular: Kr,
+         thin: Cr,
+         line: br,
+         text: kr,
+         particles: Sr
+       } = rr;
+       return Lr + tr + pr + sr + Kr + Cr + br + kr + Sr
```

#### 44. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2147-L2161` → after: `L272-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L272-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L272-L305) · [Before (L2147-L2161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L2147-L2161)

```diff
-     function we(ee) {
-       let {
-         voters: Me
-       } = ee;
-       const Pe = (0, re.h)("players");
-       return (0, ve.jsx)("span", {
-         className: "MapVoteCardHeads",
-         children: Me.slice(0, Ae).map((ee => {
-           var Me;
-           const Be = null === (Me = Pe.byId[ee]) || void 0 === Me ? void 0 : Me.cosmetics;
-           return Be && (0, ve.jsx)(me.c, {
-             cosmetics: Be
-           }, ee)
-         }))
-       })
+     function br() {
+       const rr = (0, sr.g)();
+       return !0 === (null === rr || void 0 === rr ? void 0 : rr.isCoreRunning) ? function(rr) {
+         const Lr = Kr(rr);
+         if (null === Lr) return [];
+         const {
+           terrainOpaque: tr,
+           terrainTransparent: pr,
+           terrainPack: sr,
+           earthSky: br,
+           skyMeshes: kr,
+           regular: Sr,
+           thin: Rr,
+           line: Nr,
+           text: yr,
+           particles: qr
+ ... (18 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2164` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L308) · [Before (L2164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L2164)

```diff
-   41871: (ee, Me, Pe) => {
+   43627: (rr, Lr, tr) => {
```

#### 46. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2166-L2168` → after: `L310-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L310-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L310-L312) · [Before (L2166-L2168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L2166-L2168)

```diff
-       j: () => ke,
-       e: () => de,
-       g: () => ie
+       b: () => Br,
+       f: () => yr,
+       j: () => qr
```

#### 47. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2170-L2178` → after: `L314-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L314-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L314-L321) · [Before (L2170-L2178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L2170-L2178)

```diff
-     var Be = Pe(1251),
-       fe = Pe.n(Be),
-       Ee = Pe(1585),
-       Ne = Pe(1702),
-       Qe = Pe(5522),
-       Fe = Pe(6061),
-       ge = Pe(3547),
-       Ue = Pe(41879),
-       Ke = Pe(1456);
+     var pr = tr(2255),
+       sr = tr(1434),
+       Kr = tr(38416),
+       Cr = tr(43378),
+       br = tr(43381),
+       kr = tr(43399);
+     const Sr = new sr.d;
+     let Rr = !1;
```

#### 48. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2181-L2221` → after: `L324-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L324-L325) · [Before (L2181-L2221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L2181-L2221)

```diff
-       let {
-         titleId: Me,
-         title: Pe,
-         meta: Be,
-         className: Fe,
-         children: Ue,
-         footer: ke
-       } = ee;
-       return (0, Ke.jsx)(Qe.c, {
-         close: ge.r,
-         togglePointerLock: !1,
-         className: "MatchBoardOverlay",
-         children: (0, Ke.jsxs)("section", {
-           className: fe()("MatchBoard", Fe),
-           role: "dialog",
-           "aria-modal": "true",
- ... (25 more removed lines; see GitHub link above)
+       const Lr = (0, Kr.g)();
+       return null !== Lr && +rr === Lr.api.localId
```

#### 49. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2224-L2243` → after: `L328-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L328-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L328-L338) · [Before (L2224-L2243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L2224-L2243)

```diff
-     function ie(ee) {
-       let {
-         columns: Me,
-         teamStyle: Pe,
-         rows: Be,
-         getRowKey: Ee,
-         renderRow: Ne,
-         className: Qe
-       } = ee;
-       return (0, Ke.jsx)("div", {
-         className: fe()("MatchBoardColumn", Qe),
-         style: Pe,
-         children: (0, Ke.jsx)(Fe.c, {
-           className: fe()("MatchBoardTable", {
-             Team: void 0 !== Pe
-           }),
- ... (4 more removed lines; see GitHub link above)
+     function yr() {
+       Rr || (Rr = !0, (0, kr.m)(Cr.p, (rr => {
+         var Lr, tr;
+         const pr = (0, br.f)(Cr.p, rr);
+         if (!(0, br.d)(pr)) return;
+         const sr = pr;
+         Nr(sr.Rr) && qr(sr.Nr, {
+           icon: sr.qr,
+           level: sr.ar,
+           displayName: null !== (Lr = sr.yr) && void 0 !== Lr ? Lr : null,
+           durationMs: null !== (tr = sr.Br) && void 0 !== tr ? tr : null
```

#### 50. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2245` → after: `L340-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L340-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L340-L347) · [Before (L2245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L2245)

```diff
-       })
+       })), (0, kr.m)(Cr.M, (rr => {
+         const Lr = (0, br.f)(Cr.M, rr);
+         if (!(0, br.d)(Lr)) return;
+         const tr = Lr;
+         Nr(tr.Rr) && pr.e.remove(tr.Nr)
+       })), (0, kr.h)((() => {
+         pr.e.clear()
+       })))
```

#### 51. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2248-L2281` → after: `L350-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L350-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L350-L358) · [Before (L2248-L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L2248-L2281)

```diff
-     function de(ee) {
-       let {
-         playerId: Me,
-         name: Pe,
-         mine: Be,
-         dead: Ee,
-         values: Ne,
-         lead: Qe,
-         note: Fe,
-         style: ge
-       } = ee;
-       return (0, Ke.jsxs)("tr", {
-         className: fe()({
-           Mine: Be,
-           Dead: Ee
-         }),
- ... (18 more removed lines; see GitHub link above)
+     function qr(rr, Lr) {
+       pr.e.update(rr, Lr), Sr.forEach((Lr => {
+         Lr(rr)
+       }))
+     }
+     const Br = {
+       localEffectUpdated: {
+         watch: rr => Sr.add(rr)
+       }
```

#### 52. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2284` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L361) · [Before (L2284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L2284)

```diff
-   41936: (ee, Me, Pe) => {
+   43629: (rr, Lr, tr) => {
```

#### 53. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2288-L2293` → after: `L365-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L365-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L365-L371) · [Before (L2288-L2293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L2288-L2293)

```diff
-     var Be = Pe(1251),
-       fe = Pe.n(Be),
-       Ee = Pe(1585),
-       Ne = Pe(1456);
-     const Qe = 19,
-       Fe = 2 * Math.PI * Qe;
+     var pr = tr(6082),
+       sr = tr(6077),
+       Kr = tr(43388),
+       Cr = tr(43399);
+     const br = new Set(pr.P),
+       kr = pr.P.map((rr => (new TextEncoder).encode(rr))),
+       Sr = new Map;
```

#### 54. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2295-L2327` → after: `L373-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L373-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L373-L399) · [Before (L2295-L2327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L2295-L2327)

```diff
-     function ge(ee) {
-       let {
-         secondsLeft: Me,
-         totalSeconds: Pe,
-         done: Be,
-         className: ge
-       } = ee;
-       const Ue = Pe > 0 ? Math.min(1, Me / Pe) : 0;
-       return (0, Ne.jsxs)("div", {
-         className: fe()("MatchCountdownRing", ge),
-         children: [(0, Ne.jsxs)("svg", {
-           viewBox: "0 0 44 44",
-           children: [(0, Ne.jsx)("circle", {
-             className: "MatchCountdownRingTrack",
-             cx: "22",
-             cy: "22",
- ... (17 more removed lines; see GitHub link above)
+     function Rr(rr, Lr) {
+       var tr;
+       return null === (tr = Sr.get(rr)) || void 0 === tr ? void 0 : tr[Lr]
+     }(0, Cr.m)(pr.ic.NewOtherEntitySettings, (rr => {
+       rr.payloadKind === sr.zc.Msgpack && kr.some((Lr => function(rr, Lr) {
+         const tr = Lr[0];
+         for (let pr = rr.indexOf(tr); - 1 !== pr && pr + Lr.length <= rr.length; pr = rr.indexOf(tr, pr + 1)) {
+           let tr = 1;
+           for (; tr < Lr.length && rr[pr + tr] === Lr[tr];) tr++;
+           if (tr === Lr.length) return !0
+         }
+         return !1
+       }(rr.payload, Lr))) && function(rr) {
+         if (null === rr || "object" !== typeof rr || null === rr.settings || "object" !== typeof rr.settings) return;
+         const Lr = String(rr.eId),
+           tr = rr.settings;
+ ... (11 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2329` → after: `L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L401) · [Before (L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L2329)

```diff
-   41933: (ee, Me, Pe) => {
+   43620: (rr, Lr, tr) => {
```

#### 56. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2331` → after: `L403-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L403-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L403-L405) · [Before (L2331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L2331)

```diff
-       c: () => Qe
+       d: () => qr,
+       g: () => Sr,
+       k: () => Nr
```

#### 57. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2333-L2336` → after: `L407-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L407-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L407-L414) · [Before (L2333-L2336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L2333-L2336)

```diff
-     var Be = Pe(1585),
-       fe = Pe(41936),
-       Ee = Pe(41879),
-       Ne = Pe(1456);
+     var pr = tr(41356),
+       sr = tr(2246),
+       Kr = tr(1434),
+       Cr = tr(43378),
+       br = tr(43381),
+       kr = tr(43399);
+     const Sr = new pr.b;
+     let Rr = {};
```

#### 58. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2339-L2375` → after: `L417-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L417-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L417-L422) · [Before (L2339-L2375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L2339-L2375)

```diff
-       let {
-         killerId: Me,
-         eyebrow: Pe,
-         title: Qe,
-         detail: Fe,
-         state: ge
-       } = ee;
-       return (0, Ne.jsxs)("div", {
-         className: "MatchDeathKiller",
-         children: [null !== Me && (0, Ne.jsx)("div", {
-           className: "MatchDeathHead",
-           children: (0, Ne.jsx)(Ee.e, {
-             playerId: Me
-           })
-         }), null === Me && (0, Ne.jsx)("div", {
-           className: "MatchDeathHead MatchDeathSkull",
- ... (21 more removed lines; see GitHub link above)
+       return Rr[rr]
+     }
+     const yr = new Kr.d;
+ 
+     function qr(rr) {
+       return yr.add(rr)
```

#### 59. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2378` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L486) · [Before (L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L2378)

```diff
-   41879: (ee, Me, Pe) => {
+   43635: (rr, Lr, tr) => {
```

#### 60. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2380` → after: `L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L488) · [Before (L2380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L2380)

```diff
-       e: () => Ke,
+       d: () => Hr,
```

#### 61. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2382-L2385` → after: `L490-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L490-L491) · [Before (L2382-L2385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L2382-L2385)

```diff
-       j: () => de,
-       n: () => ke,
-       o: () => ie,
-       s: () => Ue
+       g: () => ir,
+       j: () => nr
```

#### 62. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2387-L2397` → after: `L493-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L493-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L493-L523) · [Before (L2387-L2397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L2387-L2397)

```diff
-     var Be = Pe(59),
-       fe = Pe(1251),
-       Ee = Pe.n(fe),
-       Ne = Pe(2306),
-       Qe = Pe(3448),
-       Fe = Pe(1426),
-       ge = Pe(1456);
- 
-     function Ue() {
-       const ee = (0, Ne.h)("hiddenPlayerNames");
-       return (0, Be.useCallback)((Me => "" === Me ? "" : (0, Fe.g)(Me, ee)), [ee])
+     var pr = tr(1407),
+       sr = tr(663),
+       Kr = tr(107),
+       Cr = tr(6082),
+       br = tr(43357),
+       kr = tr(43374),
+       Sr = tr(38416),
+       Rr = tr(43629),
+       Nr = tr(43620),
+       yr = tr(43381),
+       qr = tr(43399);
+ 
+     function Br(rr) {
+       let {
+         deadEId: Lr,
+         killerEId: tr,
+ ... (15 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2403` → after: `L528-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L528-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L528-L530) · [Before (L2403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L2403)

```diff
-         playerId: Pe
+         killer: Lr,
+         victim: tr,
+         withItem: pr
```

#### 64. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2405-L2408` → after: `L532-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L532-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L532-L537) · [Before (L2405-L2408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L2405-L2408)

```diff
-       const Be = null === (Me = (0, Ne.h)("players").byId[Pe]) || void 0 === Me ? void 0 : Me.cosmetics;
-       return (0, ge.jsx)(Qe.c, {
-         cosmetics: null !== Be && void 0 !== Be ? Be : {}
-       })
+       return {
+         killer: xr(Lr),
+         victim: xr(tr),
+         withItem: pr,
+         killstreak: 0
+       }
```

#### 65. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2411-L2412` → after: `L540-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L540-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L540-L541) · [Before (L2411-L2412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L2411-L2412)

```diff
-     function ke() {
-       return (0, Ne.e)("players", (ee => ee.localId))
+     function er(rr) {
+       lr && ur((() => "killed" === rr.kind ? Br(rr.body) : ar(rr.body)))
```

#### 66. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2415-L2416` → after: `L546-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L546-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L546-L548) · [Before (L2415-L2416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L2415-L2416)

```diff
-     function ie() {
-       return (0, Ne.e)("connectedGame", (ee => ee.replay))
+     function wr(rr, Lr) {
+       var tr;
+       return Nr.g.has(rr) ? null === (tr = Nr.g.getSettings(rr)) || void 0 === tr ? void 0 : tr[Lr] : (0, Rr.c)(rr, Lr)
```

#### 67. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2421-L2424` → after: `L554-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L554-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L554-L557) · [Before (L2421-L2424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L2421-L2424)

```diff
-         icon: Me,
-         value: Pe,
-         label: Be,
-         gold: fe = !1
+         eId: yr,
+         name: qr,
+         colour: Br,
+         lifeformType: ar
```

#### 68. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2426-L2437` → after: `L559-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L559-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L559-L588) · [Before (L2426-L2437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L2426-L2437)

```diff
-       return (0, ge.jsxs)("div", {
-         className: "MatchStat",
-         children: [(0, ge.jsxs)("b", {
-           className: Ee()("FullyFancyText", {
-             Gold: fe
-           }),
-           children: [Me, Pe]
-         }), (0, ge.jsx)("span", {
-           className: "SmallTextBold",
-           children: Be
-         })]
-       })
+       if (void 0 === yr || null === yr || "" === yr) {
+         const rr = qr || null;
+         return {
+           id: null,
+           shownName: rr,
+           lifeformType: null === rr && null !== ar && void 0 !== ar ? ar : null,
+           colour: Br || null,
+           local: !1,
+           realName: null
+         }
+       }
+       const er = String(yr),
+         xr = null === (Lr = (0, Sr.g)()) || void 0 === Lr ? void 0 : Lr.api,
+         jr = void 0 !== xr && String(xr.localId) === er,
+         gr = null !== (tr = Nr.g.getName(er)) && void 0 !== tr ? tr : null,
+         cr = null !== (Cr = wr(er, "hideNameSeed")) && void 0 !== Cr ? Cr : null;
+ ... (14 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2441-L2447` → after: `L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L597) · [Before (L2441-L2447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L2441-L2447)

```diff
-       let {
-         children: Me
-       } = ee;
-       return (0, ge.jsx)("div", {
-         className: "MatchResultsTitle FullyFancyText",
-         children: Me
-       })
+       null === cr ? (gr.length === jr && gr.shift(), gr.push(rr)) : cr(rr())
```

#### 70. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2457-L2462` → after: `L600-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L600-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L600-L632) · [Before (L2457-L2462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L2457-L2462)

```diff
-     function Ee(ee) {
-       (0, Be.useEffect)((() => {
-         if (!ee) return;
-         const Me = (0, fe.L)(fe.I);
-         return () => {
-           Me(), (0, fe.n)()
+     function Hr() {
+       fr || (fr = !0, (0, qr.m)(Cr.ic.PlayerKilled, (rr => {
+         const Lr = (0, yr.i)(rr);
+         (0, yr.d)(Lr) && ur((() => Br(Lr)))
+       })), (0, qr.m)(Cr.ic.CustomKillfeed, (rr => {
+         const Lr = (0, yr.i)(rr);
+         (0, yr.d)(Lr) && (0, yr.d)(Lr.killer) && (0, yr.d)(Lr.victim) && ur((() => ar(Lr)))
+       })), (0, qr.h)((() => {
+         gr = []
+       })))
+     }
+     const Er = Object.freeze([0, 0, 0]),
+       Yr = [0, 0, 0],
+       Fr = [0, 0, 0],
+       ir = {
+         kill: {
+ ... (17 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2464-L2465` → after: `L634-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L634-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L634-L649) · [Before (L2464-L2465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L2464-L2465)

```diff
-       }), [ee])
-     }
+       },
+       nr = {
+         localPos() {
+           const rr = (0, Sr.g)();
+           if (null === rr) return Er;
+           const Lr = rr.api.apiView;
+           for (let tr = 0; tr < 3; tr++) Yr[tr] = br.r.localPos(Lr, 0, tr);
+           return Yr
+         },
+         targetedBlockPos() {
+           const rr = (0, Sr.g)();
+           if (null === rr || br.r.targetBlockId(rr.api.apiView, 0) === br.cd) return null;
+           for (let Lr = 0; Lr < 3; Lr++) Fr[Lr] = br.r.targetBlock(rr.api.apiView, 0, Lr);
+           return Fr
+         }
+       }
```

#### 72. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2467` → after: `L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L651) · [Before (L2467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L2467)

```diff
-   41941: (ee, Me, Pe) => {
+   41356: (rr, Lr, tr) => {
```

#### 73. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2471-L2515` → after: `L655-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L655-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L655-L678) · [Before (L2471-L2515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L2471-L2515)

```diff
-     var Be = Pe(59);
-     const fe = 3e3;
- 
-     function Ee(ee, Me) {
-       var Pe;
-       const Ee = (0, Be.useRef)(performance.now()),
-         Ne = (0, Be.useRef)(Me);
-       !Me && Ne.current && (Ee.current = performance.now()), Ne.current = Me;
-       const Qe = (0, Be.useRef)(null);
-       return ee && ee.at >= Ee.current - fe && (Qe.current = {
-         diedAt: Ee.current,
-         wire: ee.wire
-       }), (null === (Pe = Qe.current) || void 0 === Pe ? void 0 : Pe.diedAt) === Ee.current ? Qe.current.wire : null
-     }
-   },
-   41906: (ee, Me, Pe) => {
- ... (29 more removed lines; see GitHub link above)
+     class pr {
+       constructor() {
+         this.members = new Map
+       }
+       apply(rr) {
+         const Lr = {
+           added: [],
+           removed: [],
+           settingChanges: []
+         };
+         for (const pr of rr.vr) {
+           let rr = this.members.get(pr.wr);
+           if (rr || (rr = {
+               name: null,
+               settings: {}
+             }, this.members.set(pr.wr, rr), Lr.added.push(pr.wr)), null !== pr.jr && (rr.name = pr.jr), null !== pr.gr || pr.cr.length > 0) {
+ ... (8 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2517-L2533` → after: `L680-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L680-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L680-L686) · [Before (L2517-L2533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L2517-L2533)

```diff
-       }), [ee, Me])
-     }
-   },
-   41922: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       e: () => fe
-     });
-     var Be = Pe(59);
- 
-     function fe(ee) {
-       const [, Me] = (0, Be.useReducer)((ee => ee + 1), 0);
-       (0, Be.useEffect)((() => {
-         const Pe = ee - performance.now();
-         if (0 === ee || Pe <= 0) return;
-         const Be = window.setTimeout(Me, Pe);
-         return () => {
- ... (1 more removed lines; see GitHub link above)
+         for (const pr of rr.lr) {
+           const rr = this.members.get(pr);
+           var tr;
+           if (rr) this.members.delete(pr), Lr.removed.push({
+             playerId: pr,
+             name: null !== (tr = rr.name) && void 0 !== tr ? tr : void 0
+           })
```

#### 75. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2535-L2547` → after: `L688-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L688-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/293.js#L688-L710) · [Before (L2535-L2547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/293.js#L2535-L2547)

```diff
-       }), [ee])
-     }
-   },
-   41863: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       e: () => Be,
-       g: () => fe
-     });
-     const Be = "mapvote";
- 
-     function fe(ee, Me) {
-       const Pe = ee.reduce(((ee, Me) => ee + Me[5]), 0);
-       return 0 === Pe ? 0 === ee.length ? 0 : Math.round(100 / ee.length) : Math.round(ee[Me][5] / Pe * 100)
+         return Lr
+       }
+       has(rr) {
+         return this.members.has(rr)
+       }
+       ids() {
+         return [...this.members.keys()]
+       }
+       getName(rr) {
+         var Lr, tr;
+         return null !== (Lr = null === (tr = this.members.get(rr)) || void 0 === tr ? void 0 : tr.name) && void 0 !== Lr ? Lr : void 0
+       }
+       getSettings(rr) {
+         var Lr;
+         return null === (Lr = this.members.get(rr)) || void 0 === Lr ? void 0 : Lr.settings
+       }
+ ... (7 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/294.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/294.js` (102 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b)

#### 1. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L4-L6)

```diff
-   42315: (ee, Me, Pe) => {
-     Pe.r(Me), Pe.d(Me, {
-       default: () => rM
+   41681: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       c: () => sr
```

#### 2. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L8-L22` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L8) · [Before (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L8-L22)

```diff
-     const Be = 2.5,
-       fe = 1500,
-       Ee = {
-         jingle: 3,
-         scatter: 2,
-         reindeer: 0,
-         mistletoe: 0
-       };
-     var Ne = Pe(59),
-       Qe = Pe(3547),
-       Fe = Pe(1251),
-       ge = Pe.n(Fe),
-       Ue = Pe(39134),
-       Ke = Pe(1355),
-       ke = Pe(1697);
+     const pr = 1e3;
```

#### 3. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L25-L31` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L11-L12) · [Before (L25-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L25-L31)

```diff
-       (0, Ne.useLayoutEffect)((() => {
-         if (!Me) return;
-         const Pe = document.documentElement.classList;
-         return Pe.add(ee), () => {
-           Pe.remove(ee)
-         }
-       }), [ee, Me])
+       const tr = performance.now() + rr;
+       return 0 !== Lr && Math.abs(tr - Lr) < pr ? Lr : tr
```

#### 4. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L33-L42` → after: `L14-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L14-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L14-L21) · [Before (L33-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L33-L42)

```diff
-     var de = Pe(39165),
-       me = Pe(26);
-     const Oe = "fortsRoundChanged",
-       Re = "fortsSelfChanged",
-       ue = "fortsToastChanged",
-       Ze = "fortsMarkersChanged",
-       Se = "fortsRoundEndChanged",
-       re = "fortsFrozenByChanged",
-       Ie = "fortsItemChanged",
-       De = "fortsBoardChanged";
+   },
+   41675: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       e: () => Kr,
+       i: () => Cr
+     });
+     var pr = tr(33),
+       sr = tr(1627);
```

#### 5. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L44-L103` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L23-L24) · [Before (L44-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L44-L103)

```diff
-       constructor() {
-         this.round = {
-           wire: ["none"],
-           endsAt: 0
-         }, this.self = {
-           reloadEndsAt: 0,
-           reloadMs: 1,
-           frozenEndsAt: 0,
-           frozenMs: 1,
-           thawing: !1,
-           protectedEndsAt: 0,
-           frost: 0,
-           frostMax: 1
-         }, this.toasts = {
-           plate: null,
-           big: null,
- ... (44 more removed lines; see GitHub link above)
+       constructor(rr, Lr) {
+         this.sliceEvent = rr, this.slices = Lr, this.seq = 0
```

#### 6. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L105-L106` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L26-L27) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L105-L106)

```diff
-       receiveMarkers(ee) {
-         this.markers = ee, this.markersAt = performance.now(), me.i.cU(Ze, this.markers, !0)
+       get(rr) {
+         return this.slices[rr]
```

#### 7. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L108-L123` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L29-L30) · [Before (L108-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L108-L123)

```diff
-       receiveRoundEnd(ee) {
-         const Me = "roundEnd" === ee[0] ? performance.now() + ee[6] : 0;
-         this.roundEnd = {
-           wire: ee,
-           key: this.roundEnd.key + 1,
-           nextAt: Me
-         }, me.i.cU(Se, this.roundEnd, !0)
-       }
-       receiveItem(ee) {
-         let [Me, Pe, Be, fe] = ee;
-         this.item = {
-           item: Me,
-           charges: Pe,
-           endsAt: performance.now() + Be,
-           ms: Math.max(1, fe)
-         }, me.i.cU(Ie, this.item, !0)
+       set(rr, Lr) {
+         this.slices[rr] = Lr, pr.l.qN(this.sliceEvent(rr), Lr, !0)
```

#### 8. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L125-L126` → after: `L32-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L32-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L32-L37) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L125-L126)

```diff
-       receiveBoard(ee) {
-         this.board = ee, me.i.cU(De, this.board, !0)
+       entry(rr) {
+         return {
+           seq: ++this.seq,
+           at: performance.now(),
+           wire: rr
+         }
```

#### 9. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L128-L129` → after: `L39-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L39-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L39-L76) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L128-L129)

```diff
-       receiveFrozenBy(ee) {
-         this.frozenBy = ee, me.i.cU(re, this.frozenBy, !0)
+     }
+ 
+     function Cr(rr, Lr) {
+       return (0, sr.c)(rr.sliceEvent(Lr), (() => rr.get(Lr)))
+     }
+   },
+   42115: (rr, Lr, tr) => {
+     tr.r(Lr), tr.d(Lr, {
+       default: () => IL
+     });
+     var pr = tr(72);
+     const sr = "shootingLobby",
+       Kr = {
+         Red: "#fc6464",
+         Blue: "#4f94f1"
+       };
+ ... (22 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L132` → after: `L79-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L79-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L79-L87) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L132)

```diff
-     var ve = Pe(1456);
+     const jr = {
+         Red: `${vr}teamRed`,
+         Blue: `${vr}teamBlue`
+       },
+       gr = {
+         diamonds: `${vr}mutation_diamonds`,
+         explosives: `${vr}mutation_explosives`,
+         gungame: `${vr}mutation_gungame`
+       };
```

#### 11. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L135-L161` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L90) · [Before (L135-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L135-L161)

```diff
-       let {
-         className: Me
-       } = ee;
-       return (0, ve.jsx)("svg", {
-         className: Me,
-         viewBox: "-12 -12 24 24",
-         "aria-hidden": !0,
-         children: (0, ve.jsx)("g", {
-           stroke: "currentColor",
-           strokeWidth: "2.2",
-           strokeLinecap: "round",
-           fill: "none",
-           children: [0, 60, 120].map((ee => (0, ve.jsxs)("g", {
-             transform: `rotate(${ee})`,
-             children: [(0, ve.jsx)("line", {
-               x1: "0",
- ... (11 more removed lines; see GitHub link above)
+       return Object.hasOwn(Kr, rr)
```

#### 12. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L165-L208` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L100) · [Before (L165-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L165-L208)

```diff
-       let {
-         className: Me
-       } = ee;
-       return (0, ve.jsxs)("svg", {
-         className: Me,
-         viewBox: "0 0 24 28",
-         "aria-hidden": !0,
-         children: [(0, ve.jsx)("circle", {
-           cx: "12",
-           cy: "19",
-           r: "7.5",
-           fill: "currentColor"
-         }), (0, ve.jsx)("circle", {
-           cx: "12",
-           cy: "8.5",
-           r: "5",
- ... (28 more removed lines; see GitHub link above)
+       return lr[rr]
```

#### 13. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L213` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L114-L115) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L213)

```diff
-         className: Me
+         store: tr,
+         variation: pr
```

#### 14. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L215-L239` → after: `L117-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L117-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L117-L155) · [Before (L215-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L215-L239)

```diff
-       return (0, ve.jsxs)("svg", {
-         className: Me,
-         viewBox: "0 0 24 24",
-         "aria-hidden": !0,
-         children: [(0, ve.jsx)("rect", {
-           x: "3",
-           y: "9",
-           width: "18",
-           height: "13",
-           fill: "#d7263d"
-         }), (0, ve.jsx)("rect", {
-           x: "2",
-           y: "6",
-           width: "20",
-           height: "4.5",
-           fill: "#e63b50"
- ... (9 more removed lines; see GitHub link above)
+       const {
+         t: sr
+       } = (0, Br.z)(), Kr = (0, ur.i)(tr, "leaderboard"), Cr = (0, ur.i)(tr, "hud"), [, br = "lobby", , kr = "normal", , , Sr = "", , , Rr = null] = null !== (Lr = Cr.wire) && void 0 !== Lr ? Lr : [], Zr = (0, qr.h)("match" === br ? Cr.endsAt : 0), wr = (0, er.h)(), xr = "tdm" == … [truncated]
+       return (0, Hr.jsxs)(ar.i, {
+         titleId: "shootingBoardTitle",
+         title: sr(xr ? `${vr}teamDeathmatch` : `${vr}freeForAll`),
+         className: Nr()({
+           ShootingBoardFfa: !xr
+         }),
+         meta: (0, Hr.jsxs)(Hr.Fragment, {
+           children: [cr && (0, Hr.jsx)("span", {
+             children: sr(cr)
+           }), "match" === br && (0, Hr.jsxs)("span", {
+             children: [(0, Hr.jsx)(yr.d, {
+               name: "stopwatch"
+             }), " ", (0, qr.b)(Zr)]
+ ... (23 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L246` → after: `L162-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L162-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L162-L165) · [Before (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L246)

```diff
-         className: Me
+         title: Lr,
+         team: tr,
+         rows: pr,
+         localId: sr
```

#### 16. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L248-L533` → after: `L167-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L167-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L167-L176) · [Before (L248-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L248-L533)

```diff
-       return (0, ve.jsx)("svg", {
-         className: Me,
-         viewBox: "0 0 24 24",
-         "aria-hidden": !0,
-         children: (0, ve.jsx)("path", {
-           d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
-           fill: "#ffd23f",
-           stroke: "#12202e",
-           strokeWidth: "1.4",
-           strokeLinejoin: "round"
-         })
-       })
-     }
-     const we = {
-       gift: {
-         Icon: ae,
- ... (270 more removed lines; see GitHub link above)
+       const {
+         t: Kr
+       } = (0, Br.z)(), Cr = (0, er.k)(), br = [{
+         key: "name",
+         header: (0, Hr.jsxs)("span", {
+           className: "MatchBoardTeam",
+           children: [(0, Hr.jsxs)("span", {
+             children: [Lr, (null === tr || void 0 === tr ? void 0 : tr.mine) && (0, Hr.jsxs)("span", {
+               className: "MatchBoardYou",
+               children: [" \xb7 ", Kr(`${vr}you`)]
```

#### 17. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L536-L553` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L217) · [Before (L536-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L536-L553)

```diff
-         },
-         fill: "Ice"
-       }
-     };
- 
-     function Je(ee) {
-       let {
-         icon: Me,
-         className: Pe
-       } = ee;
-       if (!Me || !(Me in we)) return null;
-       const {
-         Icon: Be,
-         fill: fe
-       } = we[Me];
-       return (0, ve.jsx)("div", {
- ... (2 more removed lines; see GitHub link above)
+         }
```

#### 18. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L556` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L220) · [Before (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L556)

```diff
-     var Xe = Pe(36302);
+     var nr = tr(41681);
```

#### 19. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L559-L580` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L223) · [Before (L559-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L559-L580)

```diff
-       const [Me, Pe] = (0, Ne.useState)(null);
-       return (0, Ne.useLayoutEffect)((() => {
-         if (!ee) return;
-         const Me = [Xe.g, Xe.k].map((ee => document.querySelector(`.${ee}`))).filter((ee => null !== ee)),
-           Be = () => {
-             const Be = ee.getBoundingClientRect();
-             let fe = null;
-             for (const ee of Me) {
-               const Me = ee.getBoundingClientRect();
-               var Ee;
-               if (Me.width > 0 && Be.left < Me.right + Xe.e && Be.right > Me.left - Xe.e) fe = Math.max(null !== (Ee = fe) && void 0 !== Ee ? Ee : 0, Math.ceil(Me.bottom) + Xe.e / 2)
-             }
-             Pe(fe)
-           };
-         Be();
-         const fe = new ResizeObserver(Be);
- ... (6 more removed lines; see GitHub link above)
+       return `shooting:${rr}`
```

#### 20. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L582-L594` → after: `L225-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L225-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L225-L273) · [Before (L582-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L582-L594)

```diff
-     const Ge = {
-         victory: "snowballFortsHud:victory",
-         defeat: "snowballFortsHud:defeat",
-         draw: "snowballFortsHud:draw"
-       },
-       Ve = {
-         freezer: {
-           title: "snowballFortsHud:topFreezer",
-           count: "snowballFortsHud:freezes"
-         },
-         thawer: {
-           title: "snowballFortsHud:bestFriend",
-           count: "snowballFortsHud:thaws"
+     class Tr extends ur.e {
+       constructor() {
+         super(Dr, {
+           hud: {
+             wire: null,
+             endsAt: 0,
+             spawnProtectionEndsAt: 0
+           },
+           lobby: {
+             wire: ["none"],
+             startsAt: 0
+           },
+           roundEnd: {
+             wire: ["none"],
+             lobbyAt: 0
+           },
+ ... (33 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L596` → after: `L275-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L275-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L275-L301) · [Before (L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L596)

```diff
-       };
+       }
+       receiveHud(rr) {
+         var Lr;
+         const tr = this.get("hud"),
+           pr = (null === (Lr = tr.wire) || void 0 === Lr ? void 0 : Lr[1]) === rr[1];
+         tr.wire && !pr && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
+           wire: rr,
+           endsAt: (0, nr.c)(rr[4], pr ? tr.endsAt : 0),
+           spawnProtectionEndsAt: 0 === rr[13] ? 0 : (0, nr.c)(rr[13], tr.spawnProtectionEndsAt)
+         })
+       }
+       receiveEvent(rr) {
+         switch (rr[0]) {
+           case "kill":
+             this.set("kill", this.entry(rr));
+             break;
+ ... (11 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L600-L601` → after: `L306-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L306-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L306-L308) · [Before (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L600-L601)

```diff
-         toast: Me,
-         team: Pe
+         store: tr,
+         votes: pr,
+         variation: sr
```

#### 23. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L605-L653` → after: `L312-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L312-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L312-L328) · [Before (L605-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L605-L653)

```diff
-       } = (0, Ke.A)(), fe = function(ee) {
-         const [, Me] = (0, Ne.useState)(0);
-         return (0, Ne.useEffect)((() => {
-           const Pe = ee ? ee.until - performance.now() : 0;
-           if (Pe <= 0) return;
-           const Be = window.setTimeout((() => {
-             Me((ee => ee + 1))
-           }), Pe);
-           return () => {
-             window.clearTimeout(Be)
-           }
-         }), [ee]), null !== ee && ee.until > performance.now()
-       }(Me), [Ee, Qe] = (0, Ne.useState)(null), Fe = le(Ee), Ue = Boolean(fe && Me);
-       return ie("FortsStateIntro", Ue), Ue && Me ? (0, ve.jsxs)("div", {
-         ref: Qe,
-         className: ge()("FortsIntro", `Team-${Pe}`),
- ... (33 more removed lines; see GitHub link above)
+       } = (0, Br.z)(), Cr = (0, ur.i)(tr, "lobby");
+       if ("lobby" !== Cr.wire[0]) return null;
+       const br = Cr.wire;
+       return (0, Hr.jsx)(Jr.b, {
+         status: (0, Hr.jsx)(Or, {
+           wire: br,
+           startsAt: Cr.startsAt,
+           variation: sr
+         }),
+         cards: br[9].length > 0 && (0, Hr.jsx)(Pr.d, {
+           maps: br[9],
+           myVoteWeight: null !== (Lr = br[10]) && void 0 !== Lr ? Lr : 1,
+           votes: pr,
+           imageDir: "shooting",
+           mutationLabel: rr => "normal" === rr ? null : Kr(gr[rr])
+         })
+ ... (1 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L655-L656` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L330) · [Before (L655-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L655-L656)

```diff
- 
-     function Le(ee) {
+     const Or = (0, pr.memo)((function(rr) {
```

#### 25. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L658-L659` → after: `L332-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L332-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L332-L334) · [Before (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L658-L659)

```diff
-         icon: Me,
-         text: Pe
+         wire: Lr,
+         startsAt: tr,
+         variation: pr
```

#### 26. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L661-L667` → after: `L336-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L336-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L336-L360) · [Before (L661-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L661-L667)

```diff
-       return (0, ve.jsxs)("div", {
-         className: "FortsStep",
-         children: [(0, ve.jsx)(Je, {
-           icon: Me,
-           className: "FortsStepBadge"
-         }), (0, ve.jsx)("span", {
-           children: Pe
+       const {
+         t: sr
+       } = (0, Br.z)(), [, Kr, , Cr, br, kr, Sr, Rr, Nr] = Lr;
+       return (0, Hr.jsxs)(Wr.j, {
+         waiting: "waiting" === Kr,
+         startsAt: tr,
+         children: ["tdm" === pr && (0, Hr.jsxs)(Hr.Fragment, {
+           children: [(0, Hr.jsx)(Wr.e, {
+             label: sr(jr.Blue),
+             count: Sr,
+             cap: Rr,
+             mine: "Blue" === Nr,
+             style: xr("Blue", "tdm")
+           }), (0, Hr.jsx)(Wr.n, {
+             onPad: "" !== Nr
+           }), (0, Hr.jsx)(Wr.e, {
+ ... (9 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L670` → after: `L363-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L363-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L363-L369) · [Before (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L670)

```diff
-     }
+     }));
+     var Ar = tr(26),
+       dr = tr(1669),
+       Ir = tr(38753),
+       Xr = tr(36100),
+       Mr = tr(2227),
+       hr = tr(41712);
```

#### 28. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L673` → after: `L372-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L372-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L372-L374) · [Before (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L673)

```diff
-         store: Me
+         wire: Lr,
+         endsAt: tr,
+         leaderboard: sr
```

#### 29. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L677-L679` → after: `L378-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L378-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L378-L384) · [Before (L677-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L677-L679)

```diff
-       } = (0, Ke.A)(), Be = (0, ke.i)(Se, Me.roundEnd), fe = Math.max(0, Math.ceil((0, de.e)(Be.nextAt))), Ee = "roundEnd" === Be.wire[0];
-       if (ie("FortsStateRoundOver", Ee), !Ee) return null;
-       const [, Ne, Qe, Fe, Ue, me, , Oe] = Be.wire;
+       } = (0, Br.z)(), {
+         isTouchScreen: Cr
+       } = (0, Ar.q)(["isTouchScreen"]), [br, kr] = (0, pr.useState)(null), [Sr, Rr] = (0, pr.useState)(null), Nr = (0, Xr.o)(Sr, br, Cr);
+       (0, hr.e)(br, Nr);
+       const [, , yr, qr, , ar, er, Zr, vr, wr, xr] = Lr, jr = ar > 0 ? Kr("cubeWarfareHud:firstTo", {
+         target: ar
+       }) : Kr("cubeWarfareHud:timeLeft");
```

#### 30. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L681-L687` → after: `L386-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L386-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L386-L402) · [Before (L681-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L681-L687)

```diff
-         className: ge()("FortsRoundEnd", `Result-${Ne}`, Qe && `Winner-${Qe}`),
-         children: [(0, ve.jsx)("div", {
-           className: "FortsRibbonWrap",
-           children: (0, ve.jsx)("div", {
-             className: "FortsRibbon",
-             children: (0, ve.jsx)("span", {
-               children: Pe(Ge[Ne])
+         ref: kr,
+         className: "CubeWarfareScoreBarContainer",
+         style: null === Nr ? void 0 : {
+           top: Nr
+         },
+         children: [(0, Hr.jsxs)("div", {
+           ref: Rr,
+           className: "CubeWarfareScoreBar",
+           children: ["tdm" === wr[0] && (0, Hr.jsx)(Qr, {
+             myTeam: er,
+             redScore: wr[1],
+             blueScore: wr[2],
+             leaderboard: sr,
+             target: "diamonds" === qr ? ar : 0,
+             clock: (0, Hr.jsx)(Gr, {
+               endsAt: tr,
+ ... (1 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L689-L708` → after: `L404-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L404-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L404-L437) · [Before (L689-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L689-L708)

```diff
-           })
-         }), Qe && (0, ve.jsx)("div", {
-           className: "FortsRoundEndSub",
-           children: Pe("snowballFortsHud:teamWins", {
-             team: Pe(ze[Qe])
-           })
-         }), (0, ve.jsxs)("div", {
-           className: "FortsRoundEndLine",
-           children: [(0, ve.jsx)(ne, {
-             className: "FortsRoundEndCrest Ice"
-           }), (0, ve.jsxs)("div", {
-             className: "FortsRoundEndTrack",
-             children: [(0, ve.jsx)("i", {
-               style: {
-                 width: Fe / Ue * 100 + "%"
-               }
- ... (4 more removed lines; see GitHub link above)
+           }), "ffa" === wr[0] && (0, Hr.jsx)(Vr, {
+             myTeam: er,
+             myScore: vr,
+             myRank: wr[1],
+             playerCount: wr[2],
+             leader: wr[3],
+             second: wr[4],
+             spectating: Zr,
+             target: ar,
+             clock: (0, Hr.jsx)(Gr, {
+               endsAt: tr,
+               label: jr
+             })
+           })]
+         }), null !== xr && (0, Hr.jsxs)("div", {
+           className: "CubeWarfareScoreLine SmallTextBold",
+ ... (18 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L713-L741` → after: `L440-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L440-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L440-L446) · [Before (L713-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L713-L741)

```diff
-         }), me.length > 0 && (0, ve.jsx)("div", {
-           className: "FortsAwards",
-           children: me.map((ee => {
-             let [Me, Be, fe, Ee] = ee;
-             return (0, ve.jsxs)("div", {
-               className: ge()("FortsAward", `Team-${Ee}`),
-               children: [(0, ve.jsx)("div", {
-                 className: "FortsAwardTitle",
-                 children: Pe(Ve[Me].title)
-               }), (0, ve.jsx)("div", {
-                 className: ge()("FortsAwardName", {
-                   Long: Be.length > 14
-                 }),
-                 children: Be
-               }), (0, ve.jsx)("div", {
-                 className: "FortsAwardValue",
- ... (13 more removed lines; see GitHub link above)
+         }), null === xr && "diamonds" === qr && (0, Hr.jsxs)("div", {
+           className: "CubeWarfareScoreLine SmallTextBold",
+           children: [(0, Hr.jsx)("span", {
+             className: "CubeWarfareScoreLineItem",
+             children: (0, Hr.jsx)(Mr.b, {
+               itemName: "Diamond",
+               amount: 0
```

#### 33. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L745` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L459) · [Before (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L745)

```diff
-       }, Be.key)
+       })
```

#### 34. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L750` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L464-L465) · [Before (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L750)

```diff
-         store: Me
+         endsAt: Lr,
+         label: tr
```

#### 35. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L754-L781` → after: `L485-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L485-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L485-L530) · [Before (L754-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L754-L781)

```diff
-       } = (0, Ke.A)(), [Be, fe] = (0, ke.i)(De, Me.board);
-       return Be || 0 !== fe.length ? (0, ve.jsxs)("div", {
-         className: "FortsStarBoard",
-         children: [Be && (0, ve.jsxs)("div", {
-           className: "FortsStarBoardNext",
-           children: [Pe("snowballFortsHud:nextMapLabel"), (0, ve.jsx)("b", {
-             children: Be
-           })]
-         }), fe.length > 0 && (0, ve.jsxs)("div", {
-           className: "FortsStarBoardTitle",
-           children: [(0, ve.jsx)(oe, {
-             className: "FortsStarBoardIcon"
-           }), Pe("snowballFortsHud:starBoard")]
-         }), fe.map(((ee, Me) => {
-           let [Pe, Be] = ee;
-           return (0, ve.jsxs)("div", {
- ... (12 more removed lines; see GitHub link above)
+       } = (0, Br.z)(), tr = Lr => rr.leaderboard.filter((rr => rr[2] === Lr)), pr = {
+         team: "Red",
+         name: Lr(jr.Red),
+         score: rr.redScore,
+         members: tr("Red")
+       }, sr = {
+         team: "Blue",
+         name: Lr(jr.Blue),
+         score: rr.blueScore,
+         members: tr("Blue")
+       }, [Kr, Cr] = "Blue" === rr.myTeam ? [sr, pr] : [pr, sr], br = (tr, pr) => (0, Hr.jsxs)("div", {
+         className: Nr()("CubeWarfareSide", pr, `Team-${tr.team}`, {
+           Mine: tr.team === rr.myTeam
+         }),
+         style: xr(tr.team, "tdm"),
+         children: [tr.team === rr.myTeam && (0, Hr.jsx)("span", {
+ ... (30 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L783` → after: `L532-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L532-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L532-L535) · [Before (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L783)

```diff
-       }) : null
+       });
+       return (0, Hr.jsxs)(Hr.Fragment, {
+         children: [br(Kr, "Left"), rr.clock, br(Cr, "Right")]
+       })
```

#### 37. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L799-L801` → after: `L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L539) · [Before (L799-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L799-L801)

```diff
-       let {
-         store: Me
-       } = ee;
+       var Lr;
```

#### 38. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L804-L822` → after: `L542-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L542-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L542-L559) · [Before (L804-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L804-L822)

```diff
-       } = (0, Ke.A)(), Be = (0, ke.i)(Ie, Me.item), fe = (0, de.e)(Be.endsAt);
-       if (!Be.item || fe <= 0) return null;
-       const Ne = Ee[Be.item];
-       return (0, ve.jsxs)("div", {
-         className: ge()("FortsItemChip", `Item-${Be.item}`),
-         children: [(0, ve.jsx)(Je, {
-           icon: Be.item,
-           className: "FortsItemBadge"
-         }), (0, ve.jsxs)("div", {
-           className: "FortsItemBody",
-           children: [(0, ve.jsxs)("div", {
-             className: "FortsItemName",
-             children: [Pe(Ye[Be.item]), Ne > 0 && (0, ve.jsx)("span", {
-               className: "FortsItemPips",
-               children: Array.from({
-                 length: Ne
- ... (3 more removed lines; see GitHub link above)
+       } = (0, Br.z)(), pr = (0, er.k)(), sr = null !== (Lr = rr.second) && void 0 !== Lr ? Lr : rr.spectating || rr.playerCount > 1 ? rr.leader : null;
+       return (0, Hr.jsxs)(Hr.Fragment, {
+         children: [!rr.spectating && (0, Hr.jsxs)("div", {
+           className: Nr()("CubeWarfareSide", "Left", "Mine", "Ffa"),
+           style: {
+             "--team": (0, Zr.Eb)(rr.myTeam)
+           },
+           children: [(0, Hr.jsx)("span", {
+             className: "CubeWarfareYouTag",
+             children: tr("shootingOverlays:you")
+           }), (0, Hr.jsxs)("div", {
+             className: "CubeWarfareSideText",
+             children: [(0, Hr.jsx)("div", {
+               className: "CubeWarfareSideName",
+               children: (0, Hr.jsx)("span", {
+                 className: "CubeWarfareSideLabel",
+ ... (2 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L824` → after: `L561-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L561-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L561-L564) · [Before (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L824)

```diff
-               }, Me)))
+               })
+             }), (0, Hr.jsx)("div", {
+               className: "CubeWarfareSideScore SmallTextBold",
+               children: rr.myScore
```

#### 40. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L826-L836` → after: `L566-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L566-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L566-L589) · [Before (L826-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L826-L836)

```diff
-           }), (0, ve.jsx)("div", {
-             className: "FortsItemHint",
-             children: Pe(Te[Be.item])
-           }), (0, ve.jsx)("div", {
-             className: "FortsItemTimer",
-             children: (0, ve.jsx)("i", {
-               style: {
-                 animationDuration: `${Be.ms}ms`,
-                 animationDelay: `${Math.round(1e3*fe-Be.ms)}ms`
-               }
-             })
+           }), (0, Hr.jsx)(zr, {
+             score: rr.myScore,
+             target: rr.target
+           })]
+         }), rr.clock, null !== sr && (0, Hr.jsxs)("div", {
+           className: Nr()("CubeWarfareSide", "Right", "Ffa"),
+           children: [(0, Hr.jsxs)("div", {
+             className: "CubeWarfareSideText",
+             children: [(0, Hr.jsxs)("div", {
+               className: "CubeWarfareSideName",
+               children: [(0, Hr.jsx)("span", {
+                 className: "CubeWarfareSideLabel",
+                 children: null !== rr.second ? tr("cubeWarfareHud:second") : tr("cubeWarfareHud:leader")
+               }), (0, Hr.jsx)("span", {
+                 className: "CubeWarfareSideWho",
+                 children: pr(sr[1])
+ ... (8 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L839` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L592) · [Before (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L839)

```diff
-       }, `${Be.item}${Be.endsAt}`)
+       })
```

#### 42. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L872-L874` → after: `L597-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L597-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L597-L598) · [Before (L872-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L872-L874)

```diff
-         store: Me,
-         reticle: Pe,
-         markers: Be
+         score: Lr,
+         target: tr
```

#### 43. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L876-L915` → after: `L600-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L600-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L600-L608) · [Before (L876-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L876-L915)

```diff
-       const fe = (0, ke.i)(Oe, Me.round),
-         Ee = (0, ke.i)(Re, Me.self),
-         Ne = (0, ke.i)(ue, Me.toasts),
-         Qe = (0, ke.i)(Ze, Me.markers),
-         Fe = (0, ke.i)(re, Me.frozenBy),
-         ge = "roundEnd" === (0, ke.i)(Se, Me.roundEnd).wire[0],
-         Ke = "round" === fe.wire[0] ? fe.wire[1] : null;
-       return (0, ve.jsxs)(ve.Fragment, {
-         children: [(0, ve.jsx)(eM, {
-           wire: Qe,
-           markers: Be
-         }), (0, ve.jsx)(te, {
-           self: Ee,
-           frozenByName: Fe[0],
-           markers: Be
-         }), !ge && (0, ve.jsx)(ce, {
- ... (24 more removed lines; see GitHub link above)
+       return (0, Hr.jsx)("div", {
+         className: Nr()("CubeWarfareStrip", {
+           Progress: tr > 0
+         }),
+         children: tr > 0 && (0, Hr.jsx)("i", {
+           style: {
+             transform: `scaleX(${Math.min(1,Lr/tr)})`
+           }
+         })
```

#### 44. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L920-L921` → after: `L614-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L614-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L614-L636) · [Before (L920-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L920-L921)

```diff
-         round: Me,
-         markers: Pe
+         wire: Lr
+       } = rr;
+       const {
+         isTouchScreen: tr
+       } = (0, Ar.q)(["isTouchScreen"]);
+       return tr ? (0, Hr.jsx)("div", {
+         className: "CubeWarfarePerkColumnTouch",
+         children: (0, Hr.jsx)(LL, {
+           wire: Lr,
+           touch: !0
+         })
+       }) : (0, Hr.jsx)(Ur.g, {
+         placement: "bottomLeft",
+         children: (0, Hr.jsx)(LL, {
+           wire: Lr
+         })
+ ... (7 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L925-L938` → after: `L640-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L640-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L640-L643) · [Before (L925-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L925-L938)

```diff
-       } = (0, Ke.A)(), [fe, Ee] = (0, Ne.useState)(null), Qe = le(fe), Fe = "round" === Me.wire[0] ? Me.wire[5] : null;
-       if ((0, Ne.useLayoutEffect)((() => {
-           if (!fe) return;
-           const ee = fe.querySelector(".FortsClock"),
-             Me = () => {
-               Pe.setTopBarBottom((null !== ee && void 0 !== ee ? ee : fe).getBoundingClientRect().bottom), Pe.refreshRootFont()
-             };
-           Me();
-           const Be = new ResizeObserver(Me);
-           return Be.observe(fe), ee && Be.observe(ee), () => {
-             Be.disconnect(), Pe.setTopBarBottom(0)
-           }
-         }), [fe, Qe, Fe, Pe]), "round" !== Me.wire[0]) return null;
-       const [, Ue, ke, ie, , de] = Me.wire, me = ke / ie * 100;
+       } = (0, Br.z)(), sr = Lr[11], Kr = Lr[12], Cr = Kr.findIndex((rr => {
+         let [, Lr] = rr;
+         return sr < Lr
+       }));
```

#### 46. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L940-L944` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L645) · [Before (L940-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L940-L944)

```diff
-         ref: Ee,
-         className: ge()("FortsTopBar", `You-${Ue}`, `Phase-${de}`),
-         style: null === Qe ? void 0 : {
-           top: Qe
-         },
+         className: "CubeWarfarePerkColumn",
```

#### 47. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L946-L948` → after: `L647-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L647-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L647-L741) · [Before (L946-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L946-L948)

```diff
-           className: "FortsCrest Ice",
-           children: [(0, ve.jsx)(ne, {
-             className: "FortsCrestIcon"
+           className: "CubeWarfarePerkPoints SmallTextBold",
+           children: [(0, Hr.jsx)(yr.d, {
+             name: "crosshairs"
+           }), sr]
+         }), Kr.map(((rr, Lr) => {
+           let [br, kr, Sr, Rr, qr] = rr;
+           const Br = sr >= kr,
+             ar = 0 === Lr ? 0 : Kr[Lr - 1][1],
+             er = Br ? 1 : Lr === Cr ? Math.max(0, (sr - ar) / (kr - ar)) : 0;
+           return (0, Hr.jsxs)("div", {
+             className: Nr()("CubeWarfarePerk", {
+               Active: qr,
+               Reached: Br,
+               Next: Lr === Cr
+             }),
+             children: [(0, Hr.jsxs)("div", {
+ ... (79 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L950-L952` → after: `L743-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L743-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L743-L744) · [Before (L950-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L950-L952)

```diff
-             children: Be("snowballFortsHud:ice")
-           }), "Ice" === Ue && (0, ve.jsx)("em", {
-             children: Be("snowballFortsHud:you")
+             className: "CubeWarfareKillName",
+             children: Lr
```

#### 49. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L955-L974` → after: `L747-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L747-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L747-L758) · [Before (L955-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L955-L974)

```diff
-           className: "FortsTrack",
-           children: [(0, ve.jsx)("div", {
-             className: "FortsTrackIce",
-             style: {
-               width: `${me}%`
-             }
-           }), (0, ve.jsx)("div", {
-             className: "FortsTrackLine",
-             style: {
-               left: `${me}%`
-             }
-           }, ke)]
-         }), (0, ve.jsxs)("div", {
-           className: "FortsCrest Snow",
-           children: [(0, ve.jsx)(Ae, {
-             className: "FortsCrestIcon"
- ... (4 more removed lines; see GitHub link above)
+           className: "CubeWarfareKillRewards",
+           children: [sr > 0 && (0, Hr.jsxs)("span", {
+             className: "CubeWarfareReward Gold SmallTextBold",
+             children: [`+${sr}`, (0, Hr.jsx)(yr.d, {
+               name: "coins",
+               className: "CubeWarfareCoin"
+             })]
+           }), tr && (0, Hr.jsxs)("span", {
+             className: "CubeWarfareReward Headshot SmallTextBold",
+             children: [(0, Hr.jsx)(yr.d, {
+               name: "crosshairs"
+             }), Kr("shootingOverlays:headshot")]
```

#### 50. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L980` → after: `L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L762) · [Before (L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L980)

```diff
-     }));
+     }
```

#### 51. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L984` → after: `L766-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L766-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L766-L768) · [Before (L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L984)

```diff
-         round: Me
+         tier: Lr,
+         perk: tr,
+         icon: pr
```

#### 52. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L988-L991` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L772) · [Before (L988-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L988-L991)

```diff
-       } = (0, Ke.A)(), Be = Math.max(0, Math.ceil((0, de.e)(Me.endsAt)));
-       if ("round" !== Me.wire[0]) return null;
-       const fe = Me.wire[5],
-         Ee = "starting" === fe ? Math.ceil(Me.wire[4] / 1e3) : Be;
+       } = (0, Br.z)();
```

#### 53. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L993-L1004` → after: `L774-L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L774-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L774-L791) · [Before (L993-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L993-L1004)

```diff
-         className: ge()("FortsClock", {
-           Urgent: "starting" !== fe && Be <= 10
-         }),
-         children: ["blizzard" === fe && (0, ve.jsx)("span", {
-           className: "FortsClockTag",
-           children: Pe("snowballFortsHud:blizzard")
-         }), "suddenDeath" === fe && (0, ve.jsx)("span", {
-           className: "FortsClockTag",
-           children: Pe("snowballFortsHud:suddenDeath")
-         }), (0, ve.jsxs)("span", {
-           className: "FortsClockTime",
-           children: [Math.floor(Ee / 60), ":", String(Ee % 60).padStart(2, "0")]
+         className: "CubeWarfareTierBanner",
+         children: [(0, Hr.jsx)("div", {
+           className: "CubeWarfareTierIcon",
+           children: (0, Hr.jsx)(yr.d, {
+             name: pr || "crosshairs"
+           })
+         }), (0, Hr.jsxs)("div", {
+           children: [(0, Hr.jsx)("div", {
+             className: "CubeWarfareTierTitle",
+             children: sr("cubeWarfareHud:tierReached", {
+               tier: Lr
+             })
+           }), (0, Hr.jsx)("div", {
+             className: "CubeWarfareTierPerk SmallTextBold",
+             children: tr ? sr("cubeWarfareHud:perkActive", {
+               perk: tr
+ ... (2 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1008` → after: `L795-L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L795-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L795-L822) · [Before (L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1008)

```diff
-     const se = (0, Ne.memo)((function(ee) {
+ 
+     function kL(rr, Lr) {
+       return (0, tL.b)(rr ? rr.at + Lr : 0), rr && performance.now() - rr.at < Lr ? rr : null
+     }
+     var SL = tr(3644);
+ 
+     function RL() {
+       var rr, Lr;
+       const tr = null === (rr = (0, SL.g)("currencyAmounts")) || void 0 === rr || null === (Lr = rr.gold) || void 0 === Lr ? void 0 : Lr.amount,
+         [sr, Kr] = (0, pr.useState)(0),
+         Cr = (0, pr.useRef)(tr);
+       return (0, pr.useEffect)((() => {
+         void 0 !== tr && void 0 !== Cr.current && tr > Cr.current && Kr((rr => rr + 1)), Cr.current = tr
+       }), [tr]), void 0 === tr ? null : (0, Hr.jsx)(Ur.g, {
+         placement: "statBars",
+         children: (0, Hr.jsxs)("div", {
+ ... (12 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1010` → after: `L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L824) · [Before (L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1010)

```diff
-         reticle: Me
+         endsAt: Lr
```

#### 56. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1012-L1038` → after: `L826-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L826-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L826-L836) · [Before (L1012-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1012-L1038)

```diff
-       return (0, ve.jsxs)("div", {
-         className: "FortsReticle",
-         ref: Me.bindElement,
-         children: [(0, ve.jsxs)("svg", {
-           viewBox: "-20 -20 40 40",
-           children: [(0, ve.jsx)("circle", {
-             className: "FortsReticleTrack",
-             r: 15
-           }), (0, ve.jsx)("circle", {
-             className: "FortsReticleFill",
-             r: 15,
-             style: {
-               strokeDasharray: qe
-             }
-           }), (0, ve.jsx)("circle", {
-             className: "FortsReticleDot",
- ... (11 more removed lines; see GitHub link above)
+       return 0 === Lr ? null : (0, Hr.jsx)(qL, {
+         endsAt: Lr
+       }, Lr)
+     }
+ 
+     function yL(rr) {
+       let {
+         endsAt: Lr
+       } = rr;
+       return (0, tL.b)(Lr), Lr <= performance.now() ? null : (0, Hr.jsx)("div", {
+         className: "CubeWarfareProtectionEdge"
```

#### 57. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1040` → after: `L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L838) · [Before (L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1040)

```diff
-     }));
+     }
```

#### 58. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1044` → after: `L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L842) · [Before (L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1044)

```diff
-         self: Me
+         endsAt: Lr
```

#### 59. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1047-L1053` → after: `L845-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L845-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L845-L858) · [Before (L1047-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1047-L1053)

```diff
-         frost: Pe,
-         frostMax: Be,
-         frozenEndsAt: fe
-       } = Me;
-       return Pe <= 0 || 0 !== fe ? null : (0, ve.jsxs)(ve.Fragment, {
-         children: [(0, ve.jsx)("div", {
-           className: "FortsChill",
+         t: tr
+       } = (0, Br.z)(), [sr] = (0, pr.useState)((() => Math.max(0, Lr - performance.now())));
+       return (0, tL.b)(Lr), Lr <= performance.now() ? null : (0, Hr.jsxs)("div", {
+         className: "CubeWarfareProtection",
+         children: [(0, Hr.jsx)(yr.d, {
+           name: "shield-halved",
+           className: "CubeWarfareProtectionIcon"
+         }), (0, Hr.jsxs)("div", {
+           className: "CubeWarfareProtectionText SmallTextBold",
+           children: [tr("cubeWarfareHud:spawnProtected"), (0, Hr.jsx)("small", {
+             children: tr("cubeWarfareHud:spawnProtectedHint")
+           })]
+         }), (0, Hr.jsx)("div", {
+           className: "CubeWarfareProtectionDrain",
```

#### 60. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1055` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L860) · [Before (L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1055)

```diff
-             opacity: Pe / Be
+             "--cubeWarfareDrainMs": `${sr}ms`
```

#### 61. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1074-L1076` → after: `L879-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L879-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L879-L881) · [Before (L1074-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1074-L1076)

```diff
-         self: Me,
-         frozenByName: Pe,
-         markers: Be
+         item: Lr,
+         shotsLeft: tr,
+         clipSize: sr
```

#### 62. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1080-L1095` → after: `L885-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L885-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L885-L919) · [Before (L1080-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1080-L1095)

```diff
-       } = (0, Ke.A)(), Ee = (0, de.e)(Me.frozenEndsAt), Ne = 0 !== Me.frozenEndsAt && Ee > 0, Qe = (0, de.e)(Me.protectedEndsAt) > 0 && 0 !== Me.protectedEndsAt;
-       return ie("FortsStateFrozen", Ne), Ne ? (0, ve.jsxs)("div", {
-         className: ge()("FortsFrozen", {
-           Thawing: Me.thawing
-         }),
-         children: [(0, ve.jsx)("div", {
-           className: "FortsFrost"
-         }), (0, ve.jsxs)("div", {
-           className: "FortsFrozenCard",
-           children: [(0, ve.jsxs)("div", {
-             className: "FortsFrozenTitle",
-             children: [(0, ve.jsx)(ne, {
-               className: "FortsFrozenIcon"
-             }), fe("snowballFortsHud:frozen")]
-           }), Pe && (0, ve.jsxs)("div", {
-             className: "FortsFrozenBy",
+       } = (0, Br.z)(), Cr = function(rr, Lr, tr) {
+         const [sr, Kr] = (0, pr.useState)(null), Cr = (0, pr.useRef)(rr), br = (0, pr.useRef)(0);
+         return (0, dr.d)("middleScreenBarInitiate", (rr => {
+           let {
+             duration: tr
+           } = rr;
+           tr >= 400 && Cr.current < Lr && Kr({
+             key: ++br.current,
+             ms: tr
+           })
+         })), (0, dr.d)("middleScreenBarRemove", (() => {
+           Kr(null)
+         })), (0, pr.useEffect)((() => {
+           const Lr = rr > Cr.current;
+           Cr.current = rr, Lr && Kr(null)
+         }), [rr]), (0, pr.useEffect)((() => {
+ ... (19 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1097-L1115` → after: `L921-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L921-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L921-L925) · [Before (L1097-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1097-L1115)

```diff
-               className: "FortsFrozenArrow",
-               ref: Be.bindArrow,
-               children: "\u25b2"
-             }), fe("snowballFortsHud:frozenBy", {
-               name: Pe
-             })]
-           }), (0, ve.jsxs)("div", {
-             className: "FortsFrozenMeterRow",
-             children: [(0, ve.jsx)("div", {
-               className: "FortsFrozenMeter",
-               children: (0, ve.jsx)("i", {
-                 style: {
-                   animationDuration: `${Me.frozenMs}ms`,
-                   animationDelay: `${Math.round(1e3*Ee-Me.frozenMs)}ms`
-                 }
-               }, Me.frozenEndsAt)
- ... (3 more removed lines; see GitHub link above)
+               className: "CubeWarfareAmmoMag SmallTextBold",
+               children: tr
+             }), (0, Hr.jsx)("span", {
+               className: "CubeWarfareAmmoClip SmallTextBold",
+               children: `/ ${sr}`
```

#### 64. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1117-L1119` → after: `L927-L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L927-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L927-L945) · [Before (L1117-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1117-L1119)

```diff
-           }), (0, ve.jsx)("div", {
-             className: "FortsFrozenHint",
-             children: Me.thawing ? fe("snowballFortsHud:thawing") : fe("snowballFortsHud:friendCanThawFaster")
+           }), null !== Cr && (0, Hr.jsxs)("span", {
+             className: "CubeWarfareAmmoReloading SmallTextBold",
+             children: [Kr("cubeWarfareHud:reloading"), (0, Hr.jsx)("i", {
+               className: "CubeWarfareAmmoReloadBar",
+               style: {
+                 "--cubeWarfareReloadMs": `${Cr.ms}ms`
+               }
+             }, Cr.key)]
+           }), (0, Hr.jsx)("span", {
+             className: "CubeWarfareAmmoGun",
+             children: (0, Hr.jsx)(Mr.b, {
+               itemName: Lr.name,
+               amount: 0,
+               gunTransform: "none"
+             })
+           }), br && null === Cr && (0, Hr.jsx)(aL.d, {
+ ... (3 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1224-L1225` → after: `L948-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L948-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L948-L949) · [Before (L1224-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1224-L1225)

```diff
-       })),
-       MM = 180;
+       })
+     }
```

#### 66. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1229-L1230` → after: `L953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L953) · [Before (L1229-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1229-L1230)

```diff
-         toast: Me,
-         className: Pe
+         store: Lr
```

#### 67. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1232-L1233` → after: `L955-L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L955-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L955-L958) · [Before (L1232-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1232-L1233)

```diff
-       const Be = function(ee) {
-         const [, Me] = (0, Ne.useState)(0);
+       const tr = (0, ur.i)(Lr, "hud"),
+         sr = (0, ur.i)(Lr, "leaderboard"),
+         Kr = (0, er.j)();
+       ! function(rr) {
```

#### 68. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1235-L1238` → after: `L960-L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L960-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L960-L975) · [Before (L1235-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1235-L1238)

```diff
-           if (!ee) return;
-           const Pe = [ee.until, ee.until + MM].map((ee => window.setTimeout((() => {
-             Me((ee => ee + 1))
-           }), Math.max(0, ee - performance.now()))));
+           const Lr = (0, Ir.q)({
+               headshot: (Lr, tr) => {
+                 var pr;
+                 const sr = performance.now(),
+                   Kr = rr.get("killfeed").findLast((rr => {
+                     let {
+                       at: pr,
+                       wire: Kr
+                     } = rr;
+                     return Kr[0] === Lr && Kr[1] === tr && sr - pr < 3e3
+                   }));
+                 return null !== (pr = null === Kr || void 0 === Kr ? void 0 : Kr.wire[3]) && void 0 !== pr && pr
+               },
+               streakLabel: rr => `\xd7${rr}`
+             }),
+             tr = (0, Ir.n)(eL);
```

#### 69. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1240` → after: `L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L977) · [Before (L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1240)

```diff
-             for (const ee of Pe) window.clearTimeout(ee)
+             Lr(), tr()
```

#### 70. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1242-L1245` → after: `L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L979) · [Before (L1242-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1242-L1245)

```diff
-         }), [ee]);
-         const Pe = performance.now();
-         if (!ee || Pe >= ee.until + MM) return "hidden";
-         return Pe >= ee.until ? "leaving" : "shown"
+         }), [rr])
```

#### 71. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1247-L1252` → after: `L981-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L981-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L981-L985) · [Before (L1247-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1247-L1252)

```diff
-       if ("hidden" === Be || !Me) return null;
-       const [, fe, Ee, Qe, , Fe] = Me.wire, Ue = (0, ve.jsxs)("div", {
-         className: ge()(Pe, `Tone-${Qe}`, {
-           Leaving: "leaving" === Be,
-           HasIcon: !!Fe
-         }),
+       const Cr = tr.wire;
+       if (!Cr || "match" !== Cr[1] || Kr) return null;
+       const br = !Cr[7];
+       return (0, Hr.jsxs)("div", {
+         className: "CubeWarfareHud",
```

#### 72. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1254-L1264` → after: `L987-L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L987-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L987-L998) · [Before (L1254-L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1254-L1264)

```diff
-           icon: Fe,
-           className: `${Pe}Badge`
-         }), (0, ve.jsxs)("div", {
-           className: `${Pe}Text`,
-           children: [(0, ve.jsx)("div", {
-             className: `${Pe}Title`,
-             children: fe
-           }), Ee && (0, ve.jsx)("div", {
-             className: `${Pe}Detail`,
-             children: Ee
-           })]
+           wire: Cr,
+           endsAt: tr.endsAt,
+           leaderboard: sr
+         }), br && (0, Hr.jsxs)(Hr.Fragment, {
+           children: [(0, Hr.jsx)(rL, {
+             wire: Cr
+           }), (0, Hr.jsx)(wL, {
+             store: Lr,
+             protectionEndsAt: tr.spawnProtectionEndsAt
+           }), (0, Hr.jsx)(RL, {}), (0, Hr.jsx)(yL, {
+             endsAt: tr.spawnProtectionEndsAt
+           })]
```

#### 73. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1266-L1272` → after: `L1000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L1000) · [Before (L1266-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1266-L1272)

```diff
-       }, Me.key);
-       return "FortsPlate" === Pe ? (0, ve.jsx)("div", {
-         className: ge()("FortsPlateWrap", {
-           Leaving: "leaving" === Be
-         }),
-         children: Ue
-       }, Me.key) : Ue
+       })
```

#### 74. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1274-L1324` → after: `L1002-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1002-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L1002-L1128) · [Before (L1274-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1274-L1324)

```diff
-     var BM = Pe(41046),
-       fM = Pe(41108);
-     const EM = {
-       frozenFriend: 0,
-       crate: 1,
-       present: 2,
-       streak: 3
-     };
-     class NM {
-       constructor(ee, Me, Pe) {
-         this.api = ee, this.localPlayerId = Me, this.store = Pe, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1 … [truncated]
-           width: window.innerWidth,
-           height: window.innerHeight
-         }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = QM(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = ee => {
-           this.bar = ee ? {
-             root: ee,
- ... (35 more removed lines; see GitHub link above)
+ 
+     function wL(rr) {
+       let {
+         store: Lr,
+         protectionEndsAt: tr
+       } = rr;
+       const {
+         isTouchScreen: pr
+       } = (0, Ar.q)(["isTouchScreen"]), sr = (0, dr.g)("aimingOverlay", "none"), Kr = (0, Hr.jsx)(NL, {
+         endsAt: tr
+       }), Cr = (0, Hr.jsx)(KL, {
+         store: Lr
+       }), br = (0, Hr.jsx)(sL, {
+         store: Lr
+       });
+       if (!pr) return (0, Hr.jsxs)(BL.d, {
+ ... (111 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1326-L1327` → after: `L1130-L1281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1130-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L1130-L1281) · [Before (L1326-L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1326-L1327)

```diff
-       refreshRootFont() {
-         this.rootFontPx = QM()
+     }
+     var HL = tr(2282);
+     const EL = [1, 0, 2],
+       YL = [`${vr}place1`, `${vr}place2`, `${vr}place3`],
+       FL = [`${vr}place1Short`, `${vr}place2Short`, `${vr}place3Short`],
+       iL = {
+         streak: `${vr}reasonTimeUp_streak`,
+         diamonds: `${vr}reasonTimeUp_diamonds`,
+         kills: `${vr}reasonTimeUp_kills`
+       },
+       nL = {
+         streak: null,
+         diamonds: `${vr}reasonTarget_diamonds`,
+         kills: `${vr}reasonTarget_kills`
+       };
+ 
+ ... (136 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1329-L1334` → after: `L1283-L1379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1283-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L1283-L1379) · [Before (L1329-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1329-L1334)

```diff
-       frame(ee) {
-         const Me = (50 - ee.screenBandPct.y) / 100 * this.viewport.height,
-           Pe = {
-             x: 30,
-             top: Math.max(30, this.topBarBottom + 22),
-             bottom: 22 + Me
+     }
+ 
+     function PL(rr) {
+       let {
+         entry: Lr,
+         place: tr,
+         mvp: pr,
+         tdm: sr
+       } = rr;
+       const {
+         t: Kr
+       } = (0, Br.z)(), Cr = (0, er.k)(), [br, kr, Sr, Rr, qr] = Lr, ar = (0, er.h)();
+       return (0, Hr.jsxs)("div", {
+         className: Nr()("ShootingPodiumCard", `Place${tr+1}`, {
+           Mvp: pr,
+           Mine: br === ar,
+ ... (81 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1336-L1372` → after: `L1381-L1394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1381-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L1381-L1394) · [Before (L1336-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1336-L1372)

```diff
-           fe = this.api.checkValid(this.localPlayerId) ? this.api.pI(this.localPlayerId) : null,
-           Ee = performance.now(),
-           Ne = this.store.self.frozenEndsAt > Ee;
-         this.root && Ne !== this.shownSelfFrozen && (this.shownSelfFrozen = Ne, this.root.classList.toggle("SelfFrozen", Ne)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((ee => {
-           let [Me] = ee;
-           return "frozenFriend" === Me
-         })).length));
-         let Qe = -1;
-         this.edgePlaced.length = 0, this.screenPlaced.length = 0;
-         const Fe = (this.touch ? 3 : 2.5) * this.rootFontPx,
-           ge = this.store.markers.map(((ee, Me) => Me)).sort(((ee, Me) => {
-             var Pe, Be;
-             return (null !== (Pe = EM[this.store.markers[ee][0]]) && void 0 !== Pe ? Pe : 9) - (null !== (Be = EM[this.store.markers[Me][0]]) && void 0 !== Be ? Be : 9)
-           }));
-         for (const Ue of ge) {
-           const [Me, ge, Ke, ke, ie, de] = this.store.markers[Ue], me = this.markers.get(Ue);
- ... (21 more removed lines; see GitHub link above)
+           onClose: () => {
+             var rr, Lr, tr;
+             document.body.classList.remove(AL, dL), null === (rr = qr) || void 0 === rr || rr(), qr = null, null === (Lr = Br) || void 0 === Lr || Lr.dispose(), Br = null, null === (tr = ar) || void 0 === tr || tr.dispose(), ar = null
+           },
+           onAfterRender: (rr, Lr) => {
+             var tr;
+             null === (tr = Br) || void 0 === tr || tr.frame(Lr.cameraHeading)
+           },
+           onReceivedMessageFromServer: (rr, Lr) => {
+             if (Nr.WN(rr, Lr), rr === sr) {
+               var tr;
+               const rr = Nr.get("lobby").wire;
+               null === (tr = ar) || void 0 === tr || tr.onCards("lobby" === rr[0] ? rr[9] : [])
+             }
```

#### 78. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1415-L1426` → after: `L1398-L1425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1398-L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L1398-L1425) · [Before (L1415-L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1415-L1426)

```diff
-       spreadOnEdge(ee) {
-         const {
-           width: Me,
-           height: Pe
-         } = this.viewport, Be = Math.abs(ee.x - 50) / 100 >= Math.abs(ee.y - 50) / 100 - .001 && (ee.x < 10 || ee.x > 90);
-         for (let fe = 0; fe < 6; fe++) {
-           if (!this.edgePlaced.some((Be => Math.hypot((Be.x - ee.x) / 100 * Me, (Be.y - ee.y) / 100 * Pe) < 48))) break;
-           Be ? ee.y = Math.min(90, ee.y + 48 / Pe * 100) : ee.x = Math.min(90, ee.x + 48 / Me * 100)
-         }
-         this.edgePlaced.push({
-           x: ee.x,
-           y: ee.y
+   },
+   41719: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       d: () => br
+     });
+     var pr = tr(1218),
+       sr = tr.n(pr),
+       Kr = tr(38839),
+       Cr = tr(1423);
+ 
+     function br(rr) {
+       let {
+         place: Lr,
+         hidden: tr = !1,
+         children: pr
+       } = rr;
+ ... (12 more added lines; see GitHub link above)
```

#### 79. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1428-L1468` → after: `L1427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L1427) · [Before (L1428-L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1428-L1468)

```diff
-       }
-       showBar(ee) {
-         var Me;
-         if (!this.bar) return;
-         const Pe = Math.round(ee);
-         if (Pe === this.barShownPct) return;
-         const Be = Pe >= 0;
-         if (Be !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", Be), this.barShownPct = Pe, Pe < 0) return;
-         null === (Me = this.bar.fill) || void 0 === Me || Me.style.setProperty("transform", `scaleX(${Pe/100})`);
-         const fe = FM(ee);
-         this.bar.seconds && fe !== this.barSeconds && (this.barSeconds = fe, this.bar.seconds.textContent = fe)
-       }
-       keepThawFor(ee) {
-         ee !== this.shownCount && (this.shownCount = ee, this.thaw.clear())
-       }
-       drawRing(ee, Me, Pe, fe, Ee, Ne) {
- ... (25 more removed lines; see GitHub link above)
+       })
```

#### 80. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1470-L1472` → after: `L1429-L1461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1429-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L1429-L1461) · [Before (L1470-L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1470-L1472)

```diff
-     const QM = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
-       FM = ee => `${Math.max(0,(100-ee)/100*1.5).toFixed(1)}s`,
-       gM = "FortsHudActive";
+   },
+   41940: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       b: () => Kr
+     });
+     var pr = tr(72),
+       sr = tr(1423);
+     const Kr = (0, pr.memo)((function(rr) {
+       let {
+         controller: Lr
+       } = rr;
+       return (0, sr.jsxs)("div", {
+         className: "DamageFeedback",
+         ref: Lr.bindElement,
+         children: [(0, sr.jsx)("div", {
+           className: "DamageFeedbackLow",
+ ... (17 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1474-L1500` → after: `L1463-L1486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1463-L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L1463-L1486) · [Before (L1474-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1474-L1500)

```diff
-       constructor(ee, Me, Pe) {
-         this.api = ee, this.localPlayerId = Me, this.store = Pe, this.element = null, this.frostElement = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.timers = new Map, this.bindElement = ee => {
-           this.element = ee, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null
-         }, this.bindFrost = ee => {
-           this.frostElement = ee
-         }, document.body.classList.add(gM)
-       }
-       frame() {
-         const ee = this.element;
-         if (!ee) return;
-         const Me = performance.now(),
-           {
-             reloadEndsAt: Pe,
-             reloadMs: Be,
-             frozenEndsAt: fe
-           } = this.store.self,
- ... (11 more removed lines; see GitHub link above)
+       constructor(rr, Lr) {
+         let {
+           arcs: tr = !0,
+           edgeGlow: sr = !0,
+           lowHealthShade: Kr = !0,
+           enabled: Cr = !0
+         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         this.api = rr, this.localPlayerId = Lr, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
+           frac: 0,
+           at: -1 / 0
+         }, this.maxHealth = null, this.Xs = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = rr => {
+           var Lr, tr;
+           this.clearHits(), this.root = rr, this.lowLayer = null !== (Lr = null === rr || void 0 === rr ? void 0 : rr.querySelector(".DamageFeedbackLow")) && void 0 !== Lr ? Lr : null, this.arcLayer = null !== (tr = null === rr || void 0 === rr ? void 0 : rr.querySelector(".Damag … [truncated]
+         }, this.parts = {
+           arcs: tr,
+           edgeGlow: sr,
+ ... (8 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1502-L1509` → after: `L1488-L1489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1488-L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L1488-L1489) · [Before (L1502-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1502-L1509)

```diff
-       showTargetFrost(ee, Me) {
-         const Pe = this.frostElement;
-         Pe && (Pe.replaceChildren(...Array.from({
-           length: Me
-         }, ((Me, Pe) => {
-           const Be = document.createElement("span");
-           return Be.className = Pe < ee ? "Filled" : "", Be
-         }))), Pe.classList.toggle("Full", ee >= Me), this.flash("ShowFrost", 1200))
+       UH(rr) {
+         rr !== this.enabled && (this.enabled = rr, this.showCustomDamage(), rr || this.clearHits(), this.showRoot())
```

#### 83. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1511-L1516` → after: `L1491-L1493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1491-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L1491-L1493) · [Before (L1511-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1511-L1516)

```diff
-       tapped() {
-         const {
-           reloadEndsAt: ee,
-           frozenEndsAt: Me
-         } = this.store.self, Pe = performance.now();
-         ee <= Pe || Me > Pe || "round" !== this.store.round.wire[0] || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
+       frame(rr) {
+         this.syncHealth(), this.cameraHeading = rr;
+         for (const Lr of this.arcs) this.drawArcAngle(Lr)
```

#### 84. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1519-L1520` → after: `L1496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L1496) · [Before (L1519-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1519-L1520)

```diff
-         for (const ee of this.timers.values()) window.clearTimeout(ee);
-         document.body.classList.remove(gM), this.element = null
+         pr.l.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(sr)
```

#### 85. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1522-L1526` → after: `L1498-L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1498-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L1498-L1499) · [Before (L1522-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1522-L1526)

```diff
-       flash(ee, Me) {
-         const Pe = this.element;
-         Pe && (Pe.classList.remove(ee), Pe.offsetWidth, Pe.classList.add(ee), window.clearTimeout(this.timers.get(ee)), this.timers.set(ee, window.setTimeout((() => {
-           Pe.classList.remove(ee)
-         }), Me)))
+       showCustomDamage() {
+         document.body.classList.toggle(sr, this.enabled && this.parts.arcs)
```

#### 86. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1528-L1545` → after: `L1501-L1502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1501-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L1501-L1502) · [Before (L1528-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1528-L1545)

```diff
-     }
-     var KM = Pe(3133),
-       kM = Pe(105);
-     const iM = [22, 7, 22],
-       dM = [6, 8],
-       mM = .35,
-       OM = 1 / .6,
-       RM = {
-         light: 30,
-         heavy: 120
-       },
-       uM = {
-         light: 12,
-         heavy: 50
-       };
-     class ZM {
- ... (2 more removed lines; see GitHub link above)
+       showRoot() {
+         this.root && (this.root.style.display = this.enabled ? "" : "none")
```

#### 87. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1547-L1559` → after: `L1504-L1522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1504-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L1504-L1522) · [Before (L1547-L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1547-L1559)

```diff
-       onAfterRender(ee, Me) {
-         var Pe;
-         const Be = performance.now(),
-           fe = 0 === this.lastMs ? 0 : Math.min(Be - this.lastMs, 250) / 1e3;
-         this.lastMs = Be;
-         const Ee = this.perS();
-         if (Ee <= 0 || !ee.particlesEnabled()) return void(this.budget = 0);
-         this.budget = Math.min(this.budget + Ee * fe, Ee / 4);
-         const Ne = Math.floor(this.budget);
-         if (Ne < 1) return;
-         this.budget -= Ne, this.at[0] = Me[0], this.at[1] = Me[1] + 10, this.at[2] = Me[2];
-         const Qe = null !== (Pe = this.system) && void 0 !== Pe ? Pe : this.create(ee);
-         Qe.moveTo(this.at, iM), Qe.emit(Ne)
+       syncHealth() {
+         const rr = this.api.getClientOption(this.localPlayerId, "_health"),
+           Lr = this.api.getClientOption(this.localPlayerId, "_shield"),
+           tr = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
+         if (Object.is(rr, this.readHealth) && Object.is(Lr, this.readShield) && Object.is(tr, this.readMaxHealth)) return;
+         if (this.readHealth = rr, this.readShield = Lr, this.readMaxHealth = tr, null === rr || void 0 === rr || !tr) return this.lastHealthPool = null, this.maxHealth = null, this.Xs = 1, this.dead = !1, void this.drawLow();
+         const pr = rr + (null !== Lr && void 0 !== Lr ? Lr : 0);
+         if (null !== this.lastHealthPool && pr < this.lastHealthPool) {
+           const rr = performance.now(),
+             Lr = (this.lastHealthPool - pr) / tr;
+           this.lastDrop = rr - this.lastDrop.at < 300 ? {
+             frac: this.lastDrop.frac + Lr,
+             at: this.lastDrop.at
+           } : {
+             frac: Lr,
+             at: rr
+ ... (3 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1561-L1563` → after: `L1524-L1527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1524-L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L1524-L1527) · [Before (L1561-L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1561-L1563)

```diff
-       dispose() {
-         var ee;
-         null === (ee = this.system) || void 0 === ee || ee.dispose(), this.system = null
+       onHurt(rr, Lr) {
+         if (this.syncHealth(), this.dead || !this.enabled) return;
+         const tr = Math.min(1, this.takeDamageFrac(Lr) / .3);
+         null !== rr && this.parts.arcs && this.showArc(rr, tr), this.parts.edgeGlow && this.flashEdge(null === rr ? null : rr - this.cameraHeading, .4 + .6 * tr)
```

#### 89. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1565-L1567` → after: `L1529-L1538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1529-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L1529-L1538) · [Before (L1565-L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1565-L1567)

```diff
-       perS() {
-         const ee = this.store.round.wire;
-         return "round" !== ee[0] ? 0 : "blizzard" === ee[5] || "suddenDeath" === ee[5] ? this.tier.heavy : this.tier.light
+       takeDamageFrac(rr) {
+         if (void 0 !== rr && this.maxHealth) return rr / this.maxHealth;
+         if (performance.now() - this.lastDrop.at >= 300) return .12;
+         const {
+           frac: Lr
+         } = this.lastDrop;
+         return this.lastDrop = {
+           frac: 0,
+           at: -1 / 0
+         }, Lr
```

#### 90. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1569-L1596` → after: `L1540-L1565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1540-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L1540-L1565) · [Before (L1569-L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1569-L1596)

```diff
-       create(ee) {
-         return this.system = ee.createParticles({
-           texture: "square_particle",
-           TK: Math.ceil(this.tier.heavy * dM[1]),
-           minLifeTime: dM[0] / OM,
-           maxLifeTime: dM[1] / OM,
-           minEmitPower: 2 * OM,
-           maxEmitPower: 2 * OM * 1.3,
-           minSize: .07,
-           maxSize: .15,
-           emitRate: 0,
-           gravity: [0, 0, 0],
-           dir1: [-.35, -1, -.35],
-           dir2: [mM, -1, mM],
-           colorGradients: [{
-             timeFraction: 0,
- ... (12 more removed lines; see GitHub link above)
+       drawLow() {
+         if (!this.lowLayer || !this.parts.lowHealthShade) return;
+         const rr = Sr((Kr - this.Xs) / .25),
+           Lr = Sr((Cr - this.Xs) / .15000000000000002),
+           tr = this.Xs < Kr;
+         this.lowLayer.classList.toggle("Active", tr), this.lowLayer.classList.toggle("Critical", this.Xs < Cr), this.lowLayer.style.opacity = String(tr ? .55 + .3 * rr + .15 * Lr : 0)
+       }
+       showArc(rr, Lr) {
+         var tr, pr;
+         if (!this.arcLayer) return;
+         let sr = this.arcs.find((Lr => kr(Lr.direction, rr) < .6));
+         if (!sr) {
+           const Lr = document.createElement("div");
+           Lr.className = "DamageFeedbackArc", Lr.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(Lr), sr = {
+             element: Lr,
+             direction: rr,
+ ... (10 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1598-L1600` → after: `L1567-L1593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1567-L1593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L1567-L1593) · [Before (L1598-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1598-L1600)

```diff
-           pos: this.at,
-           half: iM
-         }), this.system
+           opacity: 1
+         }], 144);
+         sr.fade = Cr, sr.pop = sr.element.animate([{
+           scale: 1.1 + (1.16 - 1.1) * Lr
+         }, {
+           scale: 1
+         }], {
+           duration: 160,
+           easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
+         });
+         const br = sr;
+         Cr.onfinish = () => {
+           if (br.fade !== Cr) return;
+           const rr = br.element.animate([{
+             opacity: 1
+           }, {
+ ... (11 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1602-L1605` → after: `L1595-L1597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1595-L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L1595-L1597) · [Before (L1602-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1602-L1605)

```diff
-     }
-     class SM {
-       constructor(ee) {
-         this.api = ee, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
+       drawArcAngle(rr) {
+         const Lr = rr.direction - this.cameraHeading;
+         (null === rr.drawnAngle || Math.abs(Lr - rr.drawnAngle) > .005) && (rr.drawnAngle = Lr, rr.element.style.rotate = `${Lr}rad`)
```

#### 93. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1607-L1612` → after: `L1599-L1613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1599-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L1599-L1613) · [Before (L1607-L1612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1607-L1612)

```diff
-       add(ee, Me, Pe) {
-         const Be = document.createElement("div");
-         Be.className = Pe ? "FortsSplat Froze" : "FortsSplat", Be.hidden = !0;
-         for (let fe = 0; fe < 8; fe++) {
-           const ee = document.createElement("i");
-           ee.style.rotate = 45 * fe + "deg", Be.append(ee)
+       flashEdge(rr, Lr) {
+         var tr, pr, sr;
+         if (!this.root) return;
+         let Kr = this.flashes.find((Lr => null === Lr.angle || null === rr ? Lr.angle === rr : kr(Lr.angle, rr) < .5));
+         if (!Kr) {
+           const Lr = document.createElement("div");
+           Lr.className = "DamageFeedbackFlash";
+           const tr = Lr.appendChild(document.createElement("div"));
+           tr.className = "DamageFeedbackFlashGlow", this.root.insertBefore(Lr, this.arcLayer), Kr = {
+             element: Lr,
+             glow: tr,
+             angle: rr,
+             level: 0,
+             animation: null
+           }, this.flashes.push(Kr)
```

#### 94. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1614-L1616` → after: `L1615-L1675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1615-L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L1615-L1675) · [Before (L1614-L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1614-L1616)

```diff
-         if (Pe) {
-           const ee = document.createElement("b");
-           ee.textContent = "FROZEN!", Be.append(ee)
+         const Cr = null === (tr = Kr.animation) || void 0 === tr || null === (pr = tr.effect) || void 0 === pr ? void 0 : pr.getComputedTiming().progress,
+           br = null === Cr || void 0 === Cr ? 0 : Kr.level * (1 - Cr);
+         Kr.level = Math.min(1, Math.max(Lr, br + .6 * Lr)), Kr.angle = rr;
+         const {
+           x: Sr,
+           y: Nr,
+           rx: yr,
+           ry: qr
+         } = function(rr, Lr) {
+           const tr = window.innerWidth,
+             pr = window.innerHeight;
+           if (null === rr) return {
+             x: tr / 2,
+             y: pr / 2,
+             rx: 0,
+             ry: 0
+ ... (45 more added lines; see GitHub link above)
```

#### 95. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1625-L1628` → after: `L1678-L1684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1678-L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L1678-L1684) · [Before (L1625-L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1625-L1628)

```diff
-       frame(ee) {
-         if (0 === this.splats.length) return;
-         const Me = performance.now();
-         this.splats = this.splats.filter((Pe => {
+       clearHits() {
+         for (const pr of this.arcs) {
+           var rr, Lr;
+           null === (rr = pr.fade) || void 0 === rr || rr.cancel(), pr.fade = null, null === (Lr = pr.pop) || void 0 === Lr || Lr.cancel(), pr.element.remove()
+         }
+         this.arcs.length = 0;
+         for (const pr of this.flashes) {
```

#### 96. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1630-L1638` → after: `L1686-L1688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1686-L1688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L1686-L1688) · [Before (L1630-L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1630-L1638)

```diff
-           if (Me >= Pe.until) return Pe.element.remove(), !1;
-           const fe = null !== (Be = this.api.getPositionView(Pe.victimId)) && void 0 !== Be ? Be : Pe.feet;
-           this.target[0] = fe[0], this.target[1] = fe[1] + 1.1, this.target[2] = fe[2];
-           const Ee = ee.projectWorldPosToViewport(this.target);
-           return (0, BM.g)(Pe.element, !Ee), Ee && (0, BM.c)(Pe.element, Ee.x, Ee.y), !0
-         }))
-       }
-       dispose() {
-         this.root.remove(), this.splats = []
+           null === (tr = pr.animation) || void 0 === tr || tr.cancel(), pr.element.remove()
+         }
+         this.flashes.length = 0
```

#### 97. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1641` → after: `L1691-L1713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1691-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L1691-L1713) · [Before (L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1641)

```diff
-     const rM = function(ee, Me, Pe, Be) {
+ 
+     function kr(rr, Lr) {
+       return Math.abs(Math.atan2(Math.sin(rr - Lr), Math.cos(rr - Lr)))
+     }
+ 
+     function Sr(rr) {
+       return Math.max(0, Math.min(1, rr))
+     }
+ 
+     function Rr(rr, Lr) {
+       const tr = rr.indexOf(Lr); - 1 !== tr && rr.splice(tr, 1)
+     }
+   },
+   41688: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       b: () => br
+ ... (7 more added lines; see GitHub link above)
```

#### 98. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1643` → after: `L1715-L1716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1715-L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L1715-L1716) · [Before (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1643)

```diff
-         localPlayerId: fe
+         status: Lr,
+         cards: tr
```

#### 99. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1645-L1670` → after: `L1718-L1755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1718-L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L1718-L1755) · [Before (L1645-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1645-L1670)

```diff
-       const Ee = new be;
-       let Fe = null,
-         ge = null,
-         Ue = null;
-       const Ke = new ZM(Ee);
-       let ke = null,
-         ie = null;
-       return {
-         onCreate: ee => {
-           ke = ee, Fe = new UM(ee, fe, Ee), ge = new NM(ee, fe, Ee), Ue = new SM(ee), ie = (0, Qe.S)((0, Ne.createElement)(pe, {
-             store: Ee,
-             reticle: Fe,
-             markers: ge
-           }))
-         },
-         onClose: () => {
- ... (10 more removed lines; see GitHub link above)
+       const br = (0, sr.i)("localPlayerAlive");
+       return (0, Kr.j)() ? null : (0, Cr.jsxs)(Cr.Fragment, {
+         children: [Lr, br && tr && (0, Cr.jsx)(pr.g, {
+           children: tr
+         })]
+       })
+     }
+   },
+   41696: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       e: () => ar,
+       i: () => Zr,
+       j: () => qr,
+       n: () => er
+     });
+     var pr = tr(72),
+ ... (22 more added lines; see GitHub link above)
```

#### 100. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1672-L1687` → after: `L1757-L2087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1757-L2087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L1757-L2087) · [Before (L1672-L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1672-L1687)

```diff
-         onReceivedMessageFromServer: (ee, Me) => {
-           switch (ee) {
-             case "fortsRound":
-               Ee.receiveRound(Me);
-               break;
-             case "fortsSelf":
-               Ee.receiveSelf(Me);
-               break;
-             case "fortsToast":
-               Ee.receiveToast(Me);
-               break;
-             case "fortsHit": {
-               var Pe, Be;
-               const ee = Me;
-               null === (Pe = Fe) || void 0 === Pe || Pe.hit(ee), null === (Be = Ue) || void 0 === Be || Be.add(ee[4], [ee[5], ee[6], ee[7]], ee[1]);
-               break
+         children: (0, Nr.jsxs)("div", {
+           ref: Cr,
+           className: "LobbyStatus",
+           children: [(0, Nr.jsx)(Br, {
+             waiting: Lr,
+             startsAt: tr
+           }), void 0 !== sr && (0, Nr.jsx)("div", {
+             className: "LobbyStatusRow",
+             children: sr
+           })]
+         })
+       })
+     }
+ 
+     function Br(rr) {
+       let {
+ ... (315 more added lines; see GitHub link above)
```

#### 101. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1689-L1703` → after: `L2089-L2462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR2089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L2089-L2462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L2089-L2462) · [Before (L1689-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1689-L1703)

```diff
-             case "fortsFrozenBy":
-               Ee.receiveFrozenBy(Me);
-               break;
-             case "fortsMarkers":
-               Ee.receiveMarkers(Me);
-               break;
-             case "fortsBoard":
-               Ee.receiveBoard(Me);
-               break;
-             case "fortsItem":
-               Ee.receiveItem(Me);
-               break;
-             case "fortsRoundEnd":
-               Ee.receiveRoundEnd(Me)
-           }
+           }), null === jr && !lr && (0, fr.jsx)("img", {
+             alt: "",
+             src: `/textures/games/${yr}/${vr}`,
+             onError: () => {
+               ur(!0)
+             }
+           }), wr && (0, fr.jsx)("span", {
+             className: "MapVoteCardNew",
+             children: ar("clientGameLobby:new")
+           }), null !== qr && (0, fr.jsx)("span", {
+             className: "MapVoteCardMutation",
+             children: qr
+           }), sr && (0, fr.jsx)("span", {
+             className: "MapVoteCardCheck",
+             children: (0, fr.jsx)(Sr.d, {
+               name: "check"
+ ... (358 more added lines; see GitHub link above)
```

#### 102. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1705` → after: `L2464-L2547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR2464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L2464-L2547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/294.js#L2464-L2547) · [Before (L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/294.js#L1705)

```diff
-       }
+       }), [rr])
+     }
+   },
+   41748: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       b: () => Kr
+     });
+     var pr = tr(72);
+     const sr = 3e3;
+ 
+     function Kr(rr, Lr) {
+       var tr;
+       const Kr = (0, pr.useRef)(performance.now()),
+         Cr = (0, pr.useRef)(Lr);
+       !Lr && Cr.current && (Kr.current = performance.now()), Cr.current = Lr;
+       const br = (0, pr.useRef)(null);
+ ... (68 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/295.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/295.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617)

#### 1. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L4-L6)

```diff
-   42531: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       d: () => ge
+   42124: (rr, Lr, tr) => {
+     tr.r(Lr), tr.d(Lr, {
+       default: () => jL
```

#### 2. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L8-L9` → after: `L8-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L8-L22) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L8-L9)

```diff
-     var Be = Pe(5732);
-     const fe = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"];
+     const pr = 2.5,
+       sr = 1500,
+       Kr = {
+         jingle: 3,
+         scatter: 2,
+         reindeer: 0,
+         mistletoe: 0
+       };
+     var Cr = tr(72),
+       br = tr(3672),
+       kr = tr(1218),
+       Sr = tr.n(kr),
+       Rr = tr(38839),
+       Nr = tr(1317),
+       yr = tr(1669);
```

#### 3. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L11-L16` → after: `L24-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L24-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L24-L29) · [Before (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L11-L16)

```diff
-     function Ee(ee) {
-       return new Promise(((Me, Pe) => {
-         ee.onsuccess = () => {
-           Me(ee.result)
-         }, ee.onerror = () => {
-           Pe(ee.error)
+     function qr(rr, Lr) {
+       (0, Cr.useLayoutEffect)((() => {
+         if (!Lr) return;
+         const tr = document.documentElement.classList;
+         return tr.add(rr), () => {
+           tr.remove(rr)
```

#### 4. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L18` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L31) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L18)

```diff
-       }))
+       }), [rr, Lr])
```

#### 5. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L22-L31` → after: `L135-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L135-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L135-L161) · [Before (L22-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L22-L31)

```diff
-       return new Promise(((Me, Pe) => {
-         ee.oncomplete = () => {
-           Me()
-         }, ee.onerror = () => {
-           Pe(ee.error)
-         }, ee.onabort = () => {
-           var Me;
-           Pe(null !== (Me = ee.error) && void 0 !== Me ? Me : new Error("IndexedDB transaction aborted"))
-         }
-       }))
+       let {
+         className: Lr
+       } = rr;
+       return (0, fr.jsx)("svg", {
+         className: Lr,
+         viewBox: "-12 -12 24 24",
+         "aria-hidden": !0,
+         children: (0, fr.jsx)("g", {
+           stroke: "currentColor",
+           strokeWidth: "2.2",
+           strokeLinecap: "round",
+           fill: "none",
+           children: [0, 60, 120].map((rr => (0, fr.jsxs)("g", {
+             transform: `rotate(${rr})`,
+             children: [(0, fr.jsx)("line", {
+               x1: "0",
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L35` → after: `L165-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L165-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L165-L208) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L35)

```diff
-       return IDBKeyRange.bound([ee], [ee, []])
+       let {
+         className: Lr
+       } = rr;
+       return (0, fr.jsxs)("svg", {
+         className: Lr,
+         viewBox: "0 0 24 28",
+         "aria-hidden": !0,
+         children: [(0, fr.jsx)("circle", {
+           cx: "12",
+           cy: "19",
+           r: "7.5",
+           fill: "currentColor"
+         }), (0, fr.jsx)("circle", {
+           cx: "12",
+           cy: "8.5",
+           r: "5",
+ ... (28 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L38-L39` → after: `L211-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L211-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L211-L241) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L38-L39)

```diff
-     function Fe(ee, Me) {
-       return IDBKeyRange.bound([ee, Me], [ee, Me, []])
+     function Er(rr) {
+       let {
+         className: Lr
+       } = rr;
+       return (0, fr.jsxs)("svg", {
+         className: Lr,
+         viewBox: "0 0 24 24",
+         "aria-hidden": !0,
+         children: [(0, fr.jsx)("rect", {
+           x: "3",
+           y: "9",
+           width: "18",
+           height: "13",
+           fill: "#d7263d"
+         }), (0, fr.jsx)("rect", {
+           x: "2",
+ ... (15 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L41-L65` → after: `L243-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L243-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L243-L302) · [Before (L41-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L41-L65)

```diff
-     class ge {
-       constructor() {
-         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
-       }
-       get working() {
-         return !this.failed
-       }
-       static get supported() {
-         try {
-           return "undefined" !== typeof indexedDB
-         } catch {
-           return !1
-         }
-       }
-       putRecording(ee) {
-         this.write(["recordings"], (Me => {
- ... (9 more removed lines; see GitHub link above)
+ 
+     function Yr(rr) {
+       let {
+         className: Lr
+       } = rr;
+       return (0, fr.jsx)("svg", {
+         className: Lr,
+         viewBox: "0 0 24 24",
+         "aria-hidden": !0,
+         children: (0, fr.jsx)("path", {
+           d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
+           fill: "#ffd23f",
+           stroke: "#12202e",
+           strokeWidth: "1.4",
+           strokeLinejoin: "round"
+         })
+ ... (44 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L67-L170` → after: `L304-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L304-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L304-L310) · [Before (L67-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L67-L170)

```diff
-         }))
-       }
-       appendVideo(ee, Me) {
-         this.write(["videoHeaders", "videoChunks"], (Pe => {
-           Pe.objectStore("videoHeaders").put(ee);
-           const Be = Pe.objectStore("videoChunks");
-           for (const ee of Me) Be.put(ee)
-         }))
-       }
-       putVideoProgress(ee, Me) {
-         this.write(["videoProgress", "videoChunks"], (Pe => {
-           if (Pe.objectStore("videoProgress").put(ee), Me > 0) {
-             const {
-               recordingId: Be,
-               segmentId: fe
-             } = ee;
- ... (88 more removed lines; see GitHub link above)
+         },
+         fill: "Gold"
+       },
+       jingle: {
+         Icon: function(rr) {
+           let {
+             className: Lr
```

#### 10. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L172-L247` → after: `L312-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L312-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L312-L537) · [Before (L172-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L172-L247)

```diff
-         Pe.objectStore("recordings").put(ee);
-         for (const fe of Me.videoSegmentIds) Pe.objectStore("videoHeaders").delete([Be, fe]), Pe.objectStore("videoChunks").delete(Fe(Be, fe)), Pe.objectStore("videoSequences").delete([Be, fe]), Pe.objectStore("videoProgress").delete([Be, fe]);
-         for (const fe of Me.telemetrySequences) Pe.objectStore("telemetry").delete([Be, fe]);
-         for (const fe of Me.domSequences) Pe.objectStore("dom").delete([Be, fe]);
-         for (const fe of Me.domTailChunks) Pe.objectStore("domTail").delete(Fe(Be, fe));
-         await Ne(Pe)
-       }
-       write(ee, Me) {
-         let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ee => {
-           this.fail(ee)
-         };
-         if (this.failed) return;
-         const Be = Be => {
-           try {
-             var fe;
-             const Ee = Be.transaction(ee, "readwrite");
- ... (60 more removed lines; see GitHub link above)
+           return (0, fr.jsxs)("svg", {
+             className: Lr,
+             viewBox: "0 0 24 24",
+             "aria-hidden": !0,
+             children: [(0, fr.jsx)("path", {
+               d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
+               fill: "#ffcc4d",
+               stroke: "#12202e",
+               strokeWidth: "1.4",
+               strokeLinejoin: "round"
+             }), (0, fr.jsx)("path", {
+               d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
+               stroke: "#fff3c4",
+               strokeWidth: "1.4",
+               strokeLinecap: "round",
+               fill: "none"
+ ... (210 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L249-L258` → after: `L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L539) · [Before (L249-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L249-L258)

```diff
-     }
-   },
-   42498: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       b: () => Fe,
-       e: () => Ee,
-       i: () => Qe
-     });
-     var Be = Pe(42482);
-     const fe = new TextEncoder;
+     };
```

#### 12. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L260-L262` → after: `L541-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L541-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L541-L553) · [Before (L260-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L260-L262)

```diff
-     function Ee(ee, Me) {
-       return new Blob([fe.encode(`${JSON.stringify(ee)}\n`), Me], {
-         type: "text/plain"
+     function ir(rr) {
+       let {
+         icon: Lr,
+         className: tr
+       } = rr;
+       if (!Lr || !(Lr in Fr)) return null;
+       const {
+         Icon: pr,
+         fill: sr
+       } = Fr[Lr];
+       return (0, fr.jsx)("div", {
+         className: `FortsBadge Fill-${sr}${tr?` ${tr}`:""}`,
+         children: (0, fr.jsx)(pr, {})
```

#### 13. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L265-L283` → after: `L556-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L556-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L556-L571) · [Before (L265-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L265-L283)

```diff
-     class Ne {
-       constructor(ee, Me) {
-         let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
-         this.token = ee, this.relay = Me, this.nowMs = Pe, this.refused = !1, this.skipUntilMs = 0
-       }
-       async send(ee, Me, Pe, fe, Ne) {
-         if (this.goesDirect(Me, Pe)) return null;
-         const Qe = Ee({
-             token: this.token,
-             contentType: Pe,
-             target: ee
-           }, Me),
-           Fe = {
-             method: "POST",
-             headers: {
-               "Content-Type": "text/plain"
- ... (3 more removed lines; see GitHub link above)
+     var nr = tr(36100);
+ 
+     function Dr(rr) {
+       const [Lr, tr] = (0, Cr.useState)(null);
+       return (0, Cr.useLayoutEffect)((() => {
+         if (!rr) return;
+         const Lr = [nr.g, nr.i].map((rr => document.querySelector(`.${rr}`))).filter((rr => null !== rr)),
+           pr = () => {
+             const pr = rr.getBoundingClientRect();
+             let sr = null;
+             for (const rr of Lr) {
+               const Lr = rr.getBoundingClientRect();
+               var Kr;
+               if (Lr.width > 0 && pr.left < Lr.right + nr.e && pr.right > Lr.left - nr.e) sr = Math.max(null !== (Kr = sr) && void 0 !== Kr ? Kr : 0, Math.ceil(Lr.bottom) + nr.e / 2)
+             }
+             tr(sr)
```

#### 14. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L285-L292` → after: `L573-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L573-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L573-L578) · [Before (L285-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L285-L292)

```diff
-         let ge;
-         try {
-           const ee = Me.byteLength <= Be.e ? await Be.f.fetch(this.relay.url, Fe, Qe.size, Pe) : await fetch(this.relay.url, Fe);
-           if (!ee.ok) throw new Error(`HTTP ${ee.status}`);
-           if (ge = await ee.json(), "refused" !== ge.outcome && ("forwarded" !== ge.outcome || !Number.isInteger(ge.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(ge)}`)
-         } catch (Ue) {
-           if (!0 === (null === Ne || void 0 === Ne ? void 0 : Ne.aborted)) throw Ue;
-           return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", Ue), this.skipUntilMs = this.nowMs() + 12e4, null
+         pr();
+         const sr = new ResizeObserver(pr);
+         sr.observe(rr);
+         for (const rr of Lr) sr.observe(rr);
+         return window.addEventListener("resize", pr), () => {
+           sr.disconnect(), window.removeEventListener("resize", pr)
```

#### 15. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L294-L307` → after: `L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L580) · [Before (L294-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L294-L307)

```diff
-         return "refused" === ge.outcome ? (console.info(`Session replay's part joiner refused to relay (${ge.reason}); uploading straight to storage.`), this.refused = !0, null) : ge.status
-       }
-       beacon(ee, Me, Pe, Be) {
-         if (this.goesDirect(Me, Pe)) return null;
-         const fe = Ee({
-           token: this.token,
-           contentType: Pe,
-           target: ee
-         }, Me);
-         return Be.sendUploadBeacon(this.relay.url, fe, fe.size)
-       }
-       goesDirect(ee, Me) {
-         return this.refused || this.nowMs() < this.skipUntilMs || ee.byteLength > this.relay.maxBytes || "video/mp4" === Me
-       }
+       }), [rr]), Lr
```

#### 16. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L311` → after: `L599-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L599-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L599-L653) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L311)

```diff
-       return void 0 === (null === ee || void 0 === ee ? void 0 : ee.relay) ? null : new Ne(ee.token, ee.relay)
+       let {
+         toast: Lr,
+         team: tr
+       } = rr;
+       const {
+         t: pr
+       } = (0, Nr.z)(), sr = function(rr) {
+         const [, Lr] = (0, Cr.useState)(0);
+         return (0, Cr.useEffect)((() => {
+           const tr = rr ? rr.until - performance.now() : 0;
+           if (tr <= 0) return;
+           const pr = window.setTimeout((() => {
+             Lr((rr => rr + 1))
+           }), tr);
+           return () => {
+             window.clearTimeout(pr)
+ ... (39 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L313-L320` → after: `L655-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L655-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L655-L669) · [Before (L313-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L313-L320)

```diff
-     class Fe {
-       constructor() {
-         this.relays = new Map
-       }
-       for (ee) {
-         let Me = this.relays.get(ee.recordingId);
-         return void 0 === Me && (Me = Qe(ee.partJoiner), this.relays.set(ee.recordingId, Me)), Me
-       }
+ 
+     function Pr(rr) {
+       let {
+         icon: Lr,
+         text: tr
+       } = rr;
+       return (0, fr.jsxs)("div", {
+         className: "FortsStep",
+         children: [(0, fr.jsx)(ir, {
+           icon: Lr,
+           className: "FortsStepBadge"
+         }), (0, fr.jsx)("span", {
+           children: tr
+         })]
+       })
```

#### 18. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L322-L332` → after: `L671-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L671-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L671-L746) · [Before (L322-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L322-L332)

```diff
-   },
-   42506: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       d: () => de,
-       g: () => ie,
-       k: () => Fe
-     });
-     var Be = Pe(42482),
-       fe = Pe(1378),
-       Ee = Pe(42502);
-     const Ne = 1024;
+     const or = (0, Cr.memo)((function(rr) {
+       let {
+         store: Lr
+       } = rr;
+       const {
+         t: tr
+       } = (0, Nr.z)(), pr = (0, yr.g)(xr, Lr.roundEnd), sr = Math.max(0, Math.ceil((0, Br.e)(pr.nextAt))), Kr = "roundEnd" === pr.wire[0];
+       if (qr("FortsStateRoundOver", Kr), !Kr) return null;
+       const [, Cr, br, kr, Rr, ar, , er] = pr.wire;
+       return (0, fr.jsxs)("div", {
+         className: Sr()("FortsRoundEnd", `Result-${Cr}`, br && `Winner-${br}`),
+         children: [(0, fr.jsx)("div", {
+           className: "FortsRibbonWrap",
+           children: (0, fr.jsx)("div", {
+             className: "FortsRibbon",
+             children: (0, fr.jsx)("span", {
+ ... (60 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L335` → after: `L749-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L749-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L749-L783) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L335)

```diff
-       return 6e4 + Math.ceil(ee / 16384 * 1e3)
+       let {
+         store: Lr
+       } = rr;
+       const {
+         t: tr
+       } = (0, Nr.z)(), [pr, sr] = (0, yr.g)(cr, Lr.board);
+       return pr || 0 !== sr.length ? (0, fr.jsxs)("div", {
+         className: "FortsStarBoard",
+         children: [pr && (0, fr.jsxs)("div", {
+           className: "FortsStarBoardNext",
+           children: [tr("snowballFortsHud:nextMapLabel"), (0, fr.jsx)("b", {
+             children: pr
+           })]
+         }), sr.length > 0 && (0, fr.jsxs)("div", {
+           className: "FortsStarBoardTitle",
+           children: [(0, fr.jsx)(Yr, {
+ ... (19 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L338-L347` → after: `L798-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L798-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L798-L839) · [Before (L338-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L338-L347)

```diff
-     function Fe(ee, Me, Pe) {
-       const fe = new FormData;
-       let Ee = Me.byteLength + Ne;
-       for (const [Ne, Qe] of Object.entries(ee.fields)) fe.append(Ne, Qe), Ee += (0, Be.g)(Ne) + (0, Be.g)(Qe);
-       return fe.append("file", new Blob([Me], {
-         type: Pe
-       })), {
-         form: fe,
-         byteLength: Ee
-       }
+     function Ir(rr) {
+       let {
+         store: Lr
+       } = rr;
+       const {
+         t: tr
+       } = (0, Nr.z)(), pr = (0, yr.g)(gr, Lr.item), sr = (0, Br.e)(pr.endsAt);
+       if (!pr.item || sr <= 0) return null;
+       const Cr = Kr[pr.item];
+       return (0, fr.jsxs)("div", {
+         className: Sr()("FortsItemChip", `Item-${pr.item}`),
+         children: [(0, fr.jsx)(ir, {
+           icon: pr.item,
+           className: "FortsItemBadge"
+         }), (0, fr.jsxs)("div", {
+           className: "FortsItemBody",
+ ... (26 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L350-L351` → after: `L870-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L870-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L870-L916) · [Before (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L350-L351)

```diff
-     function ge(ee, Me, Pe) {
-       return new Ee.e(`Segment ${ee} failed with ${Me}${null===Pe?"":` (${Pe})`}`, Me, Pe)
+     function mr(rr) {
+       let {
+         store: Lr,
+         reticle: tr,
+         markers: pr
+       } = rr;
+       const sr = (0, yr.g)(er, Lr.round),
+         Kr = (0, yr.g)(Zr, Lr.self),
+         Cr = (0, yr.g)(vr, Lr.toasts),
+         br = (0, yr.g)(wr, Lr.markers),
+         kr = (0, yr.g)(jr, Lr.frozenBy),
+         Sr = "roundEnd" === (0, yr.g)(xr, Lr.roundEnd).wire[0],
+         Nr = "round" === sr.wire[0] ? sr.wire[1] : null;
+       return (0, fr.jsxs)(fr.Fragment, {
+         children: [(0, fr.jsx)(rL, {
+           wire: br,
+ ... (31 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L355` → after: `L983-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L983-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L983-L1006) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L355)

```diff
-       if (ee < 200 || ee > 299) throw ge("POST", ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
+       let {
+         round: Lr
+       } = rr;
+       const {
+         t: tr
+       } = (0, Nr.z)(), pr = Math.max(0, Math.ceil((0, Br.e)(Lr.endsAt)));
+       if ("round" !== Lr.wire[0]) return null;
+       const sr = Lr.wire[5],
+         Kr = "starting" === sr ? Math.ceil(Lr.wire[4] / 1e3) : pr;
+       return (0, fr.jsxs)("div", {
+         className: Sr()("FortsClock", {
+           Urgent: "starting" !== sr && pr <= 10
+         }),
+         children: ["blizzard" === sr && (0, fr.jsx)("span", {
+           className: "FortsClockTag",
+           children: tr("snowballFortsHud:blizzard")
+ ... (8 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L358-L359` → after: `L1042-L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1042-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L1042-L1069) · [Before (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L358-L359)

```diff
-     function Ke(ee, Me) {
-       if ((ee < 200 || ee > 299) && (!Me || 412 !== ee)) throw ge("PUT", ee, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+     function zr(rr) {
+       let {
+         self: Lr
+       } = rr;
+       const {
+         frost: tr,
+         frostMax: pr,
+         frozenEndsAt: sr
+       } = Lr;
+       return tr <= 0 || 0 !== sr ? null : (0, fr.jsxs)(fr.Fragment, {
+         children: [(0, fr.jsx)("div", {
+           className: "FortsChill",
+           style: {
+             opacity: tr / pr
+           }
+         }), (0, fr.jsx)("div", {
+ ... (12 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L361-L370` → after: `L1071-L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1071-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L1071-L1125) · [Before (L361-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L361-L370)

```diff
-     async function ke(ee) {
-       var Me, Pe;
-       if (ee.ok) return null;
-       let Be;
-       try {
-         Be = await ee.text()
-       } catch (fe) {
-         return console.warn("Session replay couldn't read storage's error answer", fe), null
-       }
-       return null !== (Me = null === (Pe = /<Code>([^<]+)<\/Code>/.exec(Be)) || void 0 === Pe ? void 0 : Pe[1]) && void 0 !== Me ? Me : null
+ 
+     function Ur(rr) {
+       let {
+         self: Lr,
+         frozenByName: tr,
+         markers: pr
+       } = rr;
+       const {
+         t: sr
+       } = (0, Nr.z)(), Kr = (0, Br.e)(Lr.frozenEndsAt), Cr = 0 !== Lr.frozenEndsAt && Kr > 0, br = (0, Br.e)(Lr.protectedEndsAt) > 0 && 0 !== Lr.protectedEndsAt;
+       return qr("FortsStateFrozen", Cr), Cr ? (0, fr.jsxs)("div", {
+         className: Sr()("FortsFrozen", {
+           Thawing: Lr.thawing
+         }),
+         children: [(0, fr.jsx)("div", {
+           className: "FortsFrost"
+ ... (39 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L372-L423` → after: `L1127-L1131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1127-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L1127-L1131) · [Before (L372-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L372-L423)

```diff
-     class ie {
-       constructor(ee) {
-         var Me;
-         let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         this.segmentUploadUrl = ee, this.deadline = void 0, this.relay = void 0, this.deadline = Pe.deadline, this.relay = null !== (Me = Pe.relay) && void 0 !== Me ? Me : null
-       }
-       requestPutUrl(ee) {
-         return this.presign(ee)
-       }
-       requestPostTargets(ee) {
-         return this.presign(ee)
-       }
-       async presign(ee) {
-         const Me = await fetch(this.segmentUploadUrl, {
-           method: "POST",
-           headers: {
- ... (36 more removed lines; see GitHub link above)
+     const rL = (0, Cr.memo)((function(rr) {
+         let {
+           wire: Lr,
+           markers: tr
+         } = rr;
```

#### 26. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L425-L473` → after: `L1133-L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1133-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L1133-L1225) · [Before (L425-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L425-L473)

```diff
-           form: Ee,
-           byteLength: Ne
-         } = Fe(ee, Me, Pe), ge = {
-           method: "POST",
-           body: Ee,
-           signal: this.signal(Qe(Ne))
-         }, Ke = Ne <= Be.e ? await Be.f.fetch(ee.url, ge, Ne, Pe) : await fetch(ee.url, ge);
-         Ue(Ke.status, await ke(Ke))
-       }
-       async sendThroughRelay(ee, Me, Pe) {
-         return null === this.relay ? null : await this.relay.send(ee, Me, Pe, this.signal(Qe(Me.byteLength)), this.deadline)
-       }
-       signal(ee) {
-         const Me = (0, fe.w)(ee);
-         return void 0 === this.deadline ? Me : (0, fe.n)([this.deadline, Me])
-       }
- ... (33 more removed lines; see GitHub link above)
+           t: pr
+         } = (0, Nr.z)();
+         return (0, fr.jsxs)("div", {
+           ref: tr.bindRoot,
+           className: "FortsMarkers",
+           children: [(0, fr.jsxs)("div", {
+             ref: tr.bindThawBar,
+             className: "FortsThawBar",
+             children: [(0, fr.jsx)("span", {
+               children: pr("snowballFortsHud:thawingFriend")
+             }), (0, fr.jsx)("div", {
+               className: "FortsThawBarTrack",
+               children: (0, fr.jsx)("div", {
+                 className: "FortsThawBarFill"
+               })
+             }), (0, fr.jsx)("b", {
+ ... (77 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L475-L476` → after: `L1227-L1272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1227-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L1227-L1272) · [Before (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L475-L476)

```diff
-     function Ee() {
-       return fe()('(()=>{var ee={14:(ee,Me,Pe)=>{function Be(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function fe(ee){return ee instanceof Uint8Array&&(!Be()||!Buffer.isBuffer(ee))}function Ee(ee){return ee  … [truncated]
+     function tL(rr) {
+       let {
+         toast: Lr,
+         className: tr
+       } = rr;
+       const pr = function(rr) {
+         const [, Lr] = (0, Cr.useState)(0);
+         (0, Cr.useEffect)((() => {
+           if (!rr) return;
+           const tr = [rr.until, rr.until + LL].map((rr => window.setTimeout((() => {
+             Lr((rr => rr + 1))
+           }), Math.max(0, rr - performance.now()))));
+           return () => {
+             for (const rr of tr) window.clearTimeout(rr)
+           }
+         }), [rr]);
+ ... (30 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L479-L501` → after: `L1283-L1393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1283-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L1283-L1393) · [Before (L479-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L479-L501)

```diff
-       constructor() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
-         this.quietMs = ee, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
-       }
-       pack(ee) {
-         return new Promise(((Me, Pe) => {
-           var Be;
-           const fe = null !== (Be = this.worker) && void 0 !== Be ? Be : this.start();
-           if (null === fe) return void Pe(this.failure);
-           const Ee = this.nextId++;
-           this.waiting.set(Ee, {
-             resolve: Me,
-             reject: Pe
-           });
-           const Ne = {
-             id: Ee,
- ... (7 more removed lines; see GitHub link above)
+       constructor(rr, Lr, tr) {
+         this.api = rr, this.localPlayerId = Lr, this.store = tr, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1 … [truncated]
+           width: window.innerWidth,
+           height: window.innerHeight
+         }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = bL(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = rr => {
+           this.bar = rr ? {
+             root: rr,
+             fill: rr.querySelector(".FortsThawBarFill"),
+             seconds: rr.querySelector(".FortsThawBarSeconds")
+           } : null, this.barShownPct = -1
+         }, this.bindRoot = rr => {
+           this.root = rr, this.shownSelfFrozen = !1
+         }, this.bindArrow = rr => {
+           this.arrow = rr, this.shownArrowDeg = NaN
+         }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.vx = () => {
+           this.viewport = {
+ ... (95 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L503-L504` → after: `L1395-L1397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1395-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L1395-L1397) · [Before (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L503-L504)

```diff
-       close() {
-         this.fail(new Error("page recording packer closed"))
+       showFlags(rr, Lr, tr, pr) {
+         const sr = (tr ? 1 : 0) | (pr ? 2 : 0);
+         this.shownFlags.get(rr) === sr && this.shownMarkerEls.get(rr) === Lr || (this.shownFlags.set(rr, sr), this.shownMarkerEls.set(rr, Lr), Lr.classList.toggle("AtEdge", tr), Lr.classList.toggle("NearCentre", pr))
```

#### 30. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L506-L511` → after: `L1399-L1408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1399-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L1399-L1408) · [Before (L506-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L506-L511)

```diff
-       start() {
-         if (null !== this.failure) return null;
-         try {
-           this.worker = new Ee
-         } catch (ee) {
-           return this.broke(`didn't start: ${String(ee)}`), null
+       spreadOnScreen(rr) {
+         const {
+           width: Lr,
+           height: tr
+         } = this.viewport;
+         for (let pr = 0; pr < 4; pr++) {
+           const pr = this.screenPlaced.find((pr => Math.hypot((pr.x - rr.x) / 100 * Lr, (pr.y - rr.y) / 100 * tr) < 52));
+           if (!pr) break;
+           const sr = rr.x >= pr.x ? 1 : -1;
+           rr.x = Math.max(2, Math.min(98, pr.x + sr * (60 / Lr) * 100))
```

#### 31. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L513-L527` → after: `L1410-L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1410-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L1410-L1413) · [Before (L513-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L513-L527)

```diff
-         return this.worker.onmessage = ee => {
-           const {
-             id: Me,
-             bytes: Pe,
-             inflatedBytes: Be
-           } = ee.data, fe = this.waiting.get(Me);
-           this.waiting.delete(Me), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === fe || void 0 === fe || fe.resolve({
-             bytes: Pe,
-             inflatedBytes: Be
-           })
-         }, this.worker.onerror = ee => {
-           this.broke(ee.message || "it didn't load")
-         }, this.worker.onmessageerror = () => {
-           this.broke("a reply couldn't be read")
-         }, this.worker
+         this.screenPlaced.push({
+           x: rr.x,
+           y: rr.y
+         })
```

#### 32. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L529-L534` → after: `L1415-L1427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1415-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L1415-L1427) · [Before (L529-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L529-L534)

```diff
-       startWatchdog() {
-         const ee = performance.now();
-         return setTimeout((() => {
-           if (!this.rearmed && performance.now() - ee > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
-           this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
-         }), this.quietMs)
+       spreadOnEdge(rr) {
+         const {
+           width: Lr,
+           height: tr
+         } = this.viewport, pr = Math.abs(rr.x - 50) / 100 >= Math.abs(rr.y - 50) / 100 - .001 && (rr.x < 10 || rr.x > 90);
+         for (let sr = 0; sr < 6; sr++) {
+           if (!this.edgePlaced.some((pr => Math.hypot((pr.x - rr.x) / 100 * Lr, (pr.y - rr.y) / 100 * tr) < 48))) break;
+           pr ? rr.y = Math.min(90, rr.y + 48 / tr * 100) : rr.x = Math.min(90, rr.x + 48 / Lr * 100)
+         }
+         this.edgePlaced.push({
+           x: rr.x,
+           y: rr.y
+         })
```

#### 33. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L536-L537` → after: `L1429-L1438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1429-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L1429-L1438) · [Before (L536-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L536-L537)

```diff
-       stopWatchdog() {
-         this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
+       showBar(rr) {
+         var Lr;
+         if (!this.bar) return;
+         const tr = Math.round(rr);
+         if (tr === this.barShownPct) return;
+         const pr = tr >= 0;
+         if (pr !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", pr), this.barShownPct = tr, tr < 0) return;
+         null === (Lr = this.bar.fill) || void 0 === Lr || Lr.style.setProperty("transform", `scaleX(${tr/100})`);
+         const sr = kL(rr);
+         this.bar.seconds && sr !== this.barSeconds && (this.barSeconds = sr, this.bar.seconds.textContent = sr)
```

#### 34. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L539-L540` → after: `L1440-L1441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1440-L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L1440-L1441) · [Before (L539-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L539-L540)

```diff
-       broke(ee) {
-         console.warn(`Session replay: page recording worker failed, packing on the main thread: ${ee}`), this.fail(new Error(`page recording worker failed: ${ee}`))
+       keepThawFor(rr) {
+         rr !== this.shownCount && (this.shownCount = rr, this.thaw.clear())
```

#### 35. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L542` → after: `L1443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L1443) · [Before (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L542)

```diff
-       fail(ee) {
+       drawRing(rr, Lr, tr, sr, Kr, Cr) {
```

#### 36. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L544-L546` → after: `L1445-L1456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1445-L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L1445-L1456) · [Before (L544-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L544-L546)

```diff
-         this.failure ??= ee, this.stopWatchdog(), null === (Me = this.worker) || void 0 === Me || Me.terminate(), this.worker = null;
-         for (const {
-             reject: Pe
+         const kr = this.rings.get(rr);
+         if (!kr) return;
+         const Sr = Cr <= pr;
+         kr.group.classList.contains("InRange") !== Sr && kr.group.classList.toggle("InRange", Sr);
+         let Rr = "";
+         if (Cr <= 24) {
+           let rr = !1;
+           for (let Cr = 0; Cr <= 40; Cr++) {
+             const br = Cr / 40 * Math.PI * 2;
+             this.target[0] = tr + Math.cos(br) * pr, this.target[1] = sr + .06, this.target[2] = Kr + Math.sin(br) * pr;
+             const kr = Lr.projectWorldPosToViewport(this.target);
+             kr ? (Rr += `${rr?"L":"M"}${kr.x.toFixed(2)} ${kr.y.toFixed(2)}`, rr = !0) : rr = !1
```

#### 37. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L548-L563` → after: `L1458-L1460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1458-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L1458-L1460) · [Before (L548-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L548-L563)

```diff
-           of this.waiting.values()) Pe(ee);
-         this.waiting.clear()
-       }
-     }
-   },
-   42436: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       e: () => fe
-     });
-     var Be = Pe(42444);
- 
-     function fe(ee) {
-       const Me = (new TextEncoder).encode(ee);
-       return {
-         bytes: (0, Be.c)(Me),
-         inflatedBytes: Me.byteLength
+         }
+         if ((null === (br = kr.paths[0]) || void 0 === br ? void 0 : br.getAttribute("d")) !== Rr)
+           for (const pr of kr.paths) pr.setAttribute("d", Rr)
```

#### 38. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L565-L590` → after: `L1462-L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1462-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L1462-L1467) · [Before (L565-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L565-L590)

```diff
-     }
-   },
-   42466: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       b: () => Ee
-     });
-     const Be = 20;
-     let fe = Date.now() - performance.now();
- 
-     function Ee() {
-       const ee = performance.now(),
-         Me = Date.now();
-       return Math.abs(Me - (ee + fe)) > Be && (fe = Me - ee), ee + fe
-     }
-   },
-   42473: (ee, Me, Pe) => {
- ... (10 more removed lines; see GitHub link above)
+       turnArrow(rr) {
+         const [Lr, tr, pr] = this.store.frozenBy;
+         if (!this.arrow || !Lr || !this.api.checkValid(this.localPlayerId)) return;
+         const sr = this.api.ZH(this.localPlayerId),
+           Kr = Math.round(180 * (Math.atan2(tr - sr[0], pr - sr[2]) - rr) / Math.PI);
+         Kr !== this.shownArrowDeg && (this.shownArrowDeg = Kr, this.arrow.style.transform = `rotate(${Kr}deg)`)
```

#### 39. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L593-L626` → after: `L1470-L1516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1470-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L1470-L1516) · [Before (L593-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L593-L626)

```diff
-   },
-   42482: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       e: () => Be,
-       f: () => Ee,
-       g: () => fe
-     });
-     const Be = 32768;
- 
-     function fe(ee) {
-       return (new TextEncoder).encode(ee).byteLength
-     }
-     const Ee = new class {
-       constructor() {
-         this.inFlightBytes = 0, this.inFlightLabels = new Map
-       }
- ... (18 more removed lines; see GitHub link above)
+     const bL = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
+       kL = rr => `${Math.max(0,(100-rr)/100*1.5).toFixed(1)}s`,
+       SL = "FortsHudActive";
+     class RL {
+       constructor(rr, Lr, tr) {
+         this.api = rr, this.localPlayerId = Lr, this.store = tr, this.element = null, this.frostElement = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.timers = new Map, this.bindElement = rr => {
+           this.element = rr, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null
+         }, this.bindFrost = rr => {
+           this.frostElement = rr
+         }, document.body.classList.add(SL)
+       }
+       frame() {
+         const rr = this.element;
+         if (!rr) return;
+         const Lr = performance.now(),
+           {
+ ... (31 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L628-L630` → after: `L1518-L1520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1518-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L1518-L1520) · [Before (L628-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L628-L630)

```diff
-       isInFlight(ee) {
-         var Me;
-         return (null !== (Me = this.inFlightLabels.get(ee)) && void 0 !== Me ? Me : 0) > 0
+       dispose() {
+         for (const rr of this.timers.values()) window.clearTimeout(rr);
+         document.body.classList.remove(SL), this.element = null
```

#### 41. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L632-L636` → after: `L1522-L1526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1522-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L1522-L1526) · [Before (L632-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L632-L636)

```diff
-       sendBeacon(ee, Me) {
-         const Pe = fe(Me);
-         return !(this.inFlightBytes + Pe > 57344) && this.beaconSent(navigator.sendBeacon(ee, new Blob([Me], {
-           type: "text/plain"
-         })), Pe)
+       flash(rr, Lr) {
+         const tr = this.element;
+         tr && (tr.classList.remove(rr), tr.offsetWidth, tr.classList.add(rr), window.clearTimeout(this.timers.get(rr)), this.timers.set(rr, window.setTimeout((() => {
+           tr.classList.remove(rr)
+         }), Lr)))
```

#### 42. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L638-L639` → after: `L1528-L1545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1528-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L1528-L1545) · [Before (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L638-L639)

```diff
-       sendUploadBeacon(ee, Me, Pe) {
-         return !(this.inFlightBytes + Pe > 40960) && this.beaconSent(navigator.sendBeacon(ee, Me), Pe)
+     }
+     var NL = tr(3190),
+       yL = tr(107);
+     const qL = [22, 7, 22],
+       BL = [6, 8],
+       aL = .35,
+       eL = 1 / .6,
+       ZL = {
+         light: 30,
+         heavy: 120
+       },
+       vL = {
+         light: 12,
+         heavy: 50
+       };
+     class wL {
+ ... (2 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L641` → after: `L1547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L1547) · [Before (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L641)

```diff
-       countLabel(ee, Me) {
+       onAfterRender(rr, Lr) {
```

#### 44. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L643-L648` → after: `L1549-L1600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1549-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L1549-L1600) · [Before (L643-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L643-L648)

```diff
-         void 0 !== ee && this.inFlightLabels.set(ee, (null !== (Pe = this.inFlightLabels.get(ee)) && void 0 !== Pe ? Pe : 0) + Me)
-       }
-       beaconSent(ee, Me) {
-         return ee && (this.inFlightBytes += Me, setTimeout((() => {
-           this.inFlightBytes -= Me
-         }), 1e4)), ee
+         const pr = performance.now(),
+           sr = 0 === this.lastMs ? 0 : Math.min(pr - this.lastMs, 250) / 1e3;
+         this.lastMs = pr;
+         const Kr = this.perS();
+         if (Kr <= 0 || !rr.particlesEnabled()) return void(this.budget = 0);
+         this.budget = Math.min(this.budget + Kr * sr, Kr / 4);
+         const Cr = Math.floor(this.budget);
+         if (Cr < 1) return;
+         this.budget -= Cr, this.at[0] = Lr[0], this.at[1] = Lr[1] + 10, this.at[2] = Lr[2];
+         const br = null !== (tr = this.system) && void 0 !== tr ? tr : this.create(rr);
+         br.moveTo(this.at, qL), br.emit(Cr)
+       }
+       dispose() {
+         var rr;
+         null === (rr = this.system) || void 0 === rr || rr.dispose(), this.system = null
+       }
+ ... (36 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L651-L676` → after: `L1603-L1638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1603-L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L1603-L1638) · [Before (L651-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L651-L676)

```diff
-   },
-   42489: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       c: () => Ne
-     });
-     var Be = Pe(42482),
-       fe = Pe(1378);
-     const Ee = 6e4;
-     async function Ne(ee, Me) {
-       const Pe = JSON.stringify(Me);
-       try {
-         const Me = await Be.f.fetch(ee, {
-           method: "POST",
-           headers: {
-             "Content-Type": "text/plain"
-           },
- ... (10 more removed lines; see GitHub link above)
+     class xL {
+       constructor(rr) {
+         this.api = rr, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
+       }
+       add(rr, Lr, tr) {
+         const pr = document.createElement("div");
+         pr.className = tr ? "FortsSplat Froze" : "FortsSplat", pr.hidden = !0;
+         for (let sr = 0; sr < 8; sr++) {
+           const rr = document.createElement("i");
+           rr.style.rotate = 45 * sr + "deg", pr.append(rr)
+         }
+         if (tr) {
+           const rr = document.createElement("b");
+           rr.textContent = "FROZEN!", pr.append(rr)
+         }
+         this.root.append(pr), this.splats.push({
+ ... (20 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L679-L701` → after: `L1641-L1658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1641-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L1641-L1658) · [Before (L679-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L679-L701)

```diff
-   },
-   42494: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       c: () => Qe,
-       f: () => Fe
-     });
-     var Be = Pe(42482);
-     const fe = 16384,
-       Ee = 100,
-       Ne = (0, Be.g)(',"domSegments":[]');
- 
-     function Qe(ee, Me) {
-       let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fe;
-       const {
-         domSegments: Qe,
-         ...Fe
- ... (7 more removed lines; see GitHub link above)
+     const jL = function(rr, Lr, tr, pr) {
+       let {
+         localPlayerId: sr
+       } = pr;
+       const Kr = new lr;
+       let kr = null,
+         Sr = null,
+         Rr = null;
+       const Nr = new wL(Kr);
+       let yr = null,
+         qr = null;
+       return {
+         onCreate: rr => {
+           yr = rr, kr = new RL(rr, sr, Kr), Sr = new CL(rr, sr, Kr), Rr = new xL(rr), qr = (0, br.P)((0, Cr.createElement)(mr, {
+             store: Kr,
+             reticle: kr,
+ ... (2 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L703-L707` → after: `L1660-L1662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1660-L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L1660-L1662) · [Before (L703-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L703-L707)

```diff
-         creatorGrants: []
-       }), Ue = (0, Be.g)(JSON.stringify(ge())), Ke = [];
-       let ke = {
-           request: ge(),
-           items: []
+         onClose: () => {
+           var rr, Lr, tr, pr;
+           null === (rr = qr) || void 0 === rr || rr(), null === (Lr = kr) || void 0 === Lr || Lr.dispose(), kr = null, null === (tr = Sr) || void 0 === tr || tr.dispose(), Sr = null, null === (pr = Rr) || void 0 === pr || pr.dispose(), Rr = null, Nr.dispose(), yr = null
```

#### 48. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L709-L710` → after: `L1664-L1668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1664-L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L1664-L1668) · [Before (L709-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L709-L710)

```diff
-         ie = Ue;
-       const de = (ee, Me) => {
+         onAfterRender: (rr, Lr) => {
+           var tr, pr, Kr;
+           null === (tr = kr) || void 0 === tr || tr.frame(), null === (pr = Sr) || void 0 === pr || pr.frame(Lr), null === (Kr = Rr) || void 0 === Kr || Kr.frame(Lr), yr && Nr.onAfterRender(yr, yr.getPositionView(sr))
+         },
+         onPlayerClick: rr => {
```

#### 49. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L712` → after: `L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L1670) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L712)

```diff
-           return "domSegments" === Me ? null !== (Pe = ee.manifest.domSegments) && void 0 !== Pe ? Pe : [] : "creatorGrants" === Me ? ee.creatorGrants : ee.manifest[Me]
+           rr === sr && (null === (Lr = kr) || void 0 === Lr || Lr.tapped())
```
