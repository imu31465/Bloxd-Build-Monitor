# Changed — Bundle Modifications Report (Part 043 / 106)

- **Updated at**: `2026-12-18T01:11 JST`
- **Part**: `43 / 106` (**293** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 042](part-042.md) · [Part 044 →](part-044.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/371.js` (kqlyxh.90a31328 → kq0h7.48001e13 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/371.js` (171 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f)

#### 149. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1743-L1802` → after: `L3300-L3303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3300-L3303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3300-L3303) · [Before (L1743-L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1743-L1802)

```diff
-           add: JI = [],
-           sort: iI = !1,
-           filterFrom: pI = 0,
-           filterTo: rI = this.length
-         } = II, mI = II.filter;
-         if (0 == JI.length && !mI) return this;
-         if (iI && (JI = JI.slice().sort(tJ)), this.isEmpty) return JI.length ? TJ.of(JI) : this;
-         let EI = new OJ(this, null, -1).goto(0),
-           gI = 0,
-           wI = [],
-           MI = new dJ;
-         for (; EI.value || gI < JI.length;)
-           if (gI < JI.length && (EI.from - JI[gI].from || EI.startSide - JI[gI].value.startSide) >= 0) {
-             let II = JI[gI++];
-             MI.addInner(II.from, II.to, II.value) || wI.push(II)
-           } else 1 == EI.rangeIndex && EI.chunkIndex < this.chunk.length && (gI == JI.length || this.chunkEnd(EI.chunkIndex) < JI[gI].from) && (!mI || pI > this.chunkEnd(EI.chunkIndex) || rI < this.chunkPos[EI.chunkIndex]) && MI.addChunk(this.chunkPos[EI.chunkIndex], this.chunk[E … [truncated]
- ... (44 more removed lines; see GitHub link above)
+           prefix: DO,
+           suffix: MO
+         } = OO;
+         return `${DO}*${MO}`
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1804-L1815` → after: `L3305-L3307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3305-L3307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3305-L3307) · [Before (L1804-L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1804-L1815)

```diff
-       static iter(II) {
-         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return YJ.from(II).goto(JI)
-       }
-       static compare(II, JI, iI, pI) {
-         let rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
-           mI = II.filter((II => II.AiI > 0 || !II.isEmpty && II.AiI >= rI)),
-           EI = JI.filter((II => II.AiI > 0 || !II.isEmpty && II.AiI >= rI)),
-           gI = aJ(mI, EI, iI),
-           wI = new QJ(mI, gI, rI),
-           MI = new QJ(EI, gI, rI);
-         iI.iterGaps(((II, JI, iI) => UJ(wI, II, MI, JI, iI, pI))), iI.empty && 0 == iI.length && UJ(wI, 0, MI, 0, 0, pI)
+ 
+       function OT(OO, DO) {
+         return XT.assert(HT(OO, DO)), DO.substring(OO.prefix.length, DO.length - OO.suffix.length)
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1817-L1831` → after: `L3309-L3315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3309-L3315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3309-L3315) · [Before (L1817-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1817-L1831)

```diff
-       static eq(II, JI) {
-         let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           pI = arguments.length > 3 ? arguments[3] : void 0;
-         null == pI && (pI = 999999999);
-         let rI = II.filter((II => !II.isEmpty && JI.indexOf(II) < 0)),
-           mI = JI.filter((JI => !JI.isEmpty && II.indexOf(JI) < 0));
-         if (rI.length != mI.length) return !1;
-         if (!rI.length) return !0;
-         let EI = aJ(rI, mI),
-           gI = new QJ(rI, EI, 0).goto(iI),
-           wI = new QJ(mI, EI, 0).goto(iI);
-         for (;;) {
-           if (gI.to != wI.to || !lJ(gI.active, wI.active) || gI.point && (!wI.point || !fJ(gI.point, wI.point))) return !1;
-           if (gI.to > pI) return !0;
-           gI.next(), wI.next()
+ 
+       function DT(OO, DO, MO) {
+         let TO, SO = -1;
+         for (let HO = 0; HO < OO.length; HO++) {
+           const IO = OO[HO],
+             uO = DO(IO);
+           uO.prefix.length > SO && HT(uO, MO) && (SO = uO.prefix.length, TO = IO)
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1870-L1880` → after: `L3319-L3321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3319-L3321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3319-L3321) · [Before (L1870-L1880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1870-L1880)

```diff
-     }
-     TJ.empty = new TJ([], [], null, -1), TJ.empty.nextLayer = TJ.empty;
-     class dJ {
-       finishChunk(II) {
-         this.chunks.push(new SJ(this.from, this.to, this.value, this.AiI)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.AiI), this.AiI = -1, II && (this.from = [], this.to = [], this.value = [])
-       }
-       constructor() {
-         this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.AiI = -1, this.setMaxPoint = -1, this.nextLayer = null
-       }
-       add(II, JI, iI) {
-         this.addInner(II, JI, iI) || (this.nextLayer || (this.nextLayer = new dJ)).add(II, JI, iI)
+ 
+       function MT(OO, DO, MO) {
+         return MO ? ZM(OO.slice(0, DO.length), DO) : 0 === OO.lastIndexOf(DO, 0)
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1882-L1885` → after: `L3323-L3325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3323-L3325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3323-L3325) · [Before (L1882-L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1882-L1885)

```diff
-       addInner(II, JI, iI) {
-         let pI = II - this.lastTo || iI.startSide - this.last.endSide;
-         if (pI <= 0 && (II - this.lastFrom || iI.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
-         return !(pI < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = II), this.from.push(II - this.chunkStart), this.to.push(JI - this.chunkStart), this.last = iI, this.lastFrom = II, this.lastTo = JI, this.value.push(iI), iI.poi … [truncated]
+ 
+       function TT(OO, DO) {
+         return MT(OO, DO) ? OO.substr(DO.length) : OO
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1887-L1891` → after: `L3327-L3330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3327-L3330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3327-L3330) · [Before (L1887-L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1887-L1891)

```diff
-       addChunk(II, JI) {
-         if ((II - this.lastTo || JI.value[0].startSide - this.last.endSide) < 0) return !1;
-         this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, JI.AiI), this.chunks.push(JI), this.chunkPos.push(II);
-         let iI = JI.value.length - 1;
-         return this.last = JI.value[iI], this.lastFrom = JI.from[iI] + II, this.lastTo = JI.to[iI] + II, !0
+ 
+       function ST(OO, DO) {
+         let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : gM;
+         return MT(MO(OO), MO(DO)) ? OO.substring(DO.length) : void 0
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1893-L1894` → after: `L3332-L3338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3332-L3338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3332-L3338) · [Before (L1893-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1893-L1894)

```diff
-       finish() {
-         return this.finishInner(TJ.empty)
+ 
+       function HT(OO, DO) {
+         let {
+           prefix: MO,
+           suffix: TO
+         } = OO;
+         return DO.length >= MO.length + TO.length && MT(DO, MO) && BM(DO, TO)
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1896-L1899` → after: `L3340-L3342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3340-L3342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3340-L3342) · [Before (L1896-L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1896-L1899)

```diff
-       finishInner(II) {
-         if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return II;
-         let JI = TJ.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(II) : II, this.setMaxPoint);
-         return this.from = null, JI
+ 
+       function IT(OO, DO) {
+         return MO => OO(MO) && DO(MO)
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1903-L1911` → after: `L3345-L3351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3345-L3351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3345-L3351) · [Before (L1903-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1903-L1911)

```diff
-     function aJ(II, JI, iI) {
-       let pI = new Map;
-       for (let mI of II)
-         for (let II = 0; II < mI.chunk.length; II++) mI.chunk[II].AiI <= 0 && pI.set(mI.chunk[II], mI.chunkPos[II]);
-       let rI = new Set;
-       for (let mI of JI)
-         for (let II = 0; II < mI.chunk.length; II++) {
-           let JI = pI.get(mI.chunk[II]);
-           null == JI || (iI ? iI.mapPos(JI) : JI) != mI.chunkPos[II] || (null === iI || void 0 === iI ? void 0 : iI.touchesRange(JI, JI + mI.chunk[II].length)) || rI.add(mI.chunk[II])
+       function uT() {
+         for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
+         return function() {
+           let OO;
+           for (const MO of DO)
+             if (OO = MO(...arguments), OO) return OO;
+           return OO
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1923-L1938` → after: `L3354-L3357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3354-L3357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3354-L3357) · [Before (L1923-L1938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1923-L1938)

```diff
-       get endSide() {
-         return this.value ? this.value.endSide : 0
-       }
-       goto(II) {
-         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
-         return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(II, JI, !1), this
-       }
-       gotoInner(II, JI, iI) {
-         for (; this.chunkIndex < this.layer.chunk.length;) {
-           let JI = this.layer.chunk[this.chunkIndex];
-           if (!(this.skip && this.skip.has(JI) || this.layer.chunkEnd(this.chunkIndex) < II || JI.AiI < this.ViI)) break;
-           this.chunkIndex++, iI = !1
-         }
-         if (this.chunkIndex < this.layer.chunk.length) {
-           let pI = this.layer.chunk[this.chunkIndex].findIndex(II - this.layer.chunkPos[this.chunkIndex], JI, !0);
-           (!iI || this.rangeIndex < pI) && this.setRangeIndex(pI)
+ 
+       function kT(OO) {
+         return function() {
+           return !OO(...arguments)
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1942-L1943` → after: `L3360-L3364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3360-L3364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3360-L3364) · [Before (L1942-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1942-L1943)

```diff
-       forward(II, JI) {
-         (this.to - II || this.endSide - JI) < 0 && this.gotoInner(II, JI, !0)
+ 
+       function aT(OO) {}
+ 
+       function QT(OO) {
+         return void 0 === OO ? void 0 : [OO]
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1945-L1955` → after: `L3366-L3377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3366-L3377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3366-L3377) · [Before (L1945-L1955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1945-L1955)

```diff
-       next() {
-         for (;;) {
-           if (this.chunkIndex == this.layer.chunk.length) {
-             this.from = this.to = 1e9, this.value = null;
-             break
-           } {
-             let II = this.layer.chunkPos[this.chunkIndex],
-               JI = this.layer.chunk[this.chunkIndex],
-               iI = II + JI.from[this.rangeIndex];
-             if (this.from = iI, this.to = II + JI.to[this.rangeIndex], this.value = JI.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.ViI < 0 || this.value.point && this.to - this.from >= this.ViI) break
-           }
+ 
+       function LT(OO, DO, MO, TO, SO, HO) {
+         HO ?? (HO = kM);
+         let IO = 0,
+           uO = 0;
+         const kO = OO.length,
+           aO = DO.length;
+         let QO = !1;
+         for (; IO < kO && uO < aO;) {
+           const kO = OO[IO],
+             aO = DO[uO],
+             LO = MO(kO, aO); - 1 === LO ? (TO(kO), IO++, QO = !0) : 1 === LO ? (SO(aO), uO++, QO = !0) : (HO(aO, kO), IO++, uO++)
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1958-L1996` → after: `L3383-L3386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3383-L3386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3383-L3386) · [Before (L1958-L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1958-L1996)

```diff
-       setRangeIndex(II) {
-         if (II == this.layer.chunk[this.chunkIndex].value.length) {
-           if (this.chunkIndex++, this.skip)
-             for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
-           this.rangeIndex = 0
-         } else this.rangeIndex = II
-       }
-       nextChunk() {
-         this.chunkIndex++, this.rangeIndex = 0, this.next()
-       }
-       compare(II) {
-         return this.from - II.from || this.startSide - II.startSide || this.rank - II.rank || this.to - II.to || this.endSide - II.endSide
-       }
-     }
-     class YJ {
-       constructor(II) {
- ... (23 more removed lines; see GitHub link above)
+ 
+       function gT(OO) {
+         const DO = [];
+         return zT(OO, DO, void 0, 0), DO
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1998-L2002` → after: `L3388-L3392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3388-L3392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3388-L3392) · [Before (L1998-L2002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1998-L2002)

```diff
-       next() {
-         if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
-         else {
-           let II = this.heap[0];
-           this.from = II.from, this.to = II.to, this.value = II.value, this.rank = II.rank, II.value && II.next(), RJ(this.heap, 0)
+ 
+       function zT(OO, DO, MO, TO) {
+         for (const SO of OO[TO]) {
+           let HO;
+           MO ? (HO = MO.slice(), HO.push(SO)) : HO = [SO], TO === OO.length - 1 ? DO.push(HO) : zT(OO, DO, HO, TO + 1)
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L2007-L2022` → after: `L3396-L3402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3396-L3402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3396-L3402) · [Before (L2007-L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L2007-L2022)

```diff
-     function RJ(II, JI) {
-       for (let iI = II[JI];;) {
-         let pI = 1 + (JI << 1);
-         if (pI >= II.length) break;
-         let rI = II[pI];
-         if (pI + 1 < II.length && rI.compare(II[pI + 1]) >= 0 && (rI = II[pI + 1], pI++), iI.compare(rI) < 0) break;
-         II[pI] = iI, II[JI] = rI, JI = pI
-       }
-     }
-     class QJ {
-       constructor(II, JI, iI) {
-         this.ViI = iI, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = YJ.from(II, JI, iI)
-       }
-       goto(II) {
-         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
-         return this.cursor.goto(II, JI), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = II, this.endSide = JI, this.openStart = -1, this.next(), this
+       function ET(OO, DO) {
+         if (void 0 !== OO) {
+           const MO = OO.length;
+           let TO = 0;
+           for (; TO < MO && DO(OO[TO]);) TO++;
+           return OO.slice(0, TO)
+         }
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L2024-L2026` → after: `L3404-L3411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3404-L3411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3404-L3411) · [Before (L2024-L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L2024-L2026)

```diff
-       forward(II, JI) {
-         for (; this.minActive > -1 && (this.activeTo[this.minActive] - II || this.active[this.minActive].endSide - JI) < 0;) this.removeActive(this.minActive);
-         this.cursor.forward(II, JI)
+ 
+       function PT(OO, DO) {
+         if (void 0 !== OO) {
+           const MO = OO.length;
+           let TO = 0;
+           for (; TO < MO && DO(OO[TO]);) TO++;
+           return OO.slice(TO)
+         }
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L2028-L2029` → after: `L3413-L3415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3413-L3415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3413-L3415) · [Before (L2028-L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L2028-L2029)

```diff
-       removeActive(II) {
-         vJ(this.active, II), vJ(this.activeTo, II), vJ(this.activeRank, II), this.minActive = BJ(this.active, this.activeTo)
+ 
+       function xT() {
+         return "undefined" !== typeof process && !!process.nextTick && !process.browser && !0
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L2031-L2032` → after: `L3417-L3481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3417-L3481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3417-L3481) · [Before (L2031-L2032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L2031-L2032)

```diff
-       addActive(II) {
-         let JI = 0,
+       var XT, pT = (OO => (OO[OO.Off = 0] = "Off", OO[OO.Error = 1] = "Error", OO[OO.Warning = 2] = "Warning", OO[OO.Info = 3] = "Info", OO[OO.Verbose = 4] = "Verbose", OO))(pT || {});
+       (OO => {
+         let DO = 0;
+ 
+         function MO(DO) {
+           return OO.currentLogLevel <= DO
+         }
+ 
+         function TO(DO, TO) {
+           OO.loggingHost && MO(DO) && OO.loggingHost.log(DO, TO)
+         }
+ 
+         function SO(OO) {
+           TO(3, OO)
+         }
+         var HO;
+ ... (49 more added lines; see GitHub link above)
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L2034-L2051` → after: `L3483-L3498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3483-L3498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3483-L3498) · [Before (L2034-L2051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L2034-L2051)

```diff
-             value: iI,
-             to: pI,
-             rank: rI
-           } = this.cursor;
-         for (; JI < this.activeRank.length && (rI - this.activeRank[JI] || pI - this.activeTo[JI]) > 0;) JI++;
-         zJ(this.active, JI, iI), zJ(this.activeTo, JI, pI), zJ(this.activeRank, JI, rI), II && zJ(II, JI, this.cursor.from), this.minActive = BJ(this.active, this.activeTo)
-       }
-       next() {
-         let II = this.to,
-           JI = this.point;
-         this.point = null;
-         let iI = this.openStart < 0 ? [] : null;
-         for (;;) {
-           let pI = this.minActive;
-           if (pI > -1 && (this.activeTo[pI] - this.cursor.from || this.active[pI].endSide - this.cursor.startSide) < 0) {
-             if (this.activeTo[pI] > II) {
- ... (2 more removed lines; see GitHub link above)
+             const DO = Function.prototype.toString.call(OO),
+               MO = /^function\s+([\w$]+)\s*\(/.exec(DO);
+             return MO ? MO[1] : ""
+           }
+         }
+ 
+         function xO() {
+           let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+             DO = arguments.length > 2 ? arguments[2] : void 0;
+           const MO = function(OO) {
+             const DO = pO.get(OO);
+             if (DO) return DO;
+             const MO = [];
+             for (const SO in OO) {
+               const DO = OO[SO];
+               "number" === typeof DO && MO.push([DO, SO])
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L2053-L2057` → after: `L3500-L3509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3500-L3509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3500-L3509) · [Before (L2053-L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L2053-L2057)

```diff
-             this.removeActive(pI), iI && vJ(iI, pI)
-           } else {
-             if (!this.cursor.value) {
-               this.to = this.endSide = 1e9;
-               break
+             const TO = zD(MO, ((OO, DO) => sM(OO[0], DO[0])));
+             return pO.set(OO, TO), TO
+           }(arguments.length > 1 ? arguments[1] : void 0);
+           if (0 === OO) return MO.length > 0 && 0 === MO[0][0] ? MO[0][1] : "0";
+           if (DO) {
+             const DO = [];
+             let TO = OO;
+             for (const [SO, HO] of MO) {
+               if (SO > OO) break;
+               0 !== SO && SO & OO && (DO.push(HO), TO &= ~SO)
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L2059-L2070` → after: `L3511-L3524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3511-L3524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3511-L3524) · [Before (L2059-L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L2059-L2070)

```diff
-             if (this.cursor.from > II) {
-               this.to = this.cursor.from, this.endSide = this.cursor.startSide;
-               break
-             } {
-               let II = this.cursor.value;
-               if (II.point) {
-                 if (!(JI && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
-                   this.point = II, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = II.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
-                   break
-                 }
-                 this.cursor.next()
-               } else this.addActive(iI), this.cursor.next()
+             if (0 === TO) return DO.join("|")
+           } else
+             for (const [TO, SO] of MO)
+               if (TO === OO) return SO;
+           return OO.toString()
+         }
+         OO.getAssertionLevel = function() {
+           return DO
+         }, OO.setAssertionLevel = function(MO) {
+           const TO = DO;
+           if (DO = MO, MO > TO)
+             for (const DO of fD(IO)) {
+               const TO = IO[DO];
+               void 0 !== TO && OO[DO] !== TO.assertion && MO >= TO.level && (OO[DO] = TO, IO[DO] = void 0)
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L2074-L2076` → after: `L3562-L3564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3562-L3564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3562-L3564) · [Before (L2074-L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L2074-L2076)

```diff
-         if (iI) {
-           this.openStart = 0;
-           for (let JI = iI.length - 1; JI >= 0 && iI[JI] < II; JI--) this.openStart++
+ 
+         function ZO(OO) {
+           return xO(OO, US, !0)
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L2092-L2146` → after: `L3567-L125586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3567-L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3567-L125586) · [Before (L2092-L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L2092-L2146)

```diff
-     function UJ(II, JI, iI, pI, rI, mI) {
-       II.goto(JI), iI.goto(pI);
-       let EI = pI + rI,
-         gI = pI,
-         wI = pI - JI,
-         MI = !!mI.boundChange;
-       for (let uI = !1;;) {
-         let JI = II.to + wI - iI.to,
-           pI = JI || II.endSide - iI.endSide,
-           rI = pI < 0 ? II.to + wI : iI.to,
-           xI = Math.min(rI, EI);
-         if (II.point || iI.point ? (II.point && iI.point && fJ(II.point, iI.point) && lJ(II.activeForPoint(II.to), iI.activeForPoint(iI.to)) || mI.comparePoint(gI, xI, II.point, iI.point), uI = !1) : (uI && mI.boundChange(gI), xI > gI && !lJ(II.active, iI.active) && mI.compareRan … [truncated]
-         gI = rI, pI <= 0 && II.next(), pI >= 0 && iI.next()
-       }
-     }
- 
- ... (39 more removed lines; see GitHub link above)
+         function KO(OO) {
+           return xO(OO, sS, !0)
+         }
+ 
+         function UO(OO) {
+           return xO(OO, NH, !0)
+         }
+ 
+         function sO(OO) {
+           return xO(OO, dH, !0)
+         }
+ 
+         function AO(OO) {
+           return xO(OO, GS, !0)
+         }
+ 
+ ... (122004 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/372.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/372.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659)

#### 1. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/372.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/372.js#L4)

```diff
-   56218: (II, JI, iI) => {
+   55880: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/372.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/372.js#L6)

```diff
-       b: () => pI
+       collectImportedWorldCodePluginNames: () => aO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L8-L6410` → after: `L8-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L8-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/372.js#L8-L64) · [Before (L8-L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/372.js#L8-L6410)

```diff
-     const pI = String.raw`interface Map<K, V> {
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
- ... (6387 more removed lines; see GitHub link above)
+     var TO = MO(4232),
+       SO = MO(42254),
+       HO = MO(55583),
+       IO = MO.n(HO);
+ 
+     function uO(OO) {
+       return IO().isImportDeclaration(OO) && IO().isStringLiteral(OO.moduleSpecifier) && function(OO) {
+         const DO = OO.importClause;
+         if (!DO) return !0;
+         if (DO.isTypeOnly) return !1;
+         const MO = DO.namedBindings;
+         return !(MO && !IO().isNamespaceImport(MO)) || !!DO.name || MO.elements.some((OO => !OO.isTypeOnly))
+       }(OO) || IO().isExportDeclaration(OO) && OO.moduleSpecifier && IO().isStringLiteral(OO.moduleSpecifier) && function(OO) {
+         return !OO.isTypeOnly && (!OO.exportClause || !IO().isNamedExports(OO.exportClause) || 0 === OO.exportClause.elements.length || OO.exportClause.elements.some((OO => !OO.isTypeOnly)))
+       }(OO) ? OO.moduleSpecifier.text : IO().isImportEqualsDeclaration(OO) && !OO.isTypeOnly && IO().isExternalModuleReference(OO.moduleReference) && OO.moduleReference.expression && IO().isStringLiteral(OO.moduleReference.expression) ? OO.moduleReference.expression.text : IO().i … [truncated]
+     }
+ ... (41 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L6412-L7381` → after: `L66-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L66-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/372.js#L66-L79) · [Before (L6412-L7381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/372.js#L6412-L7381)

```diff
-   56212: (II, JI, iI) => {
-     iI.d(JI, {
-       c: () => pI
-     });
-     const pI = String.raw`import type {
- 	GameApi,
- 	Console,
- 	EntityId,
- 	Pos,
- 	LifeformId,
- 	PlayerId,
- 	PlayerDbId,
- 	LifeformBodyPart,
- 	PlayerAttemptDamageOtherPlayerOpts,
- 	HittingSoundOverride,
- 	DamageCause,
- ... (954 more removed lines; see GitHub link above)
+   55618: OO => {
+     function DO(OO) {
+       var DO = new Error("Cannot find module '" + OO + "'");
+       throw DO.code = "MODULE_NOT_FOUND", DO
+     }
+     DO.keys = () => [], DO.resolve = DO, DO.id = 55618, OO.exports = DO
+   },
+   55609: () => {},
+   55597: () => {},
+   55620: () => {},
+   55603: () => {},
+   55600: () => {},
+   55590: () => {},
+   55615: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/373.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/373.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35)

#### 1. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L4-L16` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/373.js#L4-L6) · [Before (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/373.js#L4-L16)

```diff
-   56224: (II, JI, iI) => {
-     function pI() {
-       return pI = Object.assign ? Object.assign.bind() : function(II) {
-         for (var JI = 1; JI < arguments.length; JI++) {
-           var iI = arguments[JI];
-           for (var pI in iI)({}).hasOwnProperty.call(iI, pI) && (II[pI] = iI[pI])
-         }
-         return II
-       }, pI.apply(null, arguments)
-     }
-     iI.d(JI, {
-       e: () => kI,
-       i: () => gI
+   55642: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       default: () => sO
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L18-L33` → after: `L8-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/373.js#L8-L19) · [Before (L18-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/373.js#L18-L33)

```diff
-     var rI = !1;
-     try {
-       rI = "undefined" !== typeof localStorage
-     } catch (PI) {}
-     var mI = "undefined" !== typeof process,
-       EI = rI && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || mI && {
-         NODE_ENV: "production",
-         PUBLIC_URL: "",
-         WDS_SOCKET_HOST: void 0,
-         WDS_SOCKET_PATH: void 0,
-         WDS_SOCKET_PORT: void 0,
-         FAST_REFRESH: !0,
-         REACT_APP_DEV_URLS: "false"
-       }.DEBUG ? console.log : function(II) {
-         return ""
-       };
+     var TO = MO(63),
+       SO = MO(7660),
+       HO = MO(2236),
+       IO = MO(1348),
+       uO = MO.n(IO),
+       kO = MO(1940),
+       aO = MO(1489),
+       QO = MO(7641),
+       LO = MO(7694),
+       gO = MO(7651),
+       zO = MO(7658),
+       EO = MO(1386);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L35-L116` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/373.js#L21-L22) · [Before (L35-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/373.js#L35-L116)

```diff
-     function gI(II, JI, iI, rI, mI) {
-       void 0 === rI && (rI = {});
-       var EI = pI({}, uI(iI), rI),
-         gI = function(II, JI, iI, rI, mI) {
-           var EI = [].concat(JI),
-             gI = eI(II, iI, rI),
-             wI = gI.compilerHost,
-             MI = gI.updateFile,
-             uI = gI.deleteFile,
-             xI = new Map,
-             kI = 0,
-             PI = pI({}, wI, {
-               getProjectVersion: function() {
-                 return kI.toString()
-               },
-               getCompilationSettings: function() {
- ... (66 more removed lines; see GitHub link above)
+     function PO(OO) {
+       return OO.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L120` → after: `L26-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L26-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/373.js#L26-L53) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/373.js#L120)

```diff
-       throw new Error("Method '" + II + "' is not implemented.")
+       const DO = [];
+       for (const HO of OO.split("\n")) {
+         const OO = HO.match(/^([ \t]*)([*-]|\d+\.)[ \t]+(.+)$/);
+         OO && DO.push({
+           indent: OO[1].replace(/\t/g, "  ").length,
+           marker: OO[2],
+           content: OO[3]
+         })
+       }
+       let MO = "";
+       const TO = [],
+         SO = "-" !== DO[0].marker ? "ol" : "ul";
+       for (const {
+           indent: HO,
+           content: IO
+         }
+ ... (12 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L124-L128` → after: `L57-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L57-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/373.js#L57-L70) · [Before (L124-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/373.js#L124-L128)

```diff
-       return function() {
-         for (var iI = arguments.length, pI = new Array(iI), rI = 0; rI < iI; rI++) pI[rI] = arguments[rI];
-         var mI = JI.apply(void 0, pI),
-           gI = "string" === typeof mI ? mI.slice(0, 80) + "..." : mI;
-         return EI.apply(void 0, ["> " + II].concat(pI)), EI("< " + gI), mI
+       const MO = [],
+         TO = OO.toLowerCase(),
+         SO = DO.toLowerCase();
+       let HO = 0;
+       for (; HO < OO.length;) {
+         const IO = TO.indexOf(SO, HO);
+         if (-1 === IO) {
+           MO.push(OO.slice(HO));
+           break
+         }
+         IO > HO && MO.push(OO.slice(HO, IO)), MO.push((0, EO.jsx)("mark", {
+           className: "DocsHighlight",
+           children: OO.slice(IO, IO + DO.length)
+         }, IO)), HO = IO + DO.length
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L131-L143` → after: `L74-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L74-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/373.js#L74-L424) · [Before (L131-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/373.js#L131-L143)

```diff
-     var uI = function(II) {
-         return pI({}, II.getDefaultCompilerOptions(), {
-           jsx: II.JsxEmit.React,
-           strict: !0,
-           esModuleInterop: !0,
-           module: II.ModuleKind.ESNext,
-           suppressOutputPathCheck: !0,
-           skipLibCheck: !0,
-           skipDefaultLibCheck: !0
-         }, II.versionMajorMinor && Number(II.versionMajorMinor.split(".")[0]) >= 6 ? {
-           ignoreDeprecations: "6.0"
-         } : {
-           moduleResolution: II.ModuleResolutionKind.NodeJs
+     var wO = MO(1844),
+       CO = MO(1812),
+       ZO = MO(38687),
+       KO = MO(38696);
+     const UO = {
+         clientOptions: {
+           tabStep: "docsClientOptionsTab",
+           tabText: "codeEditor:tutorialClientOptionsTab",
+           pageStep: "docsClientOptions",
+           pageText: "codeEditor:tutorialClientOptions"
+         },
+         apiReference: {
+           tabStep: "docsApiReferenceTab",
+           tabText: "codeEditor:tutorialApiReferenceTab",
+           pageStep: "docsApiReference",
+           pageText: "codeEditor:tutorialApiReference"
+ ... (335 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L145-L230` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/373.js#L426) · [Before (L145-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/373.js#L145-L230)

```diff
-       },
-       xI = function(II) {
-         return II.replace("/", "/lib.").toLowerCase()
-       };
- 
-     function kI(II) {
-       return {
-         args: [],
-         createDirectory: function() {
-           return wI("createDirectory")
-         },
-         directoryExists: MI("directoryExists", (function(JI) {
-           return Array.from(II.keys()).some((function(II) {
-             return II.startsWith(JI)
-           }))
-         })),
- ... (70 more removed lines; see GitHub link above)
+       }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/374.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/374.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936)

#### 1. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L4-L114431` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/374.js#L4-L10) · [Before (L4-L114431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/374.js#L4-L114431)

```diff
-   56242: (II, JI, iI) => {
-     var pI = "/index.js",
-       rI = {};
-     (II => {
-       var JI = Object.defineProperty,
-         rI = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (II, iI) => {
-           for (var pI in iI) JI(II, pI, {
-             get: iI[pI],
-             enumerable: !0
-           })
-         }),
-         mI = {};
-       rI(mI, {
-         ANONYMOUS: () => R9,
-         AccessFlags: () => Mm,
-         AssertionLevel: () => Zi,
- ... (114412 more removed lines; see GitHub link above)
+   55865: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       openSeasonPassRewardsCreditedPopup: () => IO
+     });
+     var TO = MO(1804),
+       SO = MO(1809),
+       HO = MO(1386);
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L114433-L122281` → after: `L12-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L12-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/374.js#L12-L20) · [Before (L114433-L122281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/374.js#L114433-L122281)

```diff
-       function OHI(II) {
-         return 285 !== II.contextNode.kind && 289 !== II.contextNode.kind
-       }
- 
-       function YHI(II) {
-         return 295 === II.contextNode.kind || 294 === II.contextNode.kind
-       }
- 
-       function RHI(II) {
-         return 292 === II.nextTokenParent.kind || 296 === II.nextTokenParent.kind && 292 === II.nextTokenParent.parent.kind
-       }
- 
-       function QHI(II) {
-         return 292 === II.contextNode.kind
-       }
- 
- ... (7833 more removed lines; see GitHub link above)
+     function IO(OO) {
+       TO.NotificationProvider.showCustomPopup({
+         body: DO => (0, HO.jsx)(SO.h, {
+           className: "SeasonPassRewardsCreditedPopup",
+           title: "seasonPass:rewardsCreditedTitle",
+           subtitle: "seasonPass:rewardsCreditedText",
+           confirm: {
+             text: "general:ok",
+             onClick: DO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L122283-L123471` → after: `L22-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L22-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/374.js#L22-L24) · [Before (L122283-L123471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/374.js#L122283-L123471)

```diff
-           setModulePaths(II, JI, iI, pI, rI) {
-             const EI = mI(II, iI, pI),
-               wI = EI.get(JI);
-             wI ? wI.modulePaths = rI : EI.set(JI, gI(void 0, rI, void 0, void 0, void 0))
-           },
-           setBlockedByPackageJsonDependencies(II, JI, iI, pI, rI, EI) {
-             const wI = mI(II, iI, pI),
-               MI = wI.get(JI);
-             MI ? (MI.isBlockedByPackageJsonDependencies = EI, MI.packageName = rI) : wI.set(JI, gI(void 0, void 0, void 0, rI, EI))
-           },
-           clear() {
-             null == JI || JI.forEach(Jy), null == iI || iI.clear(), null == JI || JI.clear(), pI = void 0
-           },
-           count: () => iI ? iI.size : 0
-         };
-         return hp.isDebugging && Object.defineProperty(rI, "__cache", {
- ... (1173 more removed lines; see GitHub link above)
+           children: (0, HO.jsx)("ul", {
+             className: "SeasonPassRewardsCreditedList",
+             children: OO.map((OO => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L124023-L124312` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/374.js#L27) · [Before (L124023-L124312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/374.js#L124023-L124312)

```diff
-                 source: void 0,
-                 data: void 0
-               } : II;
-               return pI.getLanguageService().getCompletionEntryDetails(iI, mI, JI, EI, rI, this.getPreferences(iI), gI ? wi(gI, pyI) : void 0)
-             }));
-             return JI ? gI ? wI : wI.map((II => ({
-               ...II,
-               tags: this.mapJSDocTagInfo(II.tags, pI, !1)
-             }))) : wI.map((II => ({
-               ...II,
-               codeActions: VI(II.codeActions, (II => this.mapCodeAction(II))),
-               documentation: this.mapDisplayParts(II.documentation, pI),
-               tags: this.mapJSDocTagInfo(II.tags, pI, gI)
-             })))
-           }
-           getCompileOnSaveAffectedFileList(II) {
- ... (274 more removed lines; see GitHub link above)
+                 amount: MO
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L124314-L124588` → after: `L29-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L29-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/374.js#L29-L31) · [Before (L124314-L124588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/374.js#L124314-L124588)

```diff
-               let rI;
-               if (void 0 !== II && void 0 !== JI) {
-                 rI = JyI(X0(pI.getScriptInfoForNormalizedPath(ZhI(II)).getSnapshot()), II, JI, iI)
-               }
-               return {
-                 renameLocation: rI,
-                 renameFilename: II,
-                 edits: this.mapTextChangesToCodeEdits(iI),
-                 notApplicableReason: mI.notApplicableReason
-               }
-             }
-             return mI
-           }
-           getMoveToRefactoringFileSuggestions(II) {
-             const {
-               file: JI,
- ... (259 more removed lines; see GitHub link above)
+               return (0, HO.jsx)("li", {
+                 children: `+${MO.toLocaleString()} ${DO}`
+               }, DO)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L124590-L125577` → after: `L33-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/374.js#L33-L35) · [Before (L124590-L125577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/374.js#L124590-L125577)

```diff
-           }
-           toggleLineComment(II, JI) {
-             const {
-               file: iI,
-               languageService: pI
-             } = this.getFileAndLanguageServiceForSyntacticOperation(II), rI = this.projectService.getScriptInfo(iI), mI = this.getRange(II, rI), EI = pI.toggleLineComment(iI, mI);
-             if (JI) {
-               const II = this.projectService.getScriptInfoForNormalizedPath(iI);
-               return EI.map((JI => this.convertTextChangeToCodeEdit(JI, II)))
-             }
-             return EI
-           }
-           toggleMultilineComment(II, JI) {
-             const {
-               file: iI,
-               languageService: pI
- ... (972 more removed lines; see GitHub link above)
+           })
+         }),
+         unlockPointerKey: "seasonPassRewardsCredited"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L125579-L125586` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/374.js#L37) · [Before (L125579-L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/374.js#L125579-L125586)

```diff
-     })({
-       get exports() {
-         return rI
-       },
-       set exports(JI) {
-         rI = JI, II.exports && (II.exports = JI)
-       }
-     })
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/375.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/375.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/375.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/375.js#L4)

```diff
-   56512: (II, JI, iI) => {
+   55886: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/375.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/375.js#L6)

```diff
-       collectImportedWorldCodePluginNames: () => MI
+       ensureLocalBloxdTypes: () => XO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L8-L11` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/375.js#L8-L17) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/375.js#L8-L11)

```diff
-     var pI = iI(4373),
-       rI = iI(42630),
-       mI = iI(56242),
-       EI = iI.n(mI);
+     var TO = MO(7698),
+       SO = MO(55554),
+       HO = MO(55551),
+       IO = MO(42248),
+       uO = MO(42254),
+       kO = MO(42260);
+     const aO = JSON.stringify({
+       name: "@bloxd",
+       types: "index.d.ts"
+     }, null, "\t") + "\n";
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L14-L37` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/375.js#L20) · [Before (L14-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/375.js#L14-L37)

```diff
-       return EI().isImportDeclaration(II) && EI().isStringLiteral(II.moduleSpecifier) && function(II) {
-         const JI = II.importClause;
-         if (!JI) return !0;
-         if (JI.isTypeOnly) return !1;
-         const iI = JI.namedBindings;
-         return !(iI && !EI().isNamespaceImport(iI)) || !!JI.name || iI.elements.some((II => !II.isTypeOnly))
-       }(II) || EI().isExportDeclaration(II) && II.moduleSpecifier && EI().isStringLiteral(II.moduleSpecifier) && function(II) {
-         return !II.isTypeOnly && (!II.exportClause || !EI().isNamedExports(II.exportClause) || 0 === II.exportClause.elements.length || II.exportClause.elements.some((II => !II.isTypeOnly)))
-       }(II) ? II.moduleSpecifier.text : EI().isImportEqualsDeclaration(II) && !II.isTypeOnly && EI().isExternalModuleReference(II.moduleReference) && II.moduleReference.expression && EI().isStringLiteral(II.moduleReference.expression) ? II.moduleReference.expression.text : EI().i … [truncated]
-     }
- 
-     function wI(II, JI, iI) {
-       if (!JI.startsWith("./") && !JI.startsWith("../")) return;
-       const rI = ((II.includes("/") ? II.slice(0, II.lastIndexOf("/") + 1) : "") + JI).split("/"),
-         mI = [];
-       for (const pI of rI)
- ... (8 more removed lines; see GitHub link above)
+       return OO.replace(/^\//, "")
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L41-L44` → after: `L24-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L24-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/375.js#L24-L53) · [Before (L41-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/375.js#L41-L44)

```diff
-       const JI = new Set,
-         iI = (0, rI.e)(II);
-       if (!iI) return [];
-       const pI = [iI],
+       return QO((0, uO.t)(OO.name, "")).replace(/\/$/, "")
+     }
+ 
+     function gO(OO) {
+       return OO.typesVfsPath.slice(OO.typesVfsPath.lastIndexOf("/") + 1)
+     }
+ 
+     function zO(OO) {
+       return JSON.stringify({
+         name: OO.specifier,
+         types: gO(OO)
+       }, null, "\t") + "\n"
+     }
+     async function EO(OO) {
+       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+       const MO = [];
+ ... (14 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L46-L61` → after: `L55-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L55-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/375.js#L55-L59) · [Before (L46-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/375.js#L46-L61)

```diff
-       for (; pI.length > 0;) {
-         const iI = pI.pop();
-         if (!iI || mI.has(iI)) continue;
-         mI.add(iI);
-         const MI = EI().createSourceFile(iI, II[iI], EI().ScriptTarget.Latest, !1),
-           uI = MI => {
-             const xI = gI(MI),
-               kI = xI ? (0, rI.q)(xI) : null;
-             if (kI) JI.add(kI);
-             else if (xI) {
-               const JI = wI(iI, xI, II);
-               JI && !mI.has(JI) && pI.push(JI)
-             }
-             EI().forEachChild(MI, uI)
-           };
-         uI(MI)
+       for (const LO of IO) {
+         if (HO.has(LO)) continue;
+         await (0, kO.F)(OO, `${TO}/${LO}`);
+         const DO = LO.split("/");
+         for (let OO = 1; OO < DO.length; OO++) uO.add(DO.slice(0, OO).join("/"))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L63` → after: `L61-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L61-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/375.js#L61-L67) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/375.js#L63)

```diff
-       return [...JI].sort()
+       const aO = [...uO].sort(((OO, DO) => DO.split("/").length - OO.split("/").length));
+       for (const LO of aO) try {
+         await (0, kO.F)(OO, `${TO}/${LO}`)
+       } catch (QO) {
+         if (QO instanceof DOMException && "InvalidModificationError" === QO.name) continue;
+         throw QO
+       }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L65-L66` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/375.js#L69) · [Before (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/375.js#L65-L66)

```diff
-   },
-   56284: II => {
+ 
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L68-L69` → after: `L71-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L71-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/375.js#L71-L94) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/375.js#L68-L69)

```diff
-       var JI = new Error("Cannot find module '" + II + "'");
-       throw JI.code = "MODULE_NOT_FOUND", JI
+       const DO = {
+         "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
+       };
+       for (const TO of Object.values(IO.e)) DO[TO.specifier] = [`.${TO.typesVfsPath}`];
+       const MO = [];
+       for (const TO of OO)
+         for (const OO of Object.keys(TO.files)) MO.push(QO((0, uO.t)(TO.name, OO)));
+       return JSON.stringify({
+         compilerOptions: {
+           allowJs: !0,
+           checkJs: !1,
+           strict: !1,
+           module: "ESNext",
+           moduleResolution: "bundler",
+           target: "ES2015",
+           noEmit: !0,
+ ... (8 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L71-L79` → after: `L96-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L96-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/375.js#L96-L109) · [Before (L71-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/375.js#L71-L79)

```diff
-     JI.keys = () => [], JI.resolve = JI, JI.id = 56284, II.exports = JI
-   },
-   56271: () => {},
-   56249: () => {},
-   56289: () => {},
-   56263: () => {},
-   56256: () => {},
-   56247: () => {},
-   56279: () => {}
+     async function XO(OO) {
+       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+       const MO = new Set(DO.map((OO => OO.name))),
+         gO = Object.values(IO.e).flatMap((DO => {
+           const TO = QO(DO.typesVfsPath),
+             SO = `${LO(DO)}/package.json`;
+           return [...MO.has(DO.name) ? Object.entries(DO.files).map((MO => {
+             let [TO, SO] = MO;
+             return (0, kO.P)(OO, QO((0, uO.t)(DO.name, TO)), SO)
+           })) : [], (0, kO.P)(OO, TO, DO.types), (0, kO.P)(OO, SO, zO(DO))]
+         }));
+       await Promise.all([(0, kO.P)(OO, "node_modules/@bloxd/index.d.ts", TO.default), (0, kO.P)(OO, "node_modules/@bloxd/globals.d.ts", HO.d), (0, kO.P)(OO, "node_modules/@bloxd/lib.d.ts", SO.b), (0, kO.P)(OO, "node_modules/@bloxd/package.json", aO), (0, kO.P)(OO, "tsconfig.json" … [truncated]
+     }
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/376.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/376.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/376.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/376.js#L4-L6)

```diff
-   56309: (II, JI, iI) => {
-     iI.r(JI), iI.d(JI, {
-       default: () => KI
+   56069: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => aO
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L8-L18` → after: `L8-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L8-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/376.js#L8-L156) · [Before (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/376.js#L8-L18)

```diff
-     var pI = iI(66),
-       rI = iI(7788),
-       mI = iI(2346),
-       EI = iI(1427),
-       gI = iI.n(EI),
-       wI = iI(2008),
-       MI = iI(1566),
-       uI = iI(7764),
-       xI = iI(7774),
-       kI = iI(7783),
-       eI = iI(1453);
+     var TO = MO(43183),
+       SO = MO(43201),
+       HO = MO(43175),
+       IO = MO(43192),
+       uO = MO(43256);
+     class kO {
+       constructor(OO, DO, MO, TO) {
+         this.name = OO, this.worldAxisForNormal = DO, this.worldAxisForFileX = MO, this.worldAxisForFileY = TO
+       }
+     }
+     class aO {
+       static _NearestPow2Floor(OO) {
+         return OO <= 1 ? 1 : 1 << Math.floor(Math.log2(OO))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(OO) {
+         if (!OO.isCube) return null;
+ ... (133 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L21` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/376.js#L159) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/376.js#L21)

```diff
-       return II.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
+       return OO.charCodeAt(0) + (OO.charCodeAt(1) << 8) + (OO.charCodeAt(2) << 16) + (OO.charCodeAt(3) << 24)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L23-L27` → after: `L161-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L161-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/376.js#L161-L427) · [Before (L23-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/376.js#L23-L27)

```diff
-     uI.d.registerLanguage("javascript", xI.d), uI.d.registerLanguage("typescript", kI.e);
- 
-     function DI(II, JI) {
-       const iI = PI(II).replace(/"/g, "&quot;");
-       return `<button type="button" class="DocsCopyButton ${JI}" title="${iI}" aria-label="${iI}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" vi … [truncated]
+     const QO = aO("DXT1"),
+       LO = aO("DXT3"),
+       gO = aO("DXT5"),
+       zO = aO("DX10");
+     class EO {
+       static GetDDSInfo(OO) {
+         const DO = new Int32Array(OO.buffer, OO.byteOffset, 31),
+           MO = new Int32Array(OO.buffer, OO.byteOffset, 35);
+         let TO = 1;
+         DO[2] & uO && (TO = Math.max(1, DO[7]));
+         const SO = DO[21],
+           HO = SO === zO ? MO[32] : 0;
+         let IO = 0;
+         switch (SO) {
+           case 113:
+             IO = 2;
+ ... (251 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L29-L423` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/376.js#L429) · [Before (L29-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/376.js#L29-L423)

```diff
- 
-     function LI(II, JI) {
-       const iI = [],
-         pI = II.toLowerCase(),
-         rI = JI.toLowerCase();
-       let mI = 0;
-       for (; mI < II.length;) {
-         const EI = pI.indexOf(rI, mI);
-         if (-1 === EI) {
-           iI.push(II.slice(mI));
-           break
-         }
-         EI > mI && iI.push(II.slice(mI, EI)), iI.push((0, eI.jsx)("mark", {
-           className: "DocsHighlight",
-           children: II.slice(EI, EI + JI.length)
-         }, EI)), mI = EI + JI.length
- ... (379 more removed lines; see GitHub link above)
+     EO.StoreLODInAlphaChannel = !1
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/377.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/377.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/377.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/377.js#L2)

```diff
- export const ids = [377];
+ export const ids = [376, 377];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/377.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/377.js#L4)

```diff
-   56497: (II, JI, iI) => {
+   56082: (OO, DO, MO) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/377.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/377.js#L6)

```diff
-       openSeasonPassRewardsCreditedPopup: () => EI
+       _DDSTextureLoader: () => HO
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L8-L10` → after: `L8-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L8-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/377.js#L8-L195) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/377.js#L8-L10)

```diff
-     var pI = iI(1857),
-       rI = iI(1866),
-       mI = iI(1453);
+     var TO = MO(43175),
+       SO = MO(56062);
+     class HO {
+       constructor() {
+         this.supportCascades = !0
+       }
+       loadCubeData(OO, DO, MO, HO) {
+         const IO = DO.Dp();
+         let uO, kO = !1,
+           aO = 1e3;
+         if (Array.isArray(OO))
+           for (let TO = 0; TO < OO.length; TO++) {
+             const MO = OO[TO];
+             uO = SO.DDSTools.GetDDSInfo(MO), DO.width = uO.width, DO.height = uO.height, kO = (uO.isRGB || uO.isLuminance || uO.mipmapCount > 1) && DO.generateMipMaps, IO._unpackFlipY(uO.isCompressed), SO.DDSTools.UploadDDSLevels(IO, DO, MO, uO, kO, 6, -1, TO), uO.isFourCC || 1 ! … [truncated]
+           } else {
+             const HO = OO;
+ ... (172 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L13-L36` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/377.js#L198) · [Before (L13-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/377.js#L13-L36)

```diff
-       pI.NotificationProvider.showCustomPopup({
-         body: JI => (0, mI.jsx)(rI.f, {
-           className: "SeasonPassRewardsCreditedPopup",
-           title: "seasonPass:rewardsCreditedTitle",
-           subtitle: "seasonPass:rewardsCreditedText",
-           confirm: {
-             text: "general:ok",
-             onClick: JI
-           },
-           children: (0, mI.jsx)("ul", {
-             className: "SeasonPassRewardsCreditedList",
-             children: II.map((II => {
-               let {
-                 name: JI,
-                 amount: iI
-               } = II;
- ... (8 more removed lines; see GitHub link above)
+       return OO.charCodeAt(0) + (OO.charCodeAt(1) << 8) + (OO.charCodeAt(2) << 16) + (OO.charCodeAt(3) << 24)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/378.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/378.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/378.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/378.js#L4-L6)

```diff
-   56515: (II, JI, iI) => {
-     iI.d(JI, {
-       ensureLocalBloxdTypes: () => XI
+   56097: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       _ENVTextureLoader: () => nO
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L8-L17` → after: `L8-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L8-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/378.js#L8-L553) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/378.js#L8-L17)

```diff
-     var pI = iI(7820),
-       rI = iI(56218),
-       mI = iI(56212),
-       EI = iI(42622),
-       gI = iI(42630),
-       wI = iI(42644);
-     const MI = JSON.stringify({
-       name: "@bloxd",
-       types: "index.d.ts"
-     }, null, "\t") + "\n";
+     var TO = MO(43122),
+       SO = MO(43183),
+       HO = MO(43201),
+       IO = MO(43175),
+       uO = MO(43022),
+       kO = MO(43220),
+       aO = (MO(43316), MO(43223)),
+       QO = MO(43336),
+       LO = MO(43027),
+       gO = MO(43044),
+       zO = MO(43227),
+       EO = MO(43247),
+       PO = MO(43214),
+       xO = MO(43088),
+       XO = MO(56104);
+     let pO = (() => {
+ ... (530 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L19-L20` → after: `L555-L1358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L555-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/378.js#L555-L1358) · [Before (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/378.js#L19-L20)

```diff
-     function uI(II) {
-       return II.replace(/^\//, "")
+     function CO() {
+       wO || (wO = !0, xO.d.prototype.setTextureFromPostProcess = function(OO, DO, MO) {
+         let TO = null;
+         DO && (DO._forcedOutputTexture ? TO = DO._forcedOutputTexture : DO._textures.data[DO._currentRenderTextureInd] && (TO = DO._textures.data[DO._currentRenderTextureInd])), this._bindTexture(OO, TO?.texture ?? null, MO)
+       }, xO.d.prototype.setTextureFromPostProcessOutput = function(OO, DO, MO) {
+         this._bindTexture(OO, DO?._outputTexture?.texture ?? null, MO)
+       }, gO.e.prototype.setTextureFromPostProcess = function(OO, DO) {
+         this._engine.setTextureFromPostProcess(this._samplers[OO], DO, OO)
+       }, gO.e.prototype.setTextureFromPostProcessOutput = function(OO, DO) {
+         this._engine.setTextureFromPostProcessOutput(this._samplers[OO], DO, OO)
+       }, (0, PO.d)("BABYLON.PostProcess", pO))
+     }
+     var ZO = MO(43048),
+       KO = MO(45678),
+       UO = MO(43366),
+       sO = MO(43349),
+ ... (788 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L24` → after: `L1423-L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L1423-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/378.js#L1423-L1430) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/378.js#L24)

```diff
-       return uI((0, gI.u)(II.name, "")).replace(/\/$/, "")
+       const DO = new DataView(OO.buffer, OO.byteOffset, OO.byteLength);
+       let MO = 0;
+       for (let IO = 0; IO < hO.length; IO++)
+         if (DO.getUint8(MO++) !== hO[IO]) return ZO.e.Error("Not a babylon environment map"), null;
+       let TO, SO = "";
+       for (; TO = DO.getUint8(MO++);) SO += String.fromCharCode(TO);
+       let HO = JSON.parse(SO);
+       return HO = cO(HO), HO.binaryDataPosition = MO, HO.specular && (HO.specular.lodGenerationScale = HO.specular.lodGenerationScale || .8), HO
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L28` → after: `L1434-L1439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR1434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L1434-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/378.js#L1434-L1439) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/378.js#L28)

```diff
-       return II.typesVfsPath.slice(II.typesVfsPath.lastIndexOf("/") + 1)
+       if (OO.version > 2) throw new Error(`Unsupported babylon environment map version "${OO.version}". Latest supported version is "2".`);
+       return 2 === OO.version ? OO : OO = {
+         ...OO,
+         version: 2,
+         imageType: qO
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L31-L35` → after: `L1442-L1454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L1442-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/378.js#L1442-L1454) · [Before (L31-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/378.js#L31-L35)

```diff
-     function eI(II) {
-       return JSON.stringify({
-         name: II.specifier,
-         types: kI(II)
-       }, null, "\t") + "\n"
+     function JO(OO, DO) {
+       const MO = (DO = cO(DO)).specular;
+       let TO = Math.log2(DO.width);
+       if (TO = Math.round(TO) + 1, MO.mipmaps.length !== 6 * TO) throw new Error(`Unsupported specular mipmaps number "${MO.mipmaps.length}"`);
+       const SO = new Array(TO);
+       for (let HO = 0; HO < TO; HO++) {
+         SO[HO] = new Array(6);
+         for (let TO = 0; TO < 6; TO++) {
+           const IO = MO.mipmaps[6 * HO + TO];
+           SO[HO][TO] = new Uint8Array(OO.buffer, OO.byteOffset + DO.binaryDataPosition + IO.position, IO.length)
+         }
+       }
+       return SO
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L37-L42` → after: `L1456-L1466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR1456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L1456-L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/378.js#L1456-L1466) · [Before (L37-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/378.js#L37-L42)

```diff
-     async function PI(II) {
-       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
-       const iI = [];
-       for await (const [pI, rI] of II.entries()) {
-         const II = JI ? `${JI}/${pI}` : pI;
-         "directory" !== rI.kind ? iI.push(II) : iI.push(...await PI(rI, II))
+ 
+     function BO(OO, DO) {
+       DO = cO(DO);
+       const MO = new Array(6),
+         TO = DO.irradiance?.irradianceTexture;
+       if (TO) {
+         if (6 !== TO.faces.length) throw new Error(`Incorrect irradiance texture faces number "${TO.faces.length}"`);
+         for (let SO = 0; SO < 6; SO++) {
+           const HO = TO.faces[SO];
+           MO[SO] = new Uint8Array(OO.buffer, OO.byteOffset + DO.binaryDataPosition + HO.position, HO.length)
+         }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L47-L48` → after: `L1522-L1619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L1522-L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/378.js#L1522-L1619) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/378.js#L47-L48)

```diff
-       const pI = xI(JI),
-         rI = await (0, wI.j)(II, pI);
+       let IO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : qO;
+       if (!(0, TO.k)(OO.width)) throw new Error("Texture size must be a power of two");
+       const aO = (0, HO.h)(OO.width) + 1,
+         QO = OO.Dp();
+       let LO = !1,
+         gO = !1,
+         zO = null,
+         EO = null,
+         PO = null;
+       const xO = QO.getCaps();
+       xO.textureLOD ? QO._features.supportRenderAndCopyToLodForFloatTextures ? xO.textureHalfFloatRender && xO.textureHalfFloatLinearFiltering ? (LO = !0, OO.type = 2) : xO.textureFloatRender && xO.textureFloatLinearFiltering && (LO = !0, OO.type = 1) : LO = !1 : (LO = !1, gO = S … [truncated]
+       let XO = 0;
+       if (LO) QO.isWebGPU ? (XO = 1, await MO.e(399).then((() => MO(67201)))) : await MO.e(389).then((() => MO(67209))), zO = new pO("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, QO, !1, void 0, OO.type, void 0, null, !1, void 0, XO), OO._isRGBD = !1, OO.invertY = !1, EO =  … [truncated]
+         generateDepthBuffer: !1,
+         generateMipMaps: !0,
+         generateStencilBuffer: !1,
+ ... (82 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L50-L66` → after: `L1621-L1794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR1621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L1621-L1794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/378.js#L1621-L1794) · [Before (L50-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/378.js#L50-L66)

```diff
-       const mI = new Set([kI(JI), "package.json"]);
-       if (iI)
-         for (const wI of Object.keys(JI.files)) mI.add(wI);
-       const EI = await PI(rI),
-         gI = new Set;
-       for (const xI of EI) {
-         if (mI.has(xI)) continue;
-         await (0, wI.B)(II, `${pI}/${xI}`);
-         const JI = xI.split("/");
-         for (let II = 1; II < JI.length; II++) gI.add(JI.slice(0, II).join("/"))
-       }
-       const MI = [...gI].sort(((II, JI) => JI.split("/").length - II.split("/").length));
-       for (const xI of MI) try {
-         await (0, wI.B)(II, `${pI}/${xI}`)
-       } catch (uI) {
-         if (uI instanceof DOMException && "InvalidModificationError" === uI.name) continue;
- ... (1 more removed lines; see GitHub link above)
+       const TO = new IO.e;
+       SO.p.FromArrayToRef(MO.x, 0, TO.x), SO.p.FromArrayToRef(MO.y, 0, TO.y), SO.p.FromArrayToRef(MO.z, 0, TO.z), SO.p.FromArrayToRef(MO.xx, 0, TO.xx), SO.p.FromArrayToRef(MO.yy, 0, TO.yy), SO.p.FromArrayToRef(MO.zz, 0, TO.zz), SO.p.FromArrayToRef(MO.yz, 0, TO.yz), SO.p.FromArray … [truncated]
+     }
+     var bO = MO(56069);
+     let GO = !1;
+     class nO {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData(OO, DO, MO, TO, SO) {
+         if (Array.isArray(OO)) return;
+         const HO = rO(OO);
+         if (HO) {
+           DO.width = HO.width, DO.height = HO.width;
+           try {
+             GO || (GO = !0, kO.e.prototype._sphericalPolynomialTargetSize = 0, kO.e.prototype.forceSphericalPolynomialsRecompute = function() {
+ ... (158 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L70-L107` → after: `L2123-L2146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR2123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L2123-L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/378.js#L2123-L2146) · [Before (L70-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/378.js#L70-L107)

```diff
-     function LI(II) {
-       const JI = {
-         "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
-       };
-       for (const pI of Object.values(EI.i)) JI[pI.specifier] = [`.${pI.typesVfsPath}`];
-       const iI = [];
-       for (const pI of II)
-         for (const II of Object.keys(pI.files)) iI.push(uI((0, gI.u)(pI.name, II)));
-       return JSON.stringify({
-         compilerOptions: {
-           allowJs: !0,
-           checkJs: !1,
-           strict: !1,
-           module: "ESNext",
-           moduleResolution: "bundler",
-           target: "ES2015",
- ... (22 more removed lines; see GitHub link above)
+     function XO(OO, DO, MO, TO) {
+       let SO = arguments.length > 5 ? arguments[5] : void 0;
+       void 0 !== SO || TO || (SO = ""), xO(OO, DO, MO, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", SO, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.len … [truncated]
+         TO && TO(OO)
+       }))
+     }
+ 
+     function pO() {
+       LO && (LO?.then((OO => {
+         OO.canvas instanceof HTMLCanvasElement && OO.canvas.remove(), OO.dumpEngine && (OO.dumpEngine.engine.dispose(), OO.dumpEngine.renderer.dispose(), OO.dumpEngine.wrapper.dispose())
+       })), LO = null)
+     }
+     const wO = {
+       DumpData: XO,
+       DumpDataAsync: xO,
+       DumpFramebuffer: PO,
+ ... (8 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/379.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/379.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21)

#### 1. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/379.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/379.js#L4-L6)

```diff
-   56709: (II, JI, iI) => {
-     iI.d(JI, {
-       c: () => MI
+   56073: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       _IESTextureLoader: () => uO
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L8-L15` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/379.js#L8-L17) · [Before (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/379.js#L8-L15)

```diff
-     var pI = iI(43596),
-       rI = iI(43620),
-       mI = iI(43587),
-       EI = iI(43605),
-       gI = iI(43672);
-     class wI {
-       constructor(II, JI, iI, pI) {
-         this.name = II, this.worldAxisForNormal = JI, this.worldAxisForFileX = iI, this.worldAxisForFileY = pI
+     var TO = MO(43201);
+ 
+     function SO(OO) {
+       return OO.split(" ").filter((OO => "" !== OO)).map((OO => parseFloat(OO)))
+     }
+ 
+     function HO(OO, DO, MO) {
+       for (; MO.length !== DO;) {
+         const DO = SO(OO.lines[OO.index++]);
+         MO.push(...DO)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L19-L20` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/379.js#L47-L48) · [Before (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/379.js#L19-L20)

```diff
-       static _NearestPow2Floor(II) {
-         return II <= 1 ? 1 : 1 << Math.floor(Math.log2(II))
+       constructor() {
+         this.supportCascades = !1
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L22-L57` → after: `L50-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L50-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/379.js#L50-L65) · [Before (L22-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/379.js#L22-L57)

```diff
-       static ConvertCubeMapTextureToSphericalPolynomial(II) {
-         if (!II.isCube) return null;
-         II.k_()?.DH().flushFramebuffer();
-         const JI = II.getSize().width,
-           iI = II._sphericalPolynomialTargetSize,
-           pI = iI > 0 ? this._NearestPow2Floor(iI) : 0,
-           rI = !II.noMipmap && !0 === II._texture?.generateMipMaps,
-           mI = pI > 0 && pI < JI && rI,
-           EI = mI ? Math.max(0, Math.round(Math.log2(JI / pI))) : 0,
-           gI = mI ? Math.max(1, Math.floor(JI / Math.pow(2, EI))) : JI,
-           wI = II.readPixels(0, EI, void 0, !1),
-           MI = II.readPixels(1, EI, void 0, !1);
-         let uI, xI;
-         II.isRenderTarget ? (uI = II.readPixels(3, EI, void 0, !1), xI = II.readPixels(2, EI, void 0, !1)) : (uI = II.readPixels(2, EI, void 0, !1), xI = II.readPixels(3, EI, void 0, !1));
-         const kI = II.readPixels(4, EI, void 0, !1),
-           eI = II.readPixels(5, EI, void 0, !1),
- ... (20 more removed lines; see GitHub link above)
+       loadCubeData() {
+         throw ".ies not supported in Cube."
+       }
+       loadData(OO, DO, MO) {
+         const TO = function(OO) {
+           const DO = {
+               lines: new TextDecoder("utf-8").decode(OO).split("\n"),
+               index: 0
+             },
+             MO = {
+               version: DO.lines[0],
+               candelaValues: [],
+               horizontalAngles: [],
+               verticalAngles: [],
+               numberOfHorizontalAngles: 0,
+               numberOfVerticalAngles: 0
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L59-L60` → after: `L67-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L67-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/379.js#L67-L98) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/379.js#L59-L60)

```diff
-             II(this.ConvertCubeMapToSphericalPolynomial(kI))
-           }))
+           for (DO.index = 1; DO.lines.length > 0 && !DO.lines[DO.index].includes("TILT=");) DO.index++;
+           DO.lines[DO.index].includes("INCLUDE"), DO.index++;
+           const TO = SO(DO.lines[DO.index++]);
+           MO.numberOfLights = TO[0], MO.lumensPerLamp = TO[1], MO.numberOfVerticalAngles = TO[3], MO.numberOfHorizontalAngles = TO[4], MO.photometricType = TO[5], MO.unitsType = TO[6], MO.width = TO[7], MO.length = TO[8], MO.height = TO[9], DO.index++;
+           for (let SO = 0; SO < MO.numberOfHorizontalAngles; SO++) MO.candelaValues[SO] = [];
+           HO(DO, MO.numberOfVerticalAngles, MO.verticalAngles), HO(DO, MO.numberOfHorizontalAngles, MO.horizontalAngles);
+           for (let SO = 0; SO < MO.numberOfHorizontalAngles; SO++) HO(DO, MO.numberOfVerticalAngles, MO.candelaValues[SO]);
+           let uO = -1;
+           for (let SO = 0; SO < MO.numberOfHorizontalAngles; SO++)
+             for (let OO = 0; OO < MO.numberOfVerticalAngles; OO++) uO = Math.max(uO, MO.candelaValues[SO][OO]);
+           if (uO > 0)
+             for (let SO = 0; SO < MO.numberOfHorizontalAngles; SO++)
+               for (let OO = 0; OO < MO.numberOfVerticalAngles; OO++) MO.candelaValues[SO][OO] /= uO;
+           const kO = 180,
+             aO = 360,
+             QO = new Float32Array(64800),
+ ... (16 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/380.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/380.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/380.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/380.js#L2)

```diff
- export const ids = [379, 380];
+ export const ids = [380];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/380.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/380.js#L4)

```diff
-   56725: (II, JI, iI) => {
+   56089: (OO, DO, MO) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/380.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/380.js#L6)

```diff
-       _DDSTextureLoader: () => mI
+       _BasisTextureLoader: () => pO
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L8-L9` → after: `L8-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L8-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/380.js#L8-L238) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/380.js#L8-L9)

```diff
-     var pI = iI(43587),
-       rI = iI(56704);
+     var TO, SO = MO(43320),
+       HO = MO(43048),
+       IO = MO(45678),
+       uO = MO(43022);
+ 
+     function kO() {
+       const OO = 0,
+         DO = 1,
+         MO = 2,
+         TO = 3,
+         SO = 6,
+         HO = 8,
+         IO = 9,
+         uO = 10,
+         kO = 14;
+       let aO = null;
+ ... (215 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L12-L32` → after: `L241-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L241-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/380.js#L241-L261) · [Before (L12-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/380.js#L12-L32)

```diff
-         this.supportCascades = !0
-       }
-       loadCubeData(II, JI, iI, mI) {
-         const EI = JI.DH();
-         let gI, wI = !1,
-           MI = 1e3;
-         if (Array.isArray(II))
-           for (let pI = 0; pI < II.length; pI++) {
-             const iI = II[pI];
-             gI = rI.DDSTools.GetDDSInfo(iI), JI.width = gI.width, JI.height = gI.height, wI = (gI.isRGB || gI.isLuminance || gI.mipmapCount > 1) && JI.generateMipMaps, EI._unpackFlipY(gI.isCompressed), rI.DDSTools.UploadDDSLevels(EI, JI, iI, gI, wI, 6, -1, pI), gI.isFourCC || 1 ! … [truncated]
-           } else {
-             const mI = II;
-             gI = rI.DDSTools.GetDDSInfo(mI), JI.width = gI.width, JI.height = gI.height, iI && (gI.sphericalPolynomial = new pI.d), wI = (gI.isRGB || gI.isLuminance || gI.mipmapCount > 1) && JI.generateMipMaps, EI._unpackFlipY(gI.isCompressed), rI.DDSTools.UploadDDSLevels(EI, JI, … [truncated]
-           }
-         EI._setCubeMapTextureParams(JI, wI, MI), JI.isReady = !0, JI.onLoadedObservable.notifyObservers(JI), JI.onLoadedObservable.clear(), mI && mI({
-           isDDS: !0,
- ... (5 more removed lines; see GitHub link above)
+         this.supportCascades = !1
+       }
+       loadCubeData(OO, DO, MO, TO, HO) {
+         if (Array.isArray(OO)) return;
+         const IO = DO.Dp().getCaps(),
+           uO = {
+             supportedCompressionFormats: {
+               etc1: !!IO.etc1,
+               s3tc: !!IO.s3tc,
+               pvrtc: !!IO.pvrtc,
+               etc2: !!IO.etc2,
+               astc: !!IO.astc,
+               bc7: !!IO.bptc
+             }
+           };
+         EO(OO, uO).then((OO => {
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L35-L38` → after: `L264-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L264-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/380.js#L264-L282) · [Before (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/380.js#L35-L38)

```diff
-         const pI = rI.DDSTools.GetDDSInfo(II),
-           mI = (pI.isRGB || pI.isLuminance || pI.mipmapCount > 1) && JI.generateMipMaps && Math.max(pI.width, pI.height) >> pI.mipmapCount - 1 === 1;
-         iI(pI.width, pI.height, mI, pI.isFourCC, (() => {
-           rI.DDSTools.UploadDDSLevels(JI.DH(), JI, II, pI, mI, 1)
+         const TO = DO.Dp().getCaps(),
+           HO = {
+             supportedCompressionFormats: {
+               etc1: !!TO.etc1,
+               s3tc: !!TO.s3tc,
+               pvrtc: !!TO.pvrtc,
+               etc2: !!TO.etc2,
+               astc: !!TO.astc,
+               bc7: !!TO.bptc
+             }
+           };
+         EO(OO, HO).then((OO => {
+           const TO = OO.fileInfo.images[0].levels[0],
+             SO = OO.fileInfo.images[0].levels.length > 1 && DO.generateMipMaps;
+           MO(TO.width, TO.height, SO, -1 !== OO.format, (() => {
+             xO(DO, OO)
+ ... (3 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/381.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/381.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/381.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/381.js#L4)

```diff
-   56732: (II, JI, iI) => {
+   56108: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/381.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/381.js#L6)

```diff
-       _ENVTextureLoader: () => BI
+       _HDRTextureLoader: () => QO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L8-L574` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/381.js#L8) · [Before (L8-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/381.js#L8-L574)

```diff
-     var pI = iI(43554),
-       rI = iI(43596),
-       mI = iI(43620),
-       EI = iI(43587),
-       gI = iI(43435),
-       wI = iI(43635),
-       MI = (iI(43732), iI(43640)),
-       uI = iI(43747),
-       xI = iI(43440),
-       kI = iI(43454),
-       eI = iI(43642),
-       PI = iI(43662),
-       DI = iI(43627),
-       LI = iI(43520),
-       XI = iI(56740);
-     let HI = (() => {
- ... (551 more removed lines; see GitHub link above)
+     var TO = MO(43183);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L576-L813` → after: `L10-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L10-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/381.js#L10-L41) · [Before (L576-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/381.js#L576-L813)

```diff
-       get renderList() {
-         return this._renderList
-       }
-       set renderList(II) {
-         this._renderList !== II && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), II && (this._unObserveRenderList = (0, CI.k)(II, this._renderListHasChanged)), this._renderList = II)
-       }
-       get disableImageProcessing() {
-         return this._disableImageProcessing
-       }
-       set disableImageProcessing(II) {
-         II !== this._disableImageProcessing && (this._disableImageProcessing = II, this._scene.markAllMaterialsAsDirty(64))
-       }
-       get disableDepthPrePass() {
-         return this._disableDepthPrePass
-       }
-       set disableDepthPrePass(II) {
- ... (222 more removed lines; see GitHub link above)
+       static ConvertPanoramaToCubemap(OO, DO, MO, TO) {
+         let SO, HO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           IO = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         if (!OO) throw "ConvertPanoramaToCubemap: input cannot be null";
+         if (OO.length != DO * MO * 3) {
+           if (OO.length != DO * MO * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
+           SO = 4
+         } else SO = 3;
+         return {
+           front: this.CreateCubemapTexture(TO, this.FACE_FRONT, OO, DO, MO, HO, IO, SO),
+           back: this.CreateCubemapTexture(TO, this.FACE_BACK, OO, DO, MO, HO, IO, SO),
+           left: this.CreateCubemapTexture(TO, this.FACE_LEFT, OO, DO, MO, HO, IO, SO),
+           right: this.CreateCubemapTexture(TO, this.FACE_RIGHT, OO, DO, MO, HO, IO, SO),
+           up: this.CreateCubemapTexture(TO, this.FACE_UP, OO, DO, MO, HO, IO, SO),
+           down: this.CreateCubemapTexture(TO, this.FACE_DOWN, OO, DO, MO, HO, IO, SO),
+           size: TO,
+ ... (16 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L815-L840` → after: `L43-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L43-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/381.js#L43-L50) · [Before (L815-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/381.js#L815-L840)

```diff
-             const pI = mI[EI];
-             if (pI && !pI.isBlocked) {
-               if (this.customIsReadyFunction) {
-                 if (!this.customIsReadyFunction(pI, this.refreshRate, !1)) {
-                   this.resetRefreshCounter();
-                   continue
-                 }
-               } else if (!pI.isReady(0 === this.refreshRate)) {
-                 this.resetRefreshCounter();
-                 continue
-               }
-               let mI, EI;
-               if (MI) {
-                 const II = pI._internalAbstractMeshDataInfo._currentLOD.get(MI);
-                 II && II[1] === JI ? mI = II[0] : (mI = iI.customLODSelector ? iI.customLODSelector(pI, MI) : pI.getLOD(MI), II ? (II[0] = mI, II[1] = JI) : pI._internalAbstractMeshDataInfo._currentLOD.set(MI, [mI, JI]))
-               } else mI = pI;
- ... (10 more removed lines; see GitHub link above)
+             let HO = DO[0],
+               kO = DO[2];
+             for (let DO = 0; DO < OO; DO++)
+               for (let LO = 0; LO < QO; LO++) {
+                 const QO = kO.subtract(HO).scale(xO).add(HO);
+                 QO.normalize();
+                 const LO = this.CalcProjectionSpherical(QO, MO, TO, SO, uO, IO);
+                 aO[XO * OO * 3 + 3 * DO + 0] += LO.r * gO, aO[XO * OO * 3 + 3 * DO + 1] += LO.g * gO, aO[XO * OO * 3 + 3 * DO + 2] += LO.b * gO, HO = HO.add(zO), kO = kO.add(EO)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L842-L848` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/381.js#L52) · [Before (L842-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/381.js#L842-L848)

```diff
-             }
-           }
-         }
-         if (this.enableBoundingBoxRendering && uI && JI)
-           for (let xI = 0; xI < uI.renderList.length; xI++) {
-             const II = uI.renderList.data[xI];
-             this._activeBoundingBoxes.push(II)
+             xO += PO * LO
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L862-L1147` → after: `L56-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L56-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/381.js#L56-L72) · [Before (L862-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/381.js#L862-L1147)

```diff
-       get renderingManager() {
-         return this._renderingManager
-       }
-       setRenderingOrder(II) {
-         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-           pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-         this._renderingManager.setRenderingOrder(II, JI, iI, pI)
-       }
-       setRenderingAutoClearDepthStencil(II, JI) {
-         let iI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
-           pI = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-         this._renderingManager.setRenderingAutoClearDepthStencil(II, JI, iI, pI), this._renderingManager._useSceneAutoClearSetup = !1
-       }
-       clone() {
-         const II = new AI(this.name, this._scene, this.options);
- ... (270 more removed lines; see GitHub link above)
+       static CalcProjectionSpherical(OO, DO, MO, TO, SO, HO) {
+         let IO = Math.atan2(OO.z, OO.x);
+         const uO = Math.acos(OO.y);
+         for (; IO < -Math.PI;) IO += 2 * Math.PI;
+         for (; IO > Math.PI;) IO -= 2 * Math.PI;
+         let kO = IO / Math.PI;
+         const aO = uO / Math.PI;
+         kO = .5 * kO + .5;
+         let QO = Math.round(kO * MO);
+         QO < 0 ? QO = 0 : QO >= MO && (QO = MO - 1);
+         let LO = Math.round(aO * TO);
+         LO < 0 ? LO = 0 : LO >= TO && (LO = TO - 1);
+         const gO = HO ? TO - LO - 1 : LO;
+         return {
+           r: DO[gO * MO * SO + QO * SO + 0],
+           g: DO[gO * MO * SO + QO * SO + 1],
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L1299-L1358` → after: `L76-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/381.js#L76-L80) · [Before (L1299-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/381.js#L1299-L1358)

```diff
-     bI.REFRESHRATE_RENDER_ONCE = AI.REFRESHRATE_RENDER_ONCE, bI.REFRESHRATE_RENDER_ONEVERYFRAME = AI.REFRESHRATE_RENDER_ONEVERYFRAME, bI.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = AI.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
-     Object.getOwnPropertyDescriptor(bI.prototype, "noPrePassRenderer") || Object.defineProperty(bI.prototype, "noPrePassRenderer", (0, VI.f)("RenderTargetTexture", "noPrePassRenderer"));
-     var WI = iI(43446);
-     class GI extends XI.h {
-       _gatherImports(II, JI) {
-         II ? (this._webGPUReady = !0, JI.push(Promise.all([iI.e(421).then((() => iI(67602)))]))) : JI.push(Promise.all([iI.e(422).then((() => iI(67611)))])), super._gatherImports(II, JI)
-       }
-       constructor(II) {
-         let JI = arguments.length > 2 ? arguments[2] : void 0;
-         const iI = {
-           name: II,
-           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || WI.c.LastCreatedEngine,
-           useShaderStore: !0,
-           useAsPostProcess: !0,
-           fragmentShader: GI.FragmentUrl,
-           ...JI
- ... (44 more removed lines; see GitHub link above)
+ 
+     function HO(OO, DO, MO, TO, SO, HO) {
+       SO > 0 ? (SO = function(OO, DO) {
+         return DO > 1023 ? OO * Math.pow(2, 1023) * Math.pow(2, DO - 1023) : DO < -1074 ? OO * Math.pow(2, -1074) * Math.pow(2, DO + 1074) : OO * Math.pow(2, DO)
+       }(1, SO - 136), OO[HO + 0] = DO * SO, OO[HO + 1] = MO * SO, OO[HO + 2] = TO * SO) : (OO[HO + 0] = 0, OO[HO + 1] = 0, OO[HO + 2] = 0)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L1422-L1426` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/381.js#L83) · [Before (L1422-L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/381.js#L1422-L1426)

```diff
-     function SI(II) {
-       const JI = new DataView(II.buffer, II.byteOffset, II.byteLength);
-       let iI = 0;
-       for (let EI = 0; EI < tI.length; EI++)
-         if (JI.getUint8(iI++) !== tI[EI]) return ZI.e.Error("Not a babylon environment map"), null;
+     function IO(OO, DO) {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L1428-L1430` → after: `L85-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/381.js#L85-L86) · [Before (L1428-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/381.js#L1428-L1430)

```diff
-       for (; pI = JI.getUint8(iI++);) rI += String.fromCharCode(pI);
-       let mI = JSON.parse(rI);
-       return mI = TI(mI), mI.binaryDataPosition = iI, mI.specular && (mI.specular.lodGenerationScale = mI.specular.lodGenerationScale || .8), mI
+       for (let SO = DO; SO < OO.length - DO && (MO = String.fromCharCode(OO[SO]), "\n" != MO); SO++) TO += MO;
+       return TO
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L1434-L1438` → after: `L90-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L90-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/381.js#L90-L108) · [Before (L1434-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/381.js#L1434-L1438)

```diff
-       if (II.version > 2) throw new Error(`Unsupported babylon environment map version "${II.version}". Latest supported version is "2".`);
-       return 2 === II.version ? II : II = {
-         ...II,
-         version: 2,
-         imageType: sI
+       let DO = IO(OO, 0);
+       if ("#" != DO[0] || "?" != DO[1]) throw "Bad HDR Format.";
+       let MO = !1,
+         TO = !1,
+         SO = 0;
+       do {
+         SO += DO.length + 1, DO = IO(OO, SO), "FORMAT=32-bit_rle_rgbe" == DO ? TO = !0 : 0 == DO.length && (MO = !0)
+       } while (!MO);
+       if (!TO) throw "HDR Bad header format, unsupported FORMAT";
+       SO += DO.length + 1, DO = IO(OO, SO);
+       const HO = /^-Y (.*) \+X (.*)$/g.exec(DO);
+       if (!HO || HO.length < 3) throw "HDR Bad header format, no size";
+       const uO = parseInt(HO[2]),
+         kO = parseInt(HO[1]);
+       if (uO < 8 || uO > 32767) throw "HDR Bad header format, unsupported size";
+       return SO += DO.length + 1, {
+ ... (3 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L1443-L1451` → after: `L113-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L113-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/381.js#L113-L134) · [Before (L1443-L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/381.js#L1443-L1451)

```diff
-       const iI = (JI = TI(JI)).specular;
-       let pI = Math.log2(JI.width);
-       if (pI = Math.round(pI) + 1, iI.mipmaps.length !== 6 * pI) throw new Error(`Unsupported specular mipmaps number "${iI.mipmaps.length}"`);
-       const rI = new Array(pI);
-       for (let mI = 0; mI < pI; mI++) {
-         rI[mI] = new Array(6);
-         for (let pI = 0; pI < 6; pI++) {
-           const EI = iI.mipmaps[6 * mI + pI];
-           rI[mI][pI] = new Uint8Array(II.buffer, II.byteOffset + JI.binaryDataPosition + EI.position, EI.length)
+       return function(OO, DO) {
+         let MO = DO.height;
+         const TO = DO.width;
+         let SO, IO, uO, kO, QO, LO, gO, zO, EO = DO.dataPosition;
+         const PO = new ArrayBuffer(4 * TO),
+           xO = new Uint8Array(PO),
+           XO = new ArrayBuffer(DO.width * DO.height * 4 * 3),
+           pO = new Float32Array(XO);
+         for (; MO > 0;) {
+           if (SO = OO[EO++], IO = OO[EO++], uO = OO[EO++], kO = OO[EO++], 2 != SO || 2 != IO || 128 & uO || DO.width < 8 || DO.width > 32767) return aO(OO, DO);
+           if ((uO << 8 | kO) != TO) throw "HDR Bad header format, wrong scan line width";
+           for (LO = 0, zO = 0; zO < 4; zO++)
+             for (gO = (zO + 1) * TO; LO < gO;)
+               if (SO = OO[EO++], IO = OO[EO++], SO > 128) {
+                 if (QO = SO - 128, 0 == QO || QO > gO - LO) throw "HDR Bad Format, bad scanline data (run)";
+                 for (; QO-- > 0;) xO[LO++] = IO
+ ... (6 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L1453-L1454` → after: `L136-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/381.js#L136-L137) · [Before (L1453-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/381.js#L1453-L1454)

```diff
-       }
-       return rI
+         return pO
+       }(OO, DO)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L1458-L1466` → after: `L141-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L141-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/381.js#L141-L148) · [Before (L1458-L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/381.js#L1458-L1466)

```diff
-       JI = TI(JI);
-       const iI = new Array(6),
-         pI = JI.irradiance?.irradianceTexture;
-       if (pI) {
-         if (6 !== pI.faces.length) throw new Error(`Incorrect irradiance texture faces number "${pI.faces.length}"`);
-         for (let rI = 0; rI < 6; rI++) {
-           const mI = pI.faces[rI];
-           iI[rI] = new Uint8Array(II.buffer, II.byteOffset + JI.binaryDataPosition + mI.position, mI.length)
-         }
+       let MO = DO.height;
+       const TO = DO.width;
+       let SO, IO, uO, kO, aO, QO = DO.dataPosition;
+       const LO = new ArrayBuffer(DO.width * DO.height * 4 * 3),
+         gO = new Float32Array(LO);
+       for (; MO > 0;) {
+         for (aO = 0; aO < DO.width; aO++) SO = OO[QO++], IO = OO[QO++], uO = OO[QO++], kO = OO[QO++], HO(gO, SO, IO, uO, kO, (DO.height - MO) * TO * 3 + 3 * aO);
+         MO--
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L1470-L1625` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/381.js#L152) · [Before (L1470-L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/381.js#L1470-L1625)

```diff
- 
-     function OI(II, JI, iI) {
-       const pI = (iI = TI(iI)).specular;
-       if (!pI) return Promise.resolve([]);
-       II._lodGenerationScale = pI.lodGenerationScale;
-       const mI = [],
-         EI = dI(JI, iI);
-       mI.push(RI(II, EI, iI.imageType));
-       const gI = iI.irradiance?.irradianceTexture;
-       if (gI) {
-         const pI = aI(JI, iI);
-         let EI = null;
-         iI.irradiance?.irradianceTexture?.dominantDirection && (EI = rI.v.FromArray(iI.irradiance.irradianceTexture.dominantDirection)), mI.push(QI(II, pI, gI.size, iI.imageType, EI))
-       }
-       return Promise.all(mI)
-     }
- ... (140 more removed lines; see GitHub link above)
+     SO.FACE_LEFT = [new TO.p(-1, -1, -1), new TO.p(1, -1, -1), new TO.p(-1, 1, -1), new TO.p(1, 1, -1)], SO.FACE_RIGHT = [new TO.p(1, -1, 1), new TO.p(-1, -1, 1), new TO.p(1, 1, 1), new TO.p(-1, 1, 1)], SO.FACE_FRONT = [new TO.p(1, -1, -1), new TO.p(1, -1, 1), new TO.p(1, 1, -1), … [truncated]
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L1630-L1913` → after: `L157-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L157-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/381.js#L157-L169) · [Before (L1630-L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/381.js#L1630-L1913)

```diff
-       loadCubeData(II, JI, iI, pI, rI) {
-         if (Array.isArray(II)) return;
-         const mI = SI(II);
-         if (mI) {
-           JI.width = mI.width, JI.height = mI.width;
-           try {
-             zI || (zI = !0, wI.c.prototype._sphericalPolynomialTargetSize = 0, wI.c.prototype.forceSphericalPolynomialsRecompute = function() {
-               this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
-             }, Object.defineProperty(wI.c.prototype, "sphericalPolynomial", {
-               get: function() {
-                 if (this._texture) {
-                   if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
-                   if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = vI.c.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolyno … [truncated]
-                     this._texture._sphericalPolynomial = II, this._texture._sphericalPolynomialComputed = !0
-                   }))), null
-                 }
- ... (268 more removed lines; see GitHub link above)
+       loadCubeData() {
+         throw ".hdr not supported in Cube."
+       }
+       loadData(OO, DO, MO) {
+         const TO = new Uint8Array(OO.buffer, OO.byteOffset, OO.byteLength),
+           SO = uO(TO),
+           HO = kO(TO, SO),
+           IO = SO.width * SO.height,
+           aO = new Float32Array(4 * IO);
+         for (let uO = 0; uO < IO; uO += 1) aO[4 * uO] = HO[3 * uO], aO[4 * uO + 1] = HO[3 * uO + 1], aO[4 * uO + 2] = HO[3 * uO + 2], aO[4 * uO + 3] = 1;
+         MO(SO.width, SO.height, DO.generateMipMaps, !1, (() => {
+           const OO = DO.Dp();
+           DO.type = 1, DO.format = 5, DO._gammaSpace = !1, OO._uploadDataToTextureDirectly(DO, aO)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/382.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/382.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/382.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/382.js#L4)

```diff
-   56718: (II, JI, iI) => {
+   56110: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/382.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/382.js#L6)

```diff
-       _IESTextureLoader: () => gI
+       _KTXTextureLoader: () => PO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L8` → after: `L8-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L8-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/382.js#L8-L116) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/382.js#L8)

```diff
-     var pI = iI(43620);
+     var TO = MO(43048);
+     class SO {
+       constructor(OO, DO) {
+         if (this.data = OO, this.isInvalid = !1, !SO.IsValid(OO)) return this.isInvalid = !0, void TO.e.Error("texture missing KTX identifier");
+         const MO = Uint32Array.BYTES_PER_ELEMENT,
+           HO = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * MO),
+           IO = 67305985 === HO.getUint32(0, !0);
+         return this.glType = HO.getUint32(1 * MO, IO), this.glTypeSize = HO.getUint32(2 * MO, IO), this.glFormat = HO.getUint32(3 * MO, IO), this.glInternalFormat = HO.getUint32(4 * MO, IO), this.glBaseInternalFormat = HO.getUint32(5 * MO, IO), this.pixelWidth = HO.getUint32(6 *  … [truncated]
+       }
+       uploadLevels(OO, DO) {
+         switch (this.loadType) {
+           case SO.COMPRESSED_2D:
+             this._upload2DCompressedLevels(OO, DO);
+           case SO.TEX_2D:
+           case SO.COMPRESSED_3D:
+           case SO.TEX_3D:
+ ... (93 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L11` → after: `L119-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L119-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/382.js#L119-L302) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/382.js#L11)

```diff
-       return II.split(" ").filter((II => "" !== II)).map((II => parseFloat(II)))
+       let DO;
+       "undefined" === typeof OO && "undefined" !== typeof KTX2DECODER && (OO = KTX2DECODER), onmessage = MO => {
+         if (MO.data) switch (MO.data.action) {
+           case "init": {
+             const TO = MO.data.urls;
+             TO && (TO.jsDecoderModule && "undefined" === typeof OO && (importScripts(TO.jsDecoderModule), OO = KTX2DECODER), LO(TO)), MO.data.wasmBinaries && LO(void 0, {
+               ...MO.data.wasmBinaries,
+               jsDecoderModule: OO
+             }), DO = new OO.KTX2Decoder, postMessage({
+               action: "init"
+             });
+             break
+           }
+           case "setDefaultDecoderOptions":
+             OO.KTX2Decoder.DefaultDecoderOptions = MO.data.options;
+             break;
+ ... (168 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L14-L45` → after: `L305-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L305-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/382.js#L305-L421) · [Before (L14-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/382.js#L14-L45)

```diff
-     function mI(II, JI, iI) {
-       for (; iI.length !== JI;) {
-         const JI = rI(II.lines[II.index++]);
-         iI.push(...JI)
-       }
-     }
- 
-     function EI(II, JI, iI) {
-       let rI = 0,
-         mI = 0,
-         EI = 0,
-         gI = 0,
-         wI = 0,
-         MI = 0;
-       for (let pI = 0; pI < II.numberOfHorizontalAngles - 1; pI++)
-         if (iI < II.horizontalAngles[pI + 1] || pI === II.numberOfHorizontalAngles - 2) {
- ... (16 more removed lines; see GitHub link above)
+     function EO(OO) {
+       switch (OO) {
+         case 35916:
+           return 33776;
+         case 35918:
+           return 33778;
+         case 35919:
+           return 33779;
+         case 37493:
+           return 37492;
+         case 37497:
+           return 37496;
+         case 37495:
+           return 37494;
+         case 37840:
+           return 37808;
+ ... (101 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L50-L99` → after: `L426-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L426-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/382.js#L426-L450) · [Before (L50-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/382.js#L50-L99)

```diff
-       loadCubeData() {
-         throw ".ies not supported in Cube."
-       }
-       loadData(II, JI, iI) {
-         const pI = function(II) {
-           const JI = {
-               lines: new TextDecoder("utf-8").decode(II).split("\n"),
-               index: 0
-             },
-             iI = {
-               version: JI.lines[0],
-               candelaValues: [],
-               horizontalAngles: [],
-               verticalAngles: [],
-               numberOfHorizontalAngles: 0,
-               numberOfVerticalAngles: 0
- ... (34 more removed lines; see GitHub link above)
+       loadCubeData(OO, DO, MO, TO) {
+         if (Array.isArray(OO)) return;
+         DO._invertVScale = !DO.invertY;
+         const HO = DO.Dp(),
+           IO = new SO(OO, 6),
+           uO = EO(IO.glInternalFormat);
+         null !== uO ? (DO.format = uO, DO._useSRGBBuffer = HO._getUseSRGBBuffer(!0, !DO.generateMipMaps), DO._gammaSpace = !0) : DO.format = IO.glInternalFormat;
+         const kO = IO.numberOfMipmapLevels > 1 && DO.generateMipMaps;
+         HO._unpackFlipY(!0), IO.uploadLevels(DO, DO.generateMipMaps), DO.width = IO.pixelWidth, DO.height = IO.pixelHeight, HO._setCubeMapTextureParams(DO, kO, IO.numberOfMipmapLevels - 1), DO.isReady = !0, DO.onLoadedObservable.notifyObservers(DO), DO.onLoadedObservable.clear(), … [truncated]
+       }
+       loadData(OO, DO, MO, HO) {
+         if (SO.IsValid(OO)) {
+           DO._invertVScale = !DO.invertY;
+           const TO = new SO(OO, 1),
+             HO = EO(TO.glInternalFormat);
+           null !== HO ? (DO.format = HO, DO._useSRGBBuffer = DO.Dp()._getUseSRGBBuffer(!0, !DO.generateMipMaps), DO._gammaSpace = !0) : DO.format = TO.glInternalFormat, MO(TO.pixelWidth, TO.pixelHeight, DO.generateMipMaps, !0, (() => {
+ ... (9 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/383.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/383.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08)

#### 1. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/383.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/383.js#L4)

```diff
-   56729: (II, JI, iI) => {
+   56116: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/383.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/383.js#L6)

```diff
-       _BasisTextureLoader: () => HI
+       _TGATextureLoader: () => uO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L8-L11` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/383.js#L8) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/383.js#L8-L11)

```diff
-     var pI, rI = iI(43740),
-       mI = iI(43461),
-       EI = iI(46174),
-       gI = iI(43435);
+     var TO = MO(43048);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L13-L23` → after: `L10-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L10-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/383.js#L10-L25) · [Before (L13-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/383.js#L13-L23)

```diff
-     function wI() {
-       const II = 0,
-         JI = 1,
-         iI = 2,
-         pI = 3,
-         rI = 6,
-         mI = 8,
-         EI = 9,
-         gI = 10,
-         wI = 14;
-       let MI = null;
+     function SO(OO) {
+       let DO = 0;
+       return {
+         id_length: OO[DO++],
+         colormap_type: OO[DO++],
+         image_type: OO[DO++],
+         colormap_index: OO[DO++] | OO[DO++] << 8,
+         colormap_length: OO[DO++] | OO[DO++] << 8,
+         colormap_size: OO[DO++],
+         origin: [OO[DO++] | OO[DO++] << 8, OO[DO++] | OO[DO++] << 8],
+         width: OO[DO++] | OO[DO++] << 8,
+         height: OO[DO++] | OO[DO++] << 8,
+         pixel_size: OO[DO++],
+         flags: OO[17]
+       }
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L25-L47` → after: `L27-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L27-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/383.js#L27-L154) · [Before (L25-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/383.js#L25-L47)

```diff
-       function uI(II, JI, iI, pI, rI) {
-         const mI = II.getImageTranscodedSizeInBytes(JI, iI, pI);
-         let EI = new Uint8Array(mI);
-         if (!II.transcodeImage(EI, JI, iI, pI, 1, 0)) return null;
-         if (rI) {
-           EI = function(II, JI, iI, pI) {
-             const rI = new Uint16Array(4),
-               mI = new Uint16Array(iI * pI),
-               EI = iI / 4,
-               gI = pI / 4;
-             for (let wI = 0; wI < gI; wI++)
-               for (let pI = 0; pI < EI; pI++) {
-                 const gI = JI + 8 * (wI * EI + pI);
-                 rI[0] = II[gI] | II[gI + 1] << 8, rI[1] = II[gI + 2] | II[gI + 3] << 8, rI[2] = (2 * (31 & rI[0]) + 1 * (31 & rI[1])) / 3 | (2 * (2016 & rI[0]) + 1 * (2016 & rI[1])) / 3 & 2016 | (2 * (63488 & rI[0]) + 1 * (63488 & rI[1])) / 3 & 63488, rI[3] = (2 * (31 & rI[1]) +  … [truncated]
-                 for (let JI = 0; JI < 4; JI++) {
-                   const EI = II[gI + 4 + JI];
- ... (7 more removed lines; see GitHub link above)
+     function HO(OO, DO) {
+       if (DO.length < 19) return void TO.e.Error("Unable to load TGA file - Not enough data to contain header");
+       let MO = 18;
+       const HO = SO(DO);
+       if (HO.id_length + MO > DO.length) return void TO.e.Error("Unable to load TGA file - Not enough data");
+       MO += HO.id_length;
+       let uO, kO = !1,
+         aO = !1,
+         QO = !1;
+       switch (HO.image_type) {
+         case 9:
+           kO = !0;
+         case 1:
+           aO = !0;
+           break;
+         case 10:
+ ... (112 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L243-L261` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/383.js#L162-L163) · [Before (L243-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/383.js#L243-L261)

```diff
-       loadCubeData(II, JI, iI, pI, mI) {
-         if (Array.isArray(II)) return;
-         const EI = JI.DH().getCaps(),
-           gI = {
-             supportedCompressionFormats: {
-               etc1: !!EI.etc1,
-               s3tc: !!EI.s3tc,
-               pvrtc: !!EI.pvrtc,
-               etc2: !!EI.etc2,
-               astc: !!EI.astc,
-               bc7: !!EI.bptc
-             }
-           };
-         PI(II, gI).then((II => {
-           const iI = II.fileInfo.images[0].levels.length > 1 && JI.generateMipMaps;
-           LI(JI, II), JI.DH()._setCubeMapTextureParams(JI, iI), JI.isReady = !0, JI.onLoadedObservable.notifyObservers(JI), JI.onLoadedObservable.clear(), pI && pI()
- ... (3 more removed lines; see GitHub link above)
+       loadCubeData() {
+         throw ".env not supported in Cube."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L264-L282` → after: `L166-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L166-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/383.js#L166-L169) · [Before (L264-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/383.js#L264-L282)

```diff
-         const pI = JI.DH().getCaps(),
-           mI = {
-             supportedCompressionFormats: {
-               etc1: !!pI.etc1,
-               s3tc: !!pI.s3tc,
-               pvrtc: !!pI.pvrtc,
-               etc2: !!pI.etc2,
-               astc: !!pI.astc,
-               bc7: !!pI.bptc
-             }
-           };
-         PI(II, mI).then((II => {
-           const pI = II.fileInfo.images[0].levels[0],
-             rI = II.fileInfo.images[0].levels.length > 1 && JI.generateMipMaps;
-           iI(pI.width, pI.height, rI, -1 !== II.format, (() => {
-             LI(JI, II)
- ... (3 more removed lines; see GitHub link above)
+         const TO = new Uint8Array(OO.buffer, OO.byteOffset, OO.byteLength),
+           IO = SO(TO);
+         MO(IO.width, IO.height, DO.generateMipMaps, !1, (() => {
+           HO(DO, TO)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/384.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/384.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/384.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/384.js#L4)

```diff
-   56750: (II, JI, iI) => {
+   56124: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/384.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/384.js#L6)

```diff
-       _HDRTextureLoader: () => uI
+       ReadExrDataAsync: () => LD,
+       _ExrTextureLoader: () => QD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L8-L35` → after: `L9-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L9-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/384.js#L9-L418) · [Before (L8-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/384.js#L8-L35)

```diff
-     var pI = iI(43596);
-     class rI {
-       static ConvertPanoramaToCubemap(II, JI, iI, pI) {
-         let rI, mI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           EI = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-         if (!II) throw "ConvertPanoramaToCubemap: input cannot be null";
-         if (II.length != JI * iI * 3) {
-           if (II.length != JI * iI * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
-           rI = 4
-         } else rI = 3;
-         return {
-           front: this.CreateCubemapTexture(pI, this.FACE_FRONT, II, JI, iI, mI, EI, rI),
-           back: this.CreateCubemapTexture(pI, this.FACE_BACK, II, JI, iI, mI, EI, rI),
-           left: this.CreateCubemapTexture(pI, this.FACE_LEFT, II, JI, iI, mI, EI, rI),
-           right: this.CreateCubemapTexture(pI, this.FACE_RIGHT, II, JI, iI, mI, EI, rI),
-           up: this.CreateCubemapTexture(pI, this.FACE_UP, II, JI, iI, mI, EI, rI),
- ... (12 more removed lines; see GitHub link above)
+     var TO = MO(43048),
+       SO = MO(43201),
+       HO = MO(43295);
+     const IO = 4,
+       uO = 4,
+       kO = 1,
+       aO = 2,
+       QO = 8,
+       LO = 65536,
+       gO = LO >> 3,
+       zO = 14,
+       EO = 65537,
+       PO = 1 << zO,
+       xO = PO - 1,
+       XO = 59,
+       pO = 63,
+ ... (394 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L37-L50` → after: `L420-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L420-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/384.js#L420-L511) · [Before (L37-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/384.js#L37-L50)

```diff
-           eI = JI[1].subtract(JI[0]).scale(xI / II),
-           PI = JI[3].subtract(JI[2]).scale(xI / II),
-           DI = 1 / II;
-         let LI = 0;
-         for (let XI = 0; XI < II; XI++)
-           for (let mI = 0; mI < uI; mI++) {
-             let mI = JI[0],
-               wI = JI[2];
-             for (let JI = 0; JI < II; JI++)
-               for (let xI = 0; xI < uI; xI++) {
-                 const uI = wI.subtract(mI).scale(LI).add(mI);
-                 uI.normalize();
-                 const xI = this.CalcProjectionSpherical(uI, iI, pI, rI, gI, EI);
-                 MI[XI * II * 3 + 3 * JI + 0] += xI.r * kI, MI[XI * II * 3 + 3 * JI + 1] += xI.g * kI, MI[XI * II * 3 + 3 * JI + 2] += xI.b * kI, mI = mI.add(eI), wI = wI.add(PI)
+           gO = HO * aO,
+           zO = TO * LO,
+           EO = TO * aO;
+         let PO, xO, XO, pO;
+         for (; QO <= IO; QO += gO) {
+           let SO = QO;
+           const HO = QO + TO * (MO - aO);
+           for (; SO <= HO; SO += EO) {
+             const MO = SO + zO,
+               TO = SO + kO,
+               HO = TO + zO;
+             if (uO) {
+               let IO = bO(OO[SO + DO], OO[TO + DO]);
+               PO = IO.a, XO = IO.b, IO = bO(OO[MO + DO], OO[HO + DO]), xO = IO.a, pO = IO.b, IO = bO(PO, xO), OO[SO + DO] = IO.a, OO[MO + DO] = IO.b, IO = bO(XO, pO), OO[TO + DO] = IO.a, OO[HO + DO] = IO.b
+             } else {
+               let IO = GO(OO[SO + DO], OO[TO + DO]);
+ ... (76 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L52-L152` → after: `L513-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L513-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/384.js#L513-L720) · [Before (L52-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/384.js#L52-L152)

```diff
-             LI += DI * xI
-           }
-         return MI
-       }
-       static CalcProjectionSpherical(II, JI, iI, pI, rI, mI) {
-         let EI = Math.atan2(II.z, II.x);
-         const gI = Math.acos(II.y);
-         for (; EI < -Math.PI;) EI += 2 * Math.PI;
-         for (; EI > Math.PI;) EI -= 2 * Math.PI;
-         let wI = EI / Math.PI;
-         const MI = gI / Math.PI;
-         wI = .5 * wI + .5;
-         let uI = Math.round(wI * iI);
-         uI < 0 ? uI = 0 : uI >= iI && (uI = iI - 1);
-         let xI = Math.round(MI * pI);
-         xI < 0 ? xI = 0 : xI >= pI && (xI = pI - 1);
- ... (85 more removed lines; see GitHub link above)
+               break;
+             case 2:
+               uO[0] = HO, uO[1] = uO[0] + OO.width, uO[2] = uO[1] + OO.width, HO = uO[2] + OO.width;
+               for (let TO = 0; TO < OO.width; ++TO) {
+                 DO += MO[uO[0]++] << 24 | MO[uO[1]++] << 16 | MO[uO[2]++] << 8, SO[IO] = DO, IO++
+               }
+           }
+         }
+       return new DataView(SO.buffer)
+     }
+ 
+     function SD(OO) {
+       const DO = OO.viewer,
+         MO = {
+           value: OO.offset.value
+         },
+ ... (192 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L157-L158` → after: `L725-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/384.js#L725-L726) · [Before (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/384.js#L157-L158)

```diff
-       loadCubeData() {
-         throw ".hdr not supported in Cube."
+       loadCubeData(OO, DO, MO, TO, SO) {
+         throw ".exr not supported in Cube."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L161-L169` → after: `L729-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L729-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/384.js#L729-L743) · [Before (L161-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/384.js#L161-L169)

```diff
-         const pI = new Uint8Array(II.buffer, II.byteOffset, II.byteLength),
-           rI = gI(pI),
-           mI = wI(pI, rI),
-           EI = rI.width * rI.height,
-           MI = new Float32Array(4 * EI);
-         for (let gI = 0; gI < EI; gI += 1) MI[4 * gI] = mI[3 * gI], MI[4 * gI + 1] = mI[3 * gI + 1], MI[4 * gI + 2] = mI[3 * gI + 2], MI[4 * gI + 3] = 1;
-         iI(rI.width, rI.height, JI.generateMipMaps, !1, (() => {
-           const II = JI.DH();
-           JI.type = 1, JI.format = 5, JI._gammaSpace = !1, II._uploadDataToTextureDirectly(JI, MI)
+         const SO = new DataView(OO.buffer),
+           HO = {
+             value: 0
+           },
+           IO = dO(SO, HO);
+         kD(IO, SO, HO, uD.DefaultOutputType).then((OO => {
+           aD(OO, IO, SO, HO);
+           const TO = IO.dataWindow.xMax - IO.dataWindow.xMin + 1,
+             uO = IO.dataWindow.yMax - IO.dataWindow.yMin + 1;
+           MO(TO, uO, DO.generateMipMaps, !1, (() => {
+             const MO = DO.Dp();
+             DO.format = IO.format, DO.type = OO.textureType, DO.invertY = !1, DO._gammaSpace = !IO.linearSpace, OO.byteArray && MO._uploadDataToTextureDirectly(DO, OO.byteArray, 0, 0, void 0, !0)
+           }))
+         })).catch((OO => {
+           TO.e.Error("Failed to load EXR texture: ", OO)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/385.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/385.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703)

#### 1. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/385.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/385.js#L4-L6)

```diff
-   56757: (II, JI, iI) => {
-     iI.r(JI), iI.d(JI, {
-       _KTXTextureLoader: () => DI
+   56215: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => IO
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L8-L47` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/385.js#L8-L14) · [Before (L8-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/385.js#L8-L47)

```diff
-     var pI = iI(43461);
-     class rI {
-       constructor(II, JI) {
-         if (this.data = II, this.isInvalid = !1, !rI.IsValid(II)) return this.isInvalid = !0, void pI.e.Error("texture missing KTX identifier");
-         const iI = Uint32Array.BYTES_PER_ELEMENT,
-           mI = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * iI),
-           EI = 67305985 === mI.getUint32(0, !0);
-         return this.glType = mI.getUint32(1 * iI, EI), this.glTypeSize = mI.getUint32(2 * iI, EI), this.glFormat = mI.getUint32(3 * iI, EI), this.glInternalFormat = mI.getUint32(4 * iI, EI), this.glBaseInternalFormat = mI.getUint32(5 * iI, EI), this.pixelWidth = mI.getUint32(6 *  … [truncated]
-       }
-       uploadLevels(II, JI) {
-         switch (this.loadType) {
-           case rI.COMPRESSED_2D:
-             this._upload2DCompressedLevels(II, JI);
-           case rI.TEX_2D:
-           case rI.COMPRESSED_3D:
-           case rI.TEX_3D:
- ... (24 more removed lines; see GitHub link above)
+     var TO = MO(43051);
+     const SO = "bakedVertexAnimation",
+       HO = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
+     const IO = {
+       name: SO,
+       shader: HO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L49-L78` → after: `L16-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/385.js#L16-L27) · [Before (L49-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/385.js#L49-L78)

```diff
-     rI.HEADER_LEN = 64, rI.COMPRESSED_2D = 0, rI.COMPRESSED_3D = 1, rI.TEX_2D = 2, rI.TEX_3D = 3;
-     class mI {
-       constructor(II) {
-         this._pendingActions = new Array, this._workerInfos = II.map((II => ({
-           workerPromise: Promise.resolve(II),
-           idle: !0
-         })))
-       }
-       dispose() {
-         for (const II of this._workerInfos) II.workerPromise.then((II => {
-           II.terminate()
-         }));
-         this._workerInfos.length = 0, this._pendingActions.length = 0
-       }
-       push(II) {
-         this._executeOnIdleWorker(II) || this._pendingActions.push(II)
- ... (14 more removed lines; see GitHub link above)
+   },
+   56166: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => IO
+     });
+     var TO = MO(43051);
+     const SO = "bakedVertexAnimationDeclaration",
+       HO = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
+     const IO = {
+       name: SO,
+       shader: HO
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L80-L106` → after: `L29-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L29-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/385.js#L29-L40) · [Before (L80-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/385.js#L80-L106)

```diff
-     class EI extends mI {
-       constructor(II, JI) {
-         let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : EI.DefaultOptions;
-         super([]), this._maxWorkers = II, this._createWorkerAsync = JI, this._options = iI
-       }
-       push(II) {
-         if (!this._executeOnIdleWorker(II))
-           if (this._workerInfos.length < this._maxWorkers) {
-             const JI = {
-               workerPromise: this._createWorkerAsync(),
-               idle: !1
-             };
-             this._workerInfos.push(JI), this._execute(JI, II)
-           } else this._pendingActions.push(II)
-       }
-       _execute(II, JI) {
- ... (11 more removed lines; see GitHub link above)
+   },
+   56157: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => IO
+     });
+     var TO = MO(43051);
+     const SO = "bonesDeclaration",
+       HO = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
+     const IO = {
+       name: SO,
+       shader: HO
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L108-L115` → after: `L42-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L42-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/385.js#L42-L53) · [Before (L108-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/385.js#L108-L115)

```diff
-     EI.DefaultOptions = {
-       idleTimeElapsedBeforeRelease: 1e3
-     };
-     var gI, wI, MI, uI = iI(43740);
- 
-     function xI(II, JI) {
-       const iI = JI?.jsDecoderModule || KTX2DECODER;
-       II && (II.wasmBaseUrl && (iI.Transcoder.WasmBaseUrl = II.wasmBaseUrl), II.wasmUASTCToASTC && (iI.LiteTranscoder_UASTC_ASTC.WasmModuleURL = II.wasmUASTCToASTC), II.wasmUASTCToBC7 && (iI.LiteTranscoder_UASTC_BC7.WasmModuleURL = II.wasmUASTCToBC7), II.wasmUASTCToRGBA_UNORM &&  … [truncated]
+   },
+   56206: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => IO
+     });
+     var TO = MO(43051);
+     const SO = "bonesVertex",
+       HO = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
+     const IO = {
+       name: SO,
+       shader: HO
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L117-L302` → after: `L55-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L55-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/385.js#L55-L66) · [Before (L117-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/385.js#L117-L302)

```diff
- 
-     function kI(II) {
-       let JI;
-       "undefined" === typeof II && "undefined" !== typeof KTX2DECODER && (II = KTX2DECODER), onmessage = iI => {
-         if (iI.data) switch (iI.data.action) {
-           case "init": {
-             const pI = iI.data.urls;
-             pI && (pI.jsDecoderModule && "undefined" === typeof II && (importScripts(pI.jsDecoderModule), II = KTX2DECODER), xI(pI)), iI.data.wasmBinaries && xI(void 0, {
-               ...iI.data.wasmBinaries,
-               jsDecoderModule: II
-             }), JI = new II.KTX2Decoder, postMessage({
-               action: "init"
-             });
-             break
-           }
-           case "setDefaultDecoderOptions":
- ... (170 more removed lines; see GitHub link above)
+   },
+   56223: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => IO
+     });
+     var TO = MO(43051);
+     const SO = "clipPlaneVertex",
+       HO = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
+     const IO = {
+       name: SO,
+       shader: HO
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L304-L350` → after: `L68-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L68-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/385.js#L68-L171) · [Before (L304-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/385.js#L304-L350)

```diff
- 
-     function PI(II) {
-       switch (II) {
-         case 35916:
-           return 33776;
-         case 35918:
-           return 33778;
-         case 35919:
-           return 33779;
-         case 37493:
-           return 37492;
-         case 37497:
-           return 37496;
-         case 37495:
-           return 37494;
-         case 37840:
- ... (31 more removed lines; see GitHub link above)
+   },
+   56184: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => IO
+     });
+     var TO = MO(43051);
+     const SO = "clipPlaneVertexDeclaration",
+       HO = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
+     const IO = {
+       name: SO,
+       shader: HO
+     }
+   },
+   56146: (OO, DO, MO) => {
+     MO.d(DO, {
+ ... (88 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L352-L420` → after: `L173-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L173-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/385.js#L173-L385) · [Before (L352-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/385.js#L352-L420)

```diff
-     eI.URLConfig = {
-       jsDecoderModule: "https://cdn.babylonjs.com/babylon.ktx2Decoder.js",
-       wasmUASTCToASTC: null,
-       wasmUASTCToBC7: null,
-       wasmUASTCToRGBA_UNORM: null,
-       wasmUASTCToRGBA_SRGB: null,
-       wasmUASTCToR8_UNORM: null,
-       wasmUASTCToRG8_UNORM: null,
-       jsMSCTranscoder: null,
-       wasmMSCTranscoder: null,
-       wasmZSTDDecoder: null
-     }, eI.DefaultNumWorkers = eI.GetDefaultNumWorkers(), eI.DefaultDecoderOptions = new class {
-       constructor() {
-         this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
-       }
-       get isDirty() {
- ... (53 more removed lines; see GitHub link above)
+   },
+   56245: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => IO
+     });
+     var TO = MO(43051);
+     const SO = "logDepthVertex",
+       HO = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
+     const IO = {
+       name: SO,
+       shader: HO
+     }
+   },
+   56177: (OO, DO, MO) => {
+     MO.d(DO, {
+ ... (197 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L422-L451` → after: `L387-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L387-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/385.js#L387-L395) · [Before (L422-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/385.js#L422-L451)

```diff
-     class DI {
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData(II, JI, iI, pI) {
-         if (Array.isArray(II)) return;
-         JI._invertVScale = !JI.invertY;
-         const mI = JI.DH(),
-           EI = new rI(II, 6),
-           gI = PI(EI.glInternalFormat);
-         null !== gI ? (JI.format = gI, JI._useSRGBBuffer = mI._getUseSRGBBuffer(!0, !JI.generateMipMaps), JI._gammaSpace = !0) : JI.format = EI.glInternalFormat;
-         const wI = EI.numberOfMipmapLevels > 1 && JI.generateMipMaps;
-         mI._unpackFlipY(!0), EI.uploadLevels(JI, JI.generateMipMaps), JI.width = EI.pixelWidth, JI.height = EI.pixelHeight, mI._setCubeMapTextureParams(JI, wI, EI.numberOfMipmapLevels - 1), JI.isReady = !0, JI.onLoadedObservable.notifyObservers(JI), JI.onLoadedObservable.clear(), … [truncated]
-       }
-       loadData(II, JI, iI, mI) {
-         if (rI.IsValid(II)) {
- ... (14 more removed lines; see GitHub link above)
+     var UD = MO(56245);
+     const sD = "defaultVertexShader",
+       AD = "#define CUSTOM_VERTEX_EXTENSION\n#include<__decl__defaultVertex>\n#define CUSTOM_VERTEX_BEGIN\nattribute vec3 position;\n#ifdef NORMAL\nattribute vec3 normal;\n#endif\n#ifdef TANGENT\nattribute vec4 tangent;\n#endif\n#ifdef UV1\nattribute vec2 uv;\n#endif\n#include<uv … [truncated]
+     TO.e.ShadersStore[sD] || (TO.e.ShadersStore[sD] = AD);
+     const RD = [IO, aO, QO.d, LO.d, gO.b, PO, xO.d, XO.e, pO.e, wO.b, KO, UO.e, RO, yO, iO.e, YO.c, NO, qO, cO, mO, FO.b, vO, GO, nO.c, OD.b, DD.b, SD, uD, QD, zD, ED.c, PD.d, pD, wD.d, KD, UD.d];
+     for (const eD of RD) TO.e.IncludesShadersStore[eD.name] || (TO.e.IncludesShadersStore[eD.name] = eD.shader);
+     const jD = {
+       name: sD,
+       shader: AD
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/386.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/386.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/386.js` (Changed code · before: `L4-L6` → after: `L4-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9e) · [After (L4-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/386.js#L4-L33) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/386.js#L4-L6)

```diff
-   56764: (II, JI, iI) => {
-     iI.r(JI), iI.d(JI, {
-       _TGATextureLoader: () => gI
+   56146: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => IO
+     });
+     var TO = MO(43051);
+     MO(56130), MO(56137);
+     const SO = "defaultUboDeclaration",
+       HO = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
+     const IO = {
+       name: SO,
+       shader: HO
+     }
+   },
+   56177: (OO, DO, MO) => {
+     MO.d(DO, {
+ ... (14 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/386.js` (Changed code · before: `L8-L24` → after: `L35-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9eR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9e) · [After (L35-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/386.js#L35-L41) · [Before (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/386.js#L8-L24)

```diff
-     var pI = iI(43461);
- 
-     function rI(II) {
-       let JI = 0;
-       return {
-         id_length: II[JI++],
-         colormap_type: II[JI++],
-         image_type: II[JI++],
-         colormap_index: II[JI++] | II[JI++] << 8,
-         colormap_length: II[JI++] | II[JI++] << 8,
-         colormap_size: II[JI++],
-         origin: [II[JI++] | II[JI++] << 8, II[JI++] | II[JI++] << 8],
-         width: II[JI++] | II[JI++] << 8,
-         height: II[JI++] | II[JI++] << 8,
-         pixel_size: II[JI++],
-         flags: II[17]
- ... (1 more removed lines; see GitHub link above)
+     var TO = MO(43051);
+     const SO = "meshUboDeclaration",
+       HO = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
+     const IO = {
+       name: SO,
+       shader: HO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/386.js` (Changed code · before: `L26-L85` → after: `L43-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9eR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9e) · [After (L43-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/386.js#L43-L54) · [Before (L26-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/386.js#L26-L85)

```diff
- 
-     function mI(II, JI) {
-       if (JI.length < 19) return void pI.e.Error("Unable to load TGA file - Not enough data to contain header");
-       let iI = 18;
-       const mI = rI(JI);
-       if (mI.id_length + iI > JI.length) return void pI.e.Error("Unable to load TGA file - Not enough data");
-       iI += mI.id_length;
-       let gI, wI = !1,
-         MI = !1,
-         uI = !1;
-       switch (mI.image_type) {
-         case 9:
-           wI = !0;
-         case 1:
-           MI = !0;
-           break;
- ... (44 more removed lines; see GitHub link above)
+   },
+   56130: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => IO
+     });
+     var TO = MO(43051);
+     const SO = "sceneUboDeclaration",
+       HO = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
+     const IO = {
+       name: SO,
+       shader: HO
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/386.js` (Changed code · before: `L88-L156` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9eR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9e) · [After (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/386.js#L73-L74) · [Before (L88-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/386.js#L88-L156)

```diff
-       GetTGAHeader: rI,
-       UploadContent: mI,
-       _getImageData8bits: function(II, JI, iI, pI, rI, mI, EI, gI, wI) {
-         const MI = iI,
-           uI = JI,
-           xI = II.width,
-           kI = II.height;
-         let eI, PI, DI, LI = 0;
-         const XI = new Uint8Array(xI * kI * 4);
-         for (DI = pI; DI !== mI; DI += rI)
-           for (PI = EI; PI !== wI; PI += gI, LI++) eI = MI[LI], XI[4 * (PI + xI * DI) + 3] = 255, XI[4 * (PI + xI * DI) + 2] = uI[3 * eI + 0], XI[4 * (PI + xI * DI) + 1] = uI[3 * eI + 1], XI[4 * (PI + xI * DI) + 0] = uI[3 * eI + 2];
-         return XI
-       },
-       _getImageData16bits: function(II, JI, iI, pI, rI, mI, EI, gI, wI) {
-         const MI = iI,
-           uI = II.width,
- ... (53 more removed lines; see GitHub link above)
+       name: uO,
+       shader: kO
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/386.js` (Changed code · before: `L158-L171` → after: `L76-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9eR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9e) · [After (L76-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/386.js#L76-L231) · [Before (L158-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/386.js#L158-L171)

```diff
-     class gI {
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData() {
-         throw ".env not supported in Cube."
-       }
-       loadData(II, JI, iI) {
-         const pI = new Uint8Array(II.buffer, II.byteOffset, II.byteLength),
-           EI = rI(pI);
-         iI(EI.width, EI.height, JI.generateMipMaps, !1, (() => {
-           mI(JI, pI)
-         }))
-       }
+     var QO = MO(56130),
+       LO = MO(56137),
+       gO = MO(56146),
+       zO = MO(56255),
+       EO = MO(56258);
+     const PO = "oitDeclaration",
+       xO = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\n#extension GL_EXT_draw_buffers : require\nlayout(location=0) out vec2 depth; \nlayout(location=1) out vec4 frontColor;layout(location=2) out vec4 backColor;\n#define MAX_DEPTH 99999.0\nhighp vec4 gl_FragColor;uniform sampler2D oi … [truncated]
+     TO.e.IncludesShadersStore[PO] || (TO.e.IncludesShadersStore[PO] = xO);
+     const XO = {
+       name: PO,
+       shader: xO
+     };
+     var pO = MO(56177),
+       wO = MO(56154);
+     const CO = "lightFragmentDeclaration",
+       ZO = "#ifdef LIGHT{X}\nuniform vec4 vLightData{X};uniform vec4 vLightDiffuse{X};\n#ifdef SPECULARTERM\nuniform vec4 vLightSpecular{X};\n#else\nvec4 vLightSpecular{X}=vec4(0.);\n#endif\n#ifdef SHADOW{X}\n#ifdef SHADOWCSM{X}\nuniform mat4 lightMatrix{X}[SHADOWCSMNUM_CASCADES{ … [truncated]
+ ... (140 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/387.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/387.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358)

#### 1. `bundles/preprod.bloxd.io/chunks/js/387.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/387.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/387.js#L4-L7)

```diff
-   56766: (II, JI, iI) => {
-     iI.r(JI), iI.d(JI, {
-       ReadExrDataAsync: () => xJ,
-       _ExrTextureLoader: () => uJ
+   56292: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => IO
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/387.js` (Changed code · before: `L9-L771` → after: `L8-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358) · [After (L8-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/387.js#L8-L145) · [Before (L9-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/387.js#L9-L771)

```diff
-     var pI = iI(43461),
-       rI = iI(43620),
-       mI = iI(43710);
-     const EI = 4,
-       gI = 4,
-       wI = 1,
-       MI = 2,
-       uI = 8,
-       xI = 65536,
-       kI = xI >> 3,
-       eI = 14,
-       PI = 65537,
-       DI = 1 << eI,
-       LI = DI - 1,
-       XI = 59,
-       HI = 63,
- ... (747 more removed lines; see GitHub link above)
+     var TO = MO(43051);
+     const SO = "clipPlaneFragment",
+       HO = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
+     const IO = {
+       name: SO,
+       shader: HO
+     }
+   },
+   56277: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => IO
+     });
+     var TO = MO(43051);
+     const SO = "clipPlaneFragmentDeclaration",
+       HO = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+ ... (122 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/388.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/388.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L4-L43` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/388.js#L4) · [Before (L4-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/388.js#L4-L43)

```diff
-   56856: (II, JI, iI) => {
-     iI.d(JI, {
-       b: () => EI
-     });
-     var pI = iI(43466);
-     const rI = "bakedVertexAnimation",
-       mI = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
-     const EI = {
-       name: rI,
-       shader: mI
-     }
-   },
-   56809: (II, JI, iI) => {
-     iI.d(JI, {
-       c: () => EI
- ... (24 more removed lines; see GitHub link above)
+   56292: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L47-L50` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/388.js#L8-L11) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/388.js#L47-L50)

```diff
-     var pI = iI(43466);
-     const rI = "bonesVertex",
-       mI = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+     var TO = MO(43051);
+     const SO = "clipPlaneFragment",
+       HO = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L56-L69` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/388.js#L17) · [Before (L56-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/388.js#L56-L69)

```diff
-   56865: (II, JI, iI) => {
-     iI.d(JI, {
-       b: () => EI
-     });
-     var pI = iI(43466);
-     const rI = "clipPlaneVertex",
-       mI = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
-     const EI = {
-       name: rI,
-       shader: mI
-     }
-   },
-   56822: (II, JI, iI) => {
+   56277: (OO, DO, MO) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L73-L76` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/388.js#L21-L24) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/388.js#L73-L76)

```diff
-     var pI = iI(43466);
-     const rI = "clipPlaneVertexDeclaration",
-       mI = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+     var TO = MO(43051);
+     const SO = "clipPlaneFragmentDeclaration",
+       HO = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L82-L96` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/388.js#L30) · [Before (L82-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/388.js#L82-L96)

```diff
-   56794: (II, JI, iI) => {
-     iI.d(JI, {
-       b: () => EI
-     });
-     var pI = iI(43466);
-     iI(56779), iI(56786);
-     const rI = "defaultUboDeclaration",
-       mI = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
-     const EI = {
-       name: rI,
-       shader: mI
-     }
-   },
-   56874: (II, JI, iI) => {
+   56297: (OO, DO, MO) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L100-L103` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/388.js#L34-L37) · [Before (L100-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/388.js#L100-L103)

```diff
-     var pI = iI(43466);
-     const rI = "fogVertex",
-       mI = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+     var TO = MO(43051);
+     const SO = "fogFragment",
+       HO = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L109` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/388.js#L43) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/388.js#L109)

```diff
-   56831: (II, JI, iI) => {
+   56284: (OO, DO, MO) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L113-L116` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/388.js#L47-L50) · [Before (L113-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/388.js#L113-L116)

```diff
-     var pI = iI(43466);
-     const rI = "fogVertexDeclaration",
-       mI = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+     var TO = MO(43051);
+     const SO = "fogFragmentDeclaration",
+       HO = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L122` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/388.js#L56) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/388.js#L122)

```diff
-   56799: (II, JI, iI) => {
+   56154: (OO, DO, MO) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L124` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/388.js#L58) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/388.js#L124)

```diff
-       b: () => EI
+       d: () => IO
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L126` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/388.js#L60) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/388.js#L126)

```diff
-     var pI = iI(43466);
+     var TO = MO(43051);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L129` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/388.js#L63) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/388.js#L129)

```diff
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L135` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/388.js#L69) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/388.js#L135)

```diff
-   56812: (II, JI, iI) => {
+   56194: (OO, DO, MO) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L139-L165` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/388.js#L73) · [Before (L139-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/388.js#L139-L165)

```diff
-     var pI = iI(43466);
-     const rI = "instancesDeclaration",
-       mI = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
-     const EI = {
-       name: rI,
-       shader: mI
-     }
-   },
-   56845: (II, JI, iI) => {
-     iI.d(JI, {
-       c: () => EI
-     });
-     var pI = iI(43466);
-     const rI = "instancesVertex",
-       mI = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
- ... (11 more removed lines; see GitHub link above)
+     var TO = MO(43051);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L168-L207` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/388.js#L76) · [Before (L168-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/388.js#L168-L207)

```diff
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
-     const EI = {
-       name: rI,
-       shader: mI
-     }
-   },
-   56888: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => EI
-     });
-     var pI = iI(43466);
-     const rI = "logDepthVertex",
-       mI = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
-     const EI = {
-       name: rI,
- ... (24 more removed lines; see GitHub link above)
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L213-L226` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/388.js#L82) · [Before (L213-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/388.js#L213-L226)

```diff
-   56779: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => EI
-     });
-     var pI = iI(43466);
-     const rI = "sceneUboDeclaration",
-       mI = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
-     const EI = {
-       name: rI,
-       shader: mI
-     }
-   },
-   56879: (II, JI, iI) => {
+   56295: (OO, DO, MO) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L230-L233` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/388.js#L86-L89) · [Before (L230-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/388.js#L230-L233)

```diff
-     var pI = iI(43466);
-     const rI = "vertexColorMixing",
-       mI = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvColor=vec4(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvColor*=colorUpdated;\n#else\nvColor.rgb*=colorUpdated.rgb;\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvColor*=instanceColor;\n#endif\n#e … [truncated]
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+     var TO = MO(43051);
+     const SO = "logDepthFragment",
+       HO = "#ifdef LOGARITHMICDEPTH\ngl_FragDepthEXT=log2(vFragmentDepth)*logarithmicDepthConstant*0.5;\n#endif\n";
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L239` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/388.js#L95) · [Before (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/388.js#L239)

```diff
-   56774: (II, JI, iI) => {
+   68951: (OO, DO, MO) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L241-L282` → after: `L97-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L97-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/388.js#L97-L109) · [Before (L241-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/388.js#L241-L282)

```diff
-       defaultVertexShader: () => FJ
-     });
-     var pI = iI(43466);
-     const rI = "decalVertexDeclaration",
-       mI = "#ifdef DECAL\nuniform vec4 vDecalInfos;uniform mat4 decalMatrix;\n#endif\n";
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
-     const EI = {
-         name: rI,
-         shader: mI
-       },
-       gI = "defaultVertexDeclaration",
-       wI = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
-     pI.b.IncludesShadersStore[gI] || (pI.b.IncludesShadersStore[gI] = wI);
-     const MI = {
-       name: gI,
-       shader: wI
- ... (26 more removed lines; see GitHub link above)
+       skyPixelShader: () => XO
+     });
+     var TO = MO(43051),
+       SO = MO(56277),
+       HO = MO(56194),
+       IO = MO(56284),
+       uO = MO(56154),
+       kO = MO(56292),
+       aO = MO(56295),
+       QO = MO(56297);
+     const LO = "imageProcessingCompatibility",
+       gO = "#ifdef IMAGEPROCESSINGPOSTPROCESS\ngl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(2.2));\n#endif\n";
+     TO.e.IncludesShadersStore[LO] || (TO.e.IncludesShadersStore[LO] = gO);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L287-L392` → after: `L114-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L114-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/388.js#L114-L118) · [Before (L287-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/388.js#L287-L392)

```diff
-       FI = "bumpVertexDeclaration",
-       NI = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
-     pI.b.IncludesShadersStore[FI] || (pI.b.IncludesShadersStore[FI] = NI);
-     const AI = {
-       name: FI,
-       shader: NI
-     };
-     var VI = iI(56822),
-       bI = iI(56831);
-     const WI = "lightVxFragmentDeclaration",
-       GI = "#ifdef LIGHT{X}\nuniform vec4 vLightData{X};uniform vec4 vLightDiffuse{X};\n#ifdef SPECULARTERM\nuniform vec4 vLightSpecular{X};\n#else\nvec4 vLightSpecular{X}=vec4(0.);\n#endif\n#ifdef SHADOW{X}\n#ifdef SHADOWCSM{X}\nuniform mat4 lightMatrix{X}[SHADOWCSMNUM_CASCADES{ … [truncated]
-     pI.b.IncludesShadersStore[WI] || (pI.b.IncludesShadersStore[WI] = GI);
-     const jI = {
-         name: WI,
-         shader: GI
-       },
- ... (90 more removed lines; see GitHub link above)
+       EO = "skyPixelShader",
+       PO = "precision highp float;varying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<clipPlaneFragmentDeclaration>\nuniform vec3 cameraPosition;uniform vec3 cameraOffset;uniform vec3 up;uniform float luminance;uniform float turbidity;uniform floa … [truncated]
+     TO.e.ShadersStore[EO] || (TO.e.ShadersStore[EO] = PO);
+     const xO = [SO.d, HO.b, IO.d, uO.d, kO.c, aO.c, QO.e, zO];
+     for (const pO of xO) TO.e.IncludesShadersStore[pO.name] || (TO.e.IncludesShadersStore[pO.name] = pO.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/389.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/389.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L4-L44` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/389.js#L4) · [Before (L4-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/389.js#L4-L44)

```diff
-   56794: (II, JI, iI) => {
-     iI.d(JI, {
-       b: () => EI
-     });
-     var pI = iI(43466);
-     iI(56779), iI(56786);
-     const rI = "defaultUboDeclaration",
-       mI = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
-     const EI = {
-       name: rI,
-       shader: mI
-     }
-   },
-   56814: (II, JI, iI) => {
-     iI.d(JI, {
- ... (25 more removed lines; see GitHub link above)
+   56154: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L48-L51` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/389.js#L8-L11) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/389.js#L48-L51)

```diff
-     var pI = iI(43466);
-     const rI = "sceneUboDeclaration",
-       mI = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+     var TO = MO(43051);
+     const SO = "helperFunctions",
+       HO = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L57` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/389.js#L17) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/389.js#L57)

```diff
-   56897: (II, JI, iI) => {
+   67209: (OO, DO, MO) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L59` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/389.js#L19) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/389.js#L59)

```diff
-       defaultPixelShader: () => GJ
+       rgbdDecodePixelShader: () => kO
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L61-L228` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/389.js#L21-L27) · [Before (L61-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/389.js#L61-L228)

```diff
-     var pI = iI(43466);
-     const rI = "decalFragmentDeclaration",
-       mI = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
-     const EI = {
-         name: rI,
-         shader: mI
-       },
-       gI = "defaultFragmentDeclaration",
-       wI = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
-     pI.b.IncludesShadersStore[gI] || (pI.b.IncludesShadersStore[gI] = wI);
-     const MI = {
-       name: gI,
-       shader: wI
-     };
-     var uI = iI(56779),
- ... (152 more removed lines; see GitHub link above)
+     var TO = MO(43051),
+       SO = MO(56154);
+     const HO = "rgbdDecodePixelShader",
+       IO = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
+     TO.e.ShadersStore[HO] || (TO.e.ShadersStore[HO] = IO);
+     const uO = [SO.d];
+     for (const aO of uO) TO.e.IncludesShadersStore[aO.name] || (TO.e.IncludesShadersStore[aO.name] = aO.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/390.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/390.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/390.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/390.js#L4)

```diff
-   56932: (II, JI, iI) => {
+   56154: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/390.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/390.js#L8-L11)

```diff
-     var pI = iI(43466);
-     const rI = "clipPlaneFragment",
-       mI = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+     var TO = MO(43051);
+     const SO = "helperFunctions",
+       HO = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/390.js#L17-L19) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/390.js#L17-L19)

```diff
-   56915: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => EI
+   67219: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       rgbdEncodePixelShader: () => kO
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L21-L142` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/390.js#L21-L27) · [Before (L21-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/390.js#L21-L142)

```diff
-     var pI = iI(43466);
-     const rI = "clipPlaneFragmentDeclaration",
-       mI = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
-     const EI = {
-       name: rI,
-       shader: mI
-     }
-   },
-   56943: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => EI
-     });
-     var pI = iI(43466);
-     const rI = "fogFragment",
-       mI = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
- ... (106 more removed lines; see GitHub link above)
+     var TO = MO(43051),
+       SO = MO(56154);
+     const HO = "rgbdEncodePixelShader",
+       IO = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
+     TO.e.ShadersStore[HO] || (TO.e.ShadersStore[HO] = IO);
+     const uO = [SO.d];
+     for (const aO of uO) TO.e.IncludesShadersStore[aO.name] || (TO.e.IncludesShadersStore[aO.name] = aO.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/391.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/391.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/391.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/391.js#L4)

```diff
-   56932: (II, JI, iI) => {
+   56215: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/391.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/391.js#L6)

```diff
-       d: () => EI
+       b: () => IO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/391.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/391.js#L8-L11)

```diff
-     var pI = iI(43466);
-     const rI = "clipPlaneFragment",
-       mI = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+     var TO = MO(43051);
+     const SO = "bakedVertexAnimation",
+       HO = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/391.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/391.js#L17)

```diff
-   56915: (II, JI, iI) => {
+   56166: (OO, DO, MO) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/391.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/391.js#L21-L24)

```diff
-     var pI = iI(43466);
-     const rI = "clipPlaneFragmentDeclaration",
-       mI = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+     var TO = MO(43051);
+     const SO = "bakedVertexAnimationDeclaration",
+       HO = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/391.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/391.js#L30)

```diff
-   56943: (II, JI, iI) => {
+   56157: (OO, DO, MO) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L34-L37` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/391.js#L34-L37) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/391.js#L34-L37)

```diff
-     var pI = iI(43466);
-     const rI = "fogFragment",
-       mI = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+     var TO = MO(43051);
+     const SO = "bonesDeclaration",
+       HO = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/391.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/391.js#L43)

```diff
-   56924: (II, JI, iI) => {
+   56206: (OO, DO, MO) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L47-L50` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/391.js#L47-L50) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/391.js#L47-L50)

```diff
-     var pI = iI(43466);
-     const rI = "fogFragmentDeclaration",
-       mI = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+     var TO = MO(43051);
+     const SO = "bonesVertex",
+       HO = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/391.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/391.js#L56)

```diff
-   56799: (II, JI, iI) => {
+   56223: (OO, DO, MO) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/391.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/391.js#L58)

```diff
-       b: () => EI
+       c: () => IO
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L60-L63` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/391.js#L60-L63) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/391.js#L60-L63)

```diff
-     var pI = iI(43466);
-     const rI = "helperFunctions",
-       mI = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+     var TO = MO(43051);
+     const SO = "clipPlaneVertex",
+       HO = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/391.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/391.js#L69)

```diff
-   56838: (II, JI, iI) => {
+   56184: (OO, DO, MO) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/391.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/391.js#L71)

```diff
-       d: () => EI
+       e: () => IO
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L73-L76` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/391.js#L73-L76) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/391.js#L73-L76)

```diff
-     var pI = iI(43466);
-     const rI = "logDepthDeclaration",
-       mI = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+     var TO = MO(43051);
+     const SO = "clipPlaneVertexDeclaration",
+       HO = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/391.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/391.js#L82)

```diff
-   56935: (II, JI, iI) => {
+   56231: (OO, DO, MO) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/391.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/391.js#L84)

```diff
-       e: () => EI
+       d: () => IO
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L86-L89` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/391.js#L86-L89) · [Before (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/391.js#L86-L89)

```diff
-     var pI = iI(43466);
-     const rI = "logDepthFragment",
-       mI = "#ifdef LOGARITHMICDEPTH\ngl_FragDepthEXT=log2(vFragmentDepth)*logarithmicDepthConstant*0.5;\n#endif\n";
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+     var TO = MO(43051);
+     const SO = "fogVertex",
+       HO = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L95` → after: `L95-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L95-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/391.js#L95-L147) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/391.js#L95)

```diff
-   69258: (II, JI, iI) => {
+   56190: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => IO
+     });
+     var TO = MO(43051);
+     const SO = "fogVertexDeclaration",
+       HO = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
+     const IO = {
+       name: SO,
+       shader: HO
+     }
+   },
+   56171: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => IO
+ ... (37 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L97` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/391.js#L149) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/391.js#L97)

```diff
-       skyPixelShader: () => XI
+       colorVertexShader: () => pO
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L99-L118` → after: `L151-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L151-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/391.js#L151-L167) · [Before (L99-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/391.js#L99-L118)

```diff
-     var pI = iI(43466),
-       rI = iI(56915),
-       mI = iI(56838),
-       EI = iI(56924),
-       gI = iI(56799),
-       wI = iI(56932),
-       MI = iI(56935),
-       uI = iI(56943);
-     const xI = "imageProcessingCompatibility",
-       kI = "#ifdef IMAGEPROCESSINGPOSTPROCESS\ngl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(2.2));\n#endif\n";
-     pI.b.IncludesShadersStore[xI] || (pI.b.IncludesShadersStore[xI] = kI);
-     const eI = {
-         name: xI,
-         shader: kI
-       },
-       PI = "skyPixelShader",
- ... (4 more removed lines; see GitHub link above)
+     var TO = MO(43051),
+       SO = MO(56157),
+       HO = MO(56166),
+       IO = MO(56184),
+       uO = MO(56190),
+       kO = MO(56171),
+       aO = MO(56203),
+       QO = MO(56206),
+       LO = MO(56215),
+       gO = MO(56223),
+       zO = MO(56231),
+       EO = MO(56237);
+     const PO = "colorVertexShader",
+       xO = "attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\n#include<bonesDeclaration>\n#include<bakedVertexAnimationDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#ifdef FOG\nuniform mat4 view;\n#endif\n#include<i … [truncated]
+     TO.e.ShadersStore[PO] || (TO.e.ShadersStore[PO] = xO);
+     const XO = [SO.e, HO.e, IO.e, uO.c, kO.b, aO.c, QO.b, LO.b, gO.c, zO.d, EO.d];
+ ... (1 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/392.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/392.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610)

#### 1. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/392.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/392.js#L4)

```diff
-   56799: (II, JI, iI) => {
+   56223: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/392.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/392.js#L6)

```diff
-       b: () => EI
+       c: () => IO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/392.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/392.js#L8-L11)

```diff
-     var pI = iI(43466);
-     const rI = "helperFunctions",
-       mI = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+     var TO = MO(43051);
+     const SO = "clipPlaneVertex",
+       HO = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L17` → after: `L17-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L17-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/392.js#L17-L82) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/392.js#L17)

```diff
-   67541: (II, JI, iI) => {
+   56184: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => IO
+     });
+     var TO = MO(43051);
+     const SO = "clipPlaneVertexDeclaration",
+       HO = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
+     const IO = {
+       name: SO,
+       shader: HO
+     }
+   },
+   56231: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => IO
+ ... (50 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L19` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/392.js#L84) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/392.js#L19)

```diff
-       rgbdDecodePixelShader: () => wI
+       particlesVertexShader: () => zO
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L21-L27` → after: `L86-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L86-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/392.js#L86-L97) · [Before (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/392.js#L21-L27)

```diff
-     var pI = iI(43466),
-       rI = iI(56799);
-     const mI = "rgbdDecodePixelShader",
-       EI = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
-     pI.b.ShadersStore[mI] || (pI.b.ShadersStore[mI] = EI);
-     const gI = [rI.b];
-     for (const MI of gI) pI.b.IncludesShadersStore[MI.name] || (pI.b.IncludesShadersStore[MI.name] = MI.shader);
+     var TO = MO(43051),
+       SO = MO(56184),
+       HO = MO(56190),
+       IO = MO(56194),
+       uO = MO(56223),
+       kO = MO(56231),
+       aO = MO(56245);
+     const QO = "particlesVertexShader",
+       LO = "attribute vec3 position;attribute vec4 color;attribute float angle;attribute vec2 size;\n#ifdef ANIMATESHEET\nattribute float cellIndex;\n#endif\n#ifndef BILLBOARD\nattribute vec3 direction;\n#endif\n#ifdef BILLBOARDSTRETCHED\nattribute vec3 direction;\n#endif\n#ifdef … [truncated]
+     TO.e.ShadersStore[QO] || (TO.e.ShadersStore[QO] = LO);
+     const gO = [SO.e, HO.c, IO.b, uO.c, kO.d, aO.d];
+     for (const EO of gO) TO.e.IncludesShadersStore[EO.name] || (TO.e.IncludesShadersStore[EO.name] = EO.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/393.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/393.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/393.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/393.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/393.js#L4)

```diff
-   56799: (II, JI, iI) => {
+   56223: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/393.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/393.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/393.js#L6)

```diff
-       b: () => EI
+       c: () => IO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/393.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2a) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/393.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/393.js#L8-L11)

```diff
-     var pI = iI(43466);
-     const rI = "helperFunctions",
-       mI = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+     var TO = MO(43051);
+     const SO = "clipPlaneVertex",
+       HO = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/393.js` (Changed code · before: `L17` → after: `L17-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2aR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2a) · [After (L17-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/393.js#L17-L82) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/393.js#L17)

```diff
-   67562: (II, JI, iI) => {
+   56184: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => IO
+     });
+     var TO = MO(43051);
+     const SO = "clipPlaneVertexDeclaration",
+       HO = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
+     const IO = {
+       name: SO,
+       shader: HO
+     }
+   },
+   56231: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => IO
+ ... (50 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/393.js` (Changed code · before: `L19` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2aR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2a) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/393.js#L84) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/393.js#L19)

```diff
-       rgbdEncodePixelShader: () => wI
+       skyVertexShader: () => zO
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/393.js` (Changed code · before: `L21-L27` → after: `L86-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2aR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2a) · [After (L86-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/393.js#L86-L97) · [Before (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/393.js#L21-L27)

```diff
-     var pI = iI(43466),
-       rI = iI(56799);
-     const mI = "rgbdEncodePixelShader",
-       EI = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
-     pI.b.ShadersStore[mI] || (pI.b.ShadersStore[mI] = EI);
-     const gI = [rI.b];
-     for (const MI of gI) pI.b.IncludesShadersStore[MI.name] || (pI.b.IncludesShadersStore[MI.name] = MI.shader);
+     var TO = MO(43051),
+       SO = MO(56194),
+       HO = MO(56184),
+       IO = MO(56190),
+       uO = MO(56223),
+       kO = MO(56245),
+       aO = MO(56231);
+     const QO = "skyVertexShader",
+       LO = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvary … [truncated]
+     TO.e.ShadersStore[QO] || (TO.e.ShadersStore[QO] = LO);
+     const gO = [SO.b, HO.e, IO.c, uO.c, kO.d, aO.d];
+     for (const EO of gO) TO.e.IncludesShadersStore[EO.name] || (TO.e.IncludesShadersStore[EO.name] = EO.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/394.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/394.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50)

#### 1. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/394.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/394.js#L4)

```diff
-   56856: (II, JI, iI) => {
+   56292: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/394.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/394.js#L6)

```diff
-       b: () => EI
+       c: () => IO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/394.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/394.js#L8-L11)

```diff
-     var pI = iI(43466);
-     const rI = "bakedVertexAnimation",
-       mI = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+     var TO = MO(43051);
+     const SO = "clipPlaneFragment",
+       HO = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/394.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/394.js#L17)

```diff
-   56809: (II, JI, iI) => {
+   56277: (OO, DO, MO) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/394.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/394.js#L19)

```diff
-       c: () => EI
+       d: () => IO
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/394.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/394.js#L21-L24)

```diff
-     var pI = iI(43466);
-     const rI = "bakedVertexAnimationDeclaration",
-       mI = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+     var TO = MO(43051);
+     const SO = "clipPlaneFragmentDeclaration",
+       HO = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/394.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/394.js#L30)

```diff
-   56806: (II, JI, iI) => {
+   56297: (OO, DO, MO) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/394.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/394.js#L32)

```diff
-       d: () => EI
+       e: () => IO
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L34-L37` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/394.js#L34-L37) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/394.js#L34-L37)

```diff
-     var pI = iI(43466);
-     const rI = "bonesDeclaration",
-       mI = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+     var TO = MO(43051);
+     const SO = "fogFragment",
+       HO = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/394.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/394.js#L43)

```diff
-   56847: (II, JI, iI) => {
+   56284: (OO, DO, MO) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/394.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/394.js#L45)

```diff
-       c: () => EI
+       d: () => IO
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L47-L50` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/394.js#L47-L50) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/394.js#L47-L50)

```diff
-     var pI = iI(43466);
-     const rI = "bonesVertex",
-       mI = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+     var TO = MO(43051);
+     const SO = "fogFragmentDeclaration",
+       HO = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L56-L58` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/394.js#L56-L58) · [Before (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/394.js#L56-L58)

```diff
-   56865: (II, JI, iI) => {
-     iI.d(JI, {
-       b: () => EI
+   56476: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       colorPixelShader: () => LO
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L60-L167` → after: `L60-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L60-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/394.js#L60-L69) · [Before (L60-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/394.js#L60-L167)

```diff
-     var pI = iI(43466);
-     const rI = "clipPlaneVertex",
-       mI = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
-     const EI = {
-       name: rI,
-       shader: mI
-     }
-   },
-   56822: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => EI
-     });
-     var pI = iI(43466);
-     const rI = "clipPlaneVertexDeclaration",
-       mI = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
- ... (92 more removed lines; see GitHub link above)
+     var TO = MO(43051),
+       SO = MO(56277),
+       HO = MO(56284),
+       IO = MO(56292),
+       uO = MO(56297);
+     const kO = "colorPixelShader",
+       aO = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoi … [truncated]
+     TO.e.ShadersStore[kO] || (TO.e.ShadersStore[kO] = aO);
+     const QO = [SO.d, HO.d, IO.c, uO.e];
+     for (const gO of QO) TO.e.IncludesShadersStore[gO.name] || (TO.e.IncludesShadersStore[gO.name] = gO.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/395.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/395.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L4` → after: `L4-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L4-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/395.js#L4-L56) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/395.js#L4)

```diff
-   56865: (II, JI, iI) => {
+   56372: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => IO
+     });
+     var TO = MO(43051);
+     const SO = "bakedVertexAnimation",
+       HO = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
+     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
+     const IO = {
+       name: SO,
+       shader: HO
+     }
+   },
+   56334: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => IO
+ ... (37 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L8` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/395.js#L60) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/395.js#L8)

```diff
-     var pI = iI(43466);
+     var TO = MO(43051);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L10-L11` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/395.js#L62-L63) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/395.js#L10-L11)

```diff
-       mI = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+       HO = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
+     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L17` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/395.js#L69) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/395.js#L17)

```diff
-   56822: (II, JI, iI) => {
+   56350: (OO, DO, MO) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L19` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/395.js#L71) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/395.js#L19)

```diff
-       d: () => EI
+       c: () => IO
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L21` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/395.js#L73) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/395.js#L21)

```diff
-     var pI = iI(43466);
+     var TO = MO(43051);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L23-L24` → after: `L75-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/395.js#L75-L76) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/395.js#L23-L24)

```diff
-       mI = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+       HO = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
+     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L30` → after: `L82-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L82-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/395.js#L82-L96) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/395.js#L30)

```diff
-   56874: (II, JI, iI) => {
+   56319: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => IO
+     });
+     var TO = MO(43051);
+     MO(56303), MO(56311);
+     const SO = "defaultUboDeclaration",
+       HO = "uniform diffuseLeftColor: vec4f;uniform diffuseRightColor: vec4f;uniform opacityParts: vec4f;uniform reflectionLeftColor: vec4f;uniform reflectionRightColor: vec4f;uniform refractionLeftColor: vec4f;uniform refractionRightColor: vec4f;uniform emissiveLeftColor: vec4f; … [truncated]
+     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
+     const IO = {
+       name: SO,
+       shader: HO
+     }
+   },
+   56381: (OO, DO, MO) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L34` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/395.js#L100) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/395.js#L34)

```diff
-     var pI = iI(43466);
+     var TO = MO(43051);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L36-L37` → after: `L102-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/395.js#L102-L103) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/395.js#L36-L37)

```diff
-       mI = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+       HO = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
+     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L43` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/395.js#L109) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/395.js#L43)

```diff
-   56831: (II, JI, iI) => {
+   56353: (OO, DO, MO) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L45` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/395.js#L111) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/395.js#L45)

```diff
-       d: () => EI
+       b: () => IO
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L47` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/395.js#L113) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/395.js#L47)

```diff
-     var pI = iI(43466);
+     var TO = MO(43051);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L49-L50` → after: `L115-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L115-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/395.js#L115-L129) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/395.js#L49-L50)

```diff
-       mI = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+       HO = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
+     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
+     const IO = {
+       name: SO,
+       shader: HO
+     }
+   },
+   56322: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => IO
+     });
+     var TO = MO(43051);
+     const SO = "helperFunctions",
+       HO = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L56` → after: `L135-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L135-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/395.js#L135-L148) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/395.js#L56)

```diff
-   56838: (II, JI, iI) => {
+   56336: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => IO
+     });
+     var TO = MO(43051);
+     const SO = "instancesDeclaration",
+       HO = "#ifdef INSTANCES\nattribute world0 : vec4<f32>;attribute world1 : vec4<f32>;attribute world2 : vec4<f32>;attribute world3 : vec4<f32>;\n#ifdef INSTANCESCOLOR\nattribute instanceColor : vec4<f32>;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform wor … [truncated]
+     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
+     const IO = {
+       name: SO,
+       shader: HO
+     }
+   },
+   56362: (OO, DO, MO) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L60` → after: `L152-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L152-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/395.js#L152-L165) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/395.js#L60)

```diff
-     var pI = iI(43466);
+     var TO = MO(43051);
+     const SO = "instancesVertex",
+       HO = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nvar finalPreviousWorld=m … [truncated]
+     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
+     const IO = {
+       name: SO,
+       shader: HO
+     }
+   },
+   56357: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => IO
+     });
+     var TO = MO(43051);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L62-L63` → after: `L167-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/395.js#L167-L168) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/395.js#L62-L63)

```diff
-       mI = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+       HO = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
+     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L69` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/395.js#L174) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/395.js#L69)

```diff
-   56888: (II, JI, iI) => {
+   56394: (OO, DO, MO) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L73` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/395.js#L178) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/395.js#L73)

```diff
-     var pI = iI(43466);
+     var TO = MO(43051);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L75-L76` → after: `L180-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L180-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/395.js#L180-L233) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/395.js#L75-L76)

```diff
-       mI = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+       HO = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
+     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
+     const IO = {
+       name: SO,
+       shader: HO
+     }
+   },
+   56341: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => IO
+     });
+     var TO = MO(43051);
+     const SO = "mainUVVaryingDeclaration",
+       HO = "#ifdef MAINUV{X}\nvarying vMainUV{X}: vec2f;\n#endif\n";
+     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
+     const IO = {
+ ... (38 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L82` → after: `L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/395.js#L239) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/395.js#L82)

```diff
-   69242: (II, JI, iI) => {
+   56301: (OO, DO, MO) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L84-L97` → after: `L241-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L241-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/395.js#L241-L385) · [Before (L84-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/395.js#L84-L97)

```diff
-       particlesVertexShader: () => eI
-     });
-     var pI = iI(43466),
-       rI = iI(56822),
-       mI = iI(56831),
-       EI = iI(56838),
-       gI = iI(56865),
-       wI = iI(56874),
-       MI = iI(56888);
-     const uI = "particlesVertexShader",
-       xI = "attribute vec3 position;attribute vec4 color;attribute float angle;attribute vec2 size;\n#ifdef ANIMATESHEET\nattribute float cellIndex;\n#endif\n#ifndef BILLBOARD\nattribute vec3 direction;\n#endif\n#ifdef BILLBOARDSTRETCHED\nattribute vec3 direction;\n#endif\n#ifdef … [truncated]
-     pI.b.ShadersStore[uI] || (pI.b.ShadersStore[uI] = xI);
-     const kI = [rI.d, mI.d, EI.d, gI.b, wI.e, MI.e];
-     for (const PI of kI) pI.b.IncludesShadersStore[PI.name] || (pI.b.IncludesShadersStore[PI.name] = PI.shader);
+       defaultVertexShaderWGSL: () => sD
+     });
+     var TO = MO(43051),
+       SO = MO(56303),
+       HO = MO(56311),
+       IO = MO(56319);
+     const uO = "uvAttributeDeclaration",
+       kO = "#if defined(UV{X}) && !defined(USE_VERTEX_PULLING)\nattribute uv{X}: vec2f;\n#endif\n";
+     TO.e.IncludesShadersStoreWGSL[uO] || (TO.e.IncludesShadersStoreWGSL[uO] = kO);
+     const aO = {
+       name: uO,
+       shader: kO
+     };
+     var QO = MO(56322),
+       LO = MO(56330),
+       gO = MO(56334),
+ ... (129 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/396.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/396.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/396.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7ccR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/396.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/396.js#L4)

```diff
-   56865: (II, JI, iI) => {
+   56437: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/396.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7ccR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/396.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/396.js#L8-L11)

```diff
-     var pI = iI(43466);
-     const rI = "clipPlaneVertex",
-       mI = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+     var TO = MO(43051);
+     const SO = "clipPlaneFragment",
+       HO = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/396.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7ccR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/396.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/396.js#L17)

```diff
-   56822: (II, JI, iI) => {
+   56427: (OO, DO, MO) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/396.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7ccR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/396.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/396.js#L21-L24)

```diff
-     var pI = iI(43466);
-     const rI = "clipPlaneVertexDeclaration",
-       mI = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+     var TO = MO(43051);
+     const SO = "clipPlaneFragmentDeclaration",
+       HO = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
+     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/396.js` (Changed code · before: `L30` → after: `L30-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7ccR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc) · [After (L30-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/396.js#L30-L44) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/396.js#L30)

```diff
-   56874: (II, JI, iI) => {
+   56319: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => IO
+     });
+     var TO = MO(43051);
+     MO(56303), MO(56311);
+     const SO = "defaultUboDeclaration",
+       HO = "uniform diffuseLeftColor: vec4f;uniform diffuseRightColor: vec4f;uniform opacityParts: vec4f;uniform reflectionLeftColor: vec4f;uniform reflectionRightColor: vec4f;uniform refractionLeftColor: vec4f;uniform refractionRightColor: vec4f;uniform emissiveLeftColor: vec4f; … [truncated]
+     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
+     const IO = {
+       name: SO,
+       shader: HO
+     }
+   },
+   56447: (OO, DO, MO) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/396.js` (Changed code · before: `L34-L37` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7ccR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc) · [After (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/396.js#L48-L51) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/396.js#L34-L37)

```diff
-     var pI = iI(43466);
-     const rI = "fogVertex",
-       mI = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+     var TO = MO(43051);
+     const SO = "fogFragment",
+       HO = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
+     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/396.js` (Changed code · before: `L43` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7ccR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/396.js#L57) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/396.js#L43)

```diff
-   56831: (II, JI, iI) => {
+   56432: (OO, DO, MO) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/396.js` (Changed code · before: `L45` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7ccR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/396.js#L59) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/396.js#L45)

```diff
-       d: () => EI
+       e: () => IO
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/396.js` (Changed code · before: `L47-L50` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7ccR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc) · [After (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/396.js#L61-L64) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/396.js#L47-L50)

```diff
-     var pI = iI(43466);
-     const rI = "fogVertexDeclaration",
-       mI = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+     var TO = MO(43051);
+     const SO = "fogFragmentDeclaration",
+       HO = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
+     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/396.js` (Changed code · before: `L56` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7ccR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/396.js#L70) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/396.js#L56)

```diff
-   56838: (II, JI, iI) => {
+   56322: (OO, DO, MO) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/396.js` (Changed code · before: `L58` → after: `L72-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7ccR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc) · [After (L72-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/396.js#L72-L111) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/396.js#L58)

```diff
-       d: () => EI
+       c: () => IO
+     });
+     var TO = MO(43051);
+     const SO = "helperFunctions",
+       HO = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
+     const IO = {
+       name: SO,
+       shader: HO
+     }
+   },
+   56417: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => IO
+     });
+     var TO = MO(43051);
+ ... (24 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/396.js` (Changed code · before: `L60` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7ccR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc) · [After (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/396.js#L113) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/396.js#L60)

```diff
-     var pI = iI(43466);
+     var TO = MO(43051);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/396.js` (Changed code · before: `L62-L63` → after: `L115-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7ccR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc) · [After (L115-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/396.js#L115-L168) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/396.js#L62-L63)

```diff
-       mI = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+       HO = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
+     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
+     const IO = {
+       name: SO,
+       shader: HO
+     }
+   },
+   56439: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => IO
+     });
+     var TO = MO(43051);
+     const SO = "logDepthFragment",
+       HO = "#ifdef LOGARITHMICDEPTH\nfragmentOutputs.fragDepth=log2(fragmentInputs.vFragmentDepth)*uniforms.logarithmicDepthConstant*0.5;\n#endif\n";
+     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
+     const IO = {
+ ... (38 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/396.js` (Changed code · before: `L69` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7ccR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/396.js#L174) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/396.js#L69)

```diff
-   56888: (II, JI, iI) => {
+   56410: (OO, DO, MO) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/396.js` (Changed code · before: `L73-L76` → after: `L178-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7ccR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc) · [After (L178-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/396.js#L178-L181) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/396.js#L73-L76)

```diff
-     var pI = iI(43466);
-     const rI = "logDepthVertex",
-       mI = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+     var TO = MO(43051);
+     const SO = "objectIdFunctions",
+       HO = "fn encodeObjectId(objectId: f32)->vec4f {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4f(objectId/255.0,0.0,0.0,1.0);\n#else\nlet id=i32(objectId);let encodedId=vec3f(\nf32((id>>16) & 0xFF),\nf32((id>>8) & 0xFF),\nf32(id & 0xFF)\n)/255.0;return vec4f(encodedId,select(0.0, … [truncated]
+     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/396.js` (Changed code · before: `L82` → after: `L187-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7ccR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc) · [After (L187-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/396.js#L187-L214) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/396.js#L82)

```diff
-   69251: (II, JI, iI) => {
+   56415: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => IO
+     });
+     var TO = MO(43051);
+     MO(56410);
+     const SO = "prePassDeclaration",
+       HO = "#ifdef PREPASS\n#ifndef PREPASS_CUSTOM_VARYINGS\n#ifdef PREPASS_LOCAL_POSITION\nvarying vPosition : vec3f;\n#endif\n#ifdef PREPASS_DEPTH\nvarying vViewPos: vec3f;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvarying vNormViewDepth: f32;\n#endif\n#if (defined(PREPASS … [truncated]
+     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
+     const IO = {
+       name: SO,
+       shader: HO
+     }
+   },
+   56303: (OO, DO, MO) => {
+     MO.d(DO, {
+ ... (12 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/396.js` (Changed code · before: `L84-L97` → after: `L216-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7ccR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc) · [After (L216-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/396.js#L216-L372) · [Before (L84-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/396.js#L84-L97)

```diff
-       skyVertexShader: () => eI
-     });
-     var pI = iI(43466),
-       rI = iI(56838),
-       mI = iI(56822),
-       EI = iI(56831),
-       gI = iI(56865),
-       wI = iI(56888),
-       MI = iI(56874);
-     const uI = "skyVertexShader",
-       xI = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvary … [truncated]
-     pI.b.ShadersStore[uI] || (pI.b.ShadersStore[uI] = xI);
-     const kI = [rI.d, mI.d, EI.d, gI.b, wI.e, MI.e];
-     for (const PI of kI) pI.b.IncludesShadersStore[PI.name] || (pI.b.IncludesShadersStore[PI.name] = PI.shader);
+       defaultPixelShaderWGSL: () => eD
+     });
+     var TO = MO(43051),
+       SO = MO(56303),
+       HO = MO(56311),
+       IO = MO(56319),
+       uO = MO(56410),
+       kO = MO(56415);
+     const aO = "oitDeclaration",
+       QO = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\n#define MAX_DEPTH 99999.0\nvar oitDepthSamplerSampler: sampler;var oitDepthSampler: texture_2d<f32>;var oitFrontColorSamplerSampler: sampler;var oitFrontColorSampler: texture_2d<f32>;\n#endif\n";
+     TO.e.IncludesShadersStoreWGSL[aO] || (TO.e.IncludesShadersStoreWGSL[aO] = QO);
+     const LO = {
+       name: aO,
+       shader: QO
+     };
+     var gO = MO(56341),
+ ... (141 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/397.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/397.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/397.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/397.js#L4)

```diff
-   56932: (II, JI, iI) => {
+   56437: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/397.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/397.js#L6)

```diff
-       d: () => EI
+       b: () => IO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/397.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/397.js#L8)

```diff
-     var pI = iI(43466);
+     var TO = MO(43051);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L10-L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/397.js#L10-L11) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/397.js#L10-L11)

```diff
-       mI = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+       HO = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/397.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/397.js#L17)

```diff
-   56915: (II, JI, iI) => {
+   56427: (OO, DO, MO) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/397.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/397.js#L19)

```diff
-       e: () => EI
+       d: () => IO
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/397.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/397.js#L21)

```diff
-     var pI = iI(43466);
+     var TO = MO(43051);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L23-L24` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/397.js#L23-L24) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/397.js#L23-L24)

```diff
-       mI = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+       HO = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
+     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/397.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/397.js#L30)

```diff
-   56943: (II, JI, iI) => {
+   56447: (OO, DO, MO) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/397.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/397.js#L34)

```diff
-     var pI = iI(43466);
+     var TO = MO(43051);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/397.js#L36-L37) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/397.js#L36-L37)

```diff
-       mI = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+       HO = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
+     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/397.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/397.js#L43)

```diff
-   56924: (II, JI, iI) => {
+   56432: (OO, DO, MO) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/397.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/397.js#L45)

```diff
-       b: () => EI
+       e: () => IO
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/397.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/397.js#L47)

```diff
-     var pI = iI(43466);
+     var TO = MO(43051);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L49-L50` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/397.js#L49-L50) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/397.js#L49-L50)

```diff
-       mI = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
-     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+       HO = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
+     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L56` → after: `L56-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L56-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/397.js#L56-L161) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/397.js#L56)

```diff
-   57128: (II, JI, iI) => {
+   56322: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => IO
+     });
+     var TO = MO(43051);
+     const SO = "helperFunctions",
+       HO = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
+     const IO = {
+       name: SO,
+       shader: HO
+     }
+   },
+   56417: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => IO
+ ... (90 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L58` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/397.js#L163) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/397.js#L58)

```diff
-       colorPixelShader: () => xI
+       particlesPixelShaderWGSL: () => KO
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L60-L69` → after: `L165-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L165-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/397.js#L165-L189) · [Before (L60-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/397.js#L60-L69)

```diff
-     var pI = iI(43466),
-       rI = iI(56915),
-       mI = iI(56924),
-       EI = iI(56932),
-       gI = iI(56943);
-     const wI = "colorPixelShader",
-       MI = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoi … [truncated]
-     pI.b.ShadersStore[wI] || (pI.b.ShadersStore[wI] = MI);
-     const uI = [rI.e, mI.b, EI.d, gI.e];
-     for (const kI of uI) pI.b.IncludesShadersStore[kI.name] || (pI.b.IncludesShadersStore[kI.name] = kI.shader);
+     var TO = MO(43051),
+       SO = MO(56410),
+       HO = MO(56415),
+       IO = MO(56427),
+       uO = MO(56417),
+       kO = MO(56357),
+       aO = MO(56322),
+       QO = MO(56419),
+       LO = MO(56432),
+       gO = MO(56437),
+       zO = MO(56439),
+       EO = MO(56447),
+       PO = MO(56451);
+     const xO = "geometryRenderingFragment",
+       XO = "#ifdef PREPASS\n#if SCENE_MRT_COUNT>0\nlet geometryCoverage=select(0.0,1.0,geometryColor.a>0.4);var fragData: array<vec4f,SCENE_MRT_COUNT>;\n#ifdef PREPASS_COLOR\nfragData[PREPASS_COLOR_INDEX]=geometryColor;\n#endif\n#ifdef PREPASS_POSITION\nfragData[PREPASS_POSITION_ … [truncated]
+     TO.e.IncludesShadersStoreWGSL[xO] || (TO.e.IncludesShadersStoreWGSL[xO] = XO);
+ ... (9 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/398.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/398.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384)

#### 1. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/398.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/398.js#L4)

```diff
-   57034: (II, JI, iI) => {
+   56437: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/398.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/398.js#L6)

```diff
-       c: () => EI
+       b: () => IO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/398.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/398.js#L8-L11)

```diff
-     var pI = iI(43466);
-     const rI = "bakedVertexAnimation",
-       mI = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
-     pI.b.IncludesShadersStoreWGSL[rI] || (pI.b.IncludesShadersStoreWGSL[rI] = mI);
+     var TO = MO(43051);
+     const SO = "clipPlaneFragment",
+       HO = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/398.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/398.js#L17)

```diff
-   56984: (II, JI, iI) => {
+   56427: (OO, DO, MO) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L21-L37` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/398.js#L21-L24) · [Before (L21-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/398.js#L21-L37)

```diff
-     var pI = iI(43466);
-     const rI = "bakedVertexAnimationDeclaration",
-       mI = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform bakedVertexAnimationTime: f32;uniform bakedVertexAnimationSettings: vec4<f32>;var bakedVertexAnimationTexture : texture_2d<f32>;\n#ifdef INSTANCES\nattribute bakedVertexAnimationSettingsInstanced : vec4<f32>;\n#endif\nfn  … [truncated]
-     pI.b.IncludesShadersStoreWGSL[rI] || (pI.b.IncludesShadersStoreWGSL[rI] = mI);
-     const EI = {
-       name: rI,
-       shader: mI
-     }
-   },
-   56978: (II, JI, iI) => {
-     iI.d(JI, {
-       c: () => EI
-     });
-     var pI = iI(43466);
-     const rI = "bonesDeclaration",
-       mI = "#if NUM_BONE_INFLUENCERS>0\n#ifndef USE_VERTEX_PULLING\nattribute matricesIndices : vec4f;attribute matricesWeights : vec4f;\n#if NUM_BONE_INFLUENCERS>4\nattribute matricesIndicesExtra : vec4f;attribute matricesWeightsExtra : vec4f;\n#endif\n#endif\n#ifndef BAKED_VERT … [truncated]
- ... (1 more removed lines; see GitHub link above)
+     var TO = MO(43051);
+     const SO = "clipPlaneFragmentDeclaration",
+       HO = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
+     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L43` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/398.js#L30) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/398.js#L43)

```diff
-   57032: (II, JI, iI) => {
+   56447: (OO, DO, MO) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L47-L50` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/398.js#L34-L37) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/398.js#L47-L50)

```diff
-     var pI = iI(43466);
-     const rI = "bonesVertex",
-       mI = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nvar influence : mat4x4<f32>;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,vertexInputs.matricesIndices[0])*vertexInputs.matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluenc … [truncated]
-     pI.b.IncludesShadersStoreWGSL[rI] || (pI.b.IncludesShadersStoreWGSL[rI] = mI);
+     var TO = MO(43051);
+     const SO = "fogFragment",
+       HO = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
+     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L56` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/398.js#L43) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/398.js#L56)

```diff
-   57041: (II, JI, iI) => {
+   56432: (OO, DO, MO) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L60-L63` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/398.js#L47-L50) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/398.js#L60-L63)

```diff
-     var pI = iI(43466);
-     const rI = "clipPlaneVertex",
-       mI = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
-     pI.b.IncludesShadersStoreWGSL[rI] || (pI.b.IncludesShadersStoreWGSL[rI] = mI);
+     var TO = MO(43051);
+     const SO = "fogFragmentDeclaration",
+       HO = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
+     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L69-L96` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/398.js#L56) · [Before (L69-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/398.js#L69-L96)

```diff
-   57009: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => EI
-     });
-     var pI = iI(43466);
-     const rI = "clipPlaneVertexDeclaration",
-       mI = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
-     pI.b.IncludesShadersStoreWGSL[rI] || (pI.b.IncludesShadersStoreWGSL[rI] = mI);
-     const EI = {
-       name: rI,
-       shader: mI
-     }
-   },
-   56965: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => EI
- ... (12 more removed lines; see GitHub link above)
+   56322: (OO, DO, MO) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L100-L126` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/398.js#L60) · [Before (L100-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/398.js#L100-L126)

```diff
-     var pI = iI(43466);
-     const rI = "fogVertex",
-       mI = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
-     pI.b.IncludesShadersStoreWGSL[rI] || (pI.b.IncludesShadersStoreWGSL[rI] = mI);
-     const EI = {
-       name: rI,
-       shader: mI
-     }
-   },
-   57018: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => EI
-     });
-     var pI = iI(43466);
-     const rI = "fogVertexDeclaration",
-       mI = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
- ... (11 more removed lines; see GitHub link above)
+     var TO = MO(43051);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L129` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/398.js#L63) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/398.js#L129)

```diff
-     pI.b.IncludesShadersStoreWGSL[rI] || (pI.b.IncludesShadersStoreWGSL[rI] = mI);
+     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L135` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/398.js#L69) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/398.js#L135)

```diff
-   56993: (II, JI, iI) => {
+   56357: (OO, DO, MO) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L139-L165` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/398.js#L73) · [Before (L139-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/398.js#L139-L165)

```diff
-     var pI = iI(43466);
-     const rI = "instancesDeclaration",
-       mI = "#ifdef INSTANCES\nattribute world0 : vec4<f32>;attribute world1 : vec4<f32>;attribute world2 : vec4<f32>;attribute world3 : vec4<f32>;\n#ifdef INSTANCESCOLOR\nattribute instanceColor : vec4<f32>;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform wor … [truncated]
-     pI.b.IncludesShadersStoreWGSL[rI] || (pI.b.IncludesShadersStoreWGSL[rI] = mI);
-     const EI = {
-       name: rI,
-       shader: mI
-     }
-   },
-   57025: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => EI
-     });
-     var pI = iI(43466);
-     const rI = "instancesVertex",
-       mI = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nvar finalPreviousWorld=m … [truncated]
- ... (11 more removed lines; see GitHub link above)
+     var TO = MO(43051);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L168-L194` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/398.js#L76) · [Before (L168-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/398.js#L168-L194)

```diff
-     pI.b.IncludesShadersStoreWGSL[rI] || (pI.b.IncludesShadersStoreWGSL[rI] = mI);
-     const EI = {
-       name: rI,
-       shader: mI
-     }
-   },
-   57052: (II, JI, iI) => {
-     iI.d(JI, {
-       b: () => EI
-     });
-     var pI = iI(43466);
-     const rI = "logDepthVertex",
-       mI = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
-     pI.b.IncludesShadersStoreWGSL[rI] || (pI.b.IncludesShadersStoreWGSL[rI] = mI);
-     const EI = {
-       name: rI,
- ... (11 more removed lines; see GitHub link above)
+     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L200` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/398.js#L82) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/398.js#L200)

```diff
-   56961: (II, JI, iI) => {
+   56439: (OO, DO, MO) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L204-L207` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/398.js#L86-L89) · [Before (L204-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/398.js#L204-L207)

```diff
-     var pI = iI(43466);
-     const rI = "meshUboDeclaration",
-       mI = "struct Mesh {world : mat4x4<f32>,\nvisibility : f32,};var<uniform> mesh : Mesh;\n#define WORLD_UBO\n";
-     pI.b.IncludesShadersStoreWGSL[rI] || (pI.b.IncludesShadersStoreWGSL[rI] = mI);
+     var TO = MO(43051);
+     const SO = "logDepthFragment",
+       HO = "#ifdef LOGARITHMICDEPTH\nfragmentOutputs.fragDepth=log2(fragmentInputs.vFragmentDepth)*uniforms.logarithmicDepthConstant*0.5;\n#endif\n";
+     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L213-L239` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/398.js#L95) · [Before (L213-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/398.js#L213-L239)

```diff
-   56952: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => EI
-     });
-     var pI = iI(43466);
-     const rI = "sceneUboDeclaration",
-       mI = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
-     pI.b.IncludesShadersStoreWGSL[rI] || (pI.b.IncludesShadersStoreWGSL[rI] = mI);
-     const EI = {
-       name: rI,
-       shader: mI
-     }
-   },
-   57049: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => EI
- ... (11 more removed lines; see GitHub link above)
+   68957: (OO, DO, MO) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L241-L313` → after: `L97-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L97-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/398.js#L97-L109) · [Before (L241-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/398.js#L241-L313)

```diff
-       defaultVertexShaderWGSL: () => cJ
-     });
-     var pI = iI(43466),
-       rI = iI(56952),
-       mI = iI(56961),
-       EI = iI(56965);
-     const gI = "uvAttributeDeclaration",
-       wI = "#if defined(UV{X}) && !defined(USE_VERTEX_PULLING)\nattribute uv{X}: vec2f;\n#endif\n";
-     pI.b.IncludesShadersStoreWGSL[gI] || (pI.b.IncludesShadersStoreWGSL[gI] = wI);
-     const MI = {
-       name: gI,
-       shader: wI
-     };
-     var uI = iI(56970),
-       xI = iI(56978),
-       kI = iI(56984),
- ... (57 more removed lines; see GitHub link above)
+       skyPixelShaderWGSL: () => XO
+     });
+     var TO = MO(43051),
+       SO = MO(56427),
+       HO = MO(56357),
+       IO = MO(56432),
+       uO = MO(56322),
+       kO = MO(56437),
+       aO = MO(56439),
+       QO = MO(56447);
+     const LO = "imageProcessingCompatibility",
+       gO = "#ifdef IMAGEPROCESSINGPOSTPROCESS\nfragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb, vec3f(2.2)),fragmentOutputs.color.a);\n#endif\n";
+     TO.e.IncludesShadersStoreWGSL[LO] || (TO.e.IncludesShadersStoreWGSL[LO] = gO);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L318-L385` → after: `L114-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L114-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/398.js#L114-L118) · [Before (L318-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/398.js#L318-L385)

```diff
-       aI = "vertexPullingVertex",
-       OI = "#ifdef USE_VERTEX_PULLING\nlet vpVertexIndex: u32=vp_readVertexIndex(vertexInputs.vertexIndex);positionUpdated=vp_readPosition(uniforms.vp_position_info,vpVertexIndex);\n#ifdef NORMAL\nnormalUpdated=vp_readNormal(uniforms.vp_normal_info,vpVertexIndex);\n#endif\n#ifdef … [truncated]
-     pI.b.IncludesShadersStoreWGSL[aI] || (pI.b.IncludesShadersStoreWGSL[aI] = OI);
-     const YI = {
-         name: aI,
-         shader: OI
-       },
-       RI = "morphTargetsVertexGlobal",
-       QI = "#ifdef MORPHTARGETS\n#ifdef MORPHTARGETS_TEXTURE\nvar vertexID : f32;\n#endif\n#endif\n";
-     pI.b.IncludesShadersStoreWGSL[RI] || (pI.b.IncludesShadersStoreWGSL[RI] = QI);
-     const UI = {
-         name: RI,
-         shader: QI
-       },
-       lI = "morphTargetsVertex",
-       vI = "#ifdef MORPHTARGETS\n#ifdef MORPHTARGETS_TEXTURE\n#if {X}==0\nfor (var i=0; i<NUM_MORPH_INFLUENCERS; i=i+1) {if (f32(i)>=uniforms.morphTargetCount) {break;}\n#ifdef USE_VERTEX_PULLING\nvertexID=f32(vpVertexIndex)*uniforms.morphTargetTextureInfo.x;\n#else\nvertexID=f32 … [truncated]
- ... (52 more removed lines; see GitHub link above)
+       EO = "skyPixelShader",
+       PO = "varying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying vColor: vec4f;\n#endif\n#include<clipPlaneFragmentDeclaration>\nuniform cameraPosition: vec3f;uniform cameraOffset: vec3f;uniform up: vec3f;uniform luminance: f32;uniform turbidity: f32;uniform rayleigh: f32;unif … [truncated]
+     TO.e.ShadersStoreWGSL[EO] || (TO.e.ShadersStoreWGSL[EO] = PO);
+     const xO = [SO.d, HO.c, IO.e, uO.c, kO.b, aO.e, QO.e, zO];
+     for (const pO of xO) TO.e.IncludesShadersStoreWGSL[pO.name] || (TO.e.IncludesShadersStoreWGSL[pO.name] = pO.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/399.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/399.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4da7f698d792f5db8fff21c7a9c0f8769fc61ae88240e598c5b03de6fbd00bfd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/399.js` (Changed code · before: `L4-L44` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4da7f698d792f5db8fff21c7a9c0f8769fc61ae88240e598c5b03de6fbd00bfdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4da7f698d792f5db8fff21c7a9c0f8769fc61ae88240e598c5b03de6fbd00bfd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/399.js#L4) · [Before (L4-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/399.js#L4-L44)

```diff
-   57089: (II, JI, iI) => {
-     iI.d(JI, {
-       b: () => EI
-     });
-     var pI = iI(43466);
-     const rI = "clipPlaneFragment",
-       mI = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     pI.b.IncludesShadersStoreWGSL[rI] || (pI.b.IncludesShadersStoreWGSL[rI] = mI);
-     const EI = {
-       name: rI,
-       shader: mI
-     }
-   },
-   57081: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => EI
- ... (25 more removed lines; see GitHub link above)
+   56322: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/399.js` (Changed code · before: `L48-L74` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4da7f698d792f5db8fff21c7a9c0f8769fc61ae88240e598c5b03de6fbd00bfdR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4da7f698d792f5db8fff21c7a9c0f8769fc61ae88240e598c5b03de6fbd00bfd) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/399.js#L8) · [Before (L48-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/399.js#L48-L74)

```diff
-     var pI = iI(43466);
-     const rI = "fogFragment",
-       mI = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
-     pI.b.IncludesShadersStoreWGSL[rI] || (pI.b.IncludesShadersStoreWGSL[rI] = mI);
-     const EI = {
-       name: rI,
-       shader: mI
-     }
-   },
-   57083: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => EI
-     });
-     var pI = iI(43466);
-     const rI = "fogFragmentDeclaration",
-       mI = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
- ... (11 more removed lines; see GitHub link above)
+     var TO = MO(43051);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/399.js` (Changed code · before: `L77-L116` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4da7f698d792f5db8fff21c7a9c0f8769fc61ae88240e598c5b03de6fbd00bfdR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4da7f698d792f5db8fff21c7a9c0f8769fc61ae88240e598c5b03de6fbd00bfd) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/399.js#L11) · [Before (L77-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/399.js#L77-L116)

```diff
-     pI.b.IncludesShadersStoreWGSL[rI] || (pI.b.IncludesShadersStoreWGSL[rI] = mI);
-     const EI = {
-       name: rI,
-       shader: mI
-     }
-   },
-   57070: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => EI
-     });
-     var pI = iI(43466);
-     const rI = "imageProcessingDeclaration",
-       mI = "#ifdef EXPOSURE\nuniform exposureLinear: f32;\n#endif\n#ifdef CONTRAST\nuniform contrast: f32;\n#endif\n#ifdef WHITEBALANCE\nuniform whiteBalanceMatrix: mat3x3f;\n#endif\n#if defined(VIGNETTE) || defined(DITHER)\nuniform vInverseScreenSize: vec2f;\n#endif\n#ifdef VIGN … [truncated]
-     pI.b.IncludesShadersStoreWGSL[rI] || (pI.b.IncludesShadersStoreWGSL[rI] = mI);
-     const EI = {
-       name: rI,
- ... (24 more removed lines; see GitHub link above)
+     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/399.js` (Changed code · before: `L122-L214` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4da7f698d792f5db8fff21c7a9c0f8769fc61ae88240e598c5b03de6fbd00bfdR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4da7f698d792f5db8fff21c7a9c0f8769fc61ae88240e598c5b03de6fbd00bfd) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/399.js#L17) · [Before (L122-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/399.js#L122-L214)

```diff
-   57094: (II, JI, iI) => {
-     iI.d(JI, {
-       b: () => EI
-     });
-     var pI = iI(43466);
-     const rI = "logDepthFragment",
-       mI = "#ifdef LOGARITHMICDEPTH\nfragmentOutputs.fragDepth=log2(fragmentInputs.vFragmentDepth)*uniforms.logarithmicDepthConstant*0.5;\n#endif\n";
-     pI.b.IncludesShadersStoreWGSL[rI] || (pI.b.IncludesShadersStoreWGSL[rI] = mI);
-     const EI = {
-       name: rI,
-       shader: mI
-     }
-   },
-   57002: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => EI
- ... (77 more removed lines; see GitHub link above)
+   67201: (OO, DO, MO) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/399.js` (Changed code · before: `L216-L372` → after: `L19-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4da7f698d792f5db8fff21c7a9c0f8769fc61ae88240e598c5b03de6fbd00bfdR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4da7f698d792f5db8fff21c7a9c0f8769fc61ae88240e598c5b03de6fbd00bfd) · [After (L19-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/399.js#L19-L27) · [Before (L216-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/399.js#L216-L372)

```diff
-       defaultPixelShaderWGSL: () => NJ
-     });
-     var pI = iI(43466),
-       rI = iI(56952),
-       mI = iI(56961),
-       EI = iI(56965),
-       gI = iI(57058),
-       wI = iI(57067);
-     const MI = "oitDeclaration",
-       uI = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\n#define MAX_DEPTH 99999.0\nvar oitDepthSamplerSampler: sampler;var oitDepthSampler: texture_2d<f32>;var oitFrontColorSamplerSampler: sampler;var oitFrontColorSampler: texture_2d<f32>;\n#endif\n";
-     pI.b.IncludesShadersStoreWGSL[MI] || (pI.b.IncludesShadersStoreWGSL[MI] = uI);
-     const xI = {
-       name: MI,
-       shader: uI
-     };
-     var kI = iI(57002),
- ... (141 more removed lines; see GitHub link above)
+       rgbdDecodePixelShaderWGSL: () => kO
+     });
+     var TO = MO(43051),
+       SO = MO(56322);
+     const HO = "rgbdDecodePixelShader",
+       IO = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=vec4f(fromRGBD(textureSample(t … [truncated]
+     TO.e.ShadersStoreWGSL[HO] || (TO.e.ShadersStoreWGSL[HO] = IO);
+     const uO = [SO.c];
+     for (const aO of uO) TO.e.IncludesShadersStoreWGSL[aO.name] || (TO.e.IncludesShadersStoreWGSL[aO.name] = aO.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/400.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/400.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cff6ee0479f08fe164d51ddce6a89658c125a4ef39d17ceb80ae30333132ed92)

#### 1. `bundles/preprod.bloxd.io/chunks/js/400.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cff6ee0479f08fe164d51ddce6a89658c125a4ef39d17ceb80ae30333132ed92R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cff6ee0479f08fe164d51ddce6a89658c125a4ef39d17ceb80ae30333132ed92) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/400.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/400.js#L4)

```diff
-   57089: (II, JI, iI) => {
+   56322: (OO, DO, MO) => {
```
