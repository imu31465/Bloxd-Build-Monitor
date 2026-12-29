# Changed — Bundle Modifications Report (Part 028 / 093)

- **Updated at**: `2026-12-30T00:03 JST`
- **Part**: `28 / 93` (**313** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 027](part-027.md) · [Part 029 →](part-029.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/363.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/363.js` (733 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede)

#### 471. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10756-L10758` → after: `L12103-L12127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR12103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L12103-L12127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L12103-L12127) · [Before (L10756-L10758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10756-L10758)

```diff
-       function Jg(ZZ) {
-         return tg(ZZ, Ci)
-       }
+             function Gk(ek, Ck, Gk, Vk, Yk) {
+               let Kk = kk.coordsAtPos(ek, ek == Xk.to ? -2 : 2),
+                 Qk = kk.coordsAtPos(Gk, Gk == Xk.from ? 2 : -2);
+               Kk && Qk && (Sk = Math.min(Kk.top, Qk.top, Sk), wk = Math.max(Kk.bottom, Qk.bottom, wk), Yk == Ve.LTR ? ik.push(Tk && Ck ? dk : Kk.left, Tk && Vk ? uk : Qk.right) : ik.push(!Tk && Vk ? dk : Qk.left, !Tk && Ck ? uk : Kk.right))
+             }
+             let Vk = null !== ek && void 0 !== ek ? ek : Xk.from,
+               Yk = null !== Ck && void 0 !== Ck ? Ck : Xk.to;
+             for (let Tk of kk.pCk)
+               if (Tk.to > Vk && Tk.from < Yk)
+                 for (let Xk = Math.max(Tk.from, Vk), Sk = Math.min(Tk.to, Yk);;) {
+                   let Tk = kk.state.doc.lineAt(Xk);
+                   for (let wk of kk.bidiSpans(Tk)) {
+                     let kk = wk.from + Tk.from,
+                       ik = wk.to + Tk.from;
+                     if (kk >= Sk) break;
+                     ik > Xk && Gk(Math.max(kk, Xk), null == ek && kk <= Vk, Math.min(ik, Sk), null == Ck && ik >= Yk, wk.dir)
+ ... (9 more added lines; see GitHub link above)
```

#### 472. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10760-L10761` → after: `L12129-L12137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR12129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L12129-L12137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L12129-L12137) · [Before (L10760-L10761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10760-L10761)

```diff
-       function cg(ZZ) {
-         return tg(ZZ, Ci, !0)
+           function yk(kk, ek) {
+             let Ck = ik.top + (ek ? kk.top : kk.bottom);
+             return {
+               top: Ck,
+               bottom: Ck,
+               horizontal: []
+             }
+           }
+         }(kk, ek, Ck)
```

#### 473. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10764-L10765` → after: `L12141-L12145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR12141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L12141-L12145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L12141-L12145) · [Before (L10764-L10765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10764-L10765)

```diff
-       function bg(ZZ) {
-         return tg(ZZ, vi)
+     function WS(kk) {
+       let ek = kk.scrollDOM.getBoundingClientRect();
+       return {
+         left: (kk.textDirection == Ve.LTR ? ek.left : ek.right - kk.scrollDOM.clientWidth * kk.scaleX) - kk.scrollDOM.scrollLeft * kk.scaleX,
+         top: ek.top - kk.scrollDOM.scrollTop * kk.scaleY
```

#### 474. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10768-L10769` → after: `L12149-L12164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR12149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L12149-L12164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L12149-L12164) · [Before (L10768-L10769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10768-L10769)

```diff
-       function Ag(ZZ) {
-         return tg(ZZ, zi)
+     function HS(kk, ek, Ck, Xk) {
+       let Sk = kk.coordsAtPos(ek, 2 * Ck);
+       if (!Sk) return Xk;
+       let Tk = kk.dom.getBoundingClientRect(),
+         wk = (Sk.top + Sk.bottom) / 2,
+         ik = kk.posAtCoords({
+           x: Tk.left + 1,
+           y: wk
+         }),
+         Gk = kk.posAtCoords({
+           x: Tk.right - 1,
+           y: wk
+         });
+       return null == ik || null == Gk ? Xk : {
+         from: Math.max(Xk.from, Math.min(ik, Gk)),
+         to: Math.min(Xk.to, Math.max(ik, Gk))
```

#### 475. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10771-L10773` → after: `L12166-L12172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR12166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L12166-L12172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L12166-L12172) · [Before (L10771-L10773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10771-L10773)

```diff
- 
-       function Wg(ZZ) {
-         return tg(ZZ, qi)
+     }
+     class vS {
+       constructor(kk, ek) {
+         this.view = kk, this.layer = ek, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
+           read: this.measure.bind(this),
+           write: this.draw.bind(this)
+         }, this.dom = kk.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), ek.above && this.dom.classList.add("cm-layer-above"), ek.class && this.dom.classList.add(ek.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this. … [truncated]
```

#### 476. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10775-L10777` → after: `L12174-L12175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR12174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L12174-L12175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L12174-L12175) · [Before (L10775-L10777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10775-L10777)

```diff
- 
-       function Sg(ZZ) {
-         return tg(ZZ, ni)
+       update(kk) {
+         kk.startState.facet(mS) != kk.state.facet(mS) && this.setOrder(kk.state), (this.layer.update(kk, this.dom) || kk.geometryChanged) && (this.scale(), kk.view.requestMeasure(this.measureReq))
```

#### 477. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10779-L10781` → after: `L12177-L12178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR12177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L12177-L12178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L12177-L12178) · [Before (L10779-L10781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10779-L10781)

```diff
- 
-       function Lg(ZZ) {
-         return tg(ZZ, Wi)
+       docViewUpdate(kk) {
+         !1 !== this.layer.updateOnDocViewUpdate && kk.requestMeasure(this.measureReq)
```

#### 478. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10783-L10786` → after: `L12180-L12184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR12180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L12180-L12184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L12180-L12184) · [Before (L10783-L10786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10783-L10786)

```diff
- 
-       function eg(ZZ) {
-         const fZ = tg(ZZ, oi);
-         if (fZ && fZ.typeExpression && fZ.typeExpression.type) return fZ
+       setOrder(kk) {
+         let ek = 0,
+           Ck = kk.facet(mS);
+         for (; ek < Ck.length && Ck[ek] != this.layer;) ek++;
+         this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - ek)
```

#### 479. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10788-L10791` → after: `L12186-L12187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR12186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L12186-L12187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L12186-L12187) · [Before (L10788-L10791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10788-L10791)

```diff
- 
-       function Mg(ZZ) {
-         let fZ = tg(ZZ, oi);
-         return !fZ && OX(ZZ) && (fZ = nZ(ag(ZZ), (ZZ => !!ZZ.typeExpression))), fZ && fZ.typeExpression && fZ.typeExpression.type
+       measure() {
+         return this.layer.markers(this.view)
```

#### 480. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10793-L10802` → after: `L12189-L12206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR12189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L12189-L12206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L12189-L12206) · [Before (L10793-L10802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10793-L10802)

```diff
- 
-       function Xg(ZZ) {
-         const fZ = Wg(ZZ);
-         if (fZ && fZ.typeExpression) return fZ.typeExpression.type;
-         const QZ = eg(ZZ);
-         if (QZ && QZ.typeExpression) {
-           const ZZ = QZ.typeExpression.type;
-           if (Nd(ZZ)) {
-             const fZ = nZ(ZZ.members, Zd);
-             return fZ && fZ.type
+       scale() {
+         let {
+           scaleX: kk,
+           scaleY: ek
+         } = this.view;
+         kk == this.scaleX && ek == this.scaleY || (this.scaleX = kk, this.scaleY = ek, this.dom.style.transform = `scale(${1/kk}, ${1/ek})`)
+       }
+       draw(kk) {
+         if (kk.length != this.drawn.length || kk.some(((kk, ek) => {
+             return Ck = kk, Xk = this.drawn[ek], !(Ck.constructor == Xk.constructor && Ck.eq(Xk));
+             var Ck, Xk
+           }))) {
+           let ek = this.dom.firstChild,
+             Ck = 0;
+           for (let Xk of kk) Xk.update && ek && Xk.constructor && this.drawn[Ck].constructor && Xk.update(ek, this.drawn[Ck]) ? (ek = ek.nextSibling, Ck++) : this.dom.insertBefore(Xk.draw(), ek);
+           for (; ek;) {
+ ... (2 more added lines; see GitHub link above)
```

#### 481. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10804` → after: `L12208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR12208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L12208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L12208) · [Before (L10804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10804)

```diff
-           if (pd(ZZ) || lt(ZZ)) return ZZ.type
+           this.drawn = kk, lk.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
```

#### 482. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10808-L10814` → after: `L12217-L12251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR12217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L12217-L12251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L12217-L12251) · [Before (L10808-L10814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10808-L10814)

```diff
-       function dg(ZZ, fZ) {
-         var QZ;
-         if (!bh(ZZ)) return NZ;
-         let aZ = null == (QZ = ZZ.jsDoc) ? void 0 : QZ.jsDocCache;
-         if (void 0 === aZ || fZ) {
-           const QZ = Ah(ZZ, fZ);
-           oa.assert(QZ.length < 2 || QZ[0] !== QZ[1]), aZ = iZ(QZ, (ZZ => jt(ZZ) ? ZZ.tags : ZZ)), fZ || (ZZ.jsDoc ?? (ZZ.jsDoc = []), ZZ.jsDoc.jsDocCache = aZ)
+     function OS(kk) {
+       return [Ne.define((ek => new vS(ek, kk))), mS.of(kk)]
+     }
+     const gS = Xk.o.define({
+       combine: kk => (0, Xk.R)(kk, {
+         cursorBlinkRate: 1200,
+         drawRangeCursor: !0,
+         iosSelectionHandles: !0
+       }, {
+         cursorBlinkRate: (kk, ek) => Math.min(kk, ek),
+         drawRangeCursor: (kk, ek) => kk || ek
+       })
+     });
+ 
+     function NS() {
+       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+ ... (19 more added lines; see GitHub link above)
```

#### 483. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10817-L10848` → after: `L12254-L12282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR12254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L12254-L12282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L12254-L12282) · [Before (L10817-L10848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10817-L10848)

```diff
-       }
- 
-       function Eg(ZZ) {
-         return dg(ZZ, !1)
-       }
- 
-       function tg(ZZ, fZ, QZ) {
-         return nZ(dg(ZZ, QZ), fZ)
-       }
- 
-       function ig(ZZ, fZ) {
-         return Eg(ZZ).filter(fZ)
-       }
- 
-       function Hg(ZZ, fZ) {
-         return Eg(ZZ).filter((ZZ => ZZ.kind === fZ))
- ... (16 more removed lines; see GitHub link above)
+       },
+       update(kk, ek) {
+         kk.transactions.some((kk => kk.selection)) && (ek.style.animationName = "cm-blink" == ek.style.animationName ? "cm-blink2" : "cm-blink");
+         let Ck = BS(kk);
+         return Ck && ko(kk.state, ek), kk.docChanged || kk.selectionSet || Ck
+       },
+       mount(kk, ek) {
+         ko(ek.state, kk)
+       },
+       class: "cm-cursorLayer"
+     });
+ 
+     function ko(kk, ek) {
+       ek.style.animationDuration = kk.facet(gS).cursorBlinkRate + "ms"
+     }
+     const eo = OS({
+ ... (13 more added lines; see GitHub link above)
```

#### 484. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10852-L10859` → after: `L12320-L12323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR12320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L12320-L12323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L12320-L12323) · [Before (L10852-L10859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10852-L10859)

```diff
-         if (qh(ZZ)) return oa.assert(321 === ZZ.parent.kind), iZ(ZZ.parent.tags, (ZZ => ni(ZZ) ? ZZ.typeParameters : void 0));
-         if (ZZ.typeParameters) return ZZ.typeParameters;
-         if (AH(ZZ) && ZZ.typeParameters) return ZZ.typeParameters;
-         if (qz(ZZ)) {
-           const fZ = qJ(ZZ);
-           if (fZ.length) return fZ;
-           const QZ = Mg(ZZ);
-           if (QZ && pd(QZ) && QZ.typeParameters) return QZ.typeParameters
+         update(kk) {
+           var ek;
+           let Ck = kk.state.field(So);
+           null == Ck ? null != this.cursor && (null === (ek = this.cursor) || void 0 === ek || ek.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (kk.startStat … [truncated]
```

#### 485. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10861-L10886` → after: `L12325-L12372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR12325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L12325-L12372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L12325-L12372) · [Before (L10861-L10886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10861-L10886)

```diff
-         return NZ
-       }
- 
-       function kg(ZZ) {
-         return ZZ.constraint ? ZZ.constraint : ni(ZZ.parent) && ZZ === ZZ.parent.typeParameters[0] ? ZZ.parent.constraint : void 0
-       }
- 
-       function Vg(ZZ) {
-         return 80 === ZZ.kind || 81 === ZZ.kind
-       }
- 
-       function Dg(ZZ) {
-         return 179 === ZZ.kind || 178 === ZZ.kind
-       }
- 
-       function Yg(ZZ) {
- ... (10 more removed lines; see GitHub link above)
+         readPos() {
+           let {
+             view: kk
+           } = this, ek = kk.state.field(So), Ck = null != ek && kk.coordsAtPos(ek);
+           if (!Ck) return null;
+           let Xk = kk.scrollDOM.getBoundingClientRect();
+           return {
+             left: Ck.left - Xk.left + kk.scrollDOM.scrollLeft * kk.scaleX,
+             top: Ck.top - Xk.top + kk.scrollDOM.scrollTop * kk.scaleY,
+             height: Ck.bottom - Ck.top
+           }
+         }
+         drawCursor(kk) {
+           if (this.cursor) {
+             let {
+               scaleX: ek,
+ ... (32 more added lines; see GitHub link above)
```

#### 486. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10888-L10890` → after: `L12374-L12403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR12374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L12374-L12403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L12374-L12403) · [Before (L10888-L10890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10888-L10890)

```diff
-       function Tg(ZZ) {
-         const fZ = ZZ.kind;
-         return !!(64 & ZZ.flags) && (212 === fZ || 213 === fZ || 214 === fZ || 236 === fZ)
+     function To() {
+       return [So, oo]
+     }
+ 
+     function wo(kk, ek, Ck, Xk, Sk) {
+       ek.lastIndex = 0;
+       for (let Tk, wk = kk.iterRange(Ck, Xk), ik = Ck; !wk.next().done; ik += wk.value.length)
+         if (!wk.lineBreak)
+           for (; Tk = ek.exec(wk.value);) Sk(ik + Tk.index, Tk)
+     }
+     class io {
+       constructor(kk) {
+         const {
+           regexp: ek,
+           decoration: Ck,
+           decorate: Xk,
+ ... (14 more added lines; see GitHub link above)
```

#### 487. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10892-L10894` → after: `L12405-L12427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR12405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L12405-L12427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L12405-L12427) · [Before (L10892-L10894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10892-L10894)

```diff
- 
-       function Rg(ZZ) {
-         return Tg(ZZ) && !yE(ZZ) && !!ZZ.questionDotToken
+       createDeco(kk) {
+         let ek = new Xk.w,
+           Ck = ek.add.bind(ek);
+         for (let {
+             from: Xk,
+             to: Sk
+           }
+           of
+           function(kk, ek) {
+             let Ck = kk.pCk;
+             if (1 == Ck.length && Ck[0].from == kk.viewport.from && Ck[0].to == kk.viewport.to) return Ck;
+             let Xk = [];
+             for (let {
+                 from: Sk,
+                 to: Tk
+               }
+ ... (7 more added lines; see GitHub link above)
```

#### 488. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10896-L10898` → after: `L12429-L12470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR12429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L12429-L12470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L12429-L12470) · [Before (L10896-L10898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10896-L10898)

```diff
- 
-       function mg(ZZ) {
-         return Rg(ZZ.parent) && ZZ.parent.expression === ZZ
+       updateDeco(kk, ek) {
+         let Ck = 1e9,
+           Xk = -1;
+         return kk.docChanged && kk.changes.iterChanges(((ek, Sk, Tk, wk) => {
+           wk >= kk.view.viewport.from && Tk <= kk.view.viewport.to && (Ck = Math.min(Tk, Ck), Xk = Math.max(wk, Xk))
+         })), kk.viewportMoved || Xk - Ck > 1e3 ? this.createDeco(kk.view) : Xk > -1 ? this.updateRange(kk.view, ek.map(kk.changes), Ck, Xk) : ek
+       }
+       updateRange(kk, ek, Ck, Xk) {
+         for (let Sk of kk.pCk) {
+           let Tk = Math.max(Sk.from, Ck),
+             wk = Math.min(Sk.to, Xk);
+           if (wk >= Tk) {
+             let Ck = kk.state.doc.lineAt(Tk),
+               Xk = Ck.to < wk ? kk.state.doc.lineAt(wk) : Ck,
+               ik = Math.max(Sk.from, Ck.from),
+               Gk = Math.min(Sk.to, Xk.to);
+ ... (26 more added lines; see GitHub link above)
```

#### 489. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10900-L10902` → after: `L12472-L12513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR12472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L12472-L12513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L12472-L12513) · [Before (L10900-L10902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10900-L10902)

```diff
- 
-       function lg(ZZ) {
-         return !Tg(ZZ.parent) || Rg(ZZ.parent) || ZZ !== ZZ.parent.expression
+     }
+     const Go = null != /x/.unicode ? "gu" : "g",
+       Vo = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", Go),
+       Yo = {
+         0: "null",
+         7: "bell",
+         8: "backspace",
+         10: "newline",
+         11: "vertical tab",
+         13: "carriage return",
+         27: "escape",
+         8203: "zero width space",
+         8204: "zero width non-joiner",
+         8205: "zero width joiner",
+         8206: "left-to-right mark",
+         8207: "right-to-left mark",
+ ... (26 more added lines; see GitHub link above)
```

#### 490. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10905-L10906` → after: `L12517-L12569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR12517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L12517-L12569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L12517-L12569) · [Before (L10905-L10906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10905-L10906)

```diff
-       function xg(ZZ) {
-         return 227 === ZZ.kind && 61 === ZZ.operatorToken.kind
+     function Qo() {
+       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       return [Ko.of(kk), Jo || (Jo = Ne.fromClass(class {
+         constructor(kk) {
+           this.view = kk, this.xe = rk.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(kk.state.facet(Ko)), this.xe = this.decorator.createDeco(kk)
+         }
+         makeDecorator(kk) {
+           return new io({
+             regexp: kk.specialChars,
+             decoration: (ek, Ck, Sk) => {
+               let {
+                 doc: Tk
+               } = Ck.state, wk = (0, Xk.N)(ek[0], 0);
+               if (9 == wk) {
+                 let kk = Tk.lineAt(Sk),
+                   ek = Ck.state.tabSize,
+ ... (37 more added lines; see GitHub link above)
```

#### 491. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10908-L10910` → after: `L12571-L12572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR12571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L12571-L12572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L12571-L12572) · [Before (L10908-L10910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10908-L10910)

```diff
- 
-       function wg(ZZ) {
-         return Gd(ZZ) && AX(ZZ.typeName) && "const" === ZZ.typeName.escapedText && !ZZ.typeArguments
+       ignoreEvent() {
+         return !1
```

#### 492. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10912-L10914` → after: `L12574-L12577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR12574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L12574-L12577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L12574-L12577) · [Before (L10912-L10914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10912-L10914)

```diff
- 
-       function jg(ZZ) {
-         return pH(ZZ, 8)
+     }
+     class xo extends qk {
+       constructor(kk) {
+         super(), this.width = kk
```

#### 493. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10916-L10918` → after: `L12579-L12580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR12579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L12579-L12580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L12579-L12580) · [Before (L10916-L10918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10916-L10918)

```diff
- 
-       function Bg(ZZ) {
-         return yE(ZZ) && !!(64 & ZZ.flags)
+       eq(kk) {
+         return kk.width == this.width
```

#### 494. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10920-L10922` → after: `L12582-L12584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR12582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L12582-L12584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L12582-L12584) · [Before (L10920-L10922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10920-L10922)

```diff
- 
-       function ZI(ZZ) {
-         return 253 === ZZ.kind || 252 === ZZ.kind
+       toDOM() {
+         let kk = document.createElement("span");
+         return kk.textContent = "\t", kk.className = "cm-tab", kk.style.width = this.width + "px", kk
```

#### 495. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10924-L10926` → after: `L12586-L12587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR12586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L12586-L12587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L12586-L12587) · [Before (L10924-L10926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10924-L10926)

```diff
- 
-       function fI(ZZ) {
-         return 281 === ZZ.kind || 280 === ZZ.kind
+       ignoreEvent() {
+         return !1
```

#### 496. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10929-L10930` → after: `L12591-L12635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR12591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L12591-L12635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L12591-L12635) · [Before (L10929-L10930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10929-L10930)

```diff
-       function QI(ZZ) {
-         return 349 === ZZ.kind || 342 === ZZ.kind
+     function co() {
+       return yo
+     }
+     const Ao = rk.line({
+         class: "cm-activeLine"
+       }),
+       yo = Ne.fromClass(class {
+         constructor(kk) {
+           this.xe = this.getDeco(kk)
+         }
+         update(kk) {
+           (kk.docChanged || kk.selectionSet) && (this.xe = this.getDeco(kk.view))
+         }
+         getDeco(kk) {
+           let ek = -1,
+             Ck = [];
+ ... (29 more added lines; see GitHub link above)
```

#### 497. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10932-L10934` → after: `L12637-L12638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR12637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L12637-L12638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L12637-L12638) · [Before (L10932-L10934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10932-L10934)

```diff
- 
-       function aI(ZZ) {
-         return ZZ >= 167
+       ignoreEvent() {
+         return !1
```

#### 498. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10937-L10939` → after: `L12642-L12741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR12642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L12642-L12741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L12642-L12741) · [Before (L10937-L10939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10937-L10939)

```diff
-       function sI(ZZ) {
-         return ZZ >= 0 && ZZ <= 166
-       }
+     function Ro(kk) {
+       let ek = Ne.fromClass(class {
+         constructor(ek) {
+           this.view = ek, this.placeholder = kk ? rk.set([rk.widget({
+             widget: new Uo(kk),
+             side: 1
+           }).range(0)]) : rk.none
+         }
+         get xe() {
+           return this.view.state.doc.length ? rk.none : this.placeholder
+         }
+       }, {
+         xe: kk => kk.xe
+       });
+       return "string" == typeof kk ? [ek, nS.contentAttributes.of({
+         "aria-placeholder": kk
+ ... (84 more added lines; see GitHub link above)
```

#### 499. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10941-L10942` → after: `L12743-L12804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR12743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L12743-L12804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L12743-L12804) · [Before (L10941-L10942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10941-L10942)

```diff
-       function GI(ZZ) {
-         return sI(ZZ.kind)
+     function bo() {
+       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+         [ek, Ck] = ao[kk.key || "Alt"],
+         Xk = Ne.fromClass(class {
+           constructor(kk) {
+             this.view = kk, this.isDown = !1
+           }
+           set(kk) {
+             this.isDown != kk && (this.isDown = kk, this.view.update([]))
+           }
+         }, {
+           eventObservers: {
+             keydown(kk) {
+               this.set(kk.keyCode == ek || Ck(kk))
+             },
+             keyup(kk) {
+ ... (46 more added lines; see GitHub link above)
```

#### 500. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10945-L10946` → after: `L12808-L12814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR12808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L12808-L12814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L12808-L12814) · [Before (L10945-L10946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10945-L10946)

```diff
-       function pI(ZZ) {
-         return Ef(ZZ, "pos") && Ef(ZZ, "end")
+     function jo(kk) {
+       let ek = kk.dom.ownerDocument.documentElement;
+       return {
+         top: 0,
+         left: 0,
+         bottom: ek.clientHeight,
+         right: ek.clientWidth
```

#### 501. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10949-L10950` → after: `L13006-L13084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13006-L13084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13006-L13084) · [Before (L10949-L10950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10949-L10950)

```diff
-       function yI(ZZ) {
-         return 9 <= ZZ && ZZ <= 15
+     function Do(kk, ek) {
+       let Ck = parseInt(kk.style.left, 10);
+       (isNaN(Ck) || Math.abs(ek - Ck) > 1) && (kk.style.left = ek + "px")
+     }
+     const Eo = nS.baseTheme({
+         ".cm-tooltip": {
+           zIndex: 500,
+           boxSizing: "border-box"
+         },
+         "&light .cm-tooltip": {
+           border: "1px solid #bbb",
+           backgroundColor: "#f5f5f5"
+         },
+         "&light .cm-tooltip-section:not(:first-child)": {
+           borderTop: "1px solid #bbb"
+         },
+ ... (63 more added lines; see GitHub link above)
```

#### 502. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10952-L10954` → after: `L13086-L13087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13086-L13087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13086-L13087) · [Before (L10952-L10954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10952-L10954)

```diff
- 
-       function rI(ZZ) {
-         return yI(ZZ.kind)
+       constructor(kk) {
+         this.view = kk, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new Mo(kk, to, ((kk, ek) => this.createHostedView(kk, ek)), (kk => kk.dom.remove()))
```

#### 503. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10956-L10966` → after: `L13089-L13091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13089-L13091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13089-L13091) · [Before (L10956-L10966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10956-L10966)

```diff
- 
-       function NI(ZZ) {
-         switch (ZZ.kind) {
-           case 211:
-           case 210:
-           case 14:
-           case 219:
-           case 232:
-             return !0
-         }
-         return !1
+       createHostedView(kk, ek) {
+         let Ck = kk.create(this.view);
+         return Ck.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(Ck.dom, ek ? ek.dom.nextSibling : this.dom.firstChild), this.mounted && Ck.mount && Ck.mount(this.view), Ck
```

#### 504. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10968-L10970` → after: `L13093-L13095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13093-L13095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13093-L13095) · [Before (L10968-L10970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10968-L10970)

```diff
- 
-       function gI(ZZ) {
-         return 15 <= ZZ && ZZ <= 18
+       mount(kk) {
+         for (let ek of this.manager.tooltipViews) ek.mount && ek.mount(kk);
+         this.mounted = !0
```

#### 505. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10972-L10974` → after: `L13097-L13098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13097-L13098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13097-L13098) · [Before (L10972-L10974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10972-L10974)

```diff
- 
-       function II(ZZ) {
-         return gI(ZZ.kind)
+       positioned(kk) {
+         for (let ek of this.manager.tooltipViews) ek.positioned && ek.positioned(kk)
```

#### 506. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10976-L10979` → after: `L13100-L13101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13100-L13101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13100-L13101) · [Before (L10976-L10979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10976-L10979)

```diff
- 
-       function CI(ZZ) {
-         const fZ = ZZ.kind;
-         return 17 === fZ || 18 === fZ
+       update(kk) {
+         this.manager.update(kk)
```

#### 507. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10981-L10983` → after: `L13103-L13105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13103-L13105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13103-L13105) · [Before (L10981-L10983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10981-L10983)

```diff
- 
-       function KI(ZZ) {
-         return st(ZZ) || rt(ZZ)
+       destroy() {
+         var kk;
+         for (let ek of this.manager.tooltipViews) null === (kk = ek.destroy) || void 0 === kk || kk.call(ek)
```

#### 508. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10985-L10995` → after: `L13107-L13113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13107-L13113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13107-L13113) · [Before (L10985-L10995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10985-L10995)

```diff
- 
-       function vI(ZZ) {
-         switch (ZZ.kind) {
-           case 277:
-             return ZZ.isTypeOnly || 156 === ZZ.parent.parent.phaseModifier;
-           case 275:
-             return 156 === ZZ.parent.phaseModifier;
-           case 274:
-             return 156 === ZZ.phaseModifier;
-           case 272:
-             return ZZ.isTypeOnly
+       passProp(kk) {
+         let ek;
+         for (let Ck of this.manager.tooltipViews) {
+           let Xk = Ck[kk];
+           if (void 0 !== Xk)
+             if (void 0 === ek) ek = Xk;
+             else if (ek !== Xk) return
```

#### 509. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10997` → after: `L13115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13115) · [Before (L10997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10997)

```diff
-         return !1
+         return ek
```

#### 510. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10999-L11009` → after: `L13117-L13118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13117-L13118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13117-L13118) · [Before (L10999-L11009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10999-L11009)

```diff
- 
-       function uI(ZZ) {
-         switch (ZZ.kind) {
-           case 282:
-             return ZZ.isTypeOnly || ZZ.parent.parent.isTypeOnly;
-           case 279:
-             return ZZ.isTypeOnly && !!ZZ.moduleSpecifier && !ZZ.exportClause;
-           case 281:
-             return ZZ.parent.isTypeOnly
-         }
-         return !1
+       get offset() {
+         return this.passProp("offset")
```

#### 511. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11011-L11013` → after: `L13120-L13121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13120-L13121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13120-L13121) · [Before (L11011-L11013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11011-L11013)

```diff
- 
-       function qI(ZZ) {
-         return vI(ZZ) || uI(ZZ)
+       get getCoords() {
+         return this.passProp("getCoords")
```

#### 512. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11015-L11017` → after: `L13123-L13124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13123-L13124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13123-L13124) · [Before (L11015-L11017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11015-L11017)

```diff
- 
-       function zI(ZZ) {
-         return void 0 !== PN(ZZ, qI)
+       get overlap() {
+         return this.passProp("overlap")
```

#### 513. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11019-L11021` → after: `L13126-L13127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13126-L13127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13126-L13127) · [Before (L11019-L11021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11019-L11021)

```diff
- 
-       function hI(ZZ) {
-         return 11 === ZZ.kind || gI(ZZ.kind)
+       get resize() {
+         return this.passProp("resize")
```

#### 514. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11023-L11025` → after: `L13129-L13192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13129-L13192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13129-L13192) · [Before (L11023-L11025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11023-L11025)

```diff
- 
-       function oI(ZZ) {
-         return yX(ZZ) || AX(ZZ)
+     }
+     const Ho = Io.compute([to], (kk => {
+       let ek = kk.facet(to);
+       return 0 === ek.length ? null : {
+         pos: Math.min(...ek.map((kk => kk.pos))),
+         end: Math.max(...ek.map((kk => {
+           var ek;
+           return null !== (ek = kk.end) && void 0 !== ek ? ek : kk.pos
+         }))),
+         create: Wo.create,
+         above: ek[0].above,
+         arrow: ek.some((kk => kk.arrow))
+       }
+     }));
+     class vo {
+       constructor(kk, ek, Ck, Xk, Sk) {
+ ... (48 more added lines; see GitHub link above)
```

#### 515. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11027-L11030` → after: `L13194-L13197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13194-L13197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13194-L13197) · [Before (L11027-L11030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11027-L11030)

```diff
- 
-       function nI(ZZ) {
-         var fZ;
-         return AX(ZZ) && void 0 !== (null == (fZ = ZZ.emitNode) ? void 0 : fZ.autoGenerate)
+       get tooltip() {
+         let kk = this.view.plugin(ho),
+           ek = kk ? kk.manager.tooltips.findIndex((kk => kk.create == Wo.create)) : -1;
+         return ek > -1 ? kk.manager.tooltipViews[ek] : null
```

#### 516. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11032-L11035` → after: `L13199-L13239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13199-L13239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13199-L13239) · [Before (L11032-L11035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11032-L11035)

```diff
- 
-       function JI(ZZ) {
-         var fZ;
-         return WX(ZZ) && void 0 !== (null == (fZ = ZZ.emitNode) ? void 0 : fZ.autoGenerate)
+       mousemove(kk) {
+         var ek, Ck;
+         this.lastMove = {
+           x: kk.clientX,
+           y: kk.clientY,
+           target: kk.target,
+           time: Date.now()
+         }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
+         let {
+           active: Xk,
+           tooltip: Sk
+         } = this;
+         if (Xk.length && Sk && ! function(kk, ek) {
+             let Ck, {
+               left: Xk,
+               right: Sk,
+ ... (25 more added lines; see GitHub link above)
```

#### 517. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11037-L11040` → after: `L13241-L13253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13241-L13253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13241-L13253) · [Before (L11037-L11040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11037-L11040)

```diff
- 
-       function cI(ZZ) {
-         const fZ = ZZ.emitNode.autoGenerate.flags;
-         return !!(32 & fZ) && !!(16 & fZ) && !!(8 & fZ)
+       mouseleave(kk) {
+         clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
+         let {
+           active: ek
+         } = this;
+         if (ek.length) {
+           let {
+             tooltip: ek
+           } = this;
+           ek && ek.dom.contains(kk.relatedTarget) ? this.watchTooltipLeave(ek.dom) : this.view.dispatch({
+             effects: this.setHover.of([])
+           })
+         }
```

#### 518. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11042-L11044` → after: `L13255-L13261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13255-L13261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13255-L13261) · [Before (L11042-L11044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11042-L11044)

```diff
- 
-       function bI(ZZ) {
-         return (RX(ZZ) || TI(ZZ)) && WX(ZZ.name)
+       watchTooltipLeave(kk) {
+         let ek = Ck => {
+           kk.removeEventListener("mouseleave", ek), this.active.length && !this.view.dom.contains(Ck.relatedTarget) && this.view.dispatch({
+             effects: this.setHover.of([])
+           })
+         };
+         kk.addEventListener("mouseleave", ek)
```

#### 519. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11046-L11048` → after: `L13263-L13264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13263-L13264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13263-L13264) · [Before (L11046-L11048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11046-L11048)

```diff
- 
-       function AI(ZZ) {
-         return td(ZZ) && WX(ZZ.name)
+       destroy() {
+         clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
```

#### 520. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11051-L11097` → after: `L13269-L13344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13269-L13344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13269-L13344) · [Before (L11051-L11097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11051-L11097)

```diff
-       function WI(ZZ) {
-         switch (ZZ) {
-           case 128:
-           case 129:
-           case 134:
-           case 87:
-           case 138:
-           case 90:
-           case 95:
-           case 103:
-           case 125:
-           case 123:
-           case 124:
-           case 148:
-           case 126:
-           case 147:
- ... (31 more removed lines; see GitHub link above)
+     function Oo(kk) {
+       let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         Ck = Xk.C.define(),
+         Sk = Xk.D.define({
+           create: () => [],
+           update(kk, Sk) {
+             if (kk.length && (ek.hideOnChange && (Sk.docChanged || Sk.selection) ? kk = [] : ek.hideOn && (kk = kk.filter((kk => !ek.hideOn(Sk, kk)))), Sk.docChanged)) {
+               let ek = [];
+               for (let Ck of kk) {
+                 let kk = Sk.changes.mapPos(Ck.pos, -1, Xk.s.TrackDel);
+                 if (null != kk) {
+                   let Xk = Object.assign(Object.create(null), Ck);
+                   Xk.pos = kk, null != Xk.end && (Xk.end = Sk.changes.mapPos(Xk.end)), ek.push(Xk)
+                 }
+               }
+               kk = ek
+ ... (60 more added lines; see GitHub link above)
```

#### 521. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11099-L11101` → after: `L13346-L13347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13346-L13347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13346-L13347) · [Before (L11099-L11101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11099-L11101)

```diff
- 
-       function EI(ZZ) {
-         return !!ZZ && UI(ZZ.kind)
+       destroy() {
+         this.top.sync([]), this.bottom.sync([])
```

#### 522. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11104-L11105` → after: `L13431-L13457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13431-L13457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13431-L13457) · [Before (L11104-L11105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11104-L11105)

```diff
-       function tI(ZZ) {
-         return !!ZZ && (UI(ZZ.kind) || xX(ZZ))
+           function wk(ek) {
+             Tk.contains(Tk.ownerDocument.activeElement) && kk.focus(), Ck(ek)
+           }
+           return Tk.classList.add("cm-dialog"), {
+             dom: Tk,
+             top: ek.top,
+             mount: () => {
+               if (ek.focus) {
+                 let kk;
+                 kk = "string" == typeof ek.focus ? Xk.querySelector(ek.focus) : Xk.querySelector("input") || Xk.querySelector("button"), kk && "select" in kk ? kk.select() : kk && "focus" in kk && kk.focus()
+               }
+             }
+           }
+         }(kk, ek, Ck);
+       kk.state.field(oT, !1) ? kk.dispatch({
+         effects: TT.of(Tk)
+ ... (11 more added lines; see GitHub link above)
```

#### 523. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11107-L11109` → after: `L13459-L13472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13459-L13472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13459-L13472) · [Before (L11107-L11109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11107-L11109)

```diff
- 
-       function iI(ZZ) {
-         return ZZ && PI(ZZ.kind)
+     }
+     const oT = Xk.D.define({
+         create: () => [],
+         update(kk, ek) {
+           for (let Ck of ek.effects) Ck.is(TT) ? kk = [Ck.value].concat(kk) : Ck.is(wT) && (kk = kk.filter((kk => kk != Ck.value)));
+           return kk
+         },
+         provide: kk => XT.computeN([kk], (ek => ek.field(kk)))
+       }),
+       TT = Xk.C.define(),
+       wT = Xk.C.define();
+     class iT extends Xk.B {
+       compare(kk) {
+         return this == kk || this.constructor == kk.constructor && this.eq(kk)
```

#### 524. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11111-L11113` → after: `L13474-L13475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13474-L13475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13474-L13475) · [Before (L11111-L11113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11111-L11113)

```diff
- 
-       function HI(ZZ) {
-         return 112 === ZZ.kind || 97 === ZZ.kind
+       eq(kk) {
+         return !1
```

#### 525. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11116-L11127` → after: `L13497-L13572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13497-L13572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13497-L13572) · [Before (L11116-L11127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11116-L11127)

```diff
-       function PI(ZZ) {
-         switch (ZZ) {
-           case 263:
-           case 175:
-           case 177:
-           case 178:
-           case 179:
-           case 219:
-           case 220:
-             return !0;
-           default:
-             return !1
+     function uT(kk) {
+       return [QT(), dT.of({
+         ...YT,
+         ...kk
+       })]
+     }
+     const KT = Xk.o.define({
+       combine: kk => kk.some((kk => kk))
+     });
+ 
+     function QT(kk) {
+       let ek = [JT];
+       return kk && !1 === kk.fixed && ek.push(KT.of(!0)), ek
+     }
+     const JT = Ne.fromClass(class {
+       constructor(kk) {
+ ... (60 more added lines; see GitHub link above)
```

#### 526. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11130-L11143` → after: `L13576-L13591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13576-L13591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13576-L13591) · [Before (L11130-L11143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11130-L11143)

```diff
- 
-       function UI(ZZ) {
-         switch (ZZ) {
-           case 174:
-           case 180:
-           case 324:
-           case 181:
-           case 182:
-           case 185:
-           case 318:
-           case 186:
-             return !0;
-           default:
-             return PI(ZZ)
+       destroy() {
+         for (let kk of this.gutters) kk.destroy();
+         this.dom.remove(), this.domAfter && this.domAfter.remove()
+       }
+     }, {
+       provide: kk => nS.scrollMargins.of((ek => {
+         let Ck = ek.plugin(kk);
+         if (!Ck || 0 == Ck.gutters.length || !Ck.fixed) return null;
+         let Xk = Ck.dom.offsetWidth * ek.scaleX,
+           Sk = Ck.domAfter ? Ck.domAfter.offsetWidth * ek.scaleX : 0;
+         return ek.textDirection == Ve.LTR ? {
+           left: Xk,
+           right: Sk
+         } : {
+           right: Xk,
+           left: Sk
```

#### 527. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11145-L11158` → after: `L13593-L13594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13593-L13594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13593-L13594) · [Before (L11145-L11158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11145-L11158)

```diff
-       }
- 
-       function kI(ZZ) {
-         return it(ZZ) || YE(ZZ) || vE(ZZ) && EI(ZZ.parent)
-       }
- 
-       function VI(ZZ) {
-         const fZ = ZZ.kind;
-         return 177 === fZ || 173 === fZ || 175 === fZ || 178 === fZ || 179 === fZ || 182 === fZ || 176 === fZ || 241 === fZ
-       }
- 
-       function DI(ZZ) {
-         return ZZ && (264 === ZZ.kind || 232 === ZZ.kind)
-       }
+       }))
+     });
```

#### 528. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11160-L11162` → after: `L13596-L13598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13596-L13598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13596-L13598) · [Before (L11160-L11162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11160-L11162)

```diff
-       function YI(ZZ) {
-         return ZZ && (178 === ZZ.kind || 179 === ZZ.kind)
-       }
+     function PT(kk) {
+       return Array.isArray(kk) ? kk : [kk]
+     }
```

#### 529. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11164-L11165` → after: `L13600-L13605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13600-L13605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13600-L13605) · [Before (L11164-L11165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11164-L11165)

```diff
-       function OI(ZZ) {
-         return RX(ZZ) && tJ(ZZ)
+     function xT(kk, ek, Ck) {
+       for (; kk.value && kk.from <= Ck;) kk.from == Ck && ek.push(kk.value), kk.next()
+     }
+     class cT {
+       constructor(kk, ek, Ck) {
+         this.gutter = kk, this.height = Ck, this.i = 0, this.cursor = Xk.z.iter(kk.markers, ek.from)
```

#### 530. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11167-L11169` → after: `L13607-L13655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13607-L13655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13607-L13655) · [Before (L11167-L11169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11167-L11169)

```diff
- 
-       function FI(ZZ) {
-         return qz(ZZ) && JL(ZZ) ? (!Rz(ZZ) || !Kc(ZZ.expression)) && !lz(ZZ, !0) : ZZ.parent && DI(ZZ.parent) && RX(ZZ) && !tJ(ZZ)
+       addElement(kk, ek, Ck) {
+         let {
+           gutter: Xk
+         } = this, Sk = (ek.top - this.height) / kk.scaleY, Tk = ek.height / kk.scaleY;
+         if (this.i == Xk.elements.length) {
+           let ek = new yT(kk, Tk, Sk, Ck);
+           Xk.elements.push(ek), Xk.dom.appendChild(ek.dom)
+         } else Xk.elements[this.i].update(kk, Tk, Sk, Ck);
+         this.height = ek.bottom, this.i++
+       }
+       line(kk, ek, Ck) {
+         let Xk = [];
+         xT(this.cursor, Xk, ek.from), Ck.length && (Xk = Xk.concat(Ck));
+         let Sk = this.gutter.config.lineMarker(kk, ek, Xk);
+         Sk && Xk.unshift(Sk);
+         let Tk = this.gutter;
+ ... (33 more added lines; see GitHub link above)
```

#### 531. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11171-L11179` → after: `L13657-L13661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13657-L13661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13657-L13661) · [Before (L11171-L11179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11171-L11179)

```diff
- 
-       function TI(ZZ) {
-         switch (ZZ.kind) {
-           case 175:
-           case 178:
-           case 179:
-             return !0;
-           default:
-             return !1
+       update(kk) {
+         let ek = this.markers;
+         if (this.markers = PT(this.config.markers(kk.view)), this.spacer && this.config.updateSpacer) {
+           let ek = this.config.updateSpacer(this.spacer.markers[0], kk);
+           ek != this.spacer.markers[0] && this.spacer.update(kk.view, 0, 0, [ek])
```

#### 532. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11182-L11198` → after: `L13666-L13667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13666-L13667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13666-L13667) · [Before (L11182-L11198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11182-L11198)

```diff
- 
-       function RI(ZZ) {
-         return eI(ZZ) || FX(ZZ)
-       }
- 
-       function mI(ZZ) {
-         const fZ = ZZ.kind;
-         return 181 === fZ || 180 === fZ || 172 === fZ || 174 === fZ || 182 === fZ || 178 === fZ || 179 === fZ || 355 === fZ
-       }
- 
-       function lI(ZZ) {
-         return mI(ZZ) || VI(ZZ)
-       }
- 
-       function xI(ZZ) {
-         const fZ = ZZ.kind;
- ... (1 more removed lines; see GitHub link above)
+       destroy() {
+         for (let kk of this.elements) kk.destroy()
```

#### 533. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11200-L11202` → after: `L13669-L13672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13669-L13672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13669-L13672) · [Before (L11200-L11202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11200-L11202)

```diff
- 
-       function wI(ZZ) {
-         return Sb(ZZ.kind)
+     }
+     class yT {
+       constructor(kk, ek, Ck, Xk) {
+         this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(kk, ek, Ck, Xk)
```

#### 534. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11204-L11208` → after: `L13674-L13679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13674-L13679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13674-L13679) · [Before (L11204-L11208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11204-L11208)

```diff
- 
-       function jI(ZZ) {
-         switch (ZZ.kind) {
-           case 185:
-           case 186:
+       update(kk, ek, Ck, Xk) {
+         this.height != ek && (this.height = ek, this.dom.style.height = ek + "px"), this.above != Ck && (this.dom.style.marginTop = (this.above = Ck) ? Ck + "px" : ""),
+           function(kk, ek) {
+             if (kk.length != ek.length) return !1;
+             for (let Ck = 0; Ck < kk.length; Ck++)
+               if (!kk[Ck].compare(ek[Ck])) return !1;
```

#### 535. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11210-L11211` → after: `L13681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13681) · [Before (L11210-L11211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11210-L11211)

```diff
-         }
-         return !1
+           }(this.markers, Xk) || this.setMarkers(kk, Xk)
```

#### 536. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11213-L11217` → after: `L13683-L13708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13683-L13708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13683-L13708) · [Before (L11213-L11217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11213-L11217)

```diff
- 
-       function BI(ZZ) {
-         if (ZZ) {
-           const fZ = ZZ.kind;
-           return 208 === fZ || 207 === fZ
+       setMarkers(kk, ek) {
+         let Ck = "cm-gutterElement",
+           Xk = this.dom.firstChild;
+         for (let Sk = 0, Tk = 0;;) {
+           let wk = Tk,
+             ik = Sk < ek.length ? ek[Sk++] : null,
+             Gk = !1;
+           if (ik) {
+             let kk = ik.elementClass;
+             kk && (Ck += " " + kk);
+             for (let ek = Tk; ek < this.markers.length; ek++)
+               if (this.markers[ek].compare(ik)) {
+                 wk = ek, Gk = !0;
+                 break
+               }
+           } else wk = this.markers.length;
+ ... (10 more added lines; see GitHub link above)
```

#### 537. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11219` → after: `L13710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13710) · [Before (L11219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11219)

```diff
-         return !1
+         this.dom.className = Ck, this.markers = ek
```

#### 538. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11221-L11224` → after: `L13712-L13713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13712-L13713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13712-L13713) · [Before (L11221-L11224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11221-L11224)

```diff
- 
-       function ZC(ZZ) {
-         const fZ = ZZ.kind;
-         return 210 === fZ || 211 === fZ
+       destroy() {
+         this.setMarkers(null, [])
```

#### 539. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11227-L11229` → after: `L13796-L13876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13796-L13876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13796-L13876) · [Before (L11227-L11229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11227-L11229)

```diff
-       function fC(ZZ) {
-         const fZ = ZZ.kind;
-         return 209 === fZ || 233 === fZ
+     function rT() {
+       return bT
+     }
+   },
+   55401: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       d: () => Xk,
+       f: () => Kk,
+       h: () => wk,
+       j: () => Yk,
+       n: () => Vk,
+       o: () => Mk,
+       q: () => Lk,
+       s: () => jk,
+       u: () => Qk
+     });
+ ... (65 more added lines; see GitHub link above)
```

#### 540. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11231-L11239` → after: `L13878-L13879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13878-L13879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13878-L13879) · [Before (L11231-L11239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11231-L11239)

```diff
- 
-       function QC(ZZ) {
-         switch (ZZ.kind) {
-           case 261:
-           case 170:
-           case 209:
-             return !0
-         }
-         return !1
+       prop(kk) {
+         return this.props[kk.id]
```

#### 541. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11241-L11243` → after: `L13881-L13882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13881-L13882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13881-L13882) · [Before (L11241-L11243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11241-L11243)

```diff
- 
-       function aC(ZZ) {
-         return tE(ZZ) || OX(ZZ) || pC(ZZ) || rC(ZZ)
+       get isTop() {
+         return (1 & this.flags) > 0
```

#### 542. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11245-L11247` → after: `L13884-L13885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13884-L13885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13884-L13885) · [Before (L11245-L11247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11245-L11247)

```diff
- 
-       function sC(ZZ) {
-         return GC(ZZ) || yC(ZZ)
+       get isSkipped() {
+         return (2 & this.flags) > 0
```

#### 543. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11249-L11256` → after: `L13887-L13888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13887-L13888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13887-L13888) · [Before (L11249-L11256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11249-L11256)

```diff
- 
-       function GC(ZZ) {
-         switch (ZZ.kind) {
-           case 207:
-           case 211:
-             return !0
-         }
-         return !1
+       get isError() {
+         return (4 & this.flags) > 0
```

#### 544. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11258-L11267` → after: `L13890-L13891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13890-L13891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13890-L13891) · [Before (L11258-L11267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11258-L11267)

```diff
- 
-       function pC(ZZ) {
-         switch (ZZ.kind) {
-           case 209:
-           case 304:
-           case 305:
-           case 306:
-             return !0
-         }
-         return !1
+       get isAnonymous() {
+         return (8 & this.flags) > 0
```

#### 545. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11269-L11274` → after: `L13893-L13897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13893-L13897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13893-L13897) · [Before (L11269-L11274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11269-L11274)

```diff
- 
-       function yC(ZZ) {
-         switch (ZZ.kind) {
-           case 208:
-           case 210:
-             return !0
+       is(kk) {
+         if ("string" == typeof kk) {
+           if (this.name == kk) return !0;
+           let ek = this.prop(wk.group);
+           return !!ek && ek.indexOf(kk) > -1
```

#### 546. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11276` → after: `L13899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13899) · [Before (L11276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11276)

```diff
-         return !1
+         return this.id == kk
```

#### 547. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11278-L11289` → after: `L13901-L13909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13901-L13909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13901-L13909) · [Before (L11278-L11289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11278-L11289)

```diff
- 
-       function rC(ZZ) {
-         switch (ZZ.kind) {
-           case 209:
-           case 233:
-           case 231:
-           case 210:
-           case 211:
-           case 80:
-           case 212:
-           case 213:
-             return !0
+       static match(kk) {
+         let ek = Object.create(null);
+         for (let Ck in kk)
+           for (let Xk of Ck.split(" ")) ek[Xk] = kk[Ck];
+         return kk => {
+           for (let Ck = kk.prop(wk.group), Xk = -1; Xk < (Ck ? Ck.length : 0); Xk++) {
+             let Sk = ek[Xk < 0 ? kk.name : Ck[Xk]];
+             if (Sk) return Sk
+           }
```

#### 548. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11293-L11296` → after: `L13912-L13918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13912-L13918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13912-L13918) · [Before (L11293-L11296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11293-L11296)

```diff
- 
-       function NC(ZZ) {
-         const fZ = ZZ.kind;
-         return 212 === fZ || 167 === fZ || 206 === fZ
+     }
+     Vk.none = new Vk("", Object.create(null), 0, 8);
+     class Yk {
+       constructor(kk) {
+         this.types = kk;
+         for (let ek = 0; ek < kk.length; ek++)
+           if (kk[ek].id != ek) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
```

#### 549. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11298-L11301` → after: `L13920-L13936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13920-L13936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13920-L13936) · [Before (L11298-L11301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11298-L11301)

```diff
- 
-       function gC(ZZ) {
-         const fZ = ZZ.kind;
-         return 212 === fZ || 167 === fZ
+       extend() {
+         let kk = [];
+         for (var ek = arguments.length, Ck = new Array(ek), Xk = 0; Xk < ek; Xk++) Ck[Xk] = arguments[Xk];
+         for (let Sk of this.types) {
+           let ek = null;
+           for (let kk of Ck) {
+             let Ck = kk(Sk);
+             if (Ck) {
+               ek || (ek = Object.assign({}, Sk.props));
+               let kk = Ck[1],
+                 Xk = Ck[0];
+               Xk.combine && Xk.id in ek && (kk = Xk.combine(ek[Xk.id], kk)), ek[Xk.id] = kk
+             }
+           }
+           kk.push(ek ? new Vk(Sk.name, ek, Sk.id, Sk.flags) : Sk)
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 550. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11303-L11305` → after: `L13938-L13950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13938-L13950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13938-L13950) · [Before (L11303-L11305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11303-L11305)

```diff
- 
-       function IC(ZZ) {
-         return CC(ZZ) || xS(ZZ)
+     }
+     const dk = new WeakMap,
+       uk = new WeakMap;
+     var Kk;
+     ! function(kk) {
+       kk[kk.ExcludeBuffers = 1] = "ExcludeBuffers", kk[kk.IncludeAnonymous = 2] = "IncludeAnonymous", kk[kk.IgnoreMounts = 4] = "IgnoreMounts", kk[kk.IgnoreOverlays = 8] = "IgnoreOverlays", kk[kk.EnterBracketed = 16] = "EnterBracketed"
+     }(Kk || (Kk = {}));
+     class Qk {
+       constructor(kk, ek, Ck, Xk, Sk) {
+         if (this.type = kk, this.children = ek, this.positions = Ck, this.length = Xk, this.props = null, Sk && Sk.length) {
+           this.props = Object.create(null);
+           for (let [kk, ek] of Sk) this.props["number" == typeof kk ? kk : kk.id] = ek
+         }
```

#### 551. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11307-L11321` → after: `L13952-L13958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13952-L13958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13952-L13958) · [Before (L11307-L11321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11307-L11321)

```diff
- 
-       function CC(ZZ) {
-         switch (ZZ.kind) {
-           case 214:
-           case 215:
-           case 216:
-           case 171:
-           case 287:
-           case 286:
-           case 290:
-             return !0;
-           case 227:
-             return 104 === ZZ.operatorToken.kind;
-           default:
-             return !1
+       toString() {
+         let kk = ik.get(this);
+         if (kk && !kk.overlay) return kk.tree.toString();
+         let ek = "";
+         for (let Ck of this.children) {
+           let kk = Ck.toString();
+           kk && (ek && (ek += ","), ek += kk)
```

#### 552. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11324-L11326` → after: `L13962-L13964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13962-L13964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13962-L13964) · [Before (L11324-L11326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11324-L11326)

```diff
- 
-       function KC(ZZ) {
-         return 214 === ZZ.kind || 215 === ZZ.kind
+       cursor() {
+         let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return new Zk(this.topNode, kk)
```

#### 553. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11328-L11331` → after: `L13966-L13970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13966-L13970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13966-L13970) · [Before (L11328-L11331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11328-L11331)

```diff
- 
-       function vC(ZZ) {
-         const fZ = ZZ.kind;
-         return 229 === fZ || 15 === fZ
+       cursorAt(kk) {
+         let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           Ck = dk.get(this) || this.topNode,
+           Xk = new Zk(Ck);
+         return Xk.moveTo(kk, ek), dk.set(this, Xk._tree), Xk
```

#### 554. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11333-L11335` → after: `L13972-L13973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13972-L13973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13972-L13973) · [Before (L11333-L11335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11333-L11335)

```diff
- 
-       function uC(ZZ) {
-         return qC(jg(ZZ).kind)
+       get topNode() {
+         return new yk(this, 0, 0, null)
```

#### 555. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11337-L11374` → after: `L13975-L13978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13975-L13978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13975-L13978) · [Before (L11337-L11374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11337-L11374)

```diff
- 
-       function qC(ZZ) {
-         switch (ZZ) {
-           case 212:
-           case 213:
-           case 215:
-           case 214:
-           case 285:
-           case 286:
-           case 289:
-           case 216:
-           case 210:
-           case 218:
-           case 211:
-           case 232:
-           case 219:
- ... (22 more removed lines; see GitHub link above)
+       resolve(kk) {
+         let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           Ck = ck(dk.get(this) || this.topNode, kk, ek, !1);
+         return dk.set(this, Ck), Ck
```

#### 556. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11376-L11378` → after: `L13980-L13983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13980-L13983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13980-L13983) · [Before (L11376-L11378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11376-L11378)

```diff
- 
-       function zC(ZZ) {
-         return hC(jg(ZZ).kind)
+       resolveInner(kk) {
+         let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           Ck = ck(uk.get(this) || this.topNode, kk, ek, !0);
+         return uk.set(this, Ck), Ck
```

#### 557. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11380-L11393` → after: `L13985-L14000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR13985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L13985-L14000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L13985-L14000) · [Before (L11380-L11393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11380-L11393)

```diff
- 
-       function hC(ZZ) {
-         switch (ZZ) {
-           case 225:
-           case 226:
-           case 221:
-           case 222:
-           case 223:
-           case 224:
-           case 217:
-             return !0;
-           default:
-             return qC(ZZ)
-         }
+       resolveStack(kk) {
+         return function(kk, ek, Ck) {
+           let Xk = kk.resolveInner(ek, Ck),
+             Sk = null;
+           for (let Tk = Xk instanceof yk ? Xk : Xk.context.parent; Tk; Tk = Tk.parent)
+             if (Tk.index < 0) {
+               let kk = Tk.parent;
+               (Sk || (Sk = [Xk])).push(kk.resolve(ek, Ck)), Tk = kk
+             } else {
+               let kk = ik.get(Tk.tree);
+               if (kk && kk.overlay && kk.overlay[0].from <= ek && kk.overlay[kk.overlay.length - 1].to >= ek) {
+                 let wk = new yk(kk.tree, kk.overlay[0].from + Tk.from, -1, Tk);
+                 (Sk || (Sk = [Xk])).push(ck(wk, ek, Ck, !1))
+               }
+             } return Sk ? nk(Sk) : Xk
+         }(this, kk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
```

#### 558. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11395-L11403` → after: `L14002-L14018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14002-L14018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14002-L14018) · [Before (L11395-L11403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11395-L11403)

```diff
- 
-       function oC(ZZ) {
-         switch (ZZ.kind) {
-           case 226:
-             return !0;
-           case 225:
-             return 46 === ZZ.operator || 47 === ZZ.operator;
-           default:
-             return !1
+       iterate(kk) {
+         let {
+           enter: ek,
+           leave: Ck,
+           from: Xk = 0,
+           to: Sk = this.length
+         } = kk, Tk = kk.mode || 0, wk = (Tk & Kk.IncludeAnonymous) > 0;
+         for (let ik = this.cursor(Tk | Kk.IncludeAnonymous);;) {
+           let kk = !1;
+           if (ik.from <= Sk && ik.to >= Xk && (!wk && ik.type.isAnonymous || !1 !== ek(ik))) {
+             if (ik.firstChild()) continue;
+             kk = !0
+           }
+           for (; kk && Ck && (wk || !ik.type.isAnonymous) && Ck(ik), !ik.nextSibling();) {
+             if (!ik.parent()) return;
+             kk = !0
+ ... (1 more added lines; see GitHub link above)
```

#### 559. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11406-L11416` → after: `L14021-L14022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14021-L14022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14021-L14022) · [Before (L11406-L11416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11406-L11416)

```diff
- 
-       function nC(ZZ) {
-         switch (ZZ.kind) {
-           case 106:
-           case 112:
-           case 97:
-           case 225:
-             return !0;
-           default:
-             return rI(ZZ)
-         }
+       prop(kk) {
+         return kk.perNode ? this.props ? this.props[kk.id] : void 0 : this.type.prop(kk)
```

#### 560. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11418-L11436` → after: `L14024-L14028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14024-L14028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14024-L14028) · [Before (L11418-L11436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11418-L11436)

```diff
- 
-       function JC(ZZ) {
-         return function(ZZ) {
-           switch (ZZ) {
-             case 228:
-             case 230:
-             case 220:
-             case 227:
-             case 231:
-             case 235:
-             case 233:
-             case 357:
-             case 356:
-             case 239:
-               return !0;
-             default:
- ... (3 more removed lines; see GitHub link above)
+       get propValues() {
+         let kk = [];
+         if (this.props)
+           for (let ek in this.props) kk.push([+ek, this.props[ek]]);
+         return kk
```

#### 561. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11438-L11441` → after: `L14030-L14032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14030-L14032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14030-L14032) · [Before (L11438-L11441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11438-L11441)

```diff
- 
-       function cC(ZZ) {
-         const fZ = ZZ.kind;
-         return 217 === fZ || 235 === fZ
+       balance() {
+         let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         return this.children.length <= 8 ? this : rk(Vk.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((kk, ek, Ck) => new Qk(this.type, kk, ek, Ck, this.propValues)), kk.makeTree || ((kk, ek, Ck) => new Qk(Vk.none, kk, ek, Ck)))
```

#### 562. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11444-L11460` → after: `L14045-L14084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14045-L14084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14045-L14084) · [Before (L11444-L11460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11444-L11460)

```diff
-       function bC(ZZ, fZ) {
-         switch (ZZ.kind) {
-           case 249:
-           case 250:
-           case 251:
-           case 247:
-           case 248:
-             return !0;
-           case 257:
-             return fZ && bC(ZZ.statement, fZ)
-         }
-         return !1
-       }
- 
-       function AC(ZZ) {
-         return Gt(ZZ) || pt(ZZ)
- ... (1 more removed lines; see GitHub link above)
+           function Kk(kk, ek, Ck, Xk, wk, Qk) {
+             let {
+               id: Jk,
+               start: lk,
+               end: pk,
+               size: nk
+             } = Vk, fk = uk, Zk = dk;
+             if (nk < 0) {
+               if (Vk.next(), -1 == nk) {
+                 let ek = ik[Jk];
+                 return Ck.push(ek), void Xk.push(lk - kk)
+               }
+               if (-3 == nk) return void(dk = Jk);
+               if (-4 == nk) return void(uk = Jk);
+               throw new RangeError(`Unrecognized record size: ${nk}`)
+             }
+ ... (24 more added lines; see GitHub link above)
```

#### 563. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11462-L11464` → after: `L14086-L14109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14086-L14109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14086-L14109) · [Before (L11462-L11464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11462-L11464)

```diff
-       function WC(ZZ) {
-         return mZ(ZZ, AC)
-       }
+           function xk(kk, ek, Ck, Xk) {
+             let wk = [],
+               ik = 0,
+               Gk = -1;
+             for (; Vk.pos > ek;) {
+               let {
+                 id: kk,
+                 start: ek,
+                 end: Ck,
+                 size: Xk
+               } = Vk;
+               if (Xk > 4) Vk.next();
+               else {
+                 if (Gk > -1 && ek < Gk) break;
+                 Gk < 0 && (Gk = Ck - Tk), wk.push(kk, ek, Ck), ik++, Vk.next()
+               }
+ ... (8 more added lines; see GitHub link above)
```

#### 564. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11466-L11468` → after: `L14111-L14121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14111-L14121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14111-L14121) · [Before (L11466-L11468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11466-L11468)

```diff
-       function SC(ZZ) {
-         return !Iu(ZZ) && !Gt(ZZ) && !LJ(ZZ, 32) && !Fv(ZZ)
-       }
+           function ck(kk, ek) {
+             return (Ck, Xk, Sk) => {
+               let Tk, ik, Gk = 0,
+                 Vk = Ck.length - 1;
+               if (Vk >= 0 && (Tk = Ck[Vk]) instanceof Qk) {
+                 if (!Vk && Tk.type == kk && Tk.length == Sk) return Tk;
+                 (ik = Tk.prop(wk.lookAhead)) && (Gk = Xk[Vk] + Tk.length + ik)
+               }
+               return yk(kk, Ck, Xk, Sk, Gk, ek)
+             }
+           }
```

#### 565. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11470-L11472` → after: `L14123-L14128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14123-L14128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14123-L14128) · [Before (L11470-L11472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11470-L11472)

```diff
-       function LC(ZZ) {
-         return Iu(ZZ) || Gt(ZZ) || LJ(ZZ, 32)
-       }
+           function Ak(kk, ek, Ck, Xk, Tk, wk, ik, Gk, Vk) {
+             let Yk = [],
+               dk = [];
+             for (; kk.length > Xk;) Yk.push(kk.pop()), dk.push(ek.pop() + Ck - Tk);
+             kk.push(yk(Sk.types[ik], Yk, dk, wk - Tk, Gk - wk, Vk)), ek.push(Tk - Ck)
+           }
```

#### 566. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11474-L11476` → after: `L14130-L14140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14130-L14140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14130-L14140) · [Before (L11474-L11476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11474-L11476)

```diff
-       function eC(ZZ) {
-         return 250 === ZZ.kind || 251 === ZZ.kind
-       }
+           function yk(kk, ek, Ck, Xk, Sk, Tk, ik) {
+             if (Tk) {
+               let kk = [wk.contextHash, Tk];
+               ik = ik ? [kk].concat(ik) : [kk]
+             }
+             if (Sk > 25) {
+               let kk = [wk.lookAhead, Sk];
+               ik = ik ? [kk].concat(ik) : [kk]
+             }
+             return new Qk(kk, ek, Ck, Xk, ik)
+           }
```

#### 567. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11478-L11480` → after: `L14142-L14173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14142-L14173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14142-L14173) · [Before (L11478-L11480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11478-L11480)

```diff
-       function MC(ZZ) {
-         return vE(ZZ) || JC(ZZ)
-       }
+           function Uk(kk, ek) {
+             let Ck = Vk.fork(),
+               Xk = 0,
+               Sk = 0,
+               wk = 0,
+               ik = Ck.end - Tk,
+               Yk = {
+                 size: 0,
+                 start: 0,
+                 skip: 0
+               };
+             kk: for (let Tk = Ck.pos - kk; Ck.pos > Tk;) {
+               let kk = Ck.size;
+               if (Ck.id == ek && kk >= 0) {
+                 Yk.size = Xk, Yk.start = Sk, Yk.skip = wk, wk += 4, Xk += 4, Ck.next();
+                 continue
+ ... (16 more added lines; see GitHub link above)
```

#### 568. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11482-L11483` → after: `L14175-L14197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14175-L14197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14175-L14197) · [Before (L11482-L11483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11482-L11483)

```diff
-       function XC(ZZ) {
-         return vE(ZZ)
+           function Rk(kk, ek, Ck) {
+             let {
+               id: Xk,
+               start: Sk,
+               end: Tk,
+               size: wk
+             } = Vk;
+             if (Vk.next(), wk >= 0 && Xk < Gk) {
+               let ik = Ck;
+               if (wk > 4) {
+                 let Xk = Vk.pos - (wk - 4);
+                 for (; Vk.pos > Xk;) Ck = Rk(kk, ek, Ck)
+               }
+               ek[--Ck] = ik, ek[--Ck] = Tk - kk, ek[--Ck] = Sk - kk, ek[--Ck] = Xk
+             } else - 3 == wk ? dk = Xk : -4 == wk && (uk = Xk);
+             return Ck
+ ... (7 more added lines; see GitHub link above)
```

#### 569. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11485-L11487` → after: `L14199-L14203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14199-L14203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14199-L14203) · [Before (L11485-L11487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11485-L11487)

```diff
- 
-       function dC(ZZ) {
-         return iE(ZZ) || JC(ZZ)
+     }
+     Qk.empty = new Qk(Vk.none, [], [], 0);
+     class Jk {
+       constructor(kk, ek) {
+         this.buffer = kk, this.index = ek
```

#### 570. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11489-L11492` → after: `L14205-L14206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14205-L14206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14205-L14206) · [Before (L11489-L11492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11489-L11492)

```diff
- 
-       function EC(ZZ) {
-         const fZ = ZZ.kind;
-         return 269 === fZ || 268 === fZ || 80 === fZ
+       get id() {
+         return this.buffer[this.index - 4]
```

#### 571. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11494-L11497` → after: `L14208-L14209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14208-L14209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14208-L14209) · [Before (L11494-L11497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11494-L11497)

```diff
- 
-       function tC(ZZ) {
-         const fZ = ZZ.kind;
-         return 269 === fZ || 268 === fZ
+       get start() {
+         return this.buffer[this.index - 3]
```

#### 572. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11499-L11502` → after: `L14211-L14212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14211-L14212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14211-L14212) · [Before (L11499-L11502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11499-L11502)

```diff
- 
-       function iC(ZZ) {
-         const fZ = ZZ.kind;
-         return 80 === fZ || 268 === fZ
+       get end() {
+         return this.buffer[this.index - 2]
```

#### 573. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11504-L11507` → after: `L14214-L14215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14214-L14215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14214-L14215) · [Before (L11504-L11507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11504-L11507)

```diff
- 
-       function HC(ZZ) {
-         const fZ = ZZ.kind;
-         return 276 === fZ || 275 === fZ
+       get size() {
+         return this.buffer[this.index - 1]
```

#### 574. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11509-L11511` → after: `L14217-L14218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14217-L14218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14217-L14218) · [Before (L11509-L11511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11509-L11511)

```diff
- 
-       function PC(ZZ) {
-         return 268 === ZZ.kind || 267 === ZZ.kind
+       get pos() {
+         return this.index
```

#### 575. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11513-L11583` → after: `L14220-L14221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14220-L14221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14220-L14221) · [Before (L11513-L11583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11513-L11583)

```diff
- 
-       function UC(ZZ) {
-         switch (ZZ.kind) {
-           case 220:
-           case 227:
-           case 209:
-           case 214:
-           case 180:
-           case 264:
-           case 232:
-           case 176:
-           case 177:
-           case 186:
-           case 181:
-           case 213:
-           case 267:
- ... (55 more removed lines; see GitHub link above)
+       next() {
+         this.index -= 4
```

#### 576. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11585-L11621` → after: `L14223-L14224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14223-L14224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14223-L14224) · [Before (L11585-L11621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11585-L11621)

```diff
- 
-       function kC(ZZ) {
-         switch (ZZ.kind) {
-           case 220:
-           case 242:
-           case 180:
-           case 270:
-           case 300:
-           case 176:
-           case 195:
-           case 177:
-           case 186:
-           case 181:
-           case 249:
-           case 250:
-           case 251:
- ... (21 more removed lines; see GitHub link above)
+       fork() {
+         return new Jk(this.buffer, this.index)
```

#### 577. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11623-L11625` → after: `L14226-L14229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14226-L14229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14226-L14229) · [Before (L11623-L11625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11623-L11625)

```diff
- 
-       function VC(ZZ) {
-         return 263 === ZZ || 283 === ZZ || 264 === ZZ || 265 === ZZ || 266 === ZZ || 267 === ZZ || 268 === ZZ || 273 === ZZ || 272 === ZZ || 279 === ZZ || 278 === ZZ || 271 === ZZ
+     }
+     class Pk {
+       constructor(kk, ek, Ck) {
+         this.buffer = kk, this.length = ek, this.set = Ck
```

#### 578. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11627-L11629` → after: `L14231-L14232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14231-L14232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14231-L14232) · [Before (L11627-L11629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11627-L11629)

```diff
- 
-       function DC(ZZ) {
-         return 253 === ZZ || 252 === ZZ || 260 === ZZ || 247 === ZZ || 245 === ZZ || 243 === ZZ || 250 === ZZ || 251 === ZZ || 249 === ZZ || 246 === ZZ || 257 === ZZ || 254 === ZZ || 256 === ZZ || 258 === ZZ || 259 === ZZ || 244 === ZZ || 248 === ZZ || 255 === ZZ || 354 === ZZ
+       get type() {
+         return Vk.none
```

#### 579. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11631-L11634` → after: `L14234-L14247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14234-L14247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14234-L14247) · [Before (L11631-L11634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11631-L11634)

```diff
- 
-       function YC(ZZ) {
-         return 169 === ZZ.kind ? ZZ.parent && 346 !== ZZ.parent.kind || qz(ZZ) : 220 === (fZ = ZZ.kind) || 209 === fZ || 264 === fZ || 232 === fZ || 176 === fZ || 177 === fZ || 267 === fZ || 307 === fZ || 282 === fZ || 263 === fZ || 219 === fZ || 178 === fZ || 274 === fZ || 272 = … [truncated]
-         var fZ
+       toString() {
+         let kk = [];
+         for (let ek = 0; ek < this.buffer.length;) kk.push(this.childString(ek)), ek = this.buffer[ek + 3];
+         return kk.join(",")
+       }
+       childString(kk) {
+         let ek = this.buffer[kk],
+           Ck = this.buffer[kk + 3],
+           Xk = this.set.types[ek],
+           Sk = Xk.name;
+         if (/\W/.test(Sk) && !Xk.isError && (Sk = JSON.stringify(Sk)), Ck == (kk += 4)) return Sk;
+         let Tk = [];
+         for (; kk < Ck;) Tk.push(this.childString(kk)), kk = this.buffer[kk + 3];
+         return Sk + "(" + Tk.join(",") + ")"
```

#### 580. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11636-L11638` → after: `L14249-L14254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14249-L14254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14249-L14254) · [Before (L11636-L11638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11636-L11638)

```diff
- 
-       function OC(ZZ) {
-         return VC(ZZ.kind)
+       findChild(kk, ek, Ck, Xk, Sk) {
+         let {
+           buffer: Tk
+         } = this, wk = -1;
+         for (let ik = kk; ik != ek && !(xk(Sk, Xk, Tk[ik + 1], Tk[ik + 2]) && (wk = ik, Ck > 0)); ik = Tk[ik + 3]);
+         return wk
```

#### 581. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11640-L11642` → after: `L14256-L14282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14256-L14282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14256-L14282) · [Before (L11640-L11642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11640-L11642)

```diff
- 
-       function FC(ZZ) {
-         return DC(ZZ.kind)
+       slice(kk, ek, Ck) {
+         let Xk = this.buffer,
+           Sk = new Uint16Array(ek - kk),
+           Tk = 0;
+         for (let wk = kk, ik = 0; wk < ek;) {
+           Sk[ik++] = Xk[wk++], Sk[ik++] = Xk[wk++] - Ck;
+           let ek = Sk[ik++] = Xk[wk++] - Ck;
+           Sk[ik++] = Xk[wk++] - kk, Tk = Math.max(Tk, ek)
+         }
+         return new Pk(Sk, Tk, this.set)
+       }
+     }
+ 
+     function xk(kk, ek, Ck, Xk) {
+       switch (kk) {
+         case -2:
+ ... (11 more added lines; see GitHub link above)
```

#### 582. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11645-L11651` → after: `L14286-L14290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14286-L14290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14286-L14290) · [Before (L11645-L11651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11645-L11651)

```diff
-       function TC(ZZ) {
-         const fZ = ZZ.kind;
-         return DC(fZ) || VC(fZ) || function(ZZ) {
-           if (242 !== ZZ.kind) return !1;
-           if (void 0 !== ZZ.parent && (259 === ZZ.parent.kind || 300 === ZZ.parent.kind)) return !1;
-           return !bq(ZZ)
-         }(ZZ)
+     function ck(kk, ek, Ck, Xk) {
+       for (var Sk; kk.from == kk.to || (Ck < 1 ? kk.from >= ek : kk.from > ek) || (Ck > -1 ? kk.to <= ek : kk.to < ek);) {
+         let ek = !Xk && kk instanceof yk && kk.index < 0 ? null : kk.parent;
+         if (!ek) return kk;
+         kk = ek
```

#### 583. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11653-L11656` → after: `L14292-L14298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14292-L14298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14292-L14298) · [Before (L11653-L11656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11653-L11656)

```diff
- 
-       function RC(ZZ) {
-         const fZ = ZZ.kind;
-         return DC(fZ) || VC(fZ) || 242 === fZ
+       let Tk = Xk ? 0 : Kk.IgnoreOverlays;
+       if (Xk)
+         for (let wk = kk, ik = wk.parent; ik; wk = ik, ik = wk.parent) wk instanceof yk && wk.index < 0 && (null === (Sk = ik.enter(ek, Ck, Tk)) || void 0 === Sk ? void 0 : Sk.from) != wk.from && (kk = ik);
+       for (;;) {
+         let Xk = kk.enter(ek, Ck, Tk);
+         if (!Xk) return kk;
+         kk = Xk
```

#### 584. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11658-L11661` → after: `L14300-L14303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14300-L14303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14300-L14303) · [Before (L11658-L11661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11658-L11661)

```diff
- 
-       function mC(ZZ) {
-         const fZ = ZZ.kind;
-         return 284 === fZ || 167 === fZ || 80 === fZ
+     }
+     class Ak {
+       cursor() {
+         return new Zk(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
```

#### 585. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11663-L11666` → after: `L14305-L14307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14305-L14307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14305-L14307) · [Before (L11663-L11666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11663-L11666)

```diff
- 
-       function lC(ZZ) {
-         const fZ = ZZ.kind;
-         return 110 === fZ || 80 === fZ || 212 === fZ || 296 === fZ
+       getChild(kk) {
+         let ek = Uk(this, kk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
+         return ek.length ? ek[0] : null
```

#### 586. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11668-L11671` → after: `L14309-L14310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14309-L14310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14309-L14310) · [Before (L11668-L11671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11668-L11671)

```diff
- 
-       function xC(ZZ) {
-         const fZ = ZZ.kind;
-         return 285 === fZ || 295 === fZ || 286 === fZ || 12 === fZ || 289 === fZ
+       getChildren(kk) {
+         return Uk(this, kk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
```

#### 587. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11673-L11676` → after: `L14312-L14313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14312-L14313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14312-L14313) · [Before (L11673-L11676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11673-L11676)

```diff
- 
-       function wC(ZZ) {
-         const fZ = ZZ.kind;
-         return 292 === fZ || 294 === fZ
+       resolve(kk) {
+         return ck(this, kk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
```

#### 588. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11678-L11681` → after: `L14315-L14316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14315-L14316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14315-L14316) · [Before (L11678-L11681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11678-L11681)

```diff
- 
-       function jC(ZZ) {
-         const fZ = ZZ.kind;
-         return 11 === fZ || 295 === fZ
+       resolveInner(kk) {
+         return ck(this, kk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
```

#### 589. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11683-L11686` → after: `L14318-L14319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14318-L14319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14318-L14319) · [Before (L11683-L11686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11683-L11686)

```diff
- 
-       function BC(ZZ) {
-         const fZ = ZZ.kind;
-         return 287 === fZ || 286 === fZ
+       matchContext(kk) {
+         return Rk(this.parent, kk)
```

#### 590. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11688-L11691` → after: `L14321-L14329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14321-L14329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14321-L14329) · [Before (L11688-L11691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11688-L11691)

```diff
- 
-       function ZK(ZZ) {
-         const fZ = ZZ.kind;
-         return 287 === fZ || 286 === fZ || 290 === fZ
+       enterUnfinishedNodesBefore(kk) {
+         let ek = this.childBefore(kk),
+           Ck = this;
+         for (; ek;) {
+           let kk = ek.lastChild;
+           if (!kk || kk.to != ek.to) break;
+           kk.type.isError && kk.from == kk.to ? (Ck = ek, ek = kk.prevSibling) : ek = kk
+         }
+         return Ck
```

#### 591. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11693-L11696` → after: `L14331-L14332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14331-L14332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14331-L14332) · [Before (L11693-L11696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11693-L11696)

```diff
- 
-       function fK(ZZ) {
-         const fZ = ZZ.kind;
-         return 297 === fZ || 298 === fZ
+       get node() {
+         return this
```

#### 592. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11698-L11700` → after: `L14334-L14335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14334-L14335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14334-L14335) · [Before (L11698-L11700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11698-L11700)

```diff
- 
-       function QK(ZZ) {
-         return ZZ.kind >= 310 && ZZ.kind <= 352
+       get next() {
+         return this.parent
```

#### 593. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11702-L11704` → after: `L14337-L14340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14337-L14340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14337-L14340) · [Before (L11702-L11704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11702-L11704)

```diff
- 
-       function aK(ZZ) {
-         return 321 === ZZ.kind || 320 === ZZ.kind || 322 === ZZ.kind || qK(ZZ) || sK(ZZ) || Bt(ZZ) || Zi(ZZ)
+     }
+     class yk extends Ak {
+       constructor(kk, ek, Ck, Xk) {
+         super(), this._tree = kk, this.from = ek, this.index = Ck, this._parent = Xk
```

#### 594. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11706-L11708` → after: `L14342-L14343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14342-L14343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14342-L14343) · [Before (L11706-L11708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11706-L11708)

```diff
- 
-       function sK(ZZ) {
-         return ZZ.kind >= 328 && ZZ.kind <= 352
+       get type() {
+         return this._tree.type
```

#### 595. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11710-L11712` → after: `L14345-L14346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14345-L14346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14345-L14346) · [Before (L11710-L11712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11710-L11712)

```diff
- 
-       function GK(ZZ) {
-         return 179 === ZZ.kind
+       get name() {
+         return this._tree.type.name
```

#### 596. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11714-L11716` → after: `L14348-L14349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14348-L14349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14348-L14349) · [Before (L11714-L11716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11714-L11716)

```diff
- 
-       function pK(ZZ) {
-         return 178 === ZZ.kind
+       get to() {
+         return this.from + this._tree.length
```

#### 597. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11718-L11724` → after: `L14351-L14374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14351-L14374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14351-L14374) · [Before (L11718-L11724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11718-L11724)

```diff
- 
-       function yK(ZZ) {
-         if (!bh(ZZ)) return !1;
-         const {
-           jsDoc: fZ
-         } = ZZ;
-         return !!fZ && fZ.length > 0
+       nextChild(kk, ek, Ck, Xk) {
+         let Sk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
+         for (let Tk = this;;) {
+           for (let {
+               children: wk,
+               positions: Gk
+             } = Tk._tree, Vk = ek > 0 ? wk.length : -1; kk != Vk; kk += ek) {
+             let Vk, Yk = wk[kk],
+               dk = Gk[kk] + Tk.from;
+             if (Sk & Kk.EnterBracketed && Yk instanceof Qk && (Vk = ik.get(Yk)) && !Vk.overlay && Vk.bracketed && Ck >= dk && Ck <= dk + Yk.length || xk(Xk, Ck, dk, dk + Yk.length))
+               if (Yk instanceof Pk) {
+                 if (Sk & Kk.ExcludeBuffers) continue;
+                 let wk = Yk.findChild(0, Yk.buffer.length, ek, Ck - dk, Xk);
+                 if (wk > -1) return new pk(new lk(Tk, Yk, kk, dk), null, wk)
+               } else if (Sk & Kk.IncludeAnonymous || !Yk.type.isAnonymous || ak(Yk)) {
+               let wk;
+ ... (8 more added lines; see GitHub link above)
```

#### 598. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11726-L11728` → after: `L14376-L14377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14376-L14377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14376-L14377) · [Before (L11726-L11728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11726-L11728)

```diff
- 
-       function rK(ZZ) {
-         return !!ZZ.type
+       get firstChild() {
+         return this.nextChild(0, 1, 0, 4)
```

#### 599. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11730-L11732` → after: `L14379-L14380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14379-L14380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14379-L14380) · [Before (L11730-L11732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11730-L11732)

```diff
- 
-       function NK(ZZ) {
-         return !!ZZ.initializer
+       get lastChild() {
+         return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
```

#### 600. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11734-L11746` → after: `L14382-L14383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14382-L14383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14382-L14383) · [Before (L11734-L11746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11734-L11746)

```diff
- 
-       function gK(ZZ) {
-         switch (ZZ.kind) {
-           case 261:
-           case 170:
-           case 209:
-           case 173:
-           case 304:
-           case 307:
-             return !0;
-           default:
-             return !1
-         }
+       childAfter(kk) {
+         return this.nextChild(0, 1, kk, 2)
```

#### 601. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11748-L11750` → after: `L14385-L14386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14385-L14386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14385-L14386) · [Before (L11748-L11750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11748-L11750)

```diff
- 
-       function IK(ZZ) {
-         return 292 === ZZ.kind || 294 === ZZ.kind || xI(ZZ)
+       childBefore(kk) {
+         return this.nextChild(this._tree.children.length - 1, -1, kk, -2)
```

#### 602. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11752-L11754` → after: `L14388-L14389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14388-L14389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14388-L14389) · [Before (L11752-L11754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11752-L11754)

```diff
- 
-       function CK(ZZ) {
-         return 184 === ZZ.kind || 234 === ZZ.kind
+       prop(kk) {
+         return this._tree.prop(kk)
```

#### 603. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11756-L11764` → after: `L14391-L14401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14391-L14401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14391-L14401) · [Before (L11756-L11764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11756-L11764)

```diff
-       var KK = 1073741823;
- 
-       function vK(ZZ) {
-         let fZ = KK;
-         for (const QZ of ZZ) {
-           if (!QZ.length) continue;
-           let ZZ = 0;
-           for (; ZZ < QZ.length && ZZ < fZ && Ir(QZ.charCodeAt(ZZ)); ZZ++);
-           if (ZZ < fZ && (fZ = ZZ), 0 === fZ) return 0
+       enter(kk, ek) {
+         let Ck, Xk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         if (!(Xk & Kk.IgnoreOverlays) && (Ck = ik.get(this._tree)) && Ck.overlay) {
+           let Sk = kk - this.from,
+             Tk = Xk & Kk.EnterBracketed && Ck.bracketed;
+           for (let {
+               from: kk,
+               to: Xk
+             }
+             of Ck.overlay)
+             if ((ek > 0 || Tk ? kk <= Sk : kk < Sk) && (ek < 0 || Tk ? Xk >= Sk : Xk > Sk)) return new yk(Ck.tree, Ck.overlay[0].from + this.from, -1, this)
```

#### 604. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11766-L11770` → after: `L14403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14403) · [Before (L11766-L11770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11766-L11770)

```diff
-         return fZ === KK ? void 0 : fZ
-       }
- 
-       function uK(ZZ) {
-         return 11 === ZZ.kind || 15 === ZZ.kind
+         return this.nextChild(0, 1, kk, ek, Xk)
```

#### 605. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11772-L11774` → after: `L14405-L14408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14405-L14408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14405-L14408) · [Before (L11772-L11774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11772-L11774)

```diff
- 
-       function qK(ZZ) {
-         return 325 === ZZ.kind || 326 === ZZ.kind || 327 === ZZ.kind
+       nextSignificantParent() {
+         let kk = this;
+         for (; kk.type.isAnonymous && kk._parent;) kk = kk._parent;
+         return kk
```

#### 606. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11776-L11779` → after: `L14410-L14411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14410-L14411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14410-L14411) · [Before (L11776-L11779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11776-L11779)

```diff
- 
-       function zK(ZZ) {
-         const fZ = Jf(ZZ.parameters);
-         return !!fZ && hK(fZ)
+       get parent() {
+         return this._parent ? this._parent.nextSignificantParent() : null
```

#### 607. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11781-L11784` → after: `L14413-L14414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14413-L14414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14413-L14414) · [Before (L11781-L11784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11781-L11784)

```diff
- 
-       function hK(ZZ) {
-         const fZ = ui(ZZ) ? ZZ.typeExpression && ZZ.typeExpression.type : ZZ.type;
-         return void 0 !== ZZ.dotDotDotToken || !!fZ && 319 === fZ.kind
+       get nextSibling() {
+         return this._parent && this.index >= 0 ? this._parent.nextChild(this.index + 1, 1, 0, 4) : null
```

#### 608. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11786-L11788` → after: `L14416-L14417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14416-L14417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14416-L14417) · [Before (L11786-L11788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11786-L11788)

```diff
- 
-       function oK(ZZ, fZ) {
-         return fZ.text.substring(ZZ.pos, ZZ.end).includes("@internal")
+       get prevSibling() {
+         return this._parent && this.index >= 0 ? this._parent.nextChild(this.index - 1, -1, 0, 4) : null
```

#### 609. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11790-L11801` → after: `L14419-L14420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14419-L14420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14419-L14420) · [Before (L11790-L11801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11790-L11801)

```diff
- 
-       function nK(ZZ, fZ) {
-         fZ ?? (fZ = Zv(ZZ));
-         const QZ = kN(ZZ);
-         if (QZ && 170 === QZ.kind) {
-           const aZ = QZ.parent.parameters.indexOf(QZ),
-             sZ = aZ > 0 ? QZ.parent.parameters[aZ - 1] : void 0,
-             GZ = fZ.text,
-             pZ = sZ ? xZ(ir(GZ, nr(GZ, sZ.end + 1, !1, !0)), tr(GZ, ZZ.pos)) : ir(GZ, nr(GZ, ZZ.pos, !1, !0));
-           return mZ(pZ) && oK(bf(pZ), fZ)
-         }
-         return !!CZ(QZ && Qq(QZ, fZ), (ZZ => oK(ZZ, fZ)))
+       get tree() {
+         return this._tree
```

#### 610. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11803-L11813` → after: `L14422-L14423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14422-L14423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14422-L14423) · [Before (L11803-L11813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11803-L11813)

```diff
-       var JK = [],
-         cK = "tslib",
-         bK = 160,
-         AK = 1e6,
-         WK = 500;
- 
-       function SK(ZZ, fZ) {
-         const QZ = ZZ.declarations;
-         if (QZ)
-           for (const aZ of QZ)
-             if (aZ.kind === fZ) return aZ
+       toTree() {
+         return this._tree
```

#### 611. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11815-L11817` → after: `L14425-L14426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14425-L14426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14425-L14426) · [Before (L11815-L11817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11815-L11817)

```diff
- 
-       function LK(ZZ, fZ) {
-         return LZ(ZZ.declarations || NZ, (ZZ => ZZ.kind === fZ))
+       toString() {
+         return this._tree.toString()
```

#### 612. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11820-L11824` → after: `L14430-L14450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14430-L14450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14430-L14450) · [Before (L11820-L11824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11820-L11824)

```diff
-       function eK(ZZ) {
-         const fZ = new Map;
-         if (ZZ)
-           for (const QZ of ZZ) fZ.set(QZ.escapedName, QZ);
-         return fZ
+     function Uk(kk, ek, Ck, Xk) {
+       let Sk = kk.cursor(),
+         Tk = [];
+       if (!Sk.firstChild()) return Tk;
+       if (null != Ck)
+         for (let wk = !1; !wk;)
+           if (wk = Sk.type.is(Ck), !Sk.nextSibling()) return Tk;
+       for (;;) {
+         if (null != Xk && Sk.type.is(Xk)) return Tk;
+         if (Sk.type.is(ek) && Tk.push(Sk.node), !Sk.nextSibling()) return null == Xk ? Tk : []
+       }
+     }
+ 
+     function Rk(kk, ek) {
+       let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ek.length - 1;
+       for (let Xk = kk; Ck >= 0; Xk = Xk.parent) {
+ ... (5 more added lines; see GitHub link above)
```

#### 613. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11826-L11828` → after: `L14452-L14456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14452-L14456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14452-L14456) · [Before (L11826-L11828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11826-L11828)

```diff
- 
-       function MK(ZZ) {
-         return 0 !== (33554432 & ZZ.flags)
+       return !0
+     }
+     class lk {
+       constructor(kk, ek, Ck, Xk) {
+         this.parent = kk, this.buffer = ek, this.index = Ck, this.start = Xk
```

#### 614. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11830-L11832` → after: `L14458-L14461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14458-L14461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14458-L14461) · [Before (L11830-L11832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11830-L11832)

```diff
- 
-       function XK(ZZ) {
-         return !!(1536 & ZZ.flags) && 34 === ZZ.escapedName.charCodeAt(0)
+     }
+     class pk extends Ak {
+       get name() {
+         return this.type.name
```

#### 615. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11834-L11869` → after: `L14463-L14464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14463-L14464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14463-L14464) · [Before (L11834-L11869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11834-L11869)

```diff
-       var dK = function() {
-         var ZZ = "";
-         const fZ = fZ => ZZ += fZ;
-         return {
-           getText: () => ZZ,
-           write: fZ,
-           rawWrite: fZ,
-           writeKeyword: fZ,
-           writeOperator: fZ,
-           writePunctuation: fZ,
-           writeSpace: fZ,
-           writeStringLiteral: fZ,
-           writeLiteral: fZ,
-           writeParameter: fZ,
-           writeProperty: fZ,
-           writeSymbol: (ZZ, QZ) => fZ(ZZ),
- ... (20 more removed lines; see GitHub link above)
+       get from() {
+         return this.context.start + this.context.buffer.buffer[this.index + 1]
```

#### 616. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11871-L11873` → after: `L14466-L14467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14466-L14467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14466-L14467) · [Before (L11871-L11873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11871-L11873)

```diff
- 
-       function tK(ZZ, fZ) {
-         return iK(ZZ, fZ, WU)
+       get to() {
+         return this.context.start + this.context.buffer.buffer[this.index + 2]
```

#### 617. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11875-L11877` → after: `L14469-L14470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14469-L14470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14469-L14470) · [Before (L11875-L11877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11875-L11877)

```diff
- 
-       function iK(ZZ, fZ, QZ) {
-         return ZZ !== fZ && QZ.some((QZ => !AS(ZW(ZZ, QZ), ZW(fZ, QZ))))
+       constructor(kk, ek, Ck) {
+         super(), this.context = kk, this._parent = ek, this.index = Ck, this.type = kk.buffer.set.types[kk.buffer.buffer[Ck]]
```

#### 618. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11879-L11887` → after: `L14472-L14476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14472-L14476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14472-L14476) · [Before (L11879-L11887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11879-L11887)

```diff
- 
-       function HK(ZZ, fZ) {
-         for (;;) {
-           const QZ = fZ(ZZ);
-           if ("quit" === QZ) return;
-           if (void 0 !== QZ) return QZ;
-           if (it(ZZ)) return;
-           ZZ = ZZ.parent
-         }
+       child(kk, ek, Ck) {
+         let {
+           buffer: Xk
+         } = this.context, Sk = Xk.findChild(this.index + 4, Xk.buffer[this.index + 3], kk, ek - this.context.start, Ck);
+         return Sk < 0 ? null : new pk(this.context, this, Sk)
```

#### 619. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11889-L11895` → after: `L14478-L14479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14478-L14479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14478-L14479) · [Before (L11889-L11895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11889-L11895)

```diff
- 
-       function PK(ZZ, fZ) {
-         const QZ = ZZ.entries();
-         for (const [aZ, sZ] of QZ) {
-           const ZZ = fZ(sZ, aZ);
-           if (ZZ) return ZZ
-         }
+       get firstChild() {
+         return this.child(1, 0, 4)
```

#### 620. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11897-L11903` → after: `L14481-L14482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14481-L14482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14481-L14482) · [Before (L11897-L11903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11897-L11903)

```diff
- 
-       function UK(ZZ, fZ) {
-         const QZ = ZZ.keys();
-         for (const aZ of QZ) {
-           const ZZ = fZ(aZ);
-           if (ZZ) return ZZ
-         }
+       get lastChild() {
+         return this.child(-1, 0, 4)
```

#### 621. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11905-L11909` → after: `L14484-L14485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14484-L14485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14484-L14485) · [Before (L11905-L11909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11905-L11909)

```diff
- 
-       function kK(ZZ, fZ) {
-         ZZ.forEach(((ZZ, QZ) => {
-           fZ.set(QZ, ZZ)
-         }))
+       childAfter(kk) {
+         return this.child(1, kk, 2)
```

#### 622. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11911-L11918` → after: `L14487-L14488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14487-L14488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14487-L14488) · [Before (L11911-L11918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11911-L11918)

```diff
- 
-       function VK(ZZ) {
-         const fZ = dK.getText();
-         try {
-           return ZZ(dK), dK.getText()
-         } finally {
-           dK.clear(), dK.writeKeyword(fZ)
-         }
+       childBefore(kk) {
+         return this.child(-1, kk, -2)
```

#### 623. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11920-L11922` → after: `L14490-L14491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14490-L14491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14490-L14491) · [Before (L11920-L11922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11920-L11922)

```diff
- 
-       function DK(ZZ) {
-         return ZZ.end - ZZ.pos
+       prop(kk) {
+         return this.type.prop(kk)
```

#### 624. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11924-L11926` → after: `L14493-L14498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14493-L14498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14493-L14498) · [Before (L11924-L11926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11924-L11926)

```diff
- 
-       function YK(ZZ, fZ) {
-         return ZZ.path === fZ.path && !ZZ.prepend === !fZ.prepend && !ZZ.circular === !fZ.circular
+       enter(kk, ek) {
+         if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & Kk.ExcludeBuffers) return null;
+         let {
+           buffer: Ck
+         } = this.context, Xk = Ck.findChild(this.index + 4, Ck.buffer[this.index + 3], ek > 0 ? 1 : -1, kk - this.context.start, ek);
+         return Xk < 0 ? null : new pk(this.context, this, Xk)
```

#### 625. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11928-L11931` → after: `L14500-L14501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14500-L14501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14500-L14501) · [Before (L11928-L11931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11928-L11931)

```diff
- 
-       function OK(ZZ, fZ) {
-         return ZZ === fZ || ZZ.resolvedModule === fZ.resolvedModule || !!ZZ.resolvedModule && !!fZ.resolvedModule && ZZ.resolvedModule.isExternalLibraryImport === fZ.resolvedModule.isExternalLibraryImport && ZZ.resolvedModule.extension === fZ.resolvedModule.extension && ZZ.resolv … [truncated]
-         var QZ, aZ
+       get parent() {
+         return this._parent || this.context.parent.nextSignificantParent()
```

#### 626. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11933-L11935` → after: `L14503-L14504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14503-L14504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14503-L14504) · [Before (L11933-L11935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11933-L11935)

```diff
- 
-       function FK(ZZ) {
-         return ZZ.resolvedModule
+       externalSibling(kk) {
+         return this._parent ? null : this.context.parent.nextChild(this.context.index + kk, kk, 0, 4)
```

#### 627. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11937-L11939` → after: `L14506-L14510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14506-L14510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14506-L14510) · [Before (L11937-L11939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11937-L11939)

```diff
- 
-       function TK(ZZ) {
-         return ZZ.resolvedTypeReferenceDirective
+       get nextSibling() {
+         let {
+           buffer: kk
+         } = this.context, ek = kk.buffer[this.index + 3];
+         return ek < (this._parent ? kk.buffer[this._parent.index + 3] : kk.buffer.length) ? new pk(this.context, this._parent, ek) : this.externalSibling(1)
```

#### 628. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11941-L11951` → after: `L14512-L14516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14512-L14516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14512-L14516) · [Before (L11941-L11951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11941-L11951)

```diff
- 
-       function RK(ZZ, fZ, QZ, aZ, sZ) {
-         var GZ;
-         const pZ = null == (GZ = fZ.getResolvedModule(ZZ, QZ, aZ)) ? void 0 : GZ.alternateResult,
-           yZ = pZ && (2 === SA(fZ.getCompilerOptions()) ? [dy.There_are_types_at_0_but_this_result_could_not_be_resolved_under_your_current_moduleResolution_setting_Consider_updating_to_node16_nodenext_or_bundler, [pZ]] : [dy.There_are_types_at_0_but_this_result_could_not_be_reso … [truncated]
-           rZ = yZ ? GA(void 0, yZ[0], ...yZ[1]) : fZ.typesPackageExists(sZ) ? GA(void 0, dy.If_the_0_package_actually_exposes_this_module_consider_sending_a_pull_request_to_amend_https_Colon_Slash_Slashgithub_com_SlashDefinitelyTyped_SlashDefinitelyTyped_Slashtree_Slashmaster_Sla … [truncated]
-         return rZ && (rZ.repopulateInfo = () => ({
-           moduleReference: QZ,
-           mode: aZ,
-           packageName: sZ === QZ ? void 0 : sZ
-         })), rZ
+       get prevSibling() {
+         let {
+           buffer: kk
+         } = this.context, ek = this._parent ? this._parent.index + 4 : 0;
+         return this.index == ek ? this.externalSibling(-1) : new pk(this.context, this._parent, kk.findChild(ek, this.index, -1, 0, 4))
```

#### 629. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11953-L11959` → after: `L14518-L14519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14518-L14519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14518-L14519) · [Before (L11953-L11959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11953-L11959)

```diff
- 
-       function mK(ZZ) {
-         const fZ = IS(ZZ.fileName),
-           QZ = ZZ.packageJsonScope,
-           aZ = ".ts" === fZ ? ".mts" : ".js" === fZ ? ".mjs" : void 0,
-           sZ = QZ && !QZ.contents.packageJsonContent.type ? aZ ? GA(void 0, dy.To_convert_this_file_to_an_ECMAScript_module_change_its_file_extension_to_0_or_add_the_field_type_Colon_module_to_1, aZ, ay(QZ.packageDirectory, "package.json")) : GA(void 0, dy.To_convert_this_file_to … [truncated]
-         return sZ.repopulateInfo = () => !0, sZ
+       get tree() {
+         return null
```

#### 630. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11961-L11971` → after: `L14521-L14546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14521-L14546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14521-L14546) · [Before (L11961-L11971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11961-L11971)

```diff
- 
-       function lK(ZZ) {
-         let {
-           name: fZ,
-           subModuleName: QZ
-         } = ZZ;
-         return QZ ? `${fZ}/${QZ}` : fZ
-       }
- 
-       function xK(ZZ) {
-         return `${lK(ZZ)}@${ZZ.version}${ZZ.peerDependencies??""}`
+       toTree() {
+         let kk = [],
+           ek = [],
+           {
+             buffer: Ck
+           } = this.context,
+           Xk = this.index + 4,
+           Sk = Ck.buffer[this.index + 3];
+         if (Sk > Xk) {
+           let Tk = Ck.buffer[this.index + 1];
+           kk.push(Ck.slice(Xk, Sk, Tk)), ek.push(0)
+         }
+         return new Qk(this.type, kk, ek, this.to - this.from)
+       }
+       toString() {
+         return this.context.buffer.childString(this.index)
+ ... (10 more added lines; see GitHub link above)
```

#### 631. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11973-L11975` → after: `L14548-L14554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14548-L14554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14548-L14554) · [Before (L11973-L11975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11973-L11975)

```diff
- 
-       function wK(ZZ, fZ) {
-         return ZZ === fZ || ZZ.resolvedTypeReferenceDirective === fZ.resolvedTypeReferenceDirective || !!ZZ.resolvedTypeReferenceDirective && !!fZ.resolvedTypeReferenceDirective && ZZ.resolvedTypeReferenceDirective.resolvedFileName === fZ.resolvedTypeReferenceDirective.resolvedFi … [truncated]
+       let Xk = Ck instanceof yk && Ck.index < 0 ? null : Ck.parent,
+         Sk = kk.slice();
+       return Xk ? Sk[ek] = Xk : Sk.splice(ek, 1), new fk(Sk, Ck)
+     }
+     class fk {
+       constructor(kk, ek) {
+         this.heads = kk, this.node = ek
```

#### 632. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11977-L11985` → after: `L14556-L14557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14556-L14557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14556-L14557) · [Before (L11977-L11985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11977-L11985)

```diff
- 
-       function jK(ZZ, fZ, QZ, aZ) {
-         oa.assert(ZZ.length === fZ.length);
-         for (let sZ = 0; sZ < ZZ.length; sZ++) {
-           const GZ = fZ[sZ],
-             pZ = QZ(ZZ[sZ]);
-           if (pZ ? !GZ || !aZ(pZ, GZ) : GZ) return !0
-         }
-         return !1
+       get next() {
+         return nk(this.heads)
```

#### 633. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11987-L11993` → after: `L14559-L14562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14559-L14562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14559-L14562) · [Before (L11987-L11993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11987-L11993)

```diff
- 
-       function BK(ZZ) {
-         return function(ZZ) {
-           if (!(2097152 & ZZ.flags)) {
-             (0 !== (262144 & ZZ.flags) || iP(ZZ, BK)) && (ZZ.flags |= 1048576), ZZ.flags |= 2097152
-           }
-         }(ZZ), 0 !== (1048576 & ZZ.flags)
+     }
+     class Zk {
+       get name() {
+         return this.type.name
```

#### 634. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11995-L11998` → after: `L14564-L14571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14564-L14571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14564-L14571) · [Before (L11995-L11998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L11995-L11998)

```diff
- 
-       function Zv(ZZ) {
-         for (; ZZ && 308 !== ZZ.kind;) ZZ = ZZ.parent;
-         return ZZ
+       constructor(kk) {
+         let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = ek & ~Kk.EnterBracketed, kk instanceof yk) this.yieldNode(kk);
+         else {
+           this._tree = kk.context.parent, this.buffer = kk.context;
+           for (let ek = kk._parent; ek; ek = ek._parent) this.stack.unshift(ek.index);
+           this.bufferNode = kk, this.yieldBuf(kk.index)
+         }
```

#### 635. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12000-L12002` → after: `L14573-L14574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14573-L14574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14573-L14574) · [Before (L12000-L12002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12000-L12002)

```diff
- 
-       function fv(ZZ) {
-         return Zv(ZZ.valueDeclaration || Bv(ZZ))
+       yieldNode(kk) {
+         return !!kk && (this._tree = kk, this.type = kk.type, this.from = kk.from, this.to = kk.to, !0)
```

#### 636. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12004-L12006` → after: `L14576-L14582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14576-L14582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14576-L14582) · [Before (L12004-L12006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12004-L12006)

```diff
- 
-       function Qv(ZZ, fZ) {
-         return !!ZZ && (1 === ZZ.scriptKind || 2 === ZZ.scriptKind) && !ZZ.checkJsDirective && void 0 === fZ
+       yieldBuf(kk, ek) {
+         this.index = kk;
+         let {
+           start: Ck,
+           buffer: Xk
+         } = this.buffer;
+         return this.type = ek || Xk.set.types[Xk.buffer[kk]], this.from = Ck + Xk.buffer[kk + 1], this.to = Ck + Xk.buffer[kk + 2], !0
```

#### 637. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12008-L12018` → after: `L14584-L14585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14584-L14585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14584-L14585) · [Before (L12008-L12018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12008-L12018)

```diff
- 
-       function av(ZZ) {
-         switch (ZZ.kind) {
-           case 242:
-           case 270:
-           case 249:
-           case 250:
-           case 251:
-             return !0
-         }
-         return !1
+       yield(kk) {
+         return !!kk && (kk instanceof yk ? (this.buffer = null, this.yieldNode(kk)) : (this.buffer = kk.context, this.yieldBuf(kk.index, kk.type)))
```

#### 638. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12020-L12022` → after: `L14587-L14588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14587-L14588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14587-L14588) · [Before (L12020-L12022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12020-L12022)

```diff
- 
-       function sv(ZZ, fZ) {
-         return oa.assert(ZZ >= 0), pr(fZ)[ZZ]
+       toString() {
+         return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
```

#### 639. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12024-L12028` → after: `L14590-L14595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14590-L14595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14590-L14595) · [Before (L12024-L12028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12024-L12028)

```diff
- 
-       function Gv(ZZ) {
-         const fZ = Zv(ZZ),
-           QZ = gr(fZ, ZZ.pos);
-         return `${fZ.fileName}(${QZ.line+1},${QZ.character+1})`
+       enterChild(kk, ek, Ck) {
+         if (!this.buffer) return this.yield(this._tree.nextChild(kk < 0 ? this._tree._tree.children.length - 1 : 0, kk, ek, Ck, this.mode));
+         let {
+           buffer: Xk
+         } = this.buffer, Sk = Xk.findChild(this.index + 4, Xk.buffer[this.index + 3], kk, ek - this.buffer.start, Ck);
+         return !(Sk < 0) && (this.stack.push(this.index), this.yieldBuf(Sk))
```

#### 640. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12030-L12042` → after: `L14597-L14598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14597-L14598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14597-L14598) · [Before (L12030-L12042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12030-L12042)

```diff
- 
-       function pv(ZZ, fZ) {
-         oa.assert(ZZ >= 0);
-         const QZ = pr(fZ),
-           aZ = ZZ,
-           sZ = fZ.text;
-         if (aZ + 1 === QZ.length) return sZ.length - 1;
-         {
-           const ZZ = QZ[aZ];
-           let fZ = QZ[aZ + 1] - 1;
-           for (oa.assert(Kr(sZ.charCodeAt(fZ))); ZZ <= fZ && Kr(sZ.charCodeAt(fZ));) fZ--;
-           return fZ
-         }
+       firstChild() {
+         return this.enterChild(1, 0, 4)
```

#### 641. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12044-L12046` → after: `L14600-L14601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14600-L14601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14600-L14601) · [Before (L12044-L12046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12044-L12046)

```diff
- 
-       function yv(ZZ, fZ, QZ) {
-         return !(QZ && QZ(fZ)) && !ZZ.identifiers.has(fZ)
+       lastChild() {
+         return this.enterChild(-1, 0, 4)
```

#### 642. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12048-L12050` → after: `L14603-L14604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14603-L14604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14603-L14604) · [Before (L12048-L12050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12048-L12050)

```diff
- 
-       function rv(ZZ) {
-         return void 0 === ZZ || ZZ.pos === ZZ.end && ZZ.pos >= 0 && 1 !== ZZ.kind
+       childAfter(kk) {
+         return this.enterChild(1, kk, 2)
```

#### 643. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12052-L12054` → after: `L14606-L14607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14606-L14607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14606-L14607) · [Before (L12052-L12054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12052-L12054)

```diff
- 
-       function Nv(ZZ) {
-         return !rv(ZZ)
+       childBefore(kk) {
+         return this.enterChild(-1, kk, -2)
```

#### 644. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12056-L12058` → after: `L14609-L14611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14609-L14611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14609-L14611) · [Before (L12056-L12058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12056-L12058)

```diff
- 
-       function gv(ZZ, fZ) {
-         return YX(ZZ) ? fZ === ZZ.expression : xX(ZZ) ? fZ === ZZ.modifiers : TX(ZZ) ? fZ === ZZ.initializer : RX(ZZ) ? fZ === ZZ.questionToken && OI(ZZ) : Xt(ZZ) ? fZ === ZZ.modifiers || fZ === ZZ.questionToken || fZ === ZZ.exclamationToken || Iv(ZZ.modifiers, fZ, RI) : dt(ZZ) ? … [truncated]
+       enter(kk, ek) {
+         let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
+         return this.buffer ? !(Ck & Kk.ExcludeBuffers) && this.enterChild(1, kk, ek) : this.yield(this._tree.enter(kk, ek, Ck))
```

#### 645. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12060-L12062` → after: `L14613-L14617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14613-L14617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14613-L14617) · [Before (L12060-L12062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12060-L12062)

```diff
- 
-       function Iv(ZZ, fZ, QZ) {
-         return !(!ZZ || sQ(fZ) || !QZ(fZ)) && AZ(ZZ, fZ)
+       parent() {
+         if (!this.buffer) return this.yieldNode(this.mode & Kk.IncludeAnonymous ? this._tree._parent : this._tree.parent);
+         if (this.stack.length) return this.yieldBuf(this.stack.pop());
+         let kk = this.mode & Kk.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
+         return this.buffer = null, this.yieldNode(kk)
```

#### 646. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12064-L12069` → after: `L14619-L14631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14619-L14631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14619-L14631) · [Before (L12064-L12069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12064-L12069)

```diff
- 
-       function Cv(ZZ, fZ, QZ) {
-         if (void 0 === fZ || 0 === fZ.length) return ZZ;
-         let aZ = 0;
-         for (; aZ < ZZ.length && QZ(ZZ[aZ]); ++aZ);
-         return ZZ.splice(aZ, 0, ...fZ), ZZ
+       sibling(kk) {
+         if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + kk, kk, 0, 4, this.mode));
+         let {
+           buffer: ek
+         } = this.buffer, Ck = this.stack.length - 1;
+         if (kk < 0) {
+           let kk = Ck < 0 ? 0 : this.stack[Ck] + 4;
+           if (this.index != kk) return this.yieldBuf(ek.findChild(kk, this.index, -1, 0, 4))
+         } else {
+           let kk = ek.buffer[this.index + 3];
+           if (kk < (Ck < 0 ? ek.buffer.length : ek.buffer[this.stack[Ck] + 3])) return this.yieldBuf(kk)
+         }
+         return Ck < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + kk, kk, 0, 4, this.mode))
```

#### 647. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12071-L12076` → after: `L14633-L14634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14633-L14634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14633-L14634) · [Before (L12071-L12076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12071-L12076)

```diff
- 
-       function Kv(ZZ, fZ, QZ) {
-         if (void 0 === fZ) return ZZ;
-         let aZ = 0;
-         for (; aZ < ZZ.length && QZ(ZZ[aZ]); ++aZ);
-         return ZZ.splice(aZ, 0, fZ), ZZ
+       nextSibling() {
+         return this.sibling(1)
```

#### 648. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12078-L12080` → after: `L14636-L14637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14636-L14637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14636-L14637) · [Before (L12078-L12080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12078-L12080)

```diff
- 
-       function vv(ZZ) {
-         return wu(ZZ) || !!(2097152 & iv(ZZ))
+       prevSibling() {
+         return this.sibling(-1)
```

#### 649. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12082-L12084` → after: `L14639-L14667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14639-L14667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14639-L14667) · [Before (L12082-L12084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12082-L12084)

```diff
- 
-       function uv(ZZ, fZ) {
-         return Cv(ZZ, fZ, wu)
+       atLastNode(kk) {
+         let ek, Ck, {
+           buffer: Xk
+         } = this;
+         if (Xk) {
+           if (kk > 0) {
+             if (this.index < Xk.buffer.buffer.length) return !1
+           } else
+             for (let kk = 0; kk < this.index; kk++)
+               if (Xk.buffer.buffer[kk + 3] < this.index) return !1;
+           ({
+             index: ek,
+             parent: Ck
+           } = Xk)
+         } else({
+           index: ek,
+ ... (13 more added lines; see GitHub link above)
```

#### 650. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12086-L12088` → after: `L14669-L14674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14669-L14674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14669-L14674) · [Before (L12086-L12088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12086-L12088)

```diff
- 
-       function qv(ZZ, fZ) {
-         return Cv(ZZ, fZ, vv)
+       move(kk, ek) {
+         if (ek && this.enterChild(kk, 0, 4)) return !0;
+         for (;;) {
+           if (this.sibling(kk)) return !0;
+           if (this.atLastNode(kk) || !this.parent()) return !1
+         }
```

#### 651. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12090-L12092` → after: `L14676-L14678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14676-L14678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14676-L14678) · [Before (L12090-L12092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12090-L12092)

```diff
- 
-       function zv(ZZ, fZ) {
-         return Kv(ZZ, fZ, wu)
+       next() {
+         let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         return this.move(1, kk)
```

#### 652. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12094-L12096` → after: `L14680-L14682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14680-L14682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14680-L14682) · [Before (L12094-L12096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12094-L12096)

```diff
- 
-       function hv(ZZ, fZ) {
-         return Kv(ZZ, fZ, vv)
+       prev() {
+         let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         return this.move(-1, kk)
```

#### 653. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12098-L12102` → after: `L14684-L14702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14684-L14702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14684-L14702) · [Before (L12098-L12102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12098-L12102)

```diff
- 
-       function ov(ZZ, fZ, QZ) {
-         if (47 === ZZ.charCodeAt(fZ + 1) && fZ + 2 < QZ && 47 === ZZ.charCodeAt(fZ + 2)) {
-           const aZ = ZZ.substring(fZ, QZ);
-           return !!(sq.test(aZ) || yq.test(aZ) || rq.test(aZ) || Gq.test(aZ) || pq.test(aZ) || Nq.test(aZ))
+       moveTo(kk) {
+         let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         for (;
+           (this.from == this.to || (ek < 1 ? this.from >= kk : this.from > kk) || (ek > -1 ? this.to <= kk : this.to < kk)) && this.parent(););
+         for (; this.enterChild(1, kk, ek););
+         return this
+       }
+       get node() {
+         if (!this.buffer) return this._tree;
+         let kk = this.bufferNode,
+           ek = null,
+           Ck = 0;
+         if (kk && kk.context == this.buffer) kk: for (let Xk = this.index, Sk = this.stack.length; Sk >= 0;) {
+           for (let Tk = kk; Tk; Tk = Tk._parent)
+             if (Tk.index == Xk) {
+               if (Xk == this.index) return Tk;
+ ... (3 more added lines; see GitHub link above)
```

#### 654. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12104` → after: `L14704-L14705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14704-L14705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14704-L14705) · [Before (L12104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12104)

```diff
-         return !1
+         for (let Xk = Ck; Xk < this.stack.length; Xk++) ek = new pk(this.buffer, ek, this.stack[Xk]);
+         return this.bufferNode = new pk(this.buffer, ek, this.index)
```

#### 655. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12106-L12108` → after: `L14707-L14708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14707-L14708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14707-L14708) · [Before (L12106-L12108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12106-L12108)

```diff
- 
-       function nv(ZZ, fZ) {
-         return 42 === ZZ.charCodeAt(fZ + 1) && 33 === ZZ.charCodeAt(fZ + 2)
+       get tree() {
+         return this.buffer ? null : this._tree._tree
```

#### 656. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12110-L12126` → after: `L14710-L14723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14710-L14723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14710-L14723) · [Before (L12110-L12126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12110-L12126)

```diff
- 
-       function Jv(ZZ, fZ) {
-         const QZ = new Map(fZ.map((fZ => [`${gr(ZZ,fZ.range.end).line}`, fZ]))),
-           aZ = new Map;
-         return {
-           getUnusedExpectations: function() {
-             return Vf(QZ.entries()).filter((ZZ => {
-               let [fZ, QZ] = ZZ;
-               return 0 === QZ.type && !aZ.get(fZ)
-             })).map((ZZ => {
-               let [fZ, QZ] = ZZ;
-               return QZ
-             }))
-           },
-           markUsed: function(ZZ) {
-             if (!QZ.has(`${ZZ}`)) return !1;
- ... (1 more removed lines; see GitHub link above)
+       iterate(kk, ek) {
+         for (let Ck = 0;;) {
+           let Xk = !1;
+           if (this.type.isAnonymous || !1 !== kk(this)) {
+             if (this.firstChild()) {
+               Ck++;
+               continue
+             }
+             this.type.isAnonymous || (Xk = !0)
+           }
+           for (;;) {
+             if (Xk && ek && ek(this), Xk = this.type.isAnonymous, !Ck) return;
+             if (this.nextSibling()) break;
+             this.parent(), Ck--, Xk = !0
```

#### 657. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12130-L12138` → after: `L14727-L14740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14727-L14740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14727-L14740) · [Before (L12130-L12138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12130-L12138)

```diff
- 
-       function cv(ZZ, fZ, QZ) {
-         if (rv(ZZ)) return ZZ.pos;
-         if (QK(ZZ) || 12 === ZZ.kind) return nr((fZ ?? Zv(ZZ)).text, ZZ.pos, !1, !0);
-         if (QZ && yK(ZZ)) return cv(ZZ.jsDoc[0], fZ);
-         if (353 === ZZ.kind) {
-           fZ ?? (fZ = Zv(ZZ));
-           const aZ = zf(di(ZZ, fZ));
-           if (aZ) return cv(aZ, fZ, QZ)
+       matchContext(kk) {
+         if (!this.buffer) return Rk(this.node.parent, kk);
+         let {
+           buffer: ek
+         } = this.buffer, {
+           types: Ck
+         } = ek.set;
+         for (let Xk = kk.length - 1, Sk = this.stack.length - 1; Xk >= 0; Sk--) {
+           if (Sk < 0) return Rk(this._tree, kk, Xk);
+           let Tk = Ck[ek.buffer[this.stack[Sk]]];
+           if (!Tk.isAnonymous) {
+             if (kk[Xk] && kk[Xk] != Tk.name) return !1;
+             Xk--
+           }
```

#### 658. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12140` → after: `L14742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14742) · [Before (L12140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12140)

```diff
-         return nr((fZ ?? Zv(ZZ)).text, ZZ.pos, !1, !1, oz(ZZ))
+         return !0
```

#### 659. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12143-L12146` → after: `L14746-L14749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14746-L14749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14746-L14749) · [Before (L12143-L12146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12143-L12146)

```diff
-       function bv(ZZ, fZ) {
-         const QZ = !rv(ZZ) && pP(ZZ) ? JZ(ZZ.modifiers, FX) : void 0;
-         return QZ ? nr((fZ || Zv(ZZ)).text, QZ.end) : cv(ZZ, fZ)
-       }
+     function ak(kk) {
+       return kk.children.some((kk => kk instanceof Pk || !kk.type.isAnonymous || ak(kk)))
+     }
+     const qk = new WeakMap;
```

#### 660. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12148-L12150` → after: `L14751-L14763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14751-L14763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14751-L14763) · [Before (L12148-L12150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12148-L12150)

```diff
-       function Av(ZZ, fZ) {
-         const QZ = !rv(ZZ) && pP(ZZ) && ZZ.modifiers ? bf(ZZ.modifiers) : void 0;
-         return QZ ? nr((fZ || Zv(ZZ)).text, QZ.end) : cv(ZZ, fZ)
+     function bk(kk, ek) {
+       if (!kk.isAnonymous || ek instanceof Pk || ek.type != kk) return 1;
+       let Ck = qk.get(ek);
+       if (null == Ck) {
+         Ck = 1;
+         for (let Xk of ek.children) {
+           if (Xk.type != kk || !(Xk instanceof Qk)) {
+             Ck = 1;
+             break
+           }
+           Ck += bk(kk, Xk)
+         }
+         qk.set(ek, Ck)
```

#### 661. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12153-L12155` → after: `L14768-L14801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14768-L14801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14768-L14801) · [Before (L12153-L12155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12153-L12155)

```diff
-       function Wv(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         return Xv(ZZ.text, fZ, QZ)
+     function rk(kk, ek, Ck, Xk, Sk, Tk, wk, ik, Gk) {
+       let Vk = 0;
+       for (let Kk = Xk; Kk < Sk; Kk++) Vk += bk(kk, ek[Kk]);
+       let Yk = Math.ceil(1.5 * Vk / 8),
+         dk = [],
+         uk = [];
+       return function ek(Ck, Xk, Sk, wk, ik) {
+         for (let Vk = Sk; Vk < wk;) {
+           let Sk = Vk,
+             Kk = Xk[Vk],
+             Qk = bk(kk, Ck[Vk]);
+           for (Vk++; Vk < wk; Vk++) {
+             let ek = bk(kk, Ck[Vk]);
+             if (Qk + ek >= Yk) break;
+             Qk += ek
+           }
+ ... (18 more added lines; see GitHub link above)
```

#### 662. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12157-L12159` → after: `L14803-L14805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14803-L14805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14803-L14805) · [Before (L12157-L12159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12157-L12159)

```diff
- 
-       function Sv(ZZ) {
-         return !!(pt(ZZ) && ZZ.exportClause && ft(ZZ.exportClause) && Mv(ZZ.exportClause.name))
+       setBuffer(kk, ek, Ck) {
+         let Xk = this.map.get(kk);
+         Xk || this.map.set(kk, Xk = new Map), Xk.set(ek, Ck)
```

#### 663. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12161-L12163` → after: `L14807-L14809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14807-L14809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14807-L14809) · [Before (L12161-L12163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12161-L12163)

```diff
- 
-       function Lv(ZZ) {
-         return 11 === ZZ.kind ? ZZ.text : DN(ZZ.escapedText)
+       getBuffer(kk, ek) {
+         let Ck = this.map.get(kk);
+         return Ck && Ck.get(ek)
```

#### 664. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12165-L12167` → after: `L14811-L14812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14811-L14812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14811-L14812) · [Before (L12165-L12167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12165-L12167)

```diff
- 
-       function ev(ZZ) {
-         return 11 === ZZ.kind ? VN(ZZ.text) : ZZ.escapedText
+       set(kk, ek) {
+         kk instanceof pk ? this.setBuffer(kk.context.buffer, kk.index, ek) : kk instanceof yk && this.map.set(kk.tree, ek)
```

#### 665. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12169-L12171` → after: `L14814-L14815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14814-L14815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14814-L14815) · [Before (L12169-L12171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12169-L12171)

```diff
- 
-       function Mv(ZZ) {
-         return "default" === (11 === ZZ.kind ? ZZ.text : ZZ.escapedText)
+       get(kk) {
+         return kk instanceof pk ? this.getBuffer(kk.context.buffer, kk.index) : kk instanceof yk ? this.map.get(kk.tree) : void 0
```

#### 666. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12173-L12180` → after: `L14817-L14818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14817-L14818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14817-L14818) · [Before (L12173-L12180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12173-L12180)

```diff
- 
-       function Xv(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (rv(fZ)) return "";
-         let aZ = ZZ.substring(QZ ? fZ.pos : nr(ZZ, fZ.pos), fZ.end);
-         return function(ZZ) {
-           return !!PN(ZZ, Pt)
-         }(fZ) && (aZ = aZ.split(/\r\n|\n|\r/).map((ZZ => ZZ.replace(/^\s*\*/, "").trimStart())).join("\n")), aZ
+       cursorSet(kk, ek) {
+         kk.buffer ? this.setBuffer(kk.buffer.buffer, kk.index, ek) : this.map.set(kk.tree, ek)
```

#### 667. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12182-L12185` → after: `L14820-L14821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14820-L14821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14820-L14821) · [Before (L12182-L12185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12182-L12185)

```diff
- 
-       function dv(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return Wv(Zv(ZZ), ZZ, fZ)
+       cursorGet(kk) {
+         return kk.buffer ? this.getBuffer(kk.buffer.buffer, kk.index) : this.map.get(kk.tree)
```

#### 668. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12187-L12189` → after: `L14823-L14828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14823-L14828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14823-L14828) · [Before (L12187-L12189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12187-L12189)

```diff
- 
-       function Ev(ZZ) {
-         return ZZ.pos
+     }
+     class jk {
+       constructor(kk, ek, Ck, Xk) {
+         let Sk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           Tk = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+         this.from = kk, this.to = ek, this.tree = Ck, this.offset = Xk, this.open = (Sk ? 1 : 0) | (Tk ? 2 : 0)
```

#### 669. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12191-L12193` → after: `L14830-L14831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14830-L14831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14830-L14831) · [Before (L12191-L12193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12191-L12193)

```diff
- 
-       function tv(ZZ, fZ) {
-         return ef(ZZ, fZ, Ev, SQ)
+       get openStart() {
+         return (1 & this.open) > 0
```

#### 670. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12195-L12198` → after: `L14833-L14834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14833-L14834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14833-L14834) · [Before (L12195-L12198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12195-L12198)

```diff
- 
-       function iv(ZZ) {
-         const fZ = ZZ.emitNode;
-         return fZ && fZ.flags || 0
+       get openEnd() {
+         return (2 & this.open) > 0
```

#### 671. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12200-L12423` → after: `L14836-L14861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14836-L14861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14836-L14861) · [Before (L12200-L12423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12200-L12423)

```diff
- 
-       function Hv(ZZ) {
-         const fZ = ZZ.emitNode;
-         return fZ && fZ.internalFlags || 0
-       }
-       var Pv = oQ((() => new Map(Object.entries({
-           Array: new Map(Object.entries({
-             es2015: ["find", "findIndex", "fill", "copyWithin", "entries", "keys", "values"],
-             es2016: ["includes"],
-             es2019: ["flat", "flatMap"],
-             es2022: ["at"],
-             es2023: ["findLastIndex", "findLast", "toReversed", "toSorted", "toSpliced", "with"]
-           })),
-           Iterator: new Map(Object.entries({
-             es2015: NZ
-           })),
- ... (208 more removed lines; see GitHub link above)
+       static addTree(kk) {
+         let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
+           Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           Xk = [new jk(0, kk.length, kk, 0, !1, Ck)];
+         for (let Sk of ek) Sk.to > kk.length && Xk.push(Sk);
+         return Xk
+       }
+       static applyChanges(kk, ek) {
+         let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
+         if (!ek.length) return kk;
+         let Xk = [],
+           Sk = 1,
+           Tk = kk.length ? kk[0] : null;
+         for (let wk = 0, ik = 0, Gk = 0;; wk++) {
+           let Vk = wk < ek.length ? ek[wk] : null,
+             Yk = Vk ? Vk.fromA : 1e9;
+ ... (10 more added lines; see GitHub link above)
```

#### 672. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12425-L12431` → after: `L14863-L14864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14863-L14864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14863-L14864) · [Before (L12425-L12431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12425-L12431)

```diff
-             break
-           }
-           case 9:
-           case 10:
-             return ZZ.text;
-           case 14:
-             return 4 & QZ && ZZ.isUnterminated ? ZZ.text + (92 === ZZ.text.charCodeAt(ZZ.text.length - 1) ? " /" : "/") : ZZ.text
+           if (!Vk) break;
+           ik = Vk.toA, Gk = Vk.toA - Vk.toB
```

#### 673. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12433-L12437` → after: `L14866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14866) · [Before (L12433-L12437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12433-L12437)

```diff
-         return oa.fail(`Literal kind '${ZZ.kind}' not accounted for.`)
-       }
- 
-       function Vv(ZZ) {
-         return pQ(ZZ) ? `"${un(ZZ)}"` : "" + ZZ
+         return Xk
```

#### 674. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12439-L12441` → after: `L14868-L14871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14868-L14871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14868-L14871) · [Before (L12439-L12441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12439-L12441)

```diff
- 
-       function Dv(ZZ) {
-         return xp(ZZ).replace(/^(\d)/, "_$1").replace(/\W/g, "_")
+     }
+     class Lk {
+       startParse(kk, ek, Ck) {
+         return "string" == typeof kk && (kk = new zk(kk)), Ck = Ck ? Ck.length ? Ck.map((kk => new Tk(kk.from, kk.to))) : [new Tk(0, 0)] : [new Tk(0, kk.length)], this.createParse(kk, ek || [], Ck)
```

#### 675. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12443-L12445` → after: `L14873-L14878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14873-L14878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14873-L14878) · [Before (L12443-L12445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12443-L12445)

```diff
- 
-       function Yv(ZZ) {
-         return 0 !== (7 & dN(ZZ)) || Ov(ZZ)
+       parse(kk, ek, Ck) {
+         let Xk = this.startParse(kk, ek, Ck);
+         for (;;) {
+           let kk = Xk.advance();
+           if (kk) return kk
+         }
```

#### 676. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12447-L12450` → after: `L14880-L14883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14880-L14883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14880-L14883) · [Before (L12447-L12450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12447-L12450)

```diff
- 
-       function Ov(ZZ) {
-         const fZ = Fo(ZZ);
-         return 261 === fZ.kind && 300 === fZ.parent.kind
+     }
+     class zk {
+       constructor(kk) {
+         this.string = kk
```

#### 677. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12452-L12454` → after: `L14885-L14886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14885-L14886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14885-L14886) · [Before (L12452-L12454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12452-L12454)

```diff
- 
-       function Fv(ZZ) {
-         return DE(ZZ) && (11 === ZZ.name.kind || xv(ZZ))
+       get length() {
+         return this.string.length
```

#### 678. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12456-L12458` → after: `L14888-L14889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14888-L14889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14888-L14889) · [Before (L12456-L12458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12456-L12458)

```diff
- 
-       function Tv(ZZ) {
-         return DE(ZZ) && 11 === ZZ.name.kind
+       chunk(kk) {
+         return this.string.slice(kk)
```

#### 679. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12460-L12462` → after: `L14891-L14892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14891-L14892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14891-L14892) · [Before (L12460-L12462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12460-L12462)

```diff
- 
-       function Rv(ZZ) {
-         return DE(ZZ) && yX(ZZ.name)
+       get lineChunks() {
+         return !1
```

#### 680. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12464-L12467` → after: `L14894-L14895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14894-L14895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14894-L14895) · [Before (L12464-L12467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12464-L12467)

```diff
- 
-       function mv(ZZ) {
-         return !!(fZ = ZZ.valueDeclaration) && 268 === fZ.kind && !fZ.body;
-         var fZ
+       read(kk, ek) {
+         return this.string.slice(kk, ek)
```

#### 681. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12469-L12471` → after: `L14897-L14920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14897-L14920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14897-L14920) · [Before (L12469-L12471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12469-L12471)

```diff
- 
-       function lv(ZZ) {
-         return 308 === ZZ.kind || 268 === ZZ.kind || tI(ZZ)
+     }
+     new wk({
+       perNode: !0
+     })
+   },
+   55404: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       b: () => uk,
+       f: () => Gk,
+       i: () => dk,
+       j: () => qk
+     });
+     var Xk = Ck(55401);
+     let Sk = 0;
+     class Tk {
+       constructor(kk, ek, Ck, Xk) {
+ ... (8 more added lines; see GitHub link above)
```

#### 682. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12473-L12475` → after: `L14922-L14928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14922-L14928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14922-L14928) · [Before (L12473-L12475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12473-L12475)

```diff
- 
-       function xv(ZZ) {
-         return !!(2048 & ZZ.flags)
+       static define(kk, ek) {
+         let Ck = "string" == typeof kk ? kk : "?";
+         if (kk instanceof Tk && (ek = kk), null === ek || void 0 === ek ? void 0 : ek.base) throw new Error("Can not derive from a modified tag");
+         let Xk = new Tk(Ck, [], null, []);
+         if (Xk.set.push(Xk), ek)
+           for (let Sk of ek.set) Xk.set.push(Sk);
+         return Xk
```

#### 683. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12477-L12479` → after: `L14930-L14932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14930-L14932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14930-L14932) · [Before (L12477-L12479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12477-L12479)

```diff
- 
-       function wv(ZZ) {
-         return Fv(ZZ) && jv(ZZ)
+       static defineModifier(kk) {
+         let ek = new ik(kk);
+         return kk => kk.modified.indexOf(ek) > -1 ? kk : ik.get(kk.base || kk, kk.modified.concat(ek).sort(((kk, ek) => kk.id - ek.id)))
```

#### 684. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12481-L12489` → after: `L14934-L14938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14934-L14938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14934-L14938) · [Before (L12481-L12489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12481-L12489)

```diff
- 
-       function jv(ZZ) {
-         switch (ZZ.parent.kind) {
-           case 308:
-             return YP(ZZ.parent);
-           case 269:
-             return Fv(ZZ.parent.parent) && it(ZZ.parent.parent.parent) && !YP(ZZ.parent.parent.parent)
-         }
-         return !1
+     }
+     let wk = 0;
+     class ik {
+       constructor(kk) {
+         this.name = kk, this.instances = [], this.id = wk++
```

#### 685. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12491-L12512` → after: `L14940-L14961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14940-L14961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14940-L14961) · [Before (L12491-L12512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12491-L12512)

```diff
- 
-       function Bv(ZZ) {
-         var fZ;
-         return null == (fZ = ZZ.declarations) ? void 0 : fZ.find((ZZ => !wv(ZZ) && !(DE(ZZ) && xv(ZZ))))
-       }
- 
-       function Zu(ZZ, fZ) {
-         return YP(ZZ) || (1 === (QZ = WA(fZ)) || 100 <= QZ && QZ <= 199) && !!ZZ.commonJsModuleIndicator;
-         var QZ
-       }
- 
-       function fu(ZZ, fZ) {
-         switch (ZZ.scriptKind) {
-           case 1:
-           case 3:
-           case 2:
- ... (6 more removed lines; see GitHub link above)
+       static get(kk, ek) {
+         if (!ek.length) return kk;
+         let Ck = ek[0].instances.find((Ck => {
+           return Ck.base == kk && (Xk = ek, Sk = Ck.modified, Xk.length == Sk.length && Xk.every(((kk, ek) => kk == Sk[ek])));
+           var Xk, Sk
+         }));
+         if (Ck) return Ck;
+         let Xk = [],
+           Sk = new Tk(kk.name, Xk, kk, ek);
+         for (let Tk of ek) Tk.instances.push(Sk);
+         let wk = function(kk) {
+           let ek = [
+             []
+           ];
+           for (let Ck = 0; Ck < kk.length; Ck++)
+             for (let Xk = 0, Sk = ek.length; Xk < Sk; Xk++) ek.push(ek[Xk].concat(kk[Ck]));
+ ... (6 more added lines; see GitHub link above)
```

#### 686. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12515-L12516` → after: `L14965-L14996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14965-L14996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14965-L14996) · [Before (L12515-L12516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12515-L12516)

```diff
-       function Qu(ZZ) {
-         return !!(33554432 & ZZ.flags) || LJ(ZZ, 128)
+     function Gk(kk) {
+       let ek = Object.create(null);
+       for (let Ck in kk) {
+         let Xk = kk[Ck];
+         Array.isArray(Xk) || (Xk = [Xk]);
+         for (let kk of Ck.split(" "))
+           if (kk) {
+             let Ck = [],
+               Sk = 2,
+               Tk = kk;
+             for (let ek = 0;;) {
+               if ("..." == Tk && ek > 0 && ek + 3 == kk.length) {
+                 Sk = 1;
+                 break
+               }
+               let Xk = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(Tk);
+ ... (16 more added lines; see GitHub link above)
```

#### 687. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12518-L12539` → after: `L14998-L15006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14998-L15006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L14998-L15006) · [Before (L12518-L12539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12518-L12539)

```diff
- 
-       function au(ZZ, fZ) {
-         switch (ZZ.kind) {
-           case 308:
-           case 270:
-           case 300:
-           case 268:
-           case 249:
-           case 250:
-           case 251:
-           case 177:
-           case 175:
-           case 178:
-           case 179:
-           case 263:
-           case 219:
- ... (6 more removed lines; see GitHub link above)
+       return Vk.add(ek)
+     }
+     const Vk = new Xk.h({
+       combine(kk, ek) {
+         let Ck, Xk, Sk;
+         for (; kk || ek;) {
+           if (!kk || ek && kk.depth >= ek.depth ? (Sk = ek, ek = ek.next) : (Sk = kk, kk = kk.next), Ck && Ck.mode == Sk.mode && !Sk.context && !Ck.context) continue;
+           let Tk = new Yk(Sk.tags, Sk.mode, Sk.context);
+           Ck ? Ck.next = Tk : Xk = Tk, Ck = Tk
```

#### 688. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12541` → after: `L15008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR15008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L15008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L15008) · [Before (L12541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12541)

```diff
-         return !1
+         return Xk
```

#### 689. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12543-L12552` → after: `L15010-L15052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR15010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L15010-L15052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L15010-L15052) · [Before (L12543-L12552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12543-L12552)

```diff
- 
-       function su(ZZ) {
-         switch (oa.type(ZZ), ZZ.kind) {
-           case 339:
-           case 347:
-           case 324:
-             return !0;
-           default:
-             return Gu(ZZ)
-         }
+     });
+     class Yk {
+       constructor(kk, ek, Ck, Xk) {
+         this.tags = kk, this.mode = ek, this.context = Ck, this.next = Xk
+       }
+       get opaque() {
+         return 0 == this.mode
+       }
+       get inherit() {
+         return 1 == this.mode
+       }
+       sort(kk) {
+         return !kk || kk.depth < this.depth ? (this.next = kk, this) : (kk.next = this.sort(kk.next), kk)
+       }
+       get depth() {
+         return this.context ? this.context.length : 0
+ ... (27 more added lines; see GitHub link above)
```

#### 690. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12555-L12579` → after: `L15056-L15065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR15056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L15056-L15065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L15056-L15065) · [Before (L12555-L12579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12555-L12579)

```diff
-       function Gu(ZZ) {
-         switch (oa.type(ZZ), ZZ.kind) {
-           case 180:
-           case 181:
-           case 174:
-           case 182:
-           case 185:
-           case 186:
-           case 318:
-           case 264:
-           case 232:
-           case 265:
-           case 266:
-           case 346:
-           case 263:
-           case 175:
- ... (9 more removed lines; see GitHub link above)
+     function uk(kk, ek, Ck) {
+       let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+         Sk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : kk.length,
+         Tk = new Kk(Xk, Array.isArray(ek) ? ek : [ek], Ck);
+       Tk.highlightRange(kk.cursor(), Xk, Sk, "", Tk.highlighters), Tk.flush(Sk)
+     }
+     Yk.empty = new Yk([], 2, null);
+     class Kk {
+       constructor(kk, ek, Ck) {
+         this.at = kk, this.highlighters = ek, this.span = Ck, this.class = ""
```

#### 691. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12581-L12589` → after: `L15067-L15068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR15067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L15067-L15068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L15067-L15068) · [Before (L12581-L12589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12581-L12589)

```diff
- 
-       function pu(ZZ) {
-         switch (ZZ.kind) {
-           case 273:
-           case 272:
-             return !0;
-           default:
-             return !1
-         }
+       startSpan(kk, ek) {
+         ek != this.class && (this.flush(kk), kk > this.at && (this.at = kk), this.class = ek)
```

#### 692. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12591-L12593` → after: `L15070-L15071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR15070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L15070-L15071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L15070-L15071) · [Before (L12591-L12593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12591-L12593)

```diff
- 
-       function yu(ZZ) {
-         return pu(ZZ) || bz(ZZ)
+       flush(kk) {
+         kk > this.at && this.class && this.span(this.at, kk, this.class)
```

#### 693. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12595-L12597` → after: `L15073-L15348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR15073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L15073-L15348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L15073-L15348) · [Before (L12595-L12597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12595-L12597)

```diff
- 
-       function ru(ZZ) {
-         return pu(ZZ) || Sz(ZZ)
+       highlightRange(kk, ek, Ck, Sk, Tk) {
+         let {
+           type: wk,
+           from: ik,
+           to: Gk
+         } = kk;
+         if (ik >= Ck || Gk <= ek) return;
+         wk.isTop && (Tk = this.highlighters.filter((kk => !kk.scope || kk.scope(wk))));
+         let dk = Sk,
+           uk = function(kk) {
+             let ek = kk.type.prop(Vk);
+             for (; ek && ek.context && !kk.matchContext(ek.context);) ek = ek.next;
+             return ek || null
+           }(kk) || Yk.empty,
+           Kk = function(kk, ek) {
+             let Ck = null;
+ ... (260 more added lines; see GitHub link above)
```

#### 694. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12599-L12613` → after: `L15350-L15439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR15350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L15350-L15439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L15350-L15439) · [Before (L12599-L12613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12599-L12613)

```diff
- 
-       function Nu(ZZ) {
-         switch (ZZ.kind) {
-           case 273:
-           case 272:
-           case 244:
-           case 264:
-           case 263:
-           case 268:
-           case 266:
-           case 265:
-           case 267:
-             return !0;
-           default:
-             return !1
+     }
+     const dk = Yk(xk, 0),
+       uk = Yk(Pk, 0),
+       Kk = Yk(((kk, ek) => Pk(kk, ek, function(kk) {
+         let ek = [];
+         for (let Ck of kk.selection.Ld) {
+           let Xk = kk.doc.lineAt(Ck.from),
+             Sk = Ck.to <= Xk.to ? Xk : kk.doc.lineAt(Ck.to);
+           Sk.from > Xk.from && Sk.from == Ck.to && (Sk = Ck.to == Xk.to + 1 ? Xk : kk.doc.lineAt(Ck.to - 1));
+           let Tk = ek.length - 1;
+           Tk >= 0 && ek[Tk].to > Xk.from ? ek[Tk].to = Sk.to : ek.push({
+             from: Xk.from + /^\s*/.exec(Xk.text)[0].length,
+             to: Sk.to
+           })
+         }
+         return ek
+ ... (74 more added lines; see GitHub link above)
```

#### 695. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12617-L12643` → after: `L15445-L15477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR15445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L15445-L15477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L15445-L15477) · [Before (L12617-L12643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12617-L12643)

```diff
-       function gu(ZZ) {
-         return Iu(ZZ) || DE(ZZ) || Wd(ZZ) || mu(ZZ)
-       }
- 
-       function Iu(ZZ) {
-         return pu(ZZ) || pt(ZZ)
-       }
- 
-       function Cu(ZZ) {
-         return PN(ZZ.parent, (ZZ => !!(1 & BY(ZZ))))
-       }
- 
-       function Ku(ZZ) {
-         return PN(ZZ.parent, (ZZ => au(ZZ, ZZ.parent)))
-       }
- 
- ... (11 more removed lines; see GitHub link above)
+     function xk(kk, ek) {
+       let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ek.selection.Ld,
+         Xk = [],
+         Sk = -1;
+       kk: for (let {
+           from: Tk,
+           to: wk
+         }
+         of Ck) {
+         let kk, Ck = Xk.length,
+           ik = 1e9;
+         for (let Gk = Tk; Gk <= wk;) {
+           let Ck = ek.doc.lineAt(Gk);
+           if (void 0 == kk && (kk = Qk(ek, Ck.from).line, !kk)) continue kk;
+           if (Ck.from > Sk && (Tk == wk || wk > Ck.from)) {
+             Sk = Ck.from;
+ ... (17 more added lines; see GitHub link above)
```

#### 696. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12645-L12647` → after: `L15479-L15496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR15479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L15479-L15496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L15479-L15496) · [Before (L12645-L12647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12645-L12647)

```diff
- 
-       function zu(ZZ) {
-         return 168 === ZZ.kind && !So(ZZ.expression)
+       if (2 != kk && Xk.some((kk => kk.comment < 0 && (!kk.empty || kk.single)))) {
+         let kk = [];
+         for (let {
+             line: ek,
+             token: Sk,
+             indent: Tk,
+             empty: wk,
+             single: ik
+           }
+           of Xk) !ik && wk || kk.push({
+           from: ek.from + Tk,
+           insert: Sk + " "
+         });
+         let Ck = ek.changes(kk);
+         return {
+           changes: Ck,
+ ... (2 more added lines; see GitHub link above)
```

#### 697. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12650-L12666` → after: `L15558-L15588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR15558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L15558-L15588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L15558-L15588) · [Before (L12650-L12666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12650-L12666)

```diff
-       function hu(ZZ) {
-         var fZ;
-         switch (ZZ.kind) {
-           case 80:
-           case 81:
-             return (null == (fZ = ZZ.emitNode) ? void 0 : fZ.autoGenerate) ? void 0 : ZZ.escapedText;
-           case 11:
-           case 9:
-           case 10:
-           case 15:
-             return VN(ZZ.text);
-           case 168:
-             return So(ZZ.expression) ? VN(ZZ.expression.text) : void 0;
-           case 296:
-             return qL(ZZ);
-           default:
- ... (1 more removed lines; see GitHub link above)
+     function lk(kk, ek) {
+       return function(Ck) {
+         let {
+           state: Xk,
+           dispatch: Sk
+         } = Ck;
+         if (!ek && Xk.readOnly) return !1;
+         let Tk = Xk.field(Rk, !1);
+         if (!Tk) return !1;
+         let wk = Tk.pop(kk, Xk, ek);
+         return !!wk && (Sk(wk), !0)
+       }
+     }
+     const pk = lk(0, !1),
+       nk = lk(1, !1),
+       fk = lk(0, !0),
+ ... (15 more added lines; see GitHub link above)
```

#### 698. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12669-L12671` → after: `L15591-L15592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR15591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L15591-L15592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L15591-L15592) · [Before (L12669-L12671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12669-L12671)

```diff
- 
-       function ou(ZZ) {
-         return oa.checkDefined(hu(ZZ))
+       static fromJSON(kk) {
+         return new ak(kk.changes && wk.ChangeSet.fromJSON(kk.changes), [], kk.mapped && wk.e.fromJSON(kk.mapped), kk.startSelection && wk.j.fromJSON(kk.startSelection), kk.selectionsAfter.map(wk.j.fromJSON))
```

#### 699. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12673-L12690` → after: `L15594-L15598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR15594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L15594-L15598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L15594-L15598) · [Before (L12673-L12690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12673-L12690)

```diff
- 
-       function nu(ZZ) {
-         switch (ZZ.kind) {
-           case 110:
-             return "this";
-           case 81:
-           case 80:
-             return 0 === DK(ZZ) ? YN(ZZ) : dv(ZZ);
-           case 167:
-             return nu(ZZ.left) + "." + nu(ZZ.right);
-           case 212:
-             return AX(ZZ.name) || WX(ZZ.name) ? nu(ZZ.expression) + "." + nu(ZZ.name) : oa.assertNever(ZZ.name);
-           case 312:
-             return nu(ZZ.left) + "#" + nu(ZZ.right);
-           case 296:
-             return nu(ZZ.namespace) + ":" + nu(ZZ.name);
- ... (2 more removed lines; see GitHub link above)
+       static fromTransaction(kk, ek) {
+         let Ck = rk;
+         for (let Xk of kk.startState.facet(yk)) {
+           let ek = Xk(kk);
+           ek.length && (Ck = Ck.concat(ek))
```

#### 700. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12693-L12697` → after: `L15602-L15603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR15602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L15602-L15603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L15602-L15603) · [Before (L12693-L12697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12693-L12697)

```diff
- 
-       function Ju(ZZ, fZ) {
-         const QZ = Zv(ZZ);
-         for (var aZ = arguments.length, sZ = new Array(aZ > 2 ? aZ - 2 : 0), GZ = 2; GZ < aZ; GZ++) sZ[GZ - 2] = arguments[GZ];
-         return bu(QZ, ZZ, fZ, ...sZ)
+       static selection(kk) {
+         return new ak(void 0, rk, void 0, void 0, kk)
```

#### 701. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12700-L12704` → after: `L15607-L15611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR15607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L15607-L15611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L15607-L15611) · [Before (L12700-L12704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12700-L12704)

```diff
-       function cu(ZZ, fZ, QZ) {
-         const aZ = nr(ZZ.text, fZ.pos);
-         for (var sZ = arguments.length, GZ = new Array(sZ > 3 ? sZ - 3 : 0), pZ = 3; pZ < sZ; pZ++) GZ[pZ - 3] = arguments[pZ];
-         return fA(ZZ, aZ, fZ.end - aZ, QZ, ...GZ)
-       }
+     function qk(kk, ek, Ck, Xk) {
+       let Sk = ek + 1 > Ck + 20 ? ek - Ck - 1 : 0,
+         Tk = kk.slice(Sk, ek);
+       return Tk.push(Xk), Tk
+     }
```

#### 702. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12706-L12710` → after: `L15613-L15617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR15613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L15613-L15617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L15613-L15617) · [Before (L12706-L12710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12706-L12710)

```diff
-       function bu(ZZ, fZ, QZ) {
-         const aZ = iu(ZZ, fZ);
-         for (var sZ = arguments.length, GZ = new Array(sZ > 3 ? sZ - 3 : 0), pZ = 3; pZ < sZ; pZ++) GZ[pZ - 3] = arguments[pZ];
-         return fA(ZZ, aZ.start, aZ.length, QZ, ...GZ)
-       }
+     function bk(kk, ek) {
+       return kk.length ? ek.length ? kk.concat(ek) : kk : ek
+     }
+     const rk = [],
+       Mk = 200;
```

#### 703. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12712-L12714` → after: `L15619-L15623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR15619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L15619-L15623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L15619-L15623) · [Before (L12712-L12714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12712-L12714)

```diff
-       function Au(ZZ, fZ, QZ, aZ) {
-         const sZ = iu(ZZ, fZ);
-         return Lu(ZZ, sZ.start, sZ.length, QZ, aZ)
+     function jk(kk, ek) {
+       if (kk.length) {
+         let Ck = kk[kk.length - 1],
+           Xk = Ck.selectionsAfter.slice(Math.max(0, Ck.selectionsAfter.length - Mk));
+         return Xk.length && Xk[Xk.length - 1].eq(ek) ? kk : (Xk.push(ek), qk(kk, kk.length - 1, 1e9, Ck.setSelAfter(Xk)))
```

#### 704. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12717-L12720` → after: `L15628-L15632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR15628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L15628-L15632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L15628-L15632) · [Before (L12717-L12720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12717-L12720)

```diff
-       function Wu(ZZ, fZ, QZ, aZ) {
-         const sZ = nr(ZZ.text, fZ.pos);
-         return Lu(ZZ, sZ, fZ.end - sZ, QZ, aZ)
-       }
+     function Lk(kk) {
+       let ek = kk[kk.length - 1],
+         Ck = kk.slice();
+       return Ck[kk.length - 1] = ek.setSelAfter(ek.selectionsAfter.slice(0, ek.selectionsAfter.length - 1)), Ck
+     }
```

#### 705. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12722-L12723` → after: `L15634-L15662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR15634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L15634-L15662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L15634-L15662) · [Before (L12722-L12723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12722-L12723)

```diff
-       function Su(ZZ, fZ, QZ) {
-         oa.assertGreaterThanOrEqual(fZ, 0), oa.assertGreaterThanOrEqual(QZ, 0), oa.assertLessThanOrEqual(fZ, ZZ.length), oa.assertLessThanOrEqual(fZ + QZ, ZZ.length)
+     function zk(kk, ek) {
+       if (!kk.length) return kk;
+       let Ck = kk.length,
+         Xk = rk;
+       for (; Ck;) {
+         let Sk = hk(kk[Ck - 1], ek, Xk);
+         if (Sk.changes && !Sk.changes.empty || Sk.effects.length) {
+           let ek = kk.slice(0, Ck);
+           return ek[Ck - 1] = Sk, ek
+         }
+         ek = Sk.mapped, Ck--, Xk = Sk.selectionsAfter
+       }
+       return Xk.length ? [ak.selection(Xk)] : rk
+     }
+ 
+     function hk(kk, ek, Ck) {
+ ... (13 more added lines; see GitHub link above)
```

#### 706. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12725-L12736` → after: `L15664-L15665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR15664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L15664-L15665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L15664-L15665) · [Before (L12725-L12736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12725-L12736)

```diff
- 
-       function Lu(ZZ, fZ, QZ, aZ, sZ) {
-         return Su(ZZ.text, fZ, QZ), {
-           file: ZZ,
-           start: fZ,
-           length: QZ,
-           code: aZ.code,
-           category: aZ.category,
-           messageText: aZ.next ? aZ : aZ.messageText,
-           relatedInformation: sZ,
-           canonicalHead: aZ.canonicalHead
-         }
+       isolate() {
+         return this.prevTime ? new Ek(this.done, this.undone) : this
```

#### 707. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12738-L12748` → after: `L15667-L15680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR15667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L15667-L15680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L15667-L15680) · [Before (L12738-L12748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12738-L12748)

```diff
- 
-       function eu(ZZ, fZ, QZ) {
-         return {
-           file: ZZ,
-           start: 0,
-           length: 0,
-           code: fZ.code,
-           category: fZ.category,
-           messageText: fZ.next ? fZ : fZ.messageText,
-           relatedInformation: QZ
-         }
+       addChanges(kk, ek, Ck, Xk, Sk) {
+         let Tk = this.done,
+           ik = Tk[Tk.length - 1];
+         return Tk = ik && ik.changes && !ik.changes.empty && kk.changes && (!Ck || Dk.test(Ck)) && (!ik.selectionsAfter.length && ek - this.prevTime < Xk.newGroupDelay && Xk.joinToEvent(Sk, function(kk, ek) {
+           let Ck = [],
+             Xk = !1;
+           return kk.iterChangedRanges(((kk, ek) => Ck.push(kk, ek))), ek.iterChangedRanges(((kk, ek, Sk, Tk) => {
+             for (let wk = 0; wk < Ck.length;) {
+               let kk = Ck[wk++],
+                 ek = Ck[wk++];
+               Tk >= kk && Sk <= ek && (Xk = !0)
+             }
+           })), Xk
+         }(ik.changes, kk.changes)) || "input.type.compose" == Ck) ? qk(Tk, Tk.length - 1, Xk.minDepth, new ak(kk.changes.compose(ik.changes), bk(wk.C.mapEffects(kk.effects, ik.changes), ik.effects), ik.mapped, ik.startSelection, rk)) : qk(Tk, Tk.length, Xk.minDepth, kk), new Ek(T … [truncated]
```

#### 708. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12750-L12757` → after: `L15682-L15685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR15682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L15682-L15685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L15682-L15685) · [Before (L12750-L12757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12750-L12757)

```diff
- 
-       function Mu(ZZ) {
-         return "string" === typeof ZZ.messageText ? {
-           code: ZZ.code,
-           category: ZZ.category,
-           messageText: ZZ.messageText,
-           next: ZZ.next
-         } : ZZ.messageText
+       addSelection(kk, ek, Ck, Xk) {
+         let Sk = this.done.length ? this.done[this.done.length - 1].selectionsAfter : rk;
+         return Sk.length > 0 && ek - this.prevTime < Xk && Ck == this.prevUserEvent && Ck && /^select($|\.)/.test(Ck) && (Tk = Sk[Sk.length - 1], wk = kk, Tk.Ld.length == wk.Ld.length && 0 === Tk.Ld.filter(((kk, ek) => kk.empty != wk.Ld[ek].empty)).length) ? this : new Ek(jk(this … [truncated]
+         var Tk, wk
```

#### 709. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12759-L12767` → after: `L15687-L15719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR15687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L15687-L15719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L15687-L15719) · [Before (L12759-L12767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12759-L12767)

```diff
- 
-       function Xu(ZZ, fZ, QZ) {
-         return {
-           file: ZZ,
-           start: fZ.pos,
-           length: fZ.end - fZ.pos,
-           code: QZ.code,
-           category: QZ.category,
-           messageText: QZ.message
+       addMapping(kk) {
+         return new Ek(zk(this.done, kk), zk(this.undone, kk), this.prevTime, this.prevUserEvent)
+       }
+       pop(kk, ek, Ck) {
+         let Xk = 0 == kk ? this.done : this.undone;
+         if (0 == Xk.length) return null;
+         let Sk = Xk[Xk.length - 1],
+           Tk = Sk.selectionsAfter[0] || (Sk.startSelection ? Sk.startSelection.map(Sk.changes.invertedDesc, 1) : ek.selection);
+         if (Ck && Sk.selectionsAfter.length) return ek.update({
+           selection: Sk.selectionsAfter[Sk.selectionsAfter.length - 1],
+           annotations: ck.of({
+             side: kk,
+             rest: Lk(Xk),
+             selection: Tk
+           }),
+           userEvent: 0 == kk ? "select.undo" : "select.redo",
+ ... (17 more added lines; see GitHub link above)
```

#### 710. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12769-L12775` → after: `L15721-L15822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR15721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L15721-L15822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L15721-L15822) · [Before (L12769-L12775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12769-L12775)

```diff
-       }
- 
-       function du(ZZ) {
-         for (var fZ = arguments.length, QZ = new Array(fZ > 1 ? fZ - 1 : 0), aZ = 1; aZ < fZ; aZ++) QZ[aZ - 1] = arguments[aZ];
-         return {
-           code: ZZ.code,
-           messageText: QA(ZZ, ...QZ)
+         return null
+       }
+     }
+     Ek.empty = new Ek(rk, rk);
+     const sk = [{
+       key: "Mod-z",
+       run: pk,
+       preventDefault: !0
+     }, {
+       key: "Mod-y",
+       mac: "Mod-Shift-z",
+       run: nk,
+       preventDefault: !0
+     }, {
+       linux: "Ctrl-Shift-z",
+       run: nk,
+ ... (86 more added lines; see GitHub link above)
```

#### 711. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12779-L12782` → after: `L15834-L15849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR15834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L15834-L15849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L15834-L15849) · [Before (L12779-L12782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12779-L12782)

```diff
-       function Eu(ZZ, fZ) {
-         const QZ = Vr(ZZ.languageVersion, !0, ZZ.languageVariant, ZZ.text, void 0, fZ);
-         QZ.scan();
-         return zN(QZ.getTokenStart(), QZ.getTokenEnd())
+     function Se(kk, ek) {
+       let Ck, Xk = Xe(kk),
+         {
+           state: Sk
+         } = kk,
+         Tk = Ik(Sk.selection, (Ck => Ck.empty ? kk.moveVertically(Ck, ek, Xk.height) : Hk(Ck, ek)));
+       if (Tk.eq(Sk.selection)) return !1;
+       if (Xk.selfScroll) {
+         let ek = kk.coordsAtPos(Sk.selection.main.head),
+           wk = kk.scrollDOM.getBoundingClientRect(),
+           Gk = wk.top + Xk.marginTop,
+           Vk = wk.bottom - Xk.marginBottom;
+         ek && ek.top > Gk && ek.bottom < Vk && (Ck = ik.j.scrollIntoView(Tk.main.head, {
+           y: "start",
+           yMargin: ek.top - Gk
+         }))
```

#### 712. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12785-L12787` → after: `L15880-L15963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR15880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L15880-L15963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L15880-L15963) · [Before (L12785-L12787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12785-L12787)

```diff
-       function tu(ZZ, fZ) {
-         const QZ = Vr(ZZ.languageVersion, !0, ZZ.languageVariant, ZZ.text, void 0, fZ);
-         return QZ.scan(), QZ.getToken()
+     function Ge(kk, ek) {
+       let Ck = Ik(kk.state.selection, (kk => {
+         let Ck = ek(kk);
+         return wk.j.range(kk.anchor, Ck.head, Ck.goalColumn, Ck.bidiLevel || void 0, Ck.assoc)
+       }));
+       return !Ck.eq(kk.state.selection) && (kk.dispatch(tk(kk.state, Ck)), !0)
+     }
+ 
+     function Ve(kk, ek) {
+       return Ge(kk, (Ck => kk.moveByChar(Ck, ek)))
+     }
+     const Ye = kk => Ve(kk, !mk(kk)),
+       de = kk => Ve(kk, mk(kk));
+ 
+     function ue(kk, ek) {
+       return Ge(kk, (Ck => kk.moveByGroup(Ck, ek)))
+ ... (68 more added lines; see GitHub link above)
```

#### 713. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12790-L12795` → after: `L15968-L15990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR15968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L15968-L15990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L15968-L15990) · [Before (L12790-L12795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12790-L12795)

```diff
-       function iu(ZZ, fZ) {
-         let QZ = fZ;
-         switch (fZ.kind) {
-           case 308: {
-             const fZ = nr(ZZ.text, 0, !1);
-             return fZ === ZZ.text.length ? qN(0, 0) : Eu(ZZ, fZ)
+     function pe(kk, ek) {
+       if (kk.state.readOnly) return !1;
+       let Ck = "delete.selection",
+         {
+           state: Xk
+         } = kk,
+         Sk = Xk.changeByRange((Xk => {
+           let {
+             from: Sk,
+             to: Tk
+           } = Xk;
+           if (Sk == Tk) {
+             let wk = ek(Xk);
+             wk < Sk ? (Ck = "delete.backward", wk = ne(kk, wk, !1)) : wk > Sk && (Ck = "delete.forward", wk = ne(kk, wk, !0)), Sk = Math.min(Sk, wk), Tk = Math.max(Tk, wk)
+           } else Sk = ne(kk, Sk, !1), Tk = ne(kk, Tk, !0);
+           return Sk == Tk ? {
+ ... (7 more added lines; see GitHub link above)
```

#### 714. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12797-L12845` → after: `L15992-L16033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR15992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L15992-L16033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L15992-L16033) · [Before (L12797-L12845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12797-L12845)

```diff
-           case 261:
-           case 209:
-           case 264:
-           case 232:
-           case 265:
-           case 268:
-           case 267:
-           case 307:
-           case 263:
-           case 219:
-           case 175:
-           case 178:
-           case 179:
-           case 266:
-           case 173:
-           case 172:
- ... (33 more removed lines; see GitHub link above)
+         }));
+       return !Sk.changes.empty && (kk.dispatch(Xk.update(Sk, {
+         scrollIntoView: !0,
+         userEvent: Ck,
+         effects: "delete.selection" == Ck ? ik.j.announce.of(Xk.phrase("Selection deleted")) : void 0
+       })), !0)
+     }
+ 
+     function ne(kk, ek, Ck) {
+       if (kk instanceof ik.j)
+         for (let Xk of kk.state.facet(ik.j.atomicRanges).map((ek => ek(kk)))) Xk.between(ek, ek, ((kk, Xk) => {
+           kk < ek && Xk > ek && (ek = Ck ? Xk : kk)
+         }));
+       return ek
+     }
+     const fe = (kk, ek, Ck) => pe(kk, (Xk => {
+ ... (26 more added lines; see GitHub link above)
```

#### 715. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12848-L12860` → after: `L16041-L16059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR16041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L16041-L16059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L16041-L16059) · [Before (L12848-L12860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12848-L12860)

```diff
-         if (void 0 === QZ) return Eu(ZZ, fZ.pos);
-         oa.assert(!jt(QZ));
-         const aZ = rv(QZ),
-           sZ = aZ || rX(fZ) ? QZ.pos : nr(ZZ.text, QZ.pos);
-         return aZ ? (oa.assert(sZ === QZ.pos, "This failure could trigger https://github.com/Microsoft/TypeScript/issues/20809"), oa.assert(sZ === QZ.end, "This failure could trigger https://github.com/Microsoft/TypeScript/issues/20809")) : (oa.assert(sZ >= QZ.pos, "This failure  … [truncated]
-       }
- 
-       function Hu(ZZ) {
-         return 308 === ZZ.kind && !Pu(ZZ)
-       }
- 
-       function Pu(ZZ) {
-         return void 0 !== (ZZ.externalModuleIndicator || ZZ.commonJsModuleIndicator)
+         return Xk
+       })),
+       be = kk => qe(kk, !1);
+ 
+     function re(kk) {
+       let ek = [],
+         Ck = -1;
+       for (let Xk of kk.selection.Ld) {
+         let Sk = kk.doc.lineAt(Xk.from),
+           Tk = kk.doc.lineAt(Xk.to);
+         if (Xk.empty || Xk.to != Tk.from || (Tk = kk.doc.lineAt(Xk.to - 1)), Ck >= Sk.number) {
+           let kk = ek[ek.length - 1];
+           kk.to = Tk.to, kk.Ld.push(Xk)
+         } else ek.push({
+           from: Sk.from,
+           to: Tk.to,
+ ... (3 more added lines; see GitHub link above)
```

#### 716. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12863-L12907` → after: `L16064-L16168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR16064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L16064-L16168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L16064-L16168) · [Before (L12863-L12907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12863-L12907)

```diff
-       function Uu(ZZ) {
-         return 6 === ZZ.scriptKind
-       }
- 
-       function ku(ZZ) {
-         return !!(4096 & MN(ZZ))
-       }
- 
-       function Vu(ZZ) {
-         return !(!(8 & MN(ZZ)) || AN(ZZ, ZZ.parent))
-       }
- 
-       function Du(ZZ) {
-         return 6 === (7 & dN(ZZ))
-       }
- 
- ... (29 more removed lines; see GitHub link above)
+     function Me(kk, ek, Ck) {
+       if (kk.readOnly) return !1;
+       let Xk = [],
+         Sk = [];
+       for (let Tk of re(kk)) {
+         if (Ck ? Tk.to == kk.doc.length : 0 == Tk.from) continue;
+         let ek = kk.doc.lineAt(Ck ? Tk.to + 1 : Tk.from - 1),
+           ik = ek.length + 1;
+         if (Ck) {
+           Xk.push({
+             from: Tk.to,
+             to: ek.to
+           }, {
+             from: Tk.from,
+             insert: ek.text + kk.lineBreak
+           });
+ ... (89 more added lines; see GitHub link above)
```

#### 717. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12910-L12911` → after: `L16172-L16848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR16172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L16172-L16848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L16172-L16848) · [Before (L12910-L12911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12910-L12911)

```diff
-       function xu(ZZ) {
-         return Wd(ZZ) && Ad(ZZ.argument) && yX(ZZ.argument.literal)
+     function he(kk, ek) {
+       let Ck = -1;
+       return kk.changeByRange((Xk => {
+         let Sk = [];
+         for (let wk = Xk.from; wk <= Xk.to;) {
+           let Tk = kk.doc.lineAt(wk);
+           Tk.number > Ck && (Xk.empty || Xk.to > Tk.from) && (ek(Tk, Sk, Xk), Ck = Tk.number), wk = Tk.to + 1
+         }
+         let Tk = kk.changes(Sk);
+         return {
+           changes: Sk,
+           range: wk.j.range(Tk.mapPos(Xk.anchor, 1), Tk.mapPos(Xk.head, 1))
+         }
+       }))
+     }
+     const De = kk => {
+ ... (661 more added lines; see GitHub link above)
```

#### 718. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12913-L12915` → after: `L16850-L16851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR16850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L16850-L16851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L16850-L16851) · [Before (L12913-L12915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12913-L12915)

```diff
- 
-       function wu(ZZ) {
-         return 245 === ZZ.kind && 11 === ZZ.expression.kind
+       cancel() {
+         this.isCancelled = !0, this.callbacks.length = 0
```

#### 719. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12917-L12919` → after: `L16853-L16854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR16853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L16853-L16854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L16853-L16854) · [Before (L12917-L12919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12917-L12919)

```diff
- 
-       function ju(ZZ) {
-         return !!(2097152 & iv(ZZ))
+       reset() {
+         this.timeLeftMS = this.timeoutMS, this.isCancelled = !1, this.isTimeExhausted = !1
```

#### 720. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12921-L12923` → after: `L16856-L16857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR16856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L16856-L16857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L16856-L16857) · [Before (L12921-L12923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12921-L12923)

```diff
- 
-       function Bu(ZZ) {
-         return ju(ZZ) && HE(ZZ)
+       get isDone() {
+         return this.isCancelled || this.isTimeExhausted
```

#### 721. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12925-L12927` → after: `L16859-L16862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR16859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L16859-L16862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L16859-L16862) · [Before (L12925-L12927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12925-L12927)

```diff
- 
-       function Zq(ZZ) {
-         return AX(ZZ.name) && !ZZ.initializer
+     }
+     class JC {
+       constructor() {
+         this.interval = null, this.latches = new Set
```

#### 722. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12929-L12931` → after: `L16864-L16865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR16864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L16864-L16865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L16864-L16865) · [Before (L12929-L12931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12929-L12931)

```diff
- 
-       function fq(ZZ) {
-         return ju(ZZ) && uE(ZZ) && oZ(ZZ.declarationList.declarations, Zq)
+       add(kk) {
+         this.latches.add(kk), this.start()
```

#### 723. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12933-L12935` → after: `L16867-L16868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR16867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L16867-L16868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L16867-L16868) · [Before (L12933-L12935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12933-L12935)

```diff
- 
-       function Qq(ZZ, fZ) {
-         return 12 !== ZZ.kind ? tr(fZ.text, ZZ.pos) : void 0
+       remove(kk) {
+         this.latches.delete(kk), 0 === this.latches.size && this.stop()
```

#### 724. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L12937-L13008` → after: `L16870-L16935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR16870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L16870-L16935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L16870-L16935) · [Before (L12937-L13008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L12937-L13008)

```diff
- 
-       function aq(ZZ, fZ) {
-         return LZ(170 === ZZ.kind || 169 === ZZ.kind || 219 === ZZ.kind || 220 === ZZ.kind || 218 === ZZ.kind || 261 === ZZ.kind || 282 === ZZ.kind ? xZ(ir(fZ, ZZ.pos), tr(fZ, ZZ.pos)) : tr(fZ, ZZ.pos), (QZ => QZ.end <= ZZ.end && 42 === fZ.charCodeAt(QZ.pos + 1) && 42 === fZ.char … [truncated]
-       }
-       var sq = /^\/\/\/\s*<reference\s+path\s*=\s*(?:'[^']*'|"[^"]*").*?\/>/,
-         Gq = /^\/\/\/\s*<reference\s+types\s*=\s*(?:'[^']*'|"[^"]*").*?\/>/,
-         pq = /^\/\/\/\s*<reference\s+lib\s*=\s*(?:'[^']*'|"[^"]*").*?\/>/,
-         yq = /^\/\/\/\s*<amd-dependency\s+path\s*=\s*(?:'[^']*'|"[^"]*").*?\/>/,
-         rq = /^\/\/\/\s*<amd-module\s+(?:\S.*?)??\/>/,
-         Nq = /^\/\/\/\s*<reference\s+no-default-lib\s*=\s*(?:'[^']*'|"[^"]*")\s*\/>/;
- 
-       function gq(ZZ) {
-         if (183 <= ZZ.kind && ZZ.kind <= 206) return !0;
-         switch (ZZ.kind) {
-           case 133:
-           case 159:
- ... (56 more removed lines; see GitHub link above)
+       start() {
+         null === this.interval && (this.interval = setInterval((() => {
+           this.latches.forEach((kk => {
+             kk.pd(), kk.isDone && this.remove(kk)
+           }))
+         }), 1))
+       }
+       stop() {
+         null !== this.interval && (clearInterval(this.interval), this.interval = null)
+       }
+     }
+     var PC = null,
+       xC = wk.b.define(),
+       cC = [];
+ 
+     function AC(kk) {
+ ... (50 more added lines; see GitHub link above)
```

#### 725. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L13010-L13057` → after: `L16937-L16996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR16937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L16937-L16996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L16937-L16996) · [Before (L13010-L13057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L13010-L13057)

```diff
-         return !1
-       }
- 
-       function Iq(ZZ) {
-         return Ai(ZZ.parent) || fi(ZZ.parent) || et(ZZ.parent) && !yc(ZZ)
-       }
- 
-       function Cq(ZZ, fZ) {
-         return function ZZ(QZ) {
-           switch (QZ.kind) {
-             case 254:
-               return fZ(QZ);
-             case 270:
-             case 242:
-             case 246:
-             case 247:
- ... (32 more removed lines; see GitHub link above)
+         Sk && Sk((kk => ({
+           line: kk.state.doc.lineAt(kk.state.selection.main.from),
+           lineCount: kk.state.doc.lines,
+           lineBreak: kk.state.lineBreak,
+           length: kk.state.doc.length,
+           readOnly: kk.state.readOnly,
+           tabSize: kk.state.tabSize,
+           selection: kk.state.selection,
+           selectionAsSingle: kk.state.selection.asSingle().main,
+           Ld: kk.state.selection.Ld,
+           selectionCode: kk.state.sliceDoc(kk.state.selection.main.from, kk.state.selection.main.to),
+           selections: kk.state.selection.Ld.map((ek => kk.state.sliceDoc(ek.from, ek.to))),
+           selectedText: kk.state.selection.Ld.some((kk => !kk.empty))
+         }))(kk))
+       })), hk = function(kk) {
+         void 0 === kk && (kk = {});
+ ... (44 more added lines; see GitHub link above)
```

#### 726. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L13076-L13088` → after: `L16999-L17000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR16999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L16999-L17000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L16999-L17000) · [Before (L13076-L13088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L13076-L13088)

```diff
-       }
- 
-       function qq(ZZ) {
-         if (ZZ) switch (ZZ.kind) {
-           case 209:
-           case 307:
-           case 170:
-           case 304:
-           case 173:
-           case 172:
-           case 305:
-           case 261:
-             return !0
+         return () => {
+           ak && (rk(void 0), qk(void 0))
```

#### 727. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L13090-L13099` → after: `L17002-L17154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR17002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L17002-L17154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L17002-L17154) · [Before (L13090-L13099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L13090-L13099)

```diff
-         return !1
-       }
- 
-       function zq(ZZ) {
-         return 262 === ZZ.parent.kind && 244 === ZZ.parent.parent.kind
-       }
- 
-       function hq(ZZ) {
-         return !!qz(ZZ) && (Ed(ZZ.parent) && wd(ZZ.parent.parent) && 2 === Yz(ZZ.parent.parent) || oq(ZZ.parent))
-       }
+       }), [fk, bk]), (0, Tk.useEffect)((() => {
+         kk.container && Zk(kk.container)
+       }), [kk.container]), (0, Tk.useEffect)((() => () => {
+         ak && (ak.destroy(), qk(void 0)), Mk.current && (Mk.current.cancel(), Mk.current = null)
+       }), [ak]), (0, Tk.useEffect)((() => {
+         dk && ak && ak.focus()
+       }), [dk, ak]), (0, Tk.useEffect)((() => {
+         ak && ak.dispatch({
+           effects: wk.C.reconfigure.of(Dk)
+         })
+       }), [uk, Yk, Kk, Qk, Jk, Pk, xk, ck, Ak, yk, Uk, Rk, lk, Xk, Vk]), (0, Tk.useEffect)((() => {
+         if (void 0 !== ek) {
+           var kk = ak ? ak.state.doc.toString() : "";
+           if (ak && ek !== kk) {
+             var Ck = () => {
+               ak && ek !== ak.state.doc.toString() && ak.dispatch({
+ ... (137 more added lines; see GitHub link above)
```

#### 728. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L13101-L13103` → after: `L17156-L17158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR17156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L17156-L17158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L17156-L17158) · [Before (L13101-L13103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L13101-L13103)

```diff
-       function oq(ZZ) {
-         return !!qz(ZZ) && (wd(ZZ) && 1 === Yz(ZZ))
-       }
+         function Xk(kk) {
+           return /^@/.test(kk) ? [kk] : kk.split(/,\s*/)
+         }
```

#### 729. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L13105-L13106` → after: `L17160-L17199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR17160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L17160-L17199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L17160-L17199) · [Before (L13105-L13106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L13105-L13106)

```diff
-       function nq(ZZ) {
-         return (tE(ZZ) ? Ou(ZZ) && AX(ZZ.name) && zq(ZZ) : RX(ZZ) ? iJ(ZZ) && MJ(ZZ) : TX(ZZ) && iJ(ZZ)) || oq(ZZ)
+         function Sk(kk, ek, Tk, wk) {
+           let ik = [],
+             Gk = /^@(\w+)\b/.exec(kk[0]),
+             Vk = Gk && "keyframes" == Gk[1];
+           if (Gk && null == ek) return Tk.push(kk[0] + ";");
+           for (let Ck in ek) {
+             let wk = ek[Ck];
+             if (/&/.test(Ck)) Sk(Ck.split(/,\s*/).map((ek => kk.map((kk => ek.replace(/&/, kk))))).reduce(((kk, ek) => kk.concat(ek))), wk, Tk);
+             else if (wk && "object" == typeof wk) {
+               if (!Gk) throw new RangeError("The value of a property (" + Ck + ") should be a primitive value.");
+               Sk(Xk(Ck), wk, ik, Vk)
+             } else null != wk && ik.push(Ck.replace(/_.*/, "").replace(/[A-Z]/g, (kk => "-" + kk.toLowerCase())) + ": " + wk + ";")
+           }(ik.length || Vk) && Tk.push((!Ck || Gk || wk ? kk : kk.map(Ck)).join(", ") + " {" + ik.join(" ") + "}")
+         }
+         for (let Tk in kk) Sk(Xk(Tk), kk[Tk], this.rules)
+       }
+ ... (24 more added lines; see GitHub link above)
```

#### 730. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L13108-L13118` → after: `L17201-L17214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR17201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L17201-L17214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L17201-L17214) · [Before (L13108-L13118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L13108-L13118)

```diff
- 
-       function Jq(ZZ) {
-         switch (ZZ.kind) {
-           case 175:
-           case 174:
-           case 177:
-           case 178:
-           case 179:
-           case 263:
-           case 219:
-             return !0
+       mount(kk, ek) {
+         let Ck = this.sheet,
+           Xk = 0,
+           Sk = 0;
+         for (let Tk = 0; Tk < kk.length; Tk++) {
+           let ek = kk[Tk],
+             wk = this.modules.indexOf(ek);
+           if (wk < Sk && wk > -1 && (this.modules.splice(wk, 1), Sk--, wk = -1), -1 == wk) {
+             if (this.modules.splice(Sk++, 0, ek), Ck)
+               for (let kk = 0; kk < ek.rules.length; kk++) Ck.insertRule(ek.rules[kk], Xk++)
+           } else {
+             for (; Sk < wk;) Xk += this.modules[Sk++].rules.length;
+             Xk += ek.rules.length, Sk++
+           }
```

#### 731. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L13120-L13126` → after: `L17216-L17222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR17216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L17216-L17222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L17216-L17222) · [Before (L13120-L13126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L13120-L13126)

```diff
-         return !1
-       }
- 
-       function cq(ZZ, fZ) {
-         for (;;) {
-           if (fZ && fZ(ZZ), 257 !== ZZ.statement.kind) return ZZ.statement;
-           ZZ = ZZ.statement
+         if (Ck) ek.adoptedStyleSheets.indexOf(this.sheet) < 0 && (ek.adoptedStyleSheets = [this.sheet, ...ek.adoptedStyleSheets]);
+         else {
+           let kk = "";
+           for (let ek = 0; ek < this.modules.length; ek++) kk += this.modules[ek].getRules() + "\n";
+           this.styleTag.textContent = kk;
+           let Ck = ek.head || ek;
+           this.styleTag.parentNode != Ck && Ck.insertBefore(this.styleTag, Ck.firstChild)
```

#### 732. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L13129-L13135` → after: `L17225-L17226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR17225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L17225-L17226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L17225-L17226) · [Before (L13129-L13135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L13129-L13135)

```diff
- 
-       function bq(ZZ) {
-         return ZZ && 242 === ZZ.kind && EI(ZZ.parent)
-       }
- 
-       function Aq(ZZ) {
-         return ZZ && 175 === ZZ.kind && 211 === ZZ.parent.kind
+       setNonce(kk) {
+         this.styleTag && this.styleTag.getAttribute("nonce") != kk && this.styleTag.setAttribute("nonce", kk)
```

#### 733. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L13137-L125586` → after: `L17228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR17228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L17228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L17228) · [Before (L13137-L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L13137-L125586)

```diff
- 
-       function Wq(ZZ) {
-         return (175 === ZZ.kind || 178 === ZZ.kind || 179 === ZZ.kind) && (211 === ZZ.parent.kind || 232 === ZZ.parent.kind)
-       }
- 
-       function Sq(ZZ) {
-         return ZZ && 1 === ZZ.kind
-       }
- 
-       function Lq(ZZ) {
-         return ZZ && 0 === ZZ.kind
-       }
- 
-       function eq(ZZ, fZ, QZ, aZ) {
-         return CZ(null == ZZ ? void 0 : ZZ.properties, (ZZ => {
-           if (!Xt(ZZ)) return;
- ... (112434 more removed lines; see GitHub link above)
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/364.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/364.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582)

#### 1. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/364.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/364.js#L4)

```diff
-   55499: (ZZ, fZ, QZ) => {
+   55367: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L6` → after: `L6-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L6-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/364.js#L6-L28) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/364.js#L6)

```diff
-       collectImportedWorldCodePluginNames: () => NZ
+       b: () => ce,
+       e: () => rk,
+       ChangeSet: () => Mk,
+       h: () => qe,
+       j: () => Ik,
+       n: () => je,
+       o: () => Hk,
+       s: () => bk,
+       v: () => oe,
+       z: () => Ie,
+       w: () => te,
+       B: () => ze,
+       C: () => Ue,
+       D: () => Fk,
+       F: () => Jk,
+       J: () => Re,
+ ... (7 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L8-L11` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/364.js#L30-L31) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/364.js#L8-L11)

```diff
-     var aZ = QZ(4571),
-       sZ = QZ(43066),
-       GZ = QZ(55206),
-       pZ = QZ.n(GZ);
+     let Xk = [],
+       Sk = [];
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L14-L22` → after: `L34-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L34-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/364.js#L34-L55) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/364.js#L14-L22)

```diff
-       return pZ().isImportDeclaration(ZZ) && pZ().isStringLiteral(ZZ.moduleSpecifier) && function(ZZ) {
-         const fZ = ZZ.importClause;
-         if (!fZ) return !0;
-         if (fZ.isTypeOnly) return !1;
-         const QZ = fZ.namedBindings;
-         return !(QZ && !pZ().isNamespaceImport(QZ)) || !!fZ.name || QZ.elements.some((ZZ => !ZZ.isTypeOnly))
-       }(ZZ) || pZ().isExportDeclaration(ZZ) && ZZ.moduleSpecifier && pZ().isStringLiteral(ZZ.moduleSpecifier) && function(ZZ) {
-         return !ZZ.isTypeOnly && (!ZZ.exportClause || !pZ().isNamedExports(ZZ.exportClause) || 0 === ZZ.exportClause.elements.length || ZZ.exportClause.elements.some((ZZ => !ZZ.isTypeOnly)))
-       }(ZZ) ? ZZ.moduleSpecifier.text : pZ().isImportEqualsDeclaration(ZZ) && !ZZ.isTypeOnly && pZ().isExternalModuleReference(ZZ.moduleReference) && ZZ.moduleReference.expression && pZ().isStringLiteral(ZZ.moduleReference.expression) ? ZZ.moduleReference.expression.text : pZ().i … [truncated]
+       if (kk < 768) return !1;
+       for (let ek = 0, Ck = Xk.length;;) {
+         let Tk = ek + Ck >> 1;
+         if (kk < Xk[Tk]) Ck = Tk;
+         else {
+           if (!(kk >= Sk[Tk])) return !0;
+           ek = Tk + 1
+         }
+         if (ek == Ck) return !1
+       }
+     }
+ 
+     function wk(kk) {
+       return kk >= 127462 && kk <= 127487
+     }(() => {
+       let kk = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7, … [truncated]
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L26-L31` → after: `L59-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L59-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/364.js#L59-L199) · [Before (L26-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/364.js#L26-L31)

```diff
-       if (!fZ.startsWith("./") && !fZ.startsWith("../")) return;
-       const sZ = ((ZZ.includes("/") ? ZZ.slice(0, ZZ.lastIndexOf("/") + 1) : "") + fZ).split("/"),
-         GZ = [];
-       for (const aZ of sZ)
-         if ("" !== aZ && "." !== aZ)
-           if (".." !== aZ) GZ.push(aZ);
+       if (ek == kk.length) return ek;
+       ek && uk(kk.charCodeAt(ek)) && Kk(kk.charCodeAt(ek - 1)) && ek--;
+       let Xk = dk(kk, ek);
+       for (ek += Qk(Xk); ek < kk.length;) {
+         let Sk = dk(kk, ek);
+         if (Xk == ik || Sk == ik || Ck && Tk(Sk)) ek += Qk(Sk), Xk = Sk;
+         else {
+           if (!wk(Sk)) break;
+           {
+             let Ck = 0,
+               Xk = ek - 2;
+             for (; Xk >= 0 && wk(dk(kk, Xk));) Ck++, Xk -= 2;
+             if (Ck % 2 == 0) break;
+             ek += 2
+           }
+         }
+ ... (125 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L33-L37` → after: `L201-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L201-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/364.js#L201-L456) · [Before (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/364.js#L33-L37)

```diff
-             if (0 === GZ.length) return;
-             GZ.pop()
-           } const pZ = GZ.join("/");
-       for (const yZ of [pZ, `${pZ}.ts`, `${pZ}.js`])
-         if (yZ in QZ && !(0, aZ.m)(yZ)) return yZ
+             let kk = ek.length >> 1;
+             Ck.push(new Pk(ek.slice(0, kk)), new Pk(ek.slice(kk)))
+           }
+         } else Ck.push(Sk)
+       }
+       replace(kk, ek, Ck) {
+         if (!(Ck instanceof Pk)) return super.replace(kk, ek, Ck);
+         [kk, ek] = pk(this, kk, ek);
+         let Xk = ck(this.text, ck(Ck.text, Ak(this.text, 0, kk)), ek),
+           Sk = this.length + Ck.length - (ek - kk);
+         return Xk.length <= 32 ? new Pk(Xk, Sk) : xk.from(Pk.split(Xk, []), Sk)
+       }
+       sliceString(kk) {
+         let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
+           Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
+         [kk, ek] = pk(this, kk, ek);
+ ... (240 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L41-L57` → after: `L460-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L460-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/364.js#L460-L689) · [Before (L41-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/364.js#L41-L57)

```diff
-       const fZ = new Set,
-         QZ = (0, sZ.c)(ZZ);
-       if (!QZ) return [];
-       const aZ = [QZ],
-         GZ = new Set;
-       for (; aZ.length > 0;) {
-         const QZ = aZ.pop();
-         if (!QZ || GZ.has(QZ)) continue;
-         GZ.add(QZ);
-         const NZ = pZ().createSourceFile(QZ, ZZ[QZ], pZ().ScriptTarget.Latest, !1),
-           gZ = NZ => {
-             const IZ = yZ(NZ),
-               CZ = IZ ? (0, sZ.n)(IZ) : null;
-             if (CZ) fZ.add(CZ);
-             else if (IZ) {
-               const fZ = rZ(QZ, IZ, ZZ);
- ... (1 more removed lines; see GitHub link above)
+       return kk <= 65535 ? String.fromCharCode(kk) : (kk -= 65536, String.fromCharCode(55296 + (kk >> 10), 56320 + (1023 & kk)))
+     }
+ 
+     function ak(kk) {
+       return kk < 65536 ? 1 : 2
+     }
+     const qk = /\r\n?|\n/;
+     var bk = function(kk) {
+       return kk[kk.Simple = 0] = "Simple", kk[kk.TrackDel = 1] = "TrackDel", kk[kk.TrackBefore = 2] = "TrackBefore", kk[kk.TrackAfter = 3] = "TrackAfter", kk
+     }(bk || (bk = {}));
+     class rk {
+       constructor(kk) {
+         this.sections = kk
+       }
+       get length() {
+         let kk = 0;
+ ... (214 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L59-L61` → after: `L691-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L691-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/364.js#L691-L693) · [Before (L59-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/364.js#L59-L61)

```diff
-             pZ().forEachChild(NZ, gZ)
-           };
-         gZ(NZ)
+           }
+         }
+         return new Mk(ek, Ck)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L63` → after: `L695-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L695-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/364.js#L695-L704) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/364.js#L63)

```diff
-       return [...fZ].sort()
+       static createSet(kk, ek) {
+         return new Mk(kk, ek)
+       }
+     }
+ 
+     function jk(kk, ek, Ck) {
+       let Xk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       if (0 == ek && Ck <= 0) return;
+       let Sk = kk.length - 2;
+       Sk >= 0 && Ck <= 0 && Ck == kk[Sk + 1] ? kk[Sk] += ek : Sk >= 0 && 0 == ek && 0 == kk[Sk] ? kk[Sk + 1] += Ck : Xk ? (kk[Sk] += ek, kk[Sk + 1] += Ck) : kk.push(ek, Ck)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L65-L66` → after: `L706-L1134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L706-L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/364.js#L706-L1134) · [Before (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/364.js#L65-L66)

```diff
-   },
-   55247: ZZ => {
+ 
+     function Lk(kk, ek, Ck) {
+       if (0 == Ck.length) return;
+       let Xk = ek.length - 2 >> 1;
+       if (Xk < kk.length) kk[kk.length - 1] = kk[kk.length - 1].append(Ck);
+       else {
+         for (; kk.length < Xk;) kk.push(Jk.empty);
+         kk.push(Ck)
+       }
+     }
+ 
+     function zk(kk, ek, Ck) {
+       let Xk = kk.inserted;
+       for (let Sk = 0, Tk = 0, wk = 0; wk < kk.sections.length;) {
+         let ik = kk.sections[wk++],
+           Gk = kk.sections[wk++];
+ ... (413 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L68-L79` → after: `L1136-L2147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1136-L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/364.js#L1136-L2147) · [Before (L68-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/364.js#L68-L79)

```diff
-       var fZ = new Error("Cannot find module '" + ZZ + "'");
-       throw fZ.code = "MODULE_NOT_FOUND", fZ
-     }
-     fZ.keys = () => [], fZ.resolve = fZ, fZ.id = 55247, ZZ.exports = fZ
-   },
-   55230: () => {},
-   55216: () => {},
-   55251: () => {},
-   55222: () => {},
-   55220: () => {},
-   55209: () => {},
-   55239: () => {}
+       return ek => new Te(ek, kk)
+     }
+     const oe = {
+       highest: Se(0),
+       high: Se(Xe),
+       default: Se(Ce),
+       low: Se(ee),
+       lowest: Se(ke)
+     };
+     class Te {
+       constructor(kk, ek) {
+         this.inner = kk, this.prec = ek
+       }
+     }
+     class we {
+       of(kk) {
+ ... (996 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/365.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/365.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/365.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/365.js#L4-L6)

```diff
-   55267: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       default: () => WZ
+   55439: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       b: () => Xk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L8-L427` → after: `L8-L7475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L8-L7475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/365.js#L8-L7475) · [Before (L8-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/365.js#L8-L427)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(8316),
-       GZ = QZ(2253),
-       pZ = QZ(1360),
-       yZ = QZ.n(pZ),
-       rZ = QZ(1909),
-       NZ = QZ(5822),
-       gZ = QZ(1509),
-       IZ = QZ(8299),
-       CZ = QZ(8338),
-       KZ = QZ(8308),
-       vZ = QZ(8310),
-       uZ = QZ(1395);
- 
-     function qZ(ZZ) {
-       return ZZ.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
- ... (404 more removed lines; see GitHub link above)
+     const Xk = String.raw`interface Map<K, V> {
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
+ ... (7452 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/366.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/366.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L4-L6` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/366.js#L4-L16) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/366.js#L4-L6)

```diff
-   55478: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       handleLobbyPromoMessage: () => zZ
+   55444: (kk, ek, Ck) => {
+     function Xk() {
+       return Xk = Object.assign ? Object.assign.bind() : function(kk) {
+         for (var ek = 1; ek < arguments.length; ek++) {
+           var Ck = arguments[ek];
+           for (var Xk in Ck)({}).hasOwnProperty.call(Ck, Xk) && (kk[Xk] = Ck[Xk])
+         }
+         return kk
+       }, Xk.apply(null, arguments)
+     }
+     Ck.d(ek, {
+       d: () => uk,
+       g: () => ik
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L8-L23` → after: `L18-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L18-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/366.js#L18-L117) · [Before (L8-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/366.js#L8-L23)

```diff
-     var aZ = QZ(1736),
-       sZ = QZ(43037),
-       GZ = QZ(965),
-       pZ = QZ(2737),
-       yZ = QZ(2637),
-       rZ = QZ(1698),
-       NZ = QZ(1762),
-       gZ = QZ(3373),
-       IZ = QZ(806);
-     let CZ = null;
- 
-     function KZ() {
-       var ZZ;
-       null === (ZZ = CZ) || void 0 === ZZ || ZZ(), CZ = null
-     }
-     const vZ = 6e5;
+     var Sk = !1;
+     try {
+       Sk = "undefined" !== typeof localStorage
+     } catch (Qk) {}
+     var Tk = "undefined" !== typeof process,
+       wk = Sk && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || Tk && {
+         NODE_ENV: "production",
+         PUBLIC_URL: "",
+         WDS_SOCKET_HOST: void 0,
+         WDS_SOCKET_PATH: void 0,
+         WDS_SOCKET_PORT: void 0,
+         FAST_REFRESH: !0,
+         REACT_APP_DEV_URLS: "false"
+       }.DEBUG ? console.log : function(kk) {
+         return ""
+       };
+ ... (84 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L26-L38` → after: `L120-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L120-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/366.js#L120-L179) · [Before (L26-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/366.js#L26-L38)

```diff
-       if (null === (0, sZ.l)(ZZ)) return;
-       const fZ = function() {
-         KZ();
-         let ZZ = !1,
-           fZ = null;
-         const {
-           websocketUrl: QZ,
-           lobbyName: aZ
-         } = yZ.gameBridge.latest("connectedGame"), sZ = yZ.gameBridge.subscribe("connectedGame", (ZZ => {
-           ZZ.websocketUrl === QZ && ZZ.lobbyName === aZ || GZ()
-         }));
- 
-         function GZ() {
+       throw new Error("Method '" + kk + "' is not implemented.")
+     }
+ 
+     function Vk(kk, ek) {
+       return function() {
+         for (var Ck = arguments.length, Xk = new Array(Ck), Sk = 0; Sk < Ck; Sk++) Xk[Sk] = arguments[Sk];
+         var Tk = ek.apply(void 0, Xk),
+           ik = "string" === typeof Tk ? Tk.slice(0, 80) + "..." : Tk;
+         return wk.apply(void 0, ["> " + kk].concat(Xk)), wk("< " + ik), Tk
+       }
+     }
+     var Yk = function(kk) {
+         return Xk({}, kk.getDefaultCompilerOptions(), {
+           jsx: kk.JsxEmit.React,
+           strict: !0,
+           esModuleInterop: !0,
+ ... (44 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L40-L83` → after: `L181-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L181-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/366.js#L181-L229) · [Before (L40-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/366.js#L40-L83)

```diff
-           ZZ = !0, null === (QZ = fZ) || void 0 === QZ || QZ(), sZ()
-         }
-         return CZ = GZ, () => {
-           if (ZZ) return;
-           (0, IZ.k)("lobby_promo_v1"), (0, gZ.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.exposure");
-           const QZ = performance.now();
-           fZ = (0, NZ.r)((ZZ => {
-             let {
-               fps: fZ,
-               startMs: aZ
-             } = ZZ;
-             aZ >= QZ && (GZ(), (0, gZ.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.fps", fZ.toFixed(1)))
-           }))
-         }
-       }();
-       (0, rZ.v)(aZ.L, {
- ... (28 more removed lines; see GitHub link above)
+           return null != (Ck = kk.get(ek)) ? Ck : kk.get(dk(ek))
+         })),
+         resolvePath: function(kk) {
+           return kk
+         },
+         newLine: "\n",
+         useCaseSensitiveFileNames: !0,
+         write: function() {
+           return Gk("write")
+         },
+         writeFile: function(ek, Ck) {
+           kk.set(ek, Ck)
+         },
+         deleteFile: function(ek) {
+           kk.delete(ek)
+         }
+ ... (33 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/367.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/367.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L4-L10` → after: `L4-L114431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L4-L114431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/367.js#L4-L114431) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/367.js#L4-L10)

```diff
-   55481: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       openSeasonPassRewardsCreditedPopup: () => pZ
-     });
-     var aZ = QZ(1782),
-       sZ = QZ(1791),
-       GZ = QZ(1395);
+   55462: (kk, ek, Ck) => {
+     var Xk = "/index.js",
+       Sk = {};
+     (kk => {
+       var ek = Object.defineProperty,
+         Sk = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (kk, Ck) => {
+           for (var Xk in Ck) ek(kk, Xk, {
+             get: Ck[Xk],
+             enumerable: !0
+           })
+         }),
+         Tk = {};
+       Sk(Tk, {
+         ANONYMOUS: () => m6,
+         AccessFlags: () => wo,
+         AssertionLevel: () => AC,
+ ... (114412 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L12-L20` → after: `L114433-L118478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R114433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L114433-L118478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/367.js#L114433-L118478) · [Before (L12-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/367.js#L12-L20)

```diff
-     function pZ(ZZ) {
-       aZ.NotificationProvider.showCustomPopup({
-         body: fZ => (0, GZ.jsx)(sZ.i, {
-           className: "SeasonPassRewardsCreditedPopup",
-           title: "seasonPass:rewardsCreditedTitle",
-           subtitle: "seasonPass:rewardsCreditedText",
-           confirm: {
-             text: "general:ok",
-             onClick: fZ
+       function Wxk(kk) {
+         return 285 !== kk.contextNode.kind && 289 !== kk.contextNode.kind
+       }
+ 
+       function Hxk(kk) {
+         return 295 === kk.contextNode.kind || 294 === kk.contextNode.kind
+       }
+ 
+       function vxk(kk) {
+         return 292 === kk.nextTokenParent.kind || 296 === kk.nextTokenParent.kind && 292 === kk.nextTokenParent.parent.kind
+       }
+ 
+       function mxk(kk) {
+         return 292 === kk.contextNode.kind
+       }
+ 
+ ... (4030 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L22-L25` → after: `L118480-L121106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R118480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L118480-L121106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/367.js#L118480-L121106) · [Before (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/367.js#L22-L25)

```diff
-           children: (0, GZ.jsx)("ul", {
-             className: "SeasonPassRewardsCreditedList",
-             children: ZZ.map((ZZ => {
-               let {
+           contains: ek => kk.has(ek),
+           remove(ek) {
+             kk.delete(ek)
+           }
+         }
+       }
+ 
+       function pAk(kk) {
+         return /dev\/null\/inferredProject\d+\*/.test(kk)
+       }
+ 
+       function nAk(kk) {
+         return `/dev/null/inferredProject${kk}*`
+       }
+ 
+       function fAk(kk) {
+ ... (2611 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L27` → after: `L121108-L121134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R121108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L121108-L121134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/367.js#L121108-L121134) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/367.js#L27)

```diff
-                 amount: QZ
+                 size: this.host.getFileSize(kk)
+               }))).sort(((kk, ek) => ek.size - kk.size)).slice(0, 5);
+               return this.logger.info(`Non TS file size exceeded limit (${Tk}). Largest files: ${ek.map((kk=>`${kk.name}:${kk.size}`)).join(", ")}`), kk
+             }
+           }
+           this.projectToSizeMap.set(kk, Tk)
+         }
+         createExternalProject(kk, ek, Ck, Xk, Sk) {
+           const Tk = zyk(Ck),
+             wk = hyk(Ck, HT(BT(kk))),
+             ik = new Vyk(kk, this, Tk, this.getFilenameForExceededTotalSizeLimitForNonTsFiles(kk, Tk, ek, Wyk), void 0 === Ck.compileOnSave || Ck.compileOnSave, void 0, null == wk ? void 0 : wk.watchOptions);
+           return ik.setProjectErrors(null == wk ? void 0 : wk.errors), ik.excludedFiles = Sk, this.addFilesToNonInferredProject(ik, ek, Wyk, Xk), this.externalProjects.push(ik), ik
+         }
+         sendProjectTelemetry(kk) {
+           if (this.seenProjects.has(kk.projectName)) return void uUk(kk);
+           if (this.seenProjects.set(kk.projectName, !0), !this.eventHandler || !this.host.createSHA256Hash) return void uUk(kk);
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L29-L31` → after: `L121136-L121627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R121136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L121136-L121627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/367.js#L121136-L121627) · [Before (L29-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/367.js#L29-L31)

```diff
-               return (0, GZ.jsx)("li", {
-                 children: `+${QZ.toLocaleString()} ${fZ}`
-               }, fZ)
+               return {
+                 enable: ek,
+                 include: void 0 !== Ck && 0 !== Ck.length,
+                 exclude: void 0 !== Xk && 0 !== Xk.length
+               }
+             }(kk.getTypeAcquisition()),
+             extends: ek && ek.configHasExtendsProperty,
+             files: ek && ek.configHasFilesProperty,
+             include: ek && ek.configHasIncludeProperty,
+             exclude: ek && ek.configHasExcludeProperty,
+             compileOnSave: kk.compileOnSaveEnabled,
+             configFileName: function() {
+               if (!dyk(kk)) return "other";
+               return rAk(kk.getConfigFilePath()) || "other"
+             }(),
+             projectType: kk instanceof Vyk ? "external" : "configured",
+ ... (476 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L34-L35` → after: `L121955-L125577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R121955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L121955-L125577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/367.js#L121955-L125577) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/367.js#L34-L35)

```diff
-         }),
-         unlockPointerKey: "seasonPassRewardsCredited"
+         }
+         closeClientFile(kk, ek) {
+           const Ck = this.getScriptInfoForNormalizedPath(yAk(kk)),
+             Xk = !!Ck && this.closeOpenFile(Ck, ek);
+           return ek || this.printProjects(), Xk
+         }
+         collectChanges(kk, ek, Ck, Xk) {
+           for (const Sk of ek) {
+             const ek = yk(kk, (kk => kk.projectName === Sk.getProjectName()));
+             Xk.push(Sk.getChangesSinceVersion(ek && ek.version, Ck))
+           }
+         }
+         synchronizeProjectList(kk, ek) {
+           const Ck = [];
+           return this.collectChanges(kk, this.externalProjects, ek, Ck), this.collectChanges(kk, Ik(this.configuredProjects.values(), (kk => kk.deferredClose ? void 0 : kk)), ek, Ck), this.collectChanges(kk, this.inferredProjects, ek, Ck), Ck
+         }
+ ... (3607 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L37` → after: `L125579-L125586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R125579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L125579-L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/367.js#L125579-L125586) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/367.js#L37)

```diff
-     }
+     })({
+       get exports() {
+         return Sk
+       },
+       set exports(ek) {
+         Sk = ek, kk.exports && (kk.exports = ek)
+       }
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/368.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/368.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/368.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/368.js#L4)

```diff
-   55502: (ZZ, fZ, QZ) => {
+   55759: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/368.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/368.js#L6)

```diff
-       ensureLocalBloxdTypes: () => zZ
+       collectImportedWorldCodePluginNames: () => Vk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L8-L17` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/368.js#L8-L11) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/368.js#L8-L17)

```diff
-     var aZ = QZ(8347),
-       sZ = QZ(55178),
-       GZ = QZ(55169),
-       pZ = QZ(43052),
-       yZ = QZ(43066),
-       rZ = QZ(43072);
-     const NZ = JSON.stringify({
-       name: "@bloxd",
-       types: "index.d.ts"
-     }, null, "\t") + "\n";
+     var Xk = Ck(4758),
+       Sk = Ck(43222),
+       Tk = Ck(55462),
+       wk = Ck.n(Tk);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L20` → after: `L14-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L14-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/368.js#L14-L37) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/368.js#L20)

```diff
-       return ZZ.replace(/^\//, "")
+       return wk().isImportDeclaration(kk) && wk().isStringLiteral(kk.moduleSpecifier) && function(kk) {
+         const ek = kk.importClause;
+         if (!ek) return !0;
+         if (ek.isTypeOnly) return !1;
+         const Ck = ek.namedBindings;
+         return !(Ck && !wk().isNamespaceImport(Ck)) || !!ek.name || Ck.elements.some((kk => !kk.isTypeOnly))
+       }(kk) || wk().isExportDeclaration(kk) && kk.moduleSpecifier && wk().isStringLiteral(kk.moduleSpecifier) && function(kk) {
+         return !kk.isTypeOnly && (!kk.exportClause || !wk().isNamedExports(kk.exportClause) || 0 === kk.exportClause.elements.length || kk.exportClause.elements.some((kk => !kk.isTypeOnly)))
+       }(kk) ? kk.moduleSpecifier.text : wk().isImportEqualsDeclaration(kk) && !kk.isTypeOnly && wk().isExternalModuleReference(kk.moduleReference) && kk.moduleReference.expression && wk().isStringLiteral(kk.moduleReference.expression) ? kk.moduleReference.expression.text : wk().i … [truncated]
+     }
+ 
+     function Gk(kk, ek, Ck) {
+       if (!ek.startsWith("./") && !ek.startsWith("../")) return;
+       const Sk = ((kk.includes("/") ? kk.slice(0, kk.lastIndexOf("/") + 1) : "") + ek).split("/"),
+         Tk = [];
+       for (const Xk of Sk)
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L24` → after: `L41-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L41-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/368.js#L41-L63) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/368.js#L24)

```diff
-       return gZ((0, yZ.p)(ZZ.name, "")).replace(/\/$/, "")
+       const ek = new Set,
+         Ck = (0, Sk.d)(kk);
+       if (!Ck) return [];
+       const Xk = [Ck],
+         Tk = new Set;
+       for (; Xk.length > 0;) {
+         const Ck = Xk.pop();
+         if (!Ck || Tk.has(Ck)) continue;
+         Tk.add(Ck);
+         const Vk = wk().createSourceFile(Ck, kk[Ck], wk().ScriptTarget.Latest, !1),
+           Yk = Vk => {
+             const dk = ik(Vk),
+               uk = dk ? (0, Sk.q)(dk) : null;
+             if (uk) ek.add(uk);
+             else if (dk) {
+               const ek = Gk(Ck, dk, kk);
+ ... (7 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L26` → after: `L65-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/368.js#L65-L66) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/368.js#L26)

```diff
- 
+   },
+   55505: kk => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L28` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/368.js#L68-L69) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/368.js#L28)

```diff
-       return ZZ.typesVfsPath.slice(ZZ.typesVfsPath.lastIndexOf("/") + 1)
+       var ek = new Error("Cannot find module '" + kk + "'");
+       throw ek.code = "MODULE_NOT_FOUND", ek
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L30-L109` → after: `L71-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L71-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/368.js#L71-L79) · [Before (L30-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/368.js#L30-L109)

```diff
- 
-     function KZ(ZZ) {
-       return JSON.stringify({
-         name: ZZ.specifier,
-         types: CZ(ZZ)
-       }, null, "\t") + "\n"
-     }
-     async function vZ(ZZ) {
-       let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
-       const QZ = [];
-       for await (const [aZ, sZ] of ZZ.entries()) {
-         const ZZ = fZ ? `${fZ}/${aZ}` : aZ;
-         "directory" !== sZ.kind ? QZ.push(ZZ) : QZ.push(...await vZ(sZ, ZZ))
-       }
-       return QZ
-     }
- ... (64 more removed lines; see GitHub link above)
+     ek.keys = () => [], ek.resolve = ek, ek.id = 55505, kk.exports = ek
+   },
+   55494: () => {},
+   55473: () => {},
+   55513: () => {},
+   55490: () => {},
+   55482: () => {},
+   55470: () => {},
+   55498: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/369.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/369.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/369.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/369.js#L4-L6)

```diff
-   55521: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => NZ
+   55528: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       default: () => nk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L8-L156` → after: `L8-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/369.js#L8-L20) · [Before (L8-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/369.js#L8-L156)

```diff
-     var aZ = QZ(43968),
-       sZ = QZ(43990),
-       GZ = QZ(43961),
-       pZ = QZ(43977),
-       yZ = QZ(44058);
-     class rZ {
-       constructor(ZZ, fZ, QZ, aZ) {
-         this.name = ZZ, this.worldAxisForNormal = fZ, this.worldAxisForFileX = QZ, this.worldAxisForFileY = aZ
-       }
-     }
-     class NZ {
-       static _NearestPow2Floor(ZZ) {
-         return ZZ <= 1 ? 1 : 1 << Math.floor(Math.log2(ZZ))
-       }
-       static ConvertCubeMapTextureToSphericalPolynomial(ZZ) {
-         if (!ZZ.isCube) return null;
- ... (133 more removed lines; see GitHub link above)
+     var Xk = Ck(62),
+       Sk = Ck(8528),
+       Tk = Ck(2391),
+       wk = Ck(1363),
+       ik = Ck.n(wk),
+       Gk = Ck(2007),
+       Vk = Ck(6025),
+       Yk = Ck(1510),
+       dk = Ck(8504),
+       uk = Ck(8567),
+       Kk = Ck(8513),
+       Qk = Ck(8521),
+       Jk = Ck(1402);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L159` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/369.js#L23) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/369.js#L159)

```diff
-       return ZZ.charCodeAt(0) + (ZZ.charCodeAt(1) << 8) + (ZZ.charCodeAt(2) << 16) + (ZZ.charCodeAt(3) << 24)
+       return kk.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L161-L184` → after: `L25-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L25-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/369.js#L25-L130) · [Before (L161-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/369.js#L161-L184)

```diff
-     const gZ = NZ("DXT1"),
-       IZ = NZ("DXT3"),
-       CZ = NZ("DXT5"),
-       KZ = NZ("DX10");
-     class vZ {
-       static GetDDSInfo(ZZ) {
-         const fZ = new Int32Array(ZZ.buffer, ZZ.byteOffset, 31),
-           QZ = new Int32Array(ZZ.buffer, ZZ.byteOffset, 35);
-         let aZ = 1;
-         fZ[2] & yZ && (aZ = Math.max(1, fZ[7]));
-         const sZ = fZ[21],
-           GZ = sZ === KZ ? QZ[32] : 0;
-         let pZ = 0;
-         switch (sZ) {
-           case 113:
-             pZ = 2;
- ... (8 more removed lines; see GitHub link above)
+ 
+     function xk(kk) {
+       const ek = [];
+       for (const Tk of kk.split("\n")) {
+         const kk = Tk.match(/^([ \t]*)([*-]|\d+\.)[ \t]+(.+)$/);
+         kk && ek.push({
+           indent: kk[1].replace(/\t/g, "  ").length,
+           marker: kk[2],
+           content: kk[3]
+         })
+       }
+       let Ck = "";
+       const Xk = [],
+         Sk = "-" !== ek[0].marker ? "ol" : "ul";
+       for (const {
+           indent: Tk,
+ ... (90 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L186-L188` → after: `L132-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L132-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/369.js#L132-L171) · [Before (L186-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/369.js#L186-L188)

```diff
-             if (2 === GZ) {
-               pZ = 1;
-               break
+             return Ck.sort(((kk, ek) => ek.matchCount - kk.matchCount)), Ck
+           }(Lk)), [Lk]),
+           ee = Fk ? null !== (ek = null !== (Ck = null === (wk = ke.find((kk => kk.doc.id === bk))) || void 0 === wk ? void 0 : wk.doc) && void 0 !== Ck ? Ck : null === (Kk = ke[0]) || void 0 === Kk ? void 0 : Kk.doc) && void 0 !== ek ? ek : null : null !== (Qk = Sk.d.find((kk => … [truncated]
+           {
+             t: Ce
+           } = (0, Yk.D)(),
+           Xe = Ce("codeEditor:copySnippet"),
+           Se = (0, Xk.useMemo)((() => ee ? function(kk, ek, Ck, Xk) {
+             let Sk = ek;
+             Sk = Sk.replace(/\r\n/g, "\n");
+             const Tk = [];
+             Sk = Sk.replace(/```(\w*)\n([\s\S]*?)```/g, ((kk, ek, Xk) => {
+               const Sk = Tk.length;
+               let wk = Pk(Xk);
+               try {
+                 wk = dk.b.highlight(Xk.trimEnd(), {
+ ... (24 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L190-L211` → after: `L173-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L173-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/369.js#L173-L193) · [Before (L190-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/369.js#L190-L211)

```diff
-         }
-         return {
-           width: fZ[4],
-           height: fZ[3],
-           mipmapCount: aZ,
-           isFourCC: 4 === (4 & fZ[20]),
-           isRGB: 64 === (64 & fZ[20]),
-           isLuminance: (fZ[20] & rZ) === rZ,
-           isCube: 512 === (512 & fZ[28]),
-           isCompressed: sZ === gZ || sZ === IZ || sZ === CZ,
-           dxgiFormat: GZ,
-           textureType: pZ
-         }
-       }
-       static _GetHalfFloatAsFloatRGBAArrayBuffer(ZZ, fZ, QZ, aZ, sZ, GZ) {
-         const yZ = new Float32Array(aZ),
- ... (6 more removed lines; see GitHub link above)
+             return Sk
+           }(ee.id, ee.content, Xe, Fk ? Lk : void 0) : ""), [ee, Xe, Fk, Lk]);
+         (0, Xk.useEffect)((() => {
+           const kk = jk.current;
+           if (!kk) return;
+           const ek = kk => {
+             var ek, Ck, Xk, Sk, Tk;
+             const wk = null === (ek = (Ck = kk.target).closest) || void 0 === ek ? void 0 : ek.call(Ck, ".DocsCopyButton");
+             if (!wk) return;
+             kk.preventDefault(), kk.stopPropagation();
+             const ik = null !== (Xk = null === (Sk = wk.parentElement) || void 0 === Sk || null === (Tk = Sk.querySelector("code")) || void 0 === Tk ? void 0 : Tk.textContent) && void 0 !== Xk ? Xk : "";
+             (0, Vk.k)(ik.trimEnd()).then((() => {
+               wk.classList.add("Copied"), setTimeout((() => {
+                 wk.classList.remove("Copied")
+               }), 1500)
+             })).catch((kk => {
+ ... (5 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L213-L258` → after: `L195-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L195-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/369.js#L195-L259) · [Before (L213-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/369.js#L213-L258)

```diff
-         return yZ
-       }
-       static _GetHalfFloatRGBAArrayBuffer(ZZ, fZ, QZ, aZ, sZ, GZ) {
-         if (vZ.StoreLODInAlphaChannel) {
-           const yZ = new Uint16Array(aZ),
-             rZ = new Uint16Array(sZ, QZ);
-           let NZ = 0;
-           for (let QZ = 0; QZ < fZ; QZ++)
-             for (let fZ = 0; fZ < ZZ; fZ++) {
-               const aZ = 4 * (fZ + QZ * ZZ);
-               yZ[NZ] = rZ[aZ], yZ[NZ + 1] = rZ[aZ + 1], yZ[NZ + 2] = rZ[aZ + 2], yZ[NZ + 3] = (0, pZ.f)(GZ), NZ += 4
-             }
-           return yZ
-         }
-         return new Uint16Array(sZ, QZ, aZ)
-       }
- ... (30 more removed lines; see GitHub link above)
+         }), []);
+         const [oe, Te] = (0, Xk.useState)(0);
+         (0, Xk.useEffect)((() => {
+           if (!Fk || !jk.current) return void Te(0);
+           const kk = jk.current.querySelectorAll(".DocsHighlight").length;
+           Te(kk)
+         }), [Fk, Se]), (0, Xk.useEffect)((() => {
+           if (null === Ek || !jk.current) return;
+           sk(null);
+           const kk = jk.current.querySelectorAll(".DocsHighlight");
+           if (0 === kk.length) return;
+           const ek = Math.min(Ek, kk.length - 1);
+           Dk(ek), kk.forEach((kk => {
+             kk.classList.remove("DocsHighlightActive")
+           })), kk[ek].classList.add("DocsHighlightActive"), kk[ek].scrollIntoView({
+             block: "center",
+ ... (49 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L260-L269` → after: `L261-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L261-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/369.js#L261-L268) · [Before (L260-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/369.js#L260-L269)

```diff
-         return yZ
-       }
-       static _GetHalfFloatAsUIntRGBAArrayBuffer(ZZ, fZ, QZ, sZ, GZ, yZ) {
-         const rZ = new Uint8Array(sZ),
-           NZ = new Uint16Array(GZ, QZ);
-         let gZ = 0;
-         for (let IZ = 0; IZ < fZ; IZ++)
-           for (let fZ = 0; fZ < ZZ; fZ++) {
-             const QZ = 4 * (fZ + IZ * ZZ);
-             rZ[gZ] = 255 * (0, aZ.e)((0, pZ.d)(NZ[QZ])), rZ[gZ + 1] = 255 * (0, aZ.e)((0, pZ.d)(NZ[QZ + 1])), rZ[gZ + 2] = 255 * (0, aZ.e)((0, pZ.d)(NZ[QZ + 2])), vZ.StoreLODInAlphaChannel ? rZ[gZ + 3] = yZ : rZ[gZ + 3] = 255 * (0, aZ.e)((0, pZ.d)(NZ[QZ + 3])), gZ += 4
+         }), [Ve, Ye]);
+         const ue = (0, Xk.useCallback)((kk => {
+           if (kk) {
+             const [ek, Ck] = kk.slice(1).split("-");
+             Ck && (mk.current = {
+               docId: ek,
+               subsection: Ck
+             }), ek && ie(ek)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L271-L399` → after: `L270-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L270-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/369.js#L270-L315) · [Before (L271-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/369.js#L271-L399)

```diff
-         return rZ
-       }
-       static _GetRGBAArrayBuffer(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ) {
-         const NZ = new Uint8Array(aZ),
-           gZ = new Uint8Array(sZ, QZ);
-         let IZ = 0;
-         for (let CZ = 0; CZ < fZ; CZ++)
-           for (let fZ = 0; fZ < ZZ; fZ++) {
-             const QZ = 4 * (fZ + CZ * ZZ);
-             NZ[IZ] = gZ[QZ + GZ], NZ[IZ + 1] = gZ[QZ + pZ], NZ[IZ + 2] = gZ[QZ + yZ], NZ[IZ + 3] = gZ[QZ + rZ], IZ += 4
-           }
-         return NZ
-       }
-       static _ExtractLongWordOrder(ZZ) {
-         return 0 === ZZ || 255 === ZZ || -16777216 === ZZ ? 0 : 1 + vZ._ExtractLongWordOrder(ZZ >> 8)
-       }
- ... (113 more removed lines; see GitHub link above)
+         }), [ie]);
+         (0, Xk.useEffect)((() => {
+           const kk = mk.current;
+           kk && bk === kk.docId && (setTimeout((() => {
+             Ge(kk.subsection)
+           }), 0), mk.current = null)
+         })), (0, Xk.useEffect)((() => {
+           if (!jk.current) return;
+           jk.current.querySelectorAll("a.DocsAnchor").forEach((kk => {
+             kk.addEventListener("click", (ek => {
+               ek.preventDefault(), ue(kk.dataset.id)
+             }))
+           }))
+         }), [bk, ue]);
+         const Ke = Object.values(pk).find((kk => (null === kk || void 0 === kk ? void 0 : kk.pageStep) === Ok));
+         return (0, Jk.jsx)(Rk.h, {
+ ... (30 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L401-L429` → after: `L317-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L317-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/369.js#L317-L427) · [Before (L401-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/369.js#L401-L429)

```diff
-                   fZ.type = pZ, aZ = yZ(JZ, cZ, QZ.byteOffset + bZ, LZ, QZ.buffer, GZ), zZ && 0 == GZ && zZ.push(rZ ? rZ(JZ, cZ, QZ.byteOffset + bZ, LZ, QZ.buffer, GZ) : aZ)
-                 }
-                 aZ && ZZ._uploadDataToTextureDirectly(fZ, aZ, sZ, GZ)
-               } else if (aZ.isRGB) fZ.type = 0, 24 === XZ ? (fZ.format = 4, LZ = JZ * cZ * 3, AZ = vZ._GetRGBArrayBuffer(JZ, cZ, QZ.byteOffset + bZ, LZ, QZ.buffer, tZ, iZ, HZ), ZZ._uploadDataToTextureDirectly(fZ, AZ, sZ, GZ)) : (fZ.format = 5, LZ = JZ * cZ * 4, AZ = vZ._GetRGBAAr … [truncated]
-               else if (aZ.isLuminance) {
-                 const aZ = ZZ._getUnpackAlignement(),
-                   pZ = JZ;
-                 LZ = Math.floor((JZ + aZ - 1) / aZ) * aZ * (cZ - 1) + pZ, AZ = vZ._GetLuminanceArrayBuffer(JZ, cZ, QZ.byteOffset + bZ, LZ, QZ.buffer), fZ.format = 1, fZ.type = 0, ZZ._uploadDataToTextureDirectly(fZ, AZ, sZ, GZ)
-               } else LZ = Math.max(4, JZ) / 4 * Math.max(4, cZ) / 4 * MZ, AZ = new Uint8Array(QZ.buffer, QZ.byteOffset + bZ, LZ), fZ.type = 0, ZZ._uploadCompressedDataToTextureDirectly(fZ, eZ, JZ, cZ, AZ, sZ, GZ)
-             }
-             bZ += XZ ? JZ * cZ * (XZ / 8) : LZ, JZ *= .5, cZ *= .5, JZ = Math.max(1, JZ), cZ = Math.max(1, cZ)
-           }
-           if (void 0 !== uZ) break
-         }
-         zZ && zZ.length > 0 ? aZ.sphericalPolynomial = GZ.e.ConvertCubeMapToSphericalPolynomial({
-           size: oZ[4],
- ... (13 more removed lines; see GitHub link above)
+                 }, gk), (0, Jk.jsx)("div", {
+                   className: "DocsNavList",
+                   children: Fk ? ke.map((kk => (0, Jk.jsxs)("div", {
+                     className: ik()("DocsNavItem", "SearchResult", {
+                       Active: kk.doc.id === (null === ee || void 0 === ee ? void 0 : ee.id)
+                     }),
+                     "data-pad-focusable": !0,
+                     onClick: () => {
+                       ie(kk.doc.id)
+                     },
+                     children: [(0, Jk.jsxs)("div", {
+                       className: "SearchResultTitle",
+                       children: [kk.doc.title, (0, Jk.jsx)("span", {
+                         className: "SearchResultCount",
+                         children: kk.matchCount
+                       })]
+ ... (95 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/370.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/370.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87)

#### 1. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/370.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/370.js#L2)

```diff
- export const ids = [369, 370];
+ export const ids = [370];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/370.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/370.js#L4)

```diff
-   55531: (ZZ, fZ, QZ) => {
+   55736: (kk, ek, Ck) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/370.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/370.js#L6)

```diff
-       _DDSTextureLoader: () => GZ
+       handleLobbyPromoMessage: () => ck
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L8-L40` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/370.js#L8-L21) · [Before (L8-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/370.js#L8-L40)

```diff
-     var aZ = QZ(43961),
-       sZ = QZ(55518);
-     class GZ {
-       constructor() {
-         this.supportCascades = !0
-       }
-       loadCubeData(ZZ, fZ, QZ, GZ) {
-         const pZ = fZ.qJ();
-         let yZ, rZ = !1,
-           NZ = 1e3;
-         if (Array.isArray(ZZ))
-           for (let aZ = 0; aZ < ZZ.length; aZ++) {
-             const QZ = ZZ[aZ];
-             yZ = sZ.DDSTools.GetDDSInfo(QZ), fZ.width = yZ.width, fZ.height = yZ.height, rZ = (yZ.isRGB || yZ.isLuminance || yZ.mipmapCount > 1) && fZ.generateMipMaps, pZ._unpackFlipY(yZ.isCompressed), sZ.DDSTools.UploadDDSLevels(pZ, fZ, QZ, yZ, rZ, 6, -1, aZ), yZ.isFourCC || 1 ! … [truncated]
-           } else {
-             const GZ = ZZ;
- ... (17 more removed lines; see GitHub link above)
+     var Xk = Ck(1788),
+       Sk = Ck(43198),
+       Tk = Ck(946),
+       wk = Ck(2856),
+       ik = Ck(2756),
+       Gk = Ck(1753),
+       Vk = Ck(1817),
+       Yk = Ck(3527),
+       dk = Ck(795);
+     let uk = null;
+ 
+     function Kk() {
+       var kk;
+       null === (kk = uk) || void 0 === kk || kk(), uk = null
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L42-L195` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/370.js#L23-L24) · [Before (L42-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/370.js#L42-L195)

```diff
-   },
-   55521: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => NZ
-     });
-     var aZ = QZ(43968),
-       sZ = QZ(43990),
-       GZ = QZ(43961),
-       pZ = QZ(43977),
-       yZ = QZ(44058);
-     class rZ {
-       constructor(ZZ, fZ, QZ, aZ) {
-         this.name = ZZ, this.worldAxisForNormal = fZ, this.worldAxisForFileX = QZ, this.worldAxisForFileY = aZ
-       }
-     }
-     class NZ {
- ... (138 more removed lines; see GitHub link above)
+     const Qk = 6e5,
+       Jk = new Set(["powervr_rogue", "mali_midgard", "mali_bifrost", "mali_valhall", "mali_5th_gen", "other_arm"]);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L198` → after: `L27-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L27-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/370.js#L27-L64) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/370.js#L198)

```diff
-       return ZZ.charCodeAt(0) + (ZZ.charCodeAt(1) << 8) + (ZZ.charCodeAt(2) << 16) + (ZZ.charCodeAt(3) << 24)
+       if (null === (0, Sk.m)(kk)) return;
+       const ek = function() {
+         Kk();
+         let kk = !1,
+           ek = null;
+         const {
+           websocketUrl: Ck,
+           lobbyName: Xk
+         } = ik.gameBridge.latest("connectedGame"), Sk = ik.gameBridge.subscribe("connectedGame", (kk => {
+           kk.websocketUrl === Ck && kk.lobbyName === Xk || Tk()
+         }));
+ 
+         function Tk() {
+           var Ck;
+           kk = !0, null === (Ck = ek) || void 0 === Ck || Ck(), Sk()
+         }
+ ... (22 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L200-L466` → after: `L66-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L66-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/370.js#L66-L86) · [Before (L200-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/370.js#L200-L466)

```diff
-     const gZ = NZ("DXT1"),
-       IZ = NZ("DXT3"),
-       CZ = NZ("DXT5"),
-       KZ = NZ("DX10");
-     class vZ {
-       static GetDDSInfo(ZZ) {
-         const fZ = new Int32Array(ZZ.buffer, ZZ.byteOffset, 31),
-           QZ = new Int32Array(ZZ.buffer, ZZ.byteOffset, 35);
-         let aZ = 1;
-         fZ[2] & yZ && (aZ = Math.max(1, fZ[7]));
-         const sZ = fZ[21],
-           GZ = sZ === KZ ? QZ[32] : 0;
-         let pZ = 0;
-         switch (sZ) {
-           case 113:
-             pZ = 2;
- ... (251 more removed lines; see GitHub link above)
+     let xk = !1;
+ 
+     function ck(kk, ek) {
+       kk === Sk.e ? Pk(ek) : kk === Sk.g ? function(kk) {
+         const ek = (0, Sk.m)(kk);
+         null !== ek && (xk = !0, Ck.e(268).then((() => Ck(66987))).then((kk => {
+           let {
+             openLobbyPromoPopup: Ck
+           } = kk;
+           Ck(ek.pack)
+         })).catch((kk => {
+           console.error("Lobby promo popup failed to load", kk)
+         })))
+       }(ek) : kk === Sk.d && (Kk(), xk && Ck.e(268).then((() => Ck(66987))).then((kk => {
+         let {
+           closeLobbyPromoPopup: ek
+ ... (5 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/371.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/371.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/371.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/371.js#L4)

```diff
-   55555: (ZZ, fZ, QZ) => {
+   55742: (kk, ek, Ck) => {
```
