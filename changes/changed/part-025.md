# Changed — Bundle Modifications Report (Part 025 / 154)

- **Updated at**: `2026-11-29T02:01 JST`
- **Part**: `25 / 154` (**394** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 024](part-024.md) · [Part 026 →](part-026.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/119.js` (welxxc.ffac0572 → 2ftl9.b431fc5e · continued)

- **File**: `bundles/bloxd.io/chunks/js/119.js` (2864 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050)

#### 2122. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23059-L23066` → after: `L23059-L23066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23059-L23066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23059-L23066) · [Before (L23059-L23066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23059-L23066)

```diff
- function Zv(bb, wb) {
-   let Mb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-   const eb = Dv(bb);
-   return (0, Gp.d)(bb, Mb ? Vv : pv, Gp.m).flatMap((Hb => {
-     const pb = Hb.index + Hb[0].length;
-     if (!eb.every((bb => {
-         let [wb, Mb] = bb;
-         return Mb <= Hb.index || wb >= pb
+ function xh(tt, jt) {
+   let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+   const dt = eh(tt);
+   return (0, gK.f)(tt, bt ? Vh : Jh, gK.o).flatMap((qt => {
+     const Kt = qt.index + qt[0].length;
+     if (!dt.every((tt => {
+         let [jt, bt] = tt;
+         return bt <= qt.index || jt >= Kt
```

#### 2123. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23068-L23071` → after: `L23068-L23071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23068-L23071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23068-L23071) · [Before (L23068-L23071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23068-L23071)

```diff
-     const [Vb, gb] = (0, Qp.M)(bb, Hb.index), lb = bb.slice(Vb, gb), Lb = /[,;:](?=\s)|[.!?](?!\d)/.exec(bb.slice(pb, gb)), Ib = bb.slice(Math.max(Vb, Hb.index - 60), null === Lb ? gb : pb + Lb.index), Ob = Mb ? function(bb, wb, Mb) {
-       return "100" === Mb ? xv(bb, wb) : [...bb.shares].flatMap((bb => {
-         let [Mb, eb] = bb;
-         return Math.round(Mb / 10) === Number(wb) ? eb : []
+     const [Wt, Dt] = (0, uK.P)(tt, qt.index), Qt = tt.slice(Wt, Dt), Ct = /[,;:](?=\s)|[.!?](?!\d)/.exec(tt.slice(Kt, Dt)), Jt = tt.slice(Math.max(Wt, qt.index - 60), null === Ct ? Dt : Kt + Ct.index), Vt = bt ? function(tt, jt, bt) {
+       return "100" === bt ? Mh(tt, jt) : [...tt.shares].flatMap((tt => {
+         let [bt, dt] = tt;
+         return Math.round(bt / 10) === Number(jt) ? dt : []
```

#### 2124. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23073` → after: `L23073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23073) · [Before (L23073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23073)

```diff
-     }(wb.facts, Hb[1], Hb[2]) : xv(wb.facts, Hb[1]);
+     }(jt.facts, qt[1], qt[2]) : Mh(jt.facts, qt[1]);
```

#### 2125. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23075-L23080` → after: `L23075-L23080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23075-L23080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23075-L23080) · [Before (L23075-L23080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23075-L23080)

```diff
-       start: Hb.index,
-       end: pb,
-       facts: Rv(Ob, lb),
-       sentence: lb,
-       before: bb.slice(Vb, Hb.index),
-       clause: Ib
+       start: qt.index,
+       end: Kt,
+       facts: mh(Vt, Qt),
+       sentence: Qt,
+       before: tt.slice(Wt, qt.index),
+       clause: Jt
```

#### 2126. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23085-L23086` → after: `L23085-L23086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23085-L23086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23085-L23086) · [Before (L23085-L23086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23085-L23086)

```diff
- function fv(bb, wb, Mb, eb) {
-   var Hb, pb, Vb;
+ function hh(tt, jt, bt, dt) {
+   var qt, Kt, Wt;
```

#### 2127. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23088-L23105` → after: `L23088-L23105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23088-L23105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23088-L23105) · [Before (L23088-L23105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23088-L23105)

```diff
-     start: gb,
-     end: lb,
-     facts: Lb,
-     before: Ib,
-     clause: Ob
-   } = wb;
-   const Ub = jv(Lb),
-     tb = bb.slice(lb),
-     Cb = "sessions" === Ub ? (eb ? Iv : lv).exec(tb) : "players" !== Ub || eb ? null : Lv.exec(tb),
-     Eb = null === Cb && "sessions" === Ub && /^(?:players|people|kids)$/i.test(null !== (Hb = null === (pb = tv.exec(Ib)) || void 0 === pb ? void 0 : pb[1]) && void 0 !== Hb ? Hb : "");
-   if (null === Cb && !Eb || null === Ub) return [];
-   const Fb = null !== Cb && void 0 !== Cb ? Cb : ["", eb ? " " : " of ", ""],
-     Bb = /\ball\b/i.test(Fb[2]) ? "all " : "",
-     sb = `${Fb[1]}${Bb}${"sessions"===Ub?Mb.sessionsWord:Ub}`;
-   if ("players" === Ub) return [{
-     start: lb,
- ... (2 more removed lines; see GitHub link above)
+     start: Dt,
+     end: Qt,
+     facts: Ct,
+     before: Jt,
+     clause: Vt
+   } = jt;
+   const pt = Hh(Ct),
+     It = tt.slice(Qt),
+     Tt = "sessions" === pt ? (dt ? nh : Ih).exec(It) : "players" !== pt || dt ? null : Th.exec(It),
+     nt = null === Tt && "sessions" === pt && /^(?:players|people|kids)$/i.test(null !== (qt = null === (Kt = ih.exec(Jt)) || void 0 === Kt ? void 0 : Kt[1]) && void 0 !== qt ? qt : "");
+   if (null === Tt && !nt || null === pt) return [];
+   const ot = null !== Tt && void 0 !== Tt ? Tt : ["", dt ? " " : " of ", ""],
+     rt = /\ball\b/i.test(ot[2]) ? "all " : "",
+     it = `${ot[1]}${rt}${"sessions"===pt?bt.sessionsWord:pt}`;
+   if ("players" === pt) return [{
+     start: Qt,
+ ... (2 more added lines; see GitHub link above)
```

#### 2128. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23108-L23112` → after: `L23108-L23112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23108-L23112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23108-L23112) · [Before (L23108-L23112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23108-L23112)

```diff
-   const mb = sv.test(Ob) || Mb.facts.stepNames.some((bb => zv(Ob, bb))) || /^\s*\([^)]*\bplayers\b/i.test(tb.slice(Fb[0].length)),
-     hb = tb.slice(Fb[0].length),
-     zb = Uv.find((bb => {
-       let [wb] = bb;
-       return wb.test(hb)
+   const Rt = Yh.test(Vt) || bt.facts.stepNames.some((tt => Oh(Vt, tt))) || /^\s*\([^)]*\bplayers\b/i.test(It.slice(ot[0].length)),
+     zt = It.slice(ot[0].length),
+     lt = rh.find((tt => {
+       let [jt] = tt;
+       return jt.test(zt)
```

#### 2129. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23114-L23123` → after: `L23114-L23123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23114-L23123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23114-L23123) · [Before (L23114-L23123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23114-L23123)

```diff
-   if (mb || void 0 === zb && (Eb || /^\s+who\b/i.test(hb))) return [];
-   const Xb = bb.slice(0, gb),
-     xb = null !== (Vb = null === zb || void 0 === zb ? void 0 : zb[2]) && void 0 !== Vb ? Vb : Cv.test(Xb) ? "stayed" : Ev.test(Xb) ? "left" : null;
-   if (eb && null === xb) return [];
-   const jb = Lb.map((bb => "sessions" === bb.noun ? bb.side : null));
-   if (!(null === xb || jb.includes(xb) && jb.every((bb => null === bb || bb === xb)))) return [];
-   if (void 0 === zb) return [{
-     start: lb,
-     end: lb + Fb[0].length,
-     text: sb,
+   if (Rt || void 0 === lt && (nt || /^\s+who\b/i.test(zt))) return [];
+   const Bt = tt.slice(0, Dt),
+     Yt = null !== (Wt = null === lt || void 0 === lt ? void 0 : lt[2]) && void 0 !== Wt ? Wt : Rh.test(Bt) ? "stayed" : zh.test(Bt) ? "left" : null;
+   if (dt && null === Yt) return [];
+   const Nt = Ct.map((tt => "sessions" === tt.noun ? tt.side : null));
+   if (!(null === Yt || Nt.includes(Yt) && Nt.every((tt => null === tt || tt === Yt)))) return [];
+   if (void 0 === lt) return [{
+     start: Qt,
+     end: Qt + ot[0].length,
+     text: it,
```

#### 2130. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23126` → after: `L23126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23126) · [Before (L23126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23126)

```diff
-   const [Kb, rb] = zb, Rb = Kb.exec(hb);
+   const [vt, Ot] = lt, St = vt.exec(zt);
```

#### 2131. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23128-L23130` → after: `L23128-L23130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23128-L23130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23128-L23130) · [Before (L23128-L23130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23128-L23130)

```diff
-     start: lb,
-     end: lb + Fb[0].length + Rb[0].length,
-     text: `${sb}${Rb[1]}${/\bwho\b/i.test(Rb[0])?"that ":""}${rb}`,
+     start: Qt,
+     end: Qt + ot[0].length + St[0].length,
+     text: `${it}${St[1]}${/\bwho\b/i.test(St[0])?"that ":""}${Ot}`,
```

#### 2132. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23135-L23138` → after: `L23135-L23138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23135-L23138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23135-L23138) · [Before (L23135-L23138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23135-L23138)

```diff
- function Av(bb) {
-   var wb;
-   const Mb = /^(\d[\d,]*)(\.\d+)?([kK])?$/.exec(bb);
-   return null === Mb || void 0 !== Mb[2] && void 0 === Mb[3] ? null : Math.round(Number(`${Mb[1].replace(/,/g,"")}${null!==(wb=Mb[2])&&void 0!==wb?wb:""}`) * (void 0 === Mb[3] ? 1 : 1e3))
+ function Zh(tt) {
+   var jt;
+   const bt = /^(\d[\d,]*)(\.\d+)?([kK])?$/.exec(tt);
+   return null === bt || void 0 !== bt[2] && void 0 === bt[3] ? null : Math.round(Number(`${bt[1].replace(/,/g,"")}${null!==(jt=bt[2])&&void 0!==jt?jt:""}`) * (void 0 === bt[3] ? 1 : 1e3))
```

#### 2133. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23140-L23145` → after: `L23140-L23145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23140-L23145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23140-L23145) · [Before (L23140-L23145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23140-L23145)

```diff
- const Wv = /\b(?:all[- ]time|ever|total|in total|since logging|altogether|so far)\b/i,
-   Jv = /\b(?:(?:this|a|per|past|last|that|each|every)\s+(?:week|7 days)|weekly)\b/i,
-   Sv = /\b(?:(?:this|per|past|last|each|every)\s+(?:day|month|\d+\s+days?)|today|yesterday|daily|monthly)\b/i,
-   Nv = /^\s*(?:seconds?|secs?|s\b|minutes?|mins?|hours?|days?|blocks?|coins?|gold|hp|damage|times|x\b|y\b|z\b)/i,
-   vv = /\b[xyz]\s*[:=]?\s*-?$/i,
-   Qv = /^\s+(?:of\s+(?:your|the|all|these|those|my)\s+)?(?:[A-Za-z_]+\s+)?(?:players?|people|kids|deaths?|kills?)\b/i;
+ const Ph = /\b(?:all[- ]time|ever|total|in total|since logging|altogether|so far)\b/i,
+   uh = /\b(?:(?:this|a|per|past|last|that|each|every)\s+(?:week|7 days)|weekly)\b/i,
+   gh = /\b(?:(?:this|per|past|last|each|every)\s+(?:day|month|\d+\s+days?)|today|yesterday|daily|monthly)\b/i,
+   Xh = /^\s*(?:seconds?|secs?|s\b|minutes?|mins?|hours?|days?|blocks?|coins?|gold|hp|damage|times|x\b|y\b|z\b)/i,
+   Eh = /\b[xyz]\s*[:=]?\s*-?$/i,
+   Fh = /^\s+(?:of\s+(?:your|the|all|these|those|my)\s+)?(?:[A-Za-z_]+\s+)?(?:players?|people|kids|deaths?|kills?)\b/i;
```

#### 2134. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23147-L23150` → after: `L23147-L23150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23147-L23150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23147-L23150) · [Before (L23147-L23150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23147-L23150)

```diff
- function Gv(bb, wb, Mb) {
-   var eb;
-   const Hb = Qv.exec(bb.slice(wb)),
-     pb = wb + (null !== (eb = null === Hb || void 0 === Hb ? void 0 : Hb[0].length) && void 0 !== eb ? eb : 0);
+ function yh(tt, jt, bt) {
+   var dt;
+   const qt = Fh.exec(tt.slice(jt)),
+     Kt = jt + (null !== (dt = null === qt || void 0 === qt ? void 0 : qt[0].length) && void 0 !== dt ? dt : 0);
```

#### 2135. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23152-L23154` → after: `L23152-L23154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23152-L23154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23152-L23154) · [Before (L23152-L23154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23152-L23154)

```diff
-     start: pb,
-     end: pb,
-     text: ")" === bb[pb] ? `, ${Mb}` : ` (${Mb})`,
+     start: Kt,
+     end: Kt,
+     text: ")" === tt[Kt] ? `, ${bt}` : ` (${bt})`,
```

#### 2136. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23158-L23159` → after: `L23158-L23159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23158-L23159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23158-L23159) · [Before (L23158-L23159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23158-L23159)

```diff
- const qv = /(?:->|\u2192|=>|\bto|\bfrom|\bby|\babout|\baround|\broughly|\bnearly|\balmost|\bover|\bunder|~)[\s*_]*$/i,
-   av = /^[\s*_]*(?:->|\u2192|=>|more\b|extra\b|fewer\b|additional\b|less\b)/i;
+ const Lh = /(?:->|\u2192|=>|\bto|\bfrom|\bby|\babout|\baround|\broughly|\bnearly|\balmost|\bover|\bunder|~)[\s*_]*$/i,
+   kh = /^[\s*_]*(?:->|\u2192|=>|more\b|extra\b|fewer\b|additional\b|less\b)/i;
```

#### 2137. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23161-L23162` → after: `L23161-L23162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23161-L23162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23161-L23162) · [Before (L23161-L23162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23161-L23162)

```diff
- function iv(bb, wb) {
-   return wb ? String(bb) : bb.toLocaleString("en-US")
+ function fh(tt, jt) {
+   return jt ? String(tt) : tt.toLocaleString("en-US")
```

#### 2138. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23164` → after: `L23164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23164) · [Before (L23164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23164)

```diff
- const uv = {
+ const wh = {
```

#### 2139. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23174-L23178` → after: `L23174-L23178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23174-L23178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23174-L23178) · [Before (L23174-L23178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23174-L23178)

```diff
-   dv = /\b(return|returns|returned|returning|come back|comes back|came back|coming back)(?:\s+to\s+play)?\s+((?:about|around|nearly)\s+)?$/i,
-   Pv = /^(\s+)(?:returns|return visits|comebacks)(?=\s+(?:per|a|each|for each)\s+(?:player|person)\b)/i,
-   nv = /^(\s+more\s+)(?:players|people)\s+(?:come back|return)\b/i;
- const yv = [function(bb, wb) {
-   return aY(bb, wb.goodStages).flatMap((Mb => {
+   Ah = /\b(return|returns|returned|returning|come back|comes back|came back|coming back)(?:\s+to\s+play)?\s+((?:about|around|nearly)\s+)?$/i,
+   tZ = /^(\s+)(?:returns|return visits|comebacks)(?=\s+(?:per|a|each|for each)\s+(?:player|person)\b)/i,
+   jZ = /^(\s+more\s+)(?:players|people)\s+(?:come back|return)\b/i;
+ const bZ = [function(tt, jt) {
+   return LH(tt, jt.goodStages).flatMap((bt => {
```

#### 2140. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23180-L23188` → after: `L23180-L23188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23180-L23188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23180-L23188) · [Before (L23180-L23188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23180-L23188)

```diff
-       start: eb,
-       end: Hb
-     } = Mb;
-     const pb = bb.slice(eb, Hb),
-       Vb = /^(?:many|a\s+lot\s+of|lots\s+of)\b/i.exec(pb);
-     if (null !== Vb) return [{
-       start: eb,
-       end: eb + Vb[0].length,
-       text: Yv("some", pb),
+       start: dt,
+       end: qt
+     } = bt;
+     const Kt = tt.slice(dt, qt),
+       Wt = /^(?:many|a\s+lot\s+of|lots\s+of)\b/i.exec(Kt);
+     if (null !== Wt) return [{
+       start: dt,
+       end: dt + Wt[0].length,
+       text: Gh("some", Kt),
```

#### 2141. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23191-L23199` → after: `L23191-L23199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23191-L23199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23191-L23199) · [Before (L23191-L23199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23191-L23199)

```diff
-     const gb = /^(?:the\s+)?(?:most|majority)(\s+of)?(.*)$/is.exec(pb);
-     if (null === gb) return [];
-     const lb = gb[2],
-       Lb = /^\s*\(\s*(\d+(?:\.\d+)?)%\s*\)/.exec(bb.slice(Hb));
-     if (null !== Lb && "sessions" === jv(xv(wb.facts, Lb[1])) && function(bb, wb, Mb, eb, Hb) {
-         const pb = bb.slice(Mb),
-           Vb = Uv.find((bb => {
-             let [wb] = bb;
-             return wb.test(pb)
+     const Dt = /^(?:the\s+)?(?:most|majority)(\s+of)?(.*)$/is.exec(Kt);
+     if (null === Dt) return [];
+     const Qt = Dt[2],
+       Ct = /^\s*\(\s*(\d+(?:\.\d+)?)%\s*\)/.exec(tt.slice(qt));
+     if (null !== Ct && "sessions" === Hh(Mh(jt.facts, Ct[1])) && function(tt, jt, bt, dt, qt) {
+         const Kt = tt.slice(bt),
+           Wt = rh.find((tt => {
+             let [jt] = tt;
+             return jt.test(Kt)
```

#### 2142. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23201-L23212` → after: `L23201-L23212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23201-L23212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23201-L23212) · [Before (L23201-L23212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23201-L23212)

```diff
-           gb = /[,;:](?=\s)|[.!?](?!\d)/.exec(pb),
-           lb = pb.slice(0, null === gb ? pb.length : gb.index),
-           Lb = sv.test(lb) || Hb.facts.stepNames.some((bb => zv(lb, bb))),
-           Ib = xv(Hb.facts, eb).map((bb => "sessions" === bb.noun ? bb.side : null));
-         if (void 0 === Vb || Lb || !Ib.every((bb => null === bb || bb === Vb[2]))) return !1;
-         const Ob = `${bb.slice(0,wb)}${eb}% of players${bb.slice(Mb)}`,
-           Ub = Zv(Ob, Hb).find((bb => bb.start === wb));
-         return void 0 !== Ub && fv(Ob, Ub, Hb, !1).length > 0
-       }(bb, eb, Hb + Lb[0].length, Lb[1], wb)) return [{
-       start: eb,
-       end: Hb + Lb[0].length,
-       text: `${Lb[1]}% of players`,
+           Dt = /[,;:](?=\s)|[.!?](?!\d)/.exec(Kt),
+           Qt = Kt.slice(0, null === Dt ? Kt.length : Dt.index),
+           Ct = Yh.test(Qt) || qt.facts.stepNames.some((tt => Oh(Qt, tt))),
+           Jt = Mh(qt.facts, dt).map((tt => "sessions" === tt.noun ? tt.side : null));
+         if (void 0 === Wt || Ct || !Jt.every((tt => null === tt || tt === Wt[2]))) return !1;
+         const Vt = `${tt.slice(0,jt)}${dt}% of players${tt.slice(bt)}`,
+           pt = xh(Vt, qt).find((tt => tt.start === jt));
+         return void 0 !== pt && hh(Vt, pt, qt, !1).length > 0
+       }(tt, dt, qt + Ct[0].length, Ct[1], jt)) return [{
+       start: dt,
+       end: qt + Ct[0].length,
+       text: `${Ct[1]}% of players`,
```

#### 2143. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23215-L23219` → after: `L23215-L23219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23215-L23219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23215-L23219) · [Before (L23215-L23219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23215-L23219)

```diff
-     const Ib = (0, Gp.d)(function(bb, wb) {
-         return bb.slice(...(0, Qp.M)(bb, wb))
-       }(bb, eb), pv, Gp.m).map((bb => Number(bb[1]))),
-       Ob = null === Lb ? Math.max(...Ib) : Number(Lb[1]),
-       Ub = /^\s+(?:your|the|all|these|those|my|them)\b/i.test(lb);
+     const Jt = (0, gK.f)(function(tt, jt) {
+         return tt.slice(...(0, uK.P)(tt, jt))
+       }(tt, dt), Jh, gK.o).map((tt => Number(tt[1]))),
+       Vt = null === Ct ? Math.max(...Jt) : Number(Ct[1]),
+       pt = /^\s+(?:your|the|all|these|those|my|them)\b/i.test(Qt);
```

#### 2144. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23221-L23223` → after: `L23221-L23223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23221-L23223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23221-L23223) · [Before (L23221-L23223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23221-L23223)

```diff
-       start: eb,
-       end: Hb,
-       text: Yv((Ob >= 45 ? "nearly half of" : Ob >= 30 ? Ub ? "many of" : "many" : Ub ? "some of" : "some") + lb, pb),
+       start: dt,
+       end: qt,
+       text: Gh((Vt >= 45 ? "nearly half of" : Vt >= 30 ? pt ? "many of" : "many" : pt ? "some of" : "some") + Qt, Kt),
```

#### 2145. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23227-L23234` → after: `L23227-L23234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23227-L23234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23227-L23234) · [Before (L23227-L23234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23227-L23234)

```diff
- }, function(bb, wb) {
-   const Mb = [...wb.facts.shares].flatMap((bb => {
-     let [wb, Mb] = bb;
-     return Mb.flatMap((bb => {
-       if ("players" !== bb.noun || null === bb.step) return [];
-       const Mb = [bb.step.from, bb.step.to].flatMap((bb => {
-         const wb = null === bb || void 0 === bb ? void 0 : bb.split(": ")[1];
-         return null === bb ? [] : void 0 !== wb && /^[a-z_]{4,}$/i.test(wb) ? [bb, wb] : [bb]
+ }, function(tt, jt) {
+   const bt = [...jt.facts.shares].flatMap((tt => {
+     let [jt, bt] = tt;
+     return bt.flatMap((tt => {
+       if ("players" !== tt.noun || null === tt.step) return [];
+       const bt = [tt.step.from, tt.step.to].flatMap((tt => {
+         const jt = null === tt || void 0 === tt ? void 0 : tt.split(": ")[1];
+         return null === tt ? [] : void 0 !== jt && /^[a-z_]{4,}$/i.test(jt) ? [tt, jt] : [tt]
```

#### 2146. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23237-L23238` → after: `L23237-L23238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23237-L23238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23237-L23238) · [Before (L23237-L23238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23237-L23238)

```diff
-         value: wb,
-         names: Mb
+         value: jt,
+         names: bt
```

#### 2147. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23240-L23241` → after: `L23240-L23241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23240-L23241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23240-L23241) · [Before (L23240-L23241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23240-L23241)

```diff
-         value: 100 - wb,
-         names: Mb
+         value: 100 - jt,
+         names: bt
```

#### 2148. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23245-L23246` → after: `L23245-L23246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23245-L23246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23245-L23246) · [Before (L23245-L23246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23245-L23246)

```diff
-   return XS(bb, wb.facts.timeMarks, Mb, zv).map((bb => ({
-     ...bb,
+   return SG(tt, jt.facts.timeMarks, bt, Oh).map((tt => ({
+     ...tt,
```

#### 2149. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23249-L23253` → after: `L23249-L23253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23249-L23253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23249-L23253) · [Before (L23249-L23253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23249-L23253)

```diff
- }, function(bb, wb) {
-   return [...Zv(bb, wb).flatMap((Mb => fv(bb, Mb, wb, !1))), ...Zv(bb, wb, !0).flatMap((Mb => fv(bb, Mb, wb, !0)))]
- }, function(bb, wb) {
-   return Zv(bb, wb).flatMap((Mb => {
-     var eb;
+ }, function(tt, jt) {
+   return [...xh(tt, jt).flatMap((bt => hh(tt, bt, jt, !1))), ...xh(tt, jt, !0).flatMap((bt => hh(tt, bt, jt, !0)))]
+ }, function(tt, jt) {
+   return xh(tt, jt).flatMap((bt => {
+     var dt;
```

#### 2150. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23255-L23268` → after: `L23255-L23268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23255-L23268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23255-L23268) · [Before (L23255-L23268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23255-L23268)

```diff
-       start: Hb,
-       end: pb,
-       facts: Vb
-     } = Mb;
-     const gb = rv(Vb);
-     if (null === gb || !gb.isLost || null === gb.to) return [];
-     const lb = `\`?(?:${[gb.from,gb.to].flatMap((bb=>null===bb?[]:[mv(bb)])).join("|")})\`?`,
-       Lb = null === (eb = /(\d+)$/.exec(gb.to)) || void 0 === eb ? void 0 : eb[1],
-       Ib = new RegExp(`^((?:\\s+of\\s+${gv}(?:players|people)(?:\\s+(?:who|that)\\s+reach(?:ed)?\\s+${lb})?)?)\\s+(?:(?:then|just|still)\\s+)?(?:quit|quits|leave|leaves|left|stop playing|stops playing|stopped playing|stop|stops|stopped|drop off|drops off|dropped off|drop out|drop … [truncated]
-     if (null === Ib || !Fv.test(bb.slice(pb + Ib[0].length))) return [];
-     return "" === Ib[1] && /^\s+(?:drop|drops)\b/i.test(Ib[0]) && /\b(?:a|the|this|that|its|your)\s+$/i.test(bb.slice(0, Hb)) ? [] : [{
-       start: pb,
-       end: pb + Ib[0].length,
-       text: `${Ib[1]} didn't reach ${Xv(gb.to,wb.markdown)}`,
+       start: qt,
+       end: Kt,
+       facts: Wt
+     } = bt;
+     const Dt = sh(Wt);
+     if (null === Dt || !Dt.isLost || null === Dt.to) return [];
+     const Qt = `\`?(?:${[Dt.from,Dt.to].flatMap((tt=>null===tt?[]:[Nh(tt)])).join("|")})\`?`,
+       Ct = null === (dt = /(\d+)$/.exec(Dt.to)) || void 0 === dt ? void 0 : dt[1],
+       Jt = new RegExp(`^((?:\\s+of\\s+${ph}(?:players|people)(?:\\s+(?:who|that)\\s+reach(?:ed)?\\s+${Qt})?)?)\\s+(?:(?:then|just|still)\\s+)?(?:quit|quits|leave|leaves|left|stop playing|stops playing|stopped playing|stop|stops|stopped|drop off|drops off|dropped off|drop out|drop … [truncated]
+     if (null === Jt || !lh.test(tt.slice(Kt + Jt[0].length))) return [];
+     return "" === Jt[1] && /^\s+(?:drop|drops)\b/i.test(Jt[0]) && /\b(?:a|the|this|that|its|your)\s+$/i.test(tt.slice(0, qt)) ? [] : [{
+       start: Kt,
+       end: Kt + Jt[0].length,
+       text: `${Jt[1]} didn't reach ${Sh(Dt.to,jt.markdown)}`,
```

#### 2151. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23272-L23274` → after: `L23272-L23274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23272-L23274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23272-L23274) · [Before (L23272-L23274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23272-L23274)

```diff
- }, function(bb, wb) {
-   return Zv(bb, wb).flatMap((Mb => {
-     var eb, Hb;
+ }, function(tt, jt) {
+   return xh(tt, jt).flatMap((bt => {
+     var dt, qt;
```

#### 2152. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23276-L23290` → after: `L23276-L23290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23276-L23290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23276-L23290) · [Before (L23276-L23290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23276-L23290)

```diff
-       end: pb,
-       facts: Vb,
-       sentence: gb
-     } = Mb;
-     const lb = rv(Vb),
-       Lb = new RegExp(`^(\\s+of\\s+)${gv}(players|people)\\b(?!['\u2019])(?!\\s+(?:who|that|at|from|on|in|of|reaching)\\b)`, "i").exec(bb.slice(pb));
-     if (null === lb || null === lb.from || null === lb.to || null === Lb) return [];
-     const Ib = Kv(lb.to),
-       Ob = wb.facts.stepNames.some((bb => Kv(bb) !== Ib && zv(gb, bb))),
-       Ub = null === (eb = /(\d+)$/.exec(lb.from)) || void 0 === eb ? void 0 : eb[1],
-       tb = void 0 !== Ub && new RegExp(`\\b(?:after|from|between|past|beyond|once)\\b(?:[^.!?]{0,24}[^.!?\\d])?${Ub}(?![\\d%])`, "i").test(gb);
-     if (!zv(gb, lb.to) || Ob || tb || Bv.test(gb)) return [];
-     const Cb = hv(gb, lb.to, "i")[0][0],
-       Eb = /^[^:`]*$/.test(lb.from) ? lb.from : null === (Hb = /^(.+?):\s*(\d+)$/.exec(lb.from)) || void 0 === Hb ? void 0 : Hb.slice(1).join(" "),
-       Fb = void 0 === Eb || /[:`]/.test(Cb) ? Xv(lb.from, wb.markdown) : Eb;
+       end: Kt,
+       facts: Wt,
+       sentence: Dt
+     } = bt;
+     const Qt = sh(Wt),
+       Ct = new RegExp(`^(\\s+of\\s+)${ph}(players|people)\\b(?!['\u2019])(?!\\s+(?:who|that|at|from|on|in|of|reaching)\\b)`, "i").exec(tt.slice(Kt));
+     if (null === Qt || null === Qt.from || null === Qt.to || null === Ct) return [];
+     const Jt = ch(Qt.to),
+       Vt = jt.facts.stepNames.some((tt => ch(tt) !== Jt && Oh(Dt, tt))),
+       pt = null === (dt = /(\d+)$/.exec(Qt.from)) || void 0 === dt ? void 0 : dt[1],
+       It = void 0 !== pt && new RegExp(`\\b(?:after|from|between|past|beyond|once)\\b(?:[^.!?]{0,24}[^.!?\\d])?${pt}(?![\\d%])`, "i").test(Dt);
+     if (!Oh(Dt, Qt.to) || Vt || It || Bh.test(Dt)) return [];
+     const Tt = vh(Dt, Qt.to, "i")[0][0],
+       nt = /^[^:`]*$/.test(Qt.from) ? Qt.from : null === (qt = /^(.+?):\s*(\d+)$/.exec(Qt.from)) || void 0 === qt ? void 0 : qt.slice(1).join(" "),
+       ot = void 0 === nt || /[:`]/.test(Tt) ? Sh(Qt.from, jt.markdown) : nt;
```

#### 2153. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23292-L23294` → after: `L23292-L23294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23292-L23294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23292-L23294) · [Before (L23292-L23294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23292-L23294)

```diff
-       start: pb,
-       end: pb + Lb[0].length,
-       text: `${Lb[1]}players who reached ${Fb}`,
+       start: Kt,
+       end: Kt + Ct[0].length,
+       text: `${Ct[1]}players who reached ${ot}`,
```

#### 2154. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23298` → after: `L23298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23298) · [Before (L23298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23298)

```diff
- }, function(bb, wb) {
+ }, function(tt, jt) {
```

#### 2155. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23300-L23304` → after: `L23300-L23304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23300-L23304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23300-L23304) · [Before (L23300-L23304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23300-L23304)

```diff
-     periods: Mb,
-     wholeCounts: eb
-   } = wb.facts, Hb = Dv(bb);
-   return [...Mh(bb, Mb.allTimeCounts, eb, Hb).map((bb => ({
-     ...bb,
+     periods: bt,
+     wholeCounts: dt
+   } = jt.facts, qt = eh(tt);
+   return [...DR(tt, bt.allTimeCounts, dt, qt).map((tt => ({
+     ...tt,
```

#### 2156. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23306-L23307` → after: `L23306-L23307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23306-L23307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23306-L23307) · [Before (L23306-L23307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23306-L23307)

```diff
-   }))), ...ph(bb, eb, Hb).map((bb => ({
-     ...bb,
+   }))), ...CR(tt, dt, qt).map((tt => ({
+     ...tt,
```

#### 2157. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23310-L23312` → after: `L23310-L23312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23310-L23312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23310-L23312) · [Before (L23310-L23312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23310-L23312)

```diff
- }, function(bb, wb) {
-   return sN(bb, wb.facts.eventTimes, Dv(bb)).map((bb => ({
-     ...bb,
+ }, function(tt, jt) {
+   return Yx(tt, jt.facts.eventTimes, eh(tt)).map((tt => ({
+     ...tt,
```

#### 2158. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23315` → after: `L23315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23315) · [Before (L23315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23315)

```diff
- }, function(bb, wb) {
+ }, function(tt, jt) {
```

#### 2159. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23317-L23338` → after: `L23317-L23338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23317-L23338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23317-L23338) · [Before (L23317-L23338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23317-L23338)

```diff
-     checked: Mb,
-     facts: eb
-   } = wb;
-   if (null === Mb) return [];
-   const Hb = Dv(bb);
-   return NB(bb, Mb).flatMap((wb => {
-     var Mb;
-     const pb = wb.index + wb.raw.length;
-     if (wb.isChecked || !cv(wb.index, pb, Hb)) return [];
-     if (qv.test(bb.slice(Math.max(0, wb.index - 20), wb.index)) || av.test(bb.slice(pb)) || tS(bb, wb.index, pb)) return [];
-     const Vb = wb.raw.endsWith("%"),
-       gb = Vb ? Number(wb.raw.slice(0, -1)) : Av(wb.raw);
-     if (null === gb || !Vb && (gb < 1e3 || /k$/i.test(wb.raw))) return [];
-     const lb = (Vb ? [...eb.shares.keys()] : [...eb.periods.counts]).filter((bb => Vb ? Math.abs(bb - gb) <= 2 : Math.abs(bb - gb) <= .03 * bb)),
-       Lb = Vb && [...eb.shares.keys()].some((bb => Math.abs(100 - bb - gb) < .5));
-     if (1 !== lb.length || Lb) return [];
- ... (6 more removed lines; see GitHub link above)
+     checked: bt,
+     facts: dt
+   } = jt;
+   if (null === bt) return [];
+   const qt = eh(tt);
+   return Xo(tt, bt).flatMap((jt => {
+     var bt;
+     const Kt = jt.index + jt.raw.length;
+     if (jt.isChecked || !Uh(jt.index, Kt, qt)) return [];
+     if (Lh.test(tt.slice(Math.max(0, jt.index - 20), jt.index)) || kh.test(tt.slice(Kt)) || iG(tt, jt.index, Kt)) return [];
+     const Wt = jt.raw.endsWith("%"),
+       Dt = Wt ? Number(jt.raw.slice(0, -1)) : Zh(jt.raw);
+     if (null === Dt || !Wt && (Dt < 1e3 || /k$/i.test(jt.raw))) return [];
+     const Qt = (Wt ? [...dt.shares.keys()] : [...dt.periods.counts]).filter((tt => Wt ? Math.abs(tt - Dt) <= 2 : Math.abs(tt - Dt) <= .03 * tt)),
+       Ct = Wt && [...dt.shares.keys()].some((tt => Math.abs(100 - tt - Dt) < .5));
+     if (1 !== Qt.length || Ct) return [];
+ ... (6 more added lines; see GitHub link above)
```

#### 2160. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23342` → after: `L23342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23342) · [Before (L23342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23342)

```diff
- }, function(bb, wb) {
+ }, function(tt, jt) {
```

#### 2161. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23344-L23355` → after: `L23344-L23355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23344-L23355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23344-L23355) · [Before (L23344-L23355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23344-L23355)

```diff
-     allTimeCounts: Mb,
-     weeklyCounts: eb
-   } = wb.facts.periods;
-   if (0 === Mb.size) return [];
-   const Hb = Dv(bb),
-     pb = NB(bb, new Set).flatMap((bb => {
-       const wb = Av(bb.raw),
-         Mb = bb.index + bb.raw.length;
-       return null !== wb && cv(bb.index, Mb, Hb) ? [{
-         ...bb,
-         value: wb,
-         end: Mb
+     allTimeCounts: bt,
+     weeklyCounts: dt
+   } = jt.facts.periods;
+   if (0 === bt.size) return [];
+   const qt = eh(tt),
+     Kt = Xo(tt, new Set).flatMap((tt => {
+       const jt = Zh(tt.raw),
+         bt = tt.index + tt.raw.length;
+       return null !== jt && Uh(tt.index, bt, qt) ? [{
+         ...tt,
+         value: jt,
+         end: bt
```

#### 2162. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23358-L23366` → after: `L23358-L23366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23358-L23366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23358-L23366) · [Before (L23358-L23366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23358-L23366)

```diff
-     Vb = [],
-     gb = new Set;
-   for (const lb of pb) {
-     const [wb, Hb] = (0, Qp.M)(bb, lb.index), Lb = bb.slice(wb, Hb), Ib = wb + Math.max(0, ...[...bb.slice(wb, lb.index).matchAll(/[,;:]\s/g)].map((bb => bb.index + 2))), Ob = /[,;:]\s/.exec(bb.slice(lb.end, Hb)), Ub = bb.slice(Ib, null === Ob ? Hb : lb.end + Ob.index), tb = Wv.t … [truncated]
-     if (Mb.has(lb.value) && !tb && !Cb && !/^\s*\(?\s*all[- ]time/i.test(bb.slice(lb.end)) && (Vb.push(Gv(bb, lb.end, "all time")), !gb.has(wb) && !Jv.test(Lb))) {
-       gb.add(wb);
-       for (const Mb of pb) {
-         const pb = Mb.value >= 100 && !Nv.test(bb.slice(Mb.end));
-         Mb.index >= wb && Mb.end <= Hb && eb.has(Mb.value) && pb && Vb.push(Gv(bb, Mb.end, "this week"))
+     Wt = [],
+     Dt = new Set;
+   for (const Qt of Kt) {
+     const [jt, qt] = (0, uK.P)(tt, Qt.index), Ct = tt.slice(jt, qt), Jt = jt + Math.max(0, ...[...tt.slice(jt, Qt.index).matchAll(/[,;:]\s/g)].map((tt => tt.index + 2))), Vt = /[,;:]\s/.exec(tt.slice(Qt.end, qt)), pt = tt.slice(Jt, null === Vt ? qt : Qt.end + Vt.index), It = Ph.t … [truncated]
+     if (bt.has(Qt.value) && !It && !Tt && !/^\s*\(?\s*all[- ]time/i.test(tt.slice(Qt.end)) && (Wt.push(yh(tt, Qt.end, "all time")), !Dt.has(jt) && !uh.test(Ct))) {
+       Dt.add(jt);
+       for (const bt of Kt) {
+         const Kt = bt.value >= 100 && !Xh.test(tt.slice(bt.end));
+         bt.index >= jt && bt.end <= qt && dt.has(bt.value) && Kt && Wt.push(yh(tt, bt.end, "this week"))
```

#### 2163. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23370-L23371` → after: `L23370-L23371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23370-L23371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23370-L23371) · [Before (L23370-L23371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23370-L23371)

```diff
-   return Vb
- }, function(bb, wb) {
+   return Wt
+ }, function(tt, jt) {
```

#### 2164. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23373-L23389` → after: `L23373-L23389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23373-L23389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23373-L23389) · [Before (L23373-L23389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23373-L23389)

```diff
-     playsPerPlayer: Mb,
-     playsPerPlayerShares: eb
-   } = wb.facts.periods;
-   if (0 === Mb.size) return [];
-   const Hb = Dv(bb);
-   return (0, Gp.d)(bb, /(\d+(?:\.\d+)?)(%?)/g, Gp.m).flatMap((wb => {
-     var pb, Vb, gb;
-     const lb = Number(wb[1]),
-       Lb = wb.index + wb[0].length;
-     if (!cv(wb.index, Lb, Hb)) return [];
-     const Ib = bb.slice(Lb);
-     if ("%" === wb[2]) {
-       const bb = eb.has(lb) ? nv.exec(Ib) : null;
-       return null === bb ? [] : [{
-         start: Lb,
-         end: Lb + bb[0].length,
- ... (1 more removed lines; see GitHub link above)
+     playsPerPlayer: bt,
+     playsPerPlayerShares: dt
+   } = jt.facts.periods;
+   if (0 === bt.size) return [];
+   const qt = eh(tt);
+   return (0, gK.f)(tt, /(\d+(?:\.\d+)?)(%?)/g, gK.o).flatMap((jt => {
+     var Kt, Wt, Dt;
+     const Qt = Number(jt[1]),
+       Ct = jt.index + jt[0].length;
+     if (!Uh(jt.index, Ct, qt)) return [];
+     const Jt = tt.slice(Ct);
+     if ("%" === jt[2]) {
+       const tt = dt.has(Qt) ? jZ.exec(Jt) : null;
+       return null === tt ? [] : [{
+         start: Ct,
+         end: Ct + tt[0].length,
+ ... (1 more added lines; see GitHub link above)
```

#### 2165. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23393-L23399` → after: `L23393-L23399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23393-L23399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23393-L23399) · [Before (L23393-L23399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23393-L23399)

```diff
-     const Ob = 10 ** (null !== (pb = null === (Vb = wb[1].split(".")[1]) || void 0 === Vb ? void 0 : Vb.length) && void 0 !== pb ? pb : 0);
-     if (![...Mb].some((bb => Math.round(bb * Ob) === Math.round(lb * Ob)))) return [];
-     const Ub = Pv.exec(Ib);
-     if (null !== Ub) return [{
-       start: Lb,
-       end: Lb + Ub[0].length,
-       text: `${Ub[1]}plays`,
+     const Vt = 10 ** (null !== (Kt = null === (Wt = jt[1].split(".")[1]) || void 0 === Wt ? void 0 : Wt.length) && void 0 !== Kt ? Kt : 0);
+     if (![...bt].some((tt => Math.round(tt * Vt) === Math.round(Qt * Vt)))) return [];
+     const pt = tZ.exec(Jt);
+     if (null !== pt) return [{
+       start: Ct,
+       end: Ct + pt[0].length,
+       text: `${pt[1]}plays`,
```

#### 2166. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23402-L23404` → after: `L23402-L23404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23402-L23404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23402-L23404) · [Before (L23402-L23404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23402-L23404)

```diff
-     const tb = /^\s+times\b(?!\s+(?:the|as|more|less|a)\b)/i.test(Ib) ? dv.exec(bb.slice(0, wb.index)) : null;
-     if (null === tb) return [];
-     const Cb = uv[tb[1].toLowerCase().replace(/\s+/g, " ")];
+     const It = /^\s+times\b(?!\s+(?:the|as|more|less|a)\b)/i.test(Jt) ? Ah.exec(tt.slice(0, jt.index)) : null;
+     if (null === It) return [];
+     const Tt = wh[It[1].toLowerCase().replace(/\s+/g, " ")];
```

#### 2167. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23406-L23408` → after: `L23406-L23408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23406-L23408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23406-L23408) · [Before (L23406-L23408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23406-L23408)

```diff
-       start: wb.index - tb[0].length,
-       end: wb.index,
-       text: `${Yv(Cb,tb[1])} ${null!==(gb=tb[2])&&void 0!==gb?gb:""}`,
+       start: jt.index - It[0].length,
+       end: jt.index,
+       text: `${Gh(Tt,It[1])} ${null!==(Dt=It[2])&&void 0!==Dt?Dt:""}`,
```

#### 2168. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23414-L23417` → after: `L23414-L23417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23414-L23417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23414-L23417) · [Before (L23414-L23417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23414-L23417)

```diff
- function ov(bb, wb) {
-   const Mb = bb.split("\n");
-   let eb = !1;
-   return Mb.map(((bb, Hb) => ZI.test(bb) ? (eb = !eb && fI(Mb, Hb, Mb.length), bb) : eb ? bb : wb(bb))).join("\n")
+ function dZ(tt, jt) {
+   const bt = tt.split("\n");
+   let dt = !1;
+   return bt.map(((tt, qt) => sC.test(tt) ? (dt = !dt && mC(bt, qt, bt.length), tt) : dt ? tt : jt(tt))).join("\n")
```

#### 2169. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23420-L23425` → after: `L23420-L23425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23420-L23425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23420-L23425) · [Before (L23420-L23425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23420-L23425)

```diff
- function Tv(bb, wb, Mb) {
-   const eb = [],
-     Hb = {
-       facts: wb,
-       goodStages: Mb,
-       markdown: bb,
+ function qZ(tt, jt, bt) {
+   const dt = [],
+     qt = {
+       facts: jt,
+       goodStages: bt,
+       markdown: tt,
```

#### 2170. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23429-L23440` → after: `L23429-L23440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23429-L23440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23429-L23440) · [Before (L23429-L23440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23429-L23440)

```diff
-     pb = ov(bb, (bb => yv.reduce(((bb, wb) => function(bb, wb, Mb) {
-       const eb = Dv(bb);
-       let Hb = "",
-         pb = 0;
-       for (const Vb of [...wb].sort(((bb, wb) => bb.start - wb.start))) {
-         if (Vb.start < pb || !cv(Vb.start, Vb.end, eb)) continue;
-         const wb = bb.slice(Vb.start, Vb.end);
-         wb !== Vb.text && (Mb.push({
-           kind: Vb.kind,
-           from: wb.trim(),
-           to: Vb.text.trim()
-         }), Hb += bb.slice(pb, Vb.start) + Vb.text, pb = Vb.end)
+     Kt = dZ(tt, (tt => bZ.reduce(((tt, jt) => function(tt, jt, bt) {
+       const dt = eh(tt);
+       let qt = "",
+         Kt = 0;
+       for (const Wt of [...jt].sort(((tt, jt) => tt.start - jt.start))) {
+         if (Wt.start < Kt || !Uh(Wt.start, Wt.end, dt)) continue;
+         const jt = tt.slice(Wt.start, Wt.end);
+         jt !== Wt.text && (bt.push({
+           kind: Wt.kind,
+           from: jt.trim(),
+           to: Wt.text.trim()
+         }), qt += tt.slice(Kt, Wt.start) + Wt.text, Kt = Wt.end)
```

#### 2171. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23442-L23443` → after: `L23442-L23443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23442-L23443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23442-L23443) · [Before (L23442-L23443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23442-L23443)

```diff
-       return Hb + bb.slice(pb)
-     }(bb, wb(bb, Hb), eb)), bb)));
+       return qt + tt.slice(Kt)
+     }(tt, jt(tt, qt), dt)), tt)));
```

#### 2172. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23445-L23461` → after: `L23445-L23461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23445-L23461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23445-L23461) · [Before (L23445-L23461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23445-L23461)

```diff
-     markdown: pb,
-     repairs: eb
-   }
- }
- const kv = /^\s*(?:(?:of|the|your|all|new|more|fewer|unique|daily|returning|other|active|real|extra)\s+){0,3}(?:players?|sessions?|plays|people|visits|visitors|users|joins|kids)\b/i,
-   bQ = /^\s*(?:(?:more|less|extra|bonus)\s+)?(?:damage|dmg|health|hp|speed|chance|boost|bonus|discount|off|faster|slower|cheaper|stronger|weaker|knockback|cooldown|armou?r|defen[cs]e|resistance|heal(?:ing)?|xp|coins?|gold|price|cost|reward)\b/i;
- 
- function wQ(bb, wb) {
-   const Mb = [];
-   return ov(bb, (bb => {
-     const eb = bb.replace(/`[^`\n]+`|\[\[[^\]\n]*\]\]/g, " ");
-     for (const Hb of NB(eb, wb)) {
-       const bb = eb.slice(Hb.index + Hb.raw.length, Hb.index + Hb.raw.length + 40),
-         wb = Hb.raw.endsWith("%") && !bQ.test(bb);
-       Mb.push({
-         isChecked: Hb.isChecked,
- ... (1 more removed lines; see GitHub link above)
+     markdown: Kt,
+     repairs: dt
+   }
+ }
+ const KZ = /^\s*(?:(?:of|the|your|all|new|more|fewer|unique|daily|returning|other|active|real|extra)\s+){0,3}(?:players?|sessions?|plays|people|visits|visitors|users|joins|kids)\b/i,
+   WZ = /^\s*(?:(?:more|less|extra|bonus)\s+)?(?:damage|dmg|health|hp|speed|chance|boost|bonus|discount|off|faster|slower|cheaper|stronger|weaker|knockback|cooldown|armou?r|defen[cs]e|resistance|heal(?:ing)?|xp|coins?|gold|price|cost|reward)\b/i;
+ 
+ function DZ(tt, jt) {
+   const bt = [];
+   return dZ(tt, (tt => {
+     const dt = tt.replace(/`[^`\n]+`|\[\[[^\]\n]*\]\]/g, " ");
+     for (const qt of Xo(dt, jt)) {
+       const tt = dt.slice(qt.index + qt.raw.length, qt.index + qt.raw.length + 40),
+         jt = qt.raw.endsWith("%") && !WZ.test(tt);
+       bt.push({
+         isChecked: qt.isChecked,
+ ... (1 more added lines; see GitHub link above)
```

#### 2173. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23464-L23465` → after: `L23464-L23465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23464-L23465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23464-L23465) · [Before (L23464-L23465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23464-L23465)

```diff
-     return bb
-   })), Mb
+     return tt
+   })), bt
```

#### 2174. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23468-L23475` → after: `L23468-L23475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23468-L23475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23468-L23475) · [Before (L23468-L23475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23468-L23475)

```diff
- function MQ(bb, wb) {
-   const Mb = bb.split("\n"),
-     eb = [],
-     Hb = [];
-   let pb = !1;
-   for (let Vb = 0; Vb < Mb.length;) {
-     if (ZI.test(Mb[Vb]) && (pb = !pb), pb || !ss.test(Mb[Vb])) {
-       eb.push(Mb[Vb]), Vb++;
+ function aZ(tt, jt) {
+   const bt = tt.split("\n"),
+     dt = [],
+     qt = [];
+   let Kt = !1;
+   for (let Wt = 0; Wt < bt.length;) {
+     if (sC.test(bt[Wt]) && (Kt = !Kt), Kt || !Yr.test(bt[Wt])) {
+       dt.push(bt[Wt]), Wt++;
```

#### 2175. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23479-L23483` → after: `L23479-L23483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23479-L23483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23479-L23483) · [Before (L23479-L23483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23479-L23483)

```diff
-       end: bb,
-       textEnd: gb
-     } = Ds(Mb, Vb), lb = Mb.slice(Vb, gb).join("\n"), Lb = wQ(lb, wb);
-     if (!(Lb.some((bb => bb.isAboutPlayers)) && Lb.every((bb => !bb.isChecked)))) {
-       eb.push(...Mb.slice(Vb, gb)), Vb = gb;
+       end: tt,
+       textEnd: Dt
+     } = mr(bt, Wt), Qt = bt.slice(Wt, Dt).join("\n"), Ct = DZ(Qt, jt);
+     if (!(Ct.some((tt => tt.isAboutPlayers)) && Ct.every((tt => !tt.isChecked)))) {
+       dt.push(...bt.slice(Wt, Dt)), Wt = Dt;
```

#### 2176. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23486-L23488` → after: `L23486-L23488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23486-L23488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23486-L23488) · [Before (L23486-L23488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23486-L23488)

```diff
-     Hb.push(lb);
-     const Ib = /^ */.exec(Mb[Vb])[0].length;
-     for (Vb = bb; Vb < Mb.length && ss.test(Mb[Vb]) && /^ */.exec(Mb[Vb])[0].length > Ib;) Vb = Ds(Mb, Vb).end
+     qt.push(Qt);
+     const Jt = /^ */.exec(bt[Wt])[0].length;
+     for (Wt = tt; Wt < bt.length && Yr.test(bt[Wt]) && /^ */.exec(bt[Wt])[0].length > Jt;) Wt = mr(bt, Wt).end
```

#### 2177. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23491-L23492` → after: `L23491-L23492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23491-L23492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23491-L23492) · [Before (L23491-L23492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23491-L23492)

```diff
-     markdown: eb.join("\n"),
-     dropped: Hb
+     markdown: dt.join("\n"),
+     dropped: qt
```

#### 2178. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23495-L23498` → after: `L23495-L23498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23495-L23498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23495-L23498) · [Before (L23495-L23498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23495-L23498)

```diff
- const eQ = "(?:(?:final|big|last|giant|huge|scary|tough|main)\\s+)?",
-   HQ = "(?:for|against|about|before|beat|beating|defeat|defeating|fight|fighting|face|facing|reach|reaching|survive|surviving|kill|killing|warn|until|by|to|vs|versus|past)",
-   pQ = /^(?:\s*(?:[.,;:!?)]|\u2014|\u2013|\s-\s|$)|\s+(?:and|or|but|so|to|with|before|by|is|are|was|has|comes|arrives|appears|spawns|gets|can|will|would|who|that|which|when|because|if|without|alone|first|faster)\b)/i,
-   VQ = 3;
+ const QZ = "(?:(?:final|big|last|giant|huge|scary|tough|main)\\s+)?",
+   CZ = "(?:for|against|about|before|beat|beating|defeat|defeating|fight|fighting|face|facing|reach|reaching|survive|surviving|kill|killing|warn|until|by|to|vs|versus|past)",
+   JZ = /^(?:\s*(?:[.,;:!?)]|\u2014|\u2013|\s-\s|$)|\s+(?:and|or|but|so|to|with|before|by|is|are|was|has|comes|arrives|appears|spawns|gets|can|will|would|who|that|which|when|because|if|without|alone|first|faster)\b)/i,
+   VZ = 3;
```

#### 2179. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23500-L23501` → after: `L23500-L23501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23500-L23501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23500-L23501) · [Before (L23500-L23501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23500-L23501)

```diff
- function gQ(bb) {
-   return `(?:\\b${bb}s?(?:_start)?[\\s:#]*\\d+\\b|\\b\\d+\\s+${bb}s?\\b)`
+ function pZ(tt) {
+   return `(?:\\b${tt}s?(?:_start)?[\\s:#]*\\d+\\b|\\b\\d+\\s+${tt}s?\\b)`
```

#### 2180. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23504-L23506` → after: `L23504-L23506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23504-L23506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23504-L23506) · [Before (L23504-L23506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23504-L23506)

```diff
- function lQ(bb) {
-   const wb = [];
-   for (const Mb of bb.matchAll(/`[^`]*`|\[\[[^\]]*\]\]|\[[^\]]*\]\([^)]*\)|"[^"\n]*"|\u201c[^\u201d\n]*\u201d/g)) wb.push([Mb.index, Mb.index + Mb[0].length]);
+ function IZ(tt) {
+   const jt = [];
+   for (const bt of tt.matchAll(/`[^`]*`|\[\[[^\]]*\]\]|\[[^\]]*\]\([^)]*\)|"[^"\n]*"|\u201c[^\u201d\n]*\u201d/g)) jt.push([bt.index, bt.index + bt[0].length]);
```

#### 2181. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23523` → after: `L23523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23523) · [Before (L23523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23523)

```diff
-     for (const wb of (0, Gp.d)(bb[Hb], Mb, eb)) {
+     for (const jt of (0, gK.f)(tt[qt], bt, dt)) {
```

#### 2182. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23546-L23549` → after: `L23546-L23549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23546-L23549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23546-L23549) · [Before (L23546-L23549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23546-L23549)

```diff
-     Vb = `[\\w'\u2019-]+${pb}`,
-     gb = `(?:['\u2019]s)?${pb}(?:${Vb}){0,${VQ}}?`,
-     lb = new RegExp(`(?:^|[^\\w-])${eb}(?![\\w-])${gb}${Hb}|${Hb}${gb}(?:${Vb})?${eb}(?![\\w-])`, "i");
-   return (0, Qp.r)(bb).some((bb => lb.test(bb)))
+     Wt = `[\\w'\u2019-]+${Kt}`,
+     Dt = `(?:['\u2019]s)?${Kt}(?:${Wt}){0,${VZ}}?`,
+     Qt = new RegExp(`(?:^|[^\\w-])${dt}(?![\\w-])${Dt}${qt}|${qt}${Dt}(?:${Wt})?${dt}(?![\\w-])`, "i");
+   return (0, uK.t)(tt).some((tt => Qt.test(tt)))
```

#### 2183. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23553-L23554` → after: `L23553-L23554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23553-L23554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23553-L23554) · [Before (L23553-L23554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23553-L23554)

```diff
-   const Mb = new RegExp(`\\b(${wb})\\s+\\d+`, "i").exec(bb);
-   return null === Mb ? wb : Mb[1]
+   const bt = new RegExp(`\\b(${jt})\\s+\\d+`, "i").exec(tt);
+   return null === bt ? jt : bt[1]
```

#### 2184. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23559` → after: `L23559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23559) · [Before (L23559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23559)

```diff
-   return (null !== (wb = null === bb || void 0 === bb ? void 0 : bb.ordinals) && void 0 !== wb ? wb : []).filter((bb => /^[a-z]{3,20}$/.test(bb.thing)))
+   return (null !== (jt = null === tt || void 0 === tt ? void 0 : tt.ordinals) && void 0 !== jt ? jt : []).filter((tt => /^[a-z]{3,20}$/.test(tt.thing)))
```

#### 2185. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23577` → after: `L23577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23577) · [Before (L23577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23577)

```diff
-     const wb = `${lb.unit}\n${lb.n}`;
+     const jt = `${Qt.unit}\n${Qt.n}`;
```

#### 2186. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23580-L23582` → after: `L23580-L23582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23580-L23582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23580-L23582) · [Before (L23580-L23582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23580-L23582)

```diff
-       Lb = new RegExp(`(?:^|[^\\w-])${HQ}\\s+(?:the|your)\\s+${eQ}$`, "i"),
-       Ib = new RegExp(`${eb}(?![\\w-])`, "gi"),
-       Ob = "final" === lb.thing ? ` (${tQ(bb,lb.unit)} ${lb.n})` : ` ${"round"===lb.unit?"in":"on"} ${tQ(bb,lb.unit)} ${lb.n}`,
+       Ct = new RegExp(`(?:^|[^\\w-])${CZ}\\s+(?:the|your)\\s+${QZ}$`, "i"),
+       Jt = new RegExp(`${dt}(?![\\w-])`, "gi"),
+       Vt = "final" === Qt.thing ? ` (${iZ(tt,Qt.unit)} ${Qt.n})` : ` ${"round"===Qt.unit?"in":"on"} ${iZ(tt,Qt.unit)} ${Qt.n}`,
```

#### 2187. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23584-L23585` → after: `L23584-L23585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23584-L23585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23584-L23585) · [Before (L23584-L23585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23584-L23585)

```diff
-       tb = new RegExp(`(?:^|[^\\d.,])${lb.n}(?!\\d|[.,]\\d)`),
-       Cb = IQ(Hb, pb, Ib, (0, Gp.h)("\\w-"));
+       It = new RegExp(`(?:^|[^\\d.,])${Qt.n}(?!\\d|[.,]\\d)`),
+       Tt = nZ(qt, Kt, Jt, (0, gK.j)("\\w-"));
```

#### 2188. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23592` → after: `L23592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23592) · [Before (L23592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23592)

```diff
-     Mb.has(Eb) || !Lb.test(sb.slice(0, Fb)) || /^(?:['\u2019]s\b|-)/.test(sb.slice(mb)) || tb.test(sb.slice(hb, zb)) || Ub.test(sb.slice(mb, zb)) || !pQ.test(sb.slice(mb)) || (Hb[Eb] = `${sb.slice(0,mb)}${Ob}${sb.slice(mb)}`, Vb.push({
+     bt.has(nt) || !Ct.test(it.slice(0, ot)) || /^(?:['\u2019]s\b|-)/.test(it.slice(Rt)) || It.test(it.slice(zt, lt)) || pt.test(it.slice(Rt, lt)) || !JZ.test(it.slice(Rt)) || (qt[nt] = `${it.slice(0,Rt)}${Vt}${it.slice(Rt)}`, Wt.push({
```

#### 2189. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23594` → after: `L23594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23594) · [Before (L23594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23594)

```diff
-       text: `${sb.slice(Fb,mb)}${Ob}`
+       text: `${it.slice(ot,Rt)}${Vt}`
```

#### 2190. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23598` → after: `L23598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23598) · [Before (L23598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23598)

```diff
-     markdown: 0 === Vb.length ? bb : Hb.join("\n"),
+     markdown: 0 === Wt.length ? tt : qt.join("\n"),
```

#### 2191. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23637` → after: `L23637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23637) · [Before (L23637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23637)

```diff
-     sections: bb.sections.map(((bb, wb) => Ib[wb + 1] === bb.markdown ? bb : {
+     sections: tt.sections.map(((tt, jt) => Jt[jt + 1] === tt.markdown ? tt : {
```

#### 2192. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23647` → after: `L23647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23647) · [Before (L23647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23647)

```diff
-     Hb = null !== (Mb = null === bb || void 0 === bb ? void 0 : bb.ordinals) && void 0 !== Mb ? Mb : [],
+     qt = null !== (bt = null === tt || void 0 === tt ? void 0 : tt.ordinals) && void 0 !== bt ? bt : [],
```

#### 2193. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23653` → after: `L23653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23653) · [Before (L23653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23653)

```diff
-       return `${wb}\n${Mb}`
+       return `${jt}\n${bt}`
```

#### 2194. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23667` → after: `L23667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23667) · [Before (L23667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23667)

```diff
-     })).filter((bb => "final" !== bb)), Ib = Lb.includes("boss") ? "boss" : null !== (Vb = Lb[0]) && void 0 !== Vb ? Vb : null;
+     })).filter((tt => "final" !== tt)), Jt = Ct.includes("boss") ? "boss" : null !== (Wt = Ct[0]) && void 0 !== Wt ? Wt : null;
```

#### 2195. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23676` → after: `L23676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23676) · [Before (L23676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23676)

```diff
-       const Mb = lb ? `${wb("your last")} ${bb}, ${wb("with the")} ${Ib}` : `${wb("your")} ${Ib} ${bb}`;
+       const bt = Qt ? `${jt("your last")} ${tt}, ${jt("with the")} ${Jt}` : `${jt("your")} ${Jt} ${tt}`;
```

#### 2196. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23682-L23683` → after: `L23682-L23683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23682-L23683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23682-L23683) · [Before (L23682-L23683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23682-L23683)

```diff
-       paren: `${wb("your last")} ${bb}`,
-       inline: `${wb("your last")} ${bb}`
+       paren: `${jt("your last")} ${tt}`,
+       inline: `${jt("your last")} ${tt}`
```

#### 2197. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23691-L23692` → after: `L23691-L23692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23691-L23692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23691-L23692) · [Before (L23691-L23692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23691-L23692)

```diff
-   return 0 === wb.size ? [...bb] : bb.map((bb => "string" !== typeof bb ? bb : bb.replace(/\b(wave|level|round|stage)\s+(\d+)\b(?![\d.,]\d)(\s*\(|\s*\u2192)?/gi, ((bb, eb, Hb, pb) => {
-     const Vb = `${eb.toLowerCase()}\n${Hb}`,
+   return 0 === jt.size ? [...tt] : tt.map((tt => "string" !== typeof tt ? tt : tt.replace(/\b(wave|level|round|stage)\s+(\d+)\b(?![\d.,]\d)(\s*\(|\s*\u2192)?/gi, ((tt, dt, qt, Kt) => {
+     const Wt = `${dt.toLowerCase()}\n${qt}`,
```

#### 2198. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23694` → after: `L23694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23694) · [Before (L23694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23694)

```diff
-     return void 0 === gb || Mb.has(Vb) || null !== pb && void 0 !== pb && pb.includes("\u2192") ? bb : (Mb.add(Vb), void 0 === pb ? `${eb} ${Hb} (${gb.paren})` : `${eb} ${Hb}, ${gb.inline}${pb}`)
+     return void 0 === Dt || bt.has(Wt) || null !== Kt && void 0 !== Kt && Kt.includes("\u2192") ? tt : (bt.add(Wt), void 0 === Kt ? `${dt} ${qt} (${Dt.paren})` : `${dt} ${qt}, ${Dt.inline}${Kt}`)
```

#### 2199. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23729` → after: `L23729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23729) · [Before (L23729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23729)

```diff
-     keep: (0, Gp.g)(/\b(?:iron|items?|mobs?|blocks?|ores?|loot|chests?|resources?|gold)\s+$/i),
+     keep: (0, gK.i)(/\b(?:iron|items?|mobs?|blocks?|ores?|loot|chests?|resources?|gold)\s+$/i),
```

#### 2200. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23790` → after: `L23790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23790) · [Before (L23790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23790)

```diff
-   return new RegExp(`\\b(?:from|is|currently|now)\\s+${Mb}(?![\\d.,]*\\d)|(?:^|[^\\d.,])${Mb}(?:\\s*(?:seconds?|secs?|ms|milliseconds?|coins|gold))?\\s*(?:to|->|\u2192)\\s*\\d`, "i").test(bb.replace(/(\d),(?=\d{3}\b)/g, "$1"))
+   return new RegExp(`\\b(?:from|is|currently|now)\\s+${bt}(?![\\d.,]*\\d)|(?:^|[^\\d.,])${bt}(?:\\s*(?:seconds?|secs?|ms|milliseconds?|coins|gold))?\\s*(?:to|->|\u2192)\\s*\\d`, "i").test(tt.replace(/(\d),(?=\d{3}\b)/g, "$1"))
```

#### 2201. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23795` → after: `L23795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23795) · [Before (L23795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23795)

```diff
-   return new RegExp(`(?:^|\\W)${(0,Qp.j)(wb)}(?![\\w])`).test(bb)
+   return new RegExp(`(?:^|\\W)${(0,uK.j)(jt)}(?![\\w])`).test(tt)
```

#### 2202. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23831` → after: `L23831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23831) · [Before (L23831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23831)

```diff
-     } = Lb[0], Ub = Ib.split(".").pop(), tb = /(?:ms|millis?)$/i.test(Ub) || /\*\s*1000$/.test(Ob) ? IW(/ms$/i.test(Ub) ? Ub : `${Ub}_MS`, Ob.trim()) : null, Cb = null === tb ? null : /^[\d.]+/.exec(tb)[0];
+     } = Ct[0], pt = Jt.split(".").pop(), It = /(?:ms|millis?)$/i.test(pt) || /\*\s*1000$/.test(Vt) ? ne(/ms$/i.test(pt) ? pt : `${pt}_MS`, Vt.trim()) : null, Tt = null === It ? null : /^[\d.]+/.exec(It)[0];
```

#### 2203. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23842` → after: `L23842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23842) · [Before (L23842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23842)

```diff
-         return `${bb} (\`${Ib}${pb?"":` = ${Ob.trim()}${null===tb?"":` // ${tb}`}`}\`)`
+         return `${tt} (\`${Jt}${Kt?"":` = ${Vt.trim()}${null===It?"":` // ${It}`}`}\`)`
```

#### 2204. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23853` → after: `L23853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23853) · [Before (L23853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23853)

```diff
-     const eb = null !== (Mb = bb.calls) && void 0 !== Mb ? Mb : null;
+     const dt = null !== (bt = tt.calls) && void 0 !== bt ? bt : null;
```

#### 2205. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23925` → after: `L23925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23925) · [Before (L23925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23925)

```diff
-       phrase: new RegExp(`\\b(?:the|your|their|a|an)\\s+(?:(?:free|starter|starting)\\s+)?${bb}\\b(?!\\s*-)`, "i"),
+       phrase: new RegExp(`\\b(?:the|your|their|a|an)\\s+(?:(?:free|starter|starting)\\s+)?${tt}\\b(?!\\s*-)`, "i"),
```

#### 2206. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23935` → after: `L23935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23935) · [Before (L23935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23935)

```diff
-         return [/^[A-Z]/.test(eb) ? `${Lb[0].toUpperCase()}${Lb.slice(1)}` : Lb, ...Hb, pb].join(" ")
+         return [/^[A-Z]/.test(dt) ? `${Ct[0].toUpperCase()}${Ct.slice(1)}` : Ct, ...qt, Kt].join(" ")
```

#### 2207. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23957` → after: `L23957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23957) · [Before (L23957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23957)

```diff
-       return [`\`${wb}\``, `${wb}:`, `"${wb}"`, `${wb} event`]
+       return [`\`${jt}\``, `${jt}:`, `"${jt}"`, `${jt} event`]
```

#### 2208. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23965` → after: `L23965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23965) · [Before (L23965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23965)

```diff
-     rewrite: bb => `${bb} (logged as \`${Vb}\`)`
+     rewrite: tt => `${tt} (logged as \`${Wt}\`)`
```

#### 2209. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23973` → after: `L23973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23973) · [Before (L23973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23973)

```diff
-     rewrite: bb => `${bb} (logged as \`${gb}\`)`
+     rewrite: tt => `${tt} (logged as \`${Dt}\`)`
```

#### 2210. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23993` → after: `L23993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L23993) · [Before (L23993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L23993)

```diff
-         return wb.includes(eb) ? `${Mb} (logged as \`${bb}: ${eb}\`)` : null
+         return jt.includes(dt) ? `${bt} (logged as \`${tt}: ${dt}\`)` : null
```

#### 2211. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24002` → after: `L24002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24002) · [Before (L24002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24002)

```diff
-   for (const eb of (0, Gp.d)(bb, new RegExp(wb.phrase.source, "gi"), wb.keep)) {
+   for (const dt of (0, gK.f)(tt, new RegExp(jt.phrase.source, "gi"), jt.keep)) {
```

#### 2212. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24011` → after: `L24011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24011) · [Before (L24011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24011)

```diff
-     if (null !== gb && gb !== eb[0]) return `${bb.slice(0,Hb)}${gb}${bb.slice(pb)}`
+     if (null !== Dt && Dt !== dt[0]) return `${tt.slice(0,qt)}${Dt}${tt.slice(Kt)}`
```

#### 2213. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24062-L24066` → after: `L24062-L24066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24062-L24066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24062-L24066) · [Before (L24062-L24066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24062-L24066)

```diff
-   NQ = new RegExp(String.raw`(${SQ})\s*,\s*(${SQ})\s*,\s*(${SQ})(?![\w.])`, "g"),
-   vQ = (0, Gp.h)("\\w."),
-   QQ = new RegExp(String.raw`(\bapi\s*\.\s*setPosition\s*\(\s*[A-Za-z_$][\w$.[\]]*\s*,\s*)(\[\s*)?(${SQ}|x)(\s*,\s*)(${SQ}|y)(\s*,\s*)(${SQ}|z)(\s*\]?\s*\))`, "g"),
-   GQ = new RegExp(String.raw`(\bapi\s*\.\s*setBlock\s*\(\s*)(\[\s*)?(${SQ}|x)(\s*,\s*)(${SQ}|y)(\s*,\s*)(${SQ}|z)(\s*\]?\s*,)`, "g"),
-   qQ = new RegExp(String.raw`^(.*?)\breturn\s*\[\s*(${SQ})\s*,\s*(${SQ})\s*,\s*(${SQ})\s*\]`),
+   XZ = new RegExp(String.raw`(${gZ})\s*,\s*(${gZ})\s*,\s*(${gZ})(?![\w.])`, "g"),
+   EZ = (0, gK.j)("\\w."),
+   FZ = new RegExp(String.raw`(\bapi\s*\.\s*setPosition\s*\(\s*[A-Za-z_$][\w$.[\]]*\s*,\s*)(\[\s*)?(${gZ}|x)(\s*,\s*)(${gZ}|y)(\s*,\s*)(${gZ}|z)(\s*\]?\s*\))`, "g"),
+   yZ = new RegExp(String.raw`(\bapi\s*\.\s*setBlock\s*\(\s*)(\[\s*)?(${gZ}|x)(\s*,\s*)(${gZ}|y)(\s*,\s*)(${gZ}|z)(\s*\]?\s*,)`, "g"),
+   LZ = new RegExp(String.raw`^(.*?)\breturn\s*\[\s*(${gZ})\s*,\s*(${gZ})\s*,\s*(${gZ})\s*\]`),
```

#### 2214. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24098` → after: `L24098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24098) · [Before (L24098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24098)

```diff
-         const pb = null !== (Hb = Mb.get(bb)) && void 0 !== Hb ? Hb : new Map;
+         const Kt = null !== (qt = bt.get(tt)) && void 0 !== qt ? qt : new Map;
```

#### 2215. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24113` → after: `L24113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24113) · [Before (L24113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24113)

```diff
-       for (const pb of [...bb.callbacks, ...null !== (Mb = bb.functions) && void 0 !== Mb ? Mb : []]) {
+       for (const Kt of [...tt.callbacks, ...null !== (bt = tt.functions) && void 0 !== bt ? bt : []]) {
```

#### 2216. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24136` → after: `L24136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24136) · [Before (L24136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24136)

```diff
-         of [...null !== (eb = bb.messages) && void 0 !== eb ? eb : [], ...null !== (Hb = bb.calls) && void 0 !== Hb ? Hb : []]) {
+         of [...null !== (dt = tt.messages) && void 0 !== dt ? dt : [], ...null !== (qt = tt.calls) && void 0 !== qt ? qt : []]) {
```

#### 2217. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24145` → after: `L24145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24145) · [Before (L24145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24145)

```diff
-         text: `${pb.name} = ${pb.value}`,
+         text: `${Kt.name} = ${Kt.value}`,
```

#### 2218. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24155` → after: `L24155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24155) · [Before (L24155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24155)

```diff
-     for (const eb of (0, Gp.d)(Hb, NQ, vQ)) wb.add(bG([eb[1], eb[2], eb[3]]));
+     for (const dt of (0, gK.f)(qt, XZ, EZ)) jt.add(WP([dt[1], dt[2], dt[3]]));
```

#### 2219. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24161` → after: `L24161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24161) · [Before (L24161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24161)

```diff
-         test: `${null!==Vb&&void 0!==Vb?Vb:""} ${Hb.slice(0,bb.index)}`,
+         test: `${null!==Wt&&void 0!==Wt?Wt:""} ${qt.slice(0,tt.index)}`,
```

#### 2220. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24165` → after: `L24165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24165) · [Before (L24165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24165)

```diff
-         test: `${null!==Vb&&void 0!==Vb?Vb:""} ${Mb[1]}`,
+         test: `${null!==Wt&&void 0!==Wt?Wt:""} ${bt[1]}`,
```

#### 2221. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24171` → after: `L24171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24171) · [Before (L24171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24171)

```diff
-     eb(Lb ? kQ(lb.test, !1) : null !== Ib && void 0 !== Ib ? Ib : kQ(pb, !1), lb.position, pb)
+     dt(Ct ? KP(Qt.test, !1) : null !== Jt && void 0 !== Jt ? Jt : KP(Kt, !1), Qt.position, Kt)
```

#### 2222. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24189-L24191` → after: `L24189-L24191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24189-L24191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24189-L24191) · [Before (L24189-L24191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24189-L24191)

```diff
-         if (null === bb || "" === bb[1] || !new RegExp(`^${SQ}$`).test(Vb)) continue;
-         const gb = null !== (eb = wb.get(bb[1])) && void 0 !== eb ? eb : {};
-         gb[bb[2].toLowerCase()] = Vb, wb.set(bb[1], gb), Mb.set(bb[1], [...null !== (Hb = Mb.get(bb[1])) && void 0 !== Hb ? Hb : [], pb])
+         if (null === tt || "" === tt[1] || !new RegExp(`^${gZ}$`).test(Wt)) continue;
+         const Dt = null !== (dt = jt.get(tt[1])) && void 0 !== dt ? dt : {};
+         Dt[tt[2].toLowerCase()] = Wt, jt.set(tt[1], Dt), bt.set(tt[1], [...null !== (qt = bt.get(tt[1])) && void 0 !== qt ? qt : [], Kt])
```

#### 2223. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24224-L24226` → after: `L24224-L24226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24224-L24226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24224-L24226) · [Before (L24224-L24226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24224-L24226)

```diff
-   if (new RegExp(String.raw`\b(?:const|let|var)\s+(?:\[[^\]]*\b${bb}\b|\{[^}]*\b${bb}\b|${bb}\b)|\(([^()]*\b)?${bb}\b[^()]*\)\s*=>`).test(wb)) return !0;
-   const lb = new Set(null !== (Hb = Mb.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== Hb ? Hb : []),
-     Lb = [...null !== (pb = eb.messages) && void 0 !== pb ? pb : [], ...null !== (Vb = eb.calls) && void 0 !== Vb ? Vb : []].flatMap((bb => {
+   if (new RegExp(String.raw`\b(?:const|let|var)\s+(?:\[[^\]]*\b${tt}\b|\{[^}]*\b${tt}\b|${tt}\b)|\(([^()]*\b)?${tt}\b[^()]*\)\s*=>`).test(jt)) return !0;
+   const Qt = new Set(null !== (qt = bt.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== qt ? qt : []),
+     Ct = [...null !== (Kt = dt.messages) && void 0 !== Kt ? Kt : [], ...null !== (Wt = dt.calls) && void 0 !== Wt ? Wt : []].flatMap((tt => {
```

#### 2224. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24233` → after: `L24233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24233) · [Before (L24233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24233)

```diff
-   return [...eb.callbacks, ...null !== (gb = eb.functions) && void 0 !== gb ? gb : []].some((wb => {
+   return [...dt.callbacks, ...null !== (Dt = dt.functions) && void 0 !== Dt ? Dt : []].some((jt => {
```

#### 2225. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24235` → after: `L24235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24235) · [Before (L24235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24235)

```diff
-     return (lb.has(wb.name) || Lb.includes(wb.name)) && ((null !== (Mb = wb.params) && void 0 !== Mb ? Mb : []).includes(bb) || (null !== (eb = null === (Hb = wb.body) || void 0 === Hb ? void 0 : Hb.locals) && void 0 !== eb ? eb : []).includes(bb))
+     return (Qt.has(jt.name) || Ct.includes(jt.name)) && ((null !== (bt = jt.params) && void 0 !== bt ? bt : []).includes(tt) || (null !== (dt = null === (qt = jt.body) || void 0 === qt ? void 0 : qt.locals) && void 0 !== dt ? dt : []).includes(tt))
```

#### 2226. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24263` → after: `L24263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24263) · [Before (L24263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24263)

```diff
-     const Mb = [...bb.matchAll(new RegExp(String.raw`\b${yf}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "gi"))].flatMap((bb => {
+     const bt = [...tt.matchAll(new RegExp(String.raw`\b${jm}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "gi"))].flatMap((tt => {
```

#### 2227. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24291` → after: `L24291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24291) · [Before (L24291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24291)

```diff
-   for (const Bb of null !== (Cb = null === Hb || void 0 === Hb ? void 0 : Hb.codeLines) && void 0 !== Cb ? Cb : []) {
+   for (const rt of null !== (Tt = null === qt || void 0 === qt ? void 0 : qt.codeLines) && void 0 !== Tt ? Tt : []) {
```

#### 2228. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24293` → after: `L24293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24293) · [Before (L24293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24293)

```diff
-     for (const bb of (0, Gp.d)(Bb, NQ, vQ)) gb.add(bG([bb[1], bb[2], bb[3]]))
+     for (const tt of (0, gK.f)(rt, XZ, EZ)) Dt.add(WP([tt[1], tt[2], tt[3]]))
```

#### 2229. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24312-L24315` → after: `L24312-L24315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24312-L24315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24312-L24315) · [Before (L24312-L24315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24312-L24315)

```diff
-   const Hb = new RegExp(String.raw`\bthe\s+(?:${eb.join("|")})\b`, "gi");
-   return bb.replace(wb ? TQ : oQ, (bb => bb.replace(Hb, (bb => {
-     const wb = `the ${Mb}`;
-     return bb === bb.toUpperCase() ? wb.toUpperCase() : /^The/.test(bb) ? `T${wb.slice(1)}` : wb
+   const qt = new RegExp(String.raw`\bthe\s+(?:${dt.join("|")})\b`, "gi");
+   return tt.replace(jt ? qP : dP, (tt => tt.replace(qt, (tt => {
+     const jt = `the ${bt}`;
+     return tt === tt.toUpperCase() ? jt.toUpperCase() : /^The/.test(tt) ? `T${jt.slice(1)}` : jt
```

#### 2230. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24349` → after: `L24349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24349) · [Before (L24349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24349)

```diff
-     Eb = pG(Ub.code, null !== (Hb = Ub.where) && void 0 !== Hb ? Hb : "", tb, wb, Mb, eb, pb);
+     nt = JP(pt.code, null !== (qt = pt.where) && void 0 !== qt ? qt : "", It, jt, bt, dt, Kt);
```

#### 2231. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24355` → after: `L24355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24355) · [Before (L24355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24355)

```diff
-       return `${arguments.length<=1?void 0:arguments[1]}${null!==(wb=arguments.length<=2?void 0:arguments[2])&&void 0!==wb?wb:""}${Mb}${arguments.length<=4?void 0:arguments[4]}${eb}${arguments.length<=6?void 0:arguments[6]}${Hb}${arguments.length<=8?void 0:arguments[8]}`
+       return `${arguments.length<=1?void 0:arguments[1]}${null!==(jt=arguments.length<=2?void 0:arguments[2])&&void 0!==jt?jt:""}${bt}${arguments.length<=4?void 0:arguments[4]}${dt}${arguments.length<=6?void 0:arguments[6]}${qt}${arguments.length<=8?void 0:arguments[8]}`
```

#### 2232. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24376` → after: `L24376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24376) · [Before (L24376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24376)

```diff
-     const bb = [...wb.playerText, ...(null !== (Bb = wb.messages) && void 0 !== Bb ? Bb : []).map((bb => {
+     const tt = [...jt.playerText, ...(null !== (rt = jt.messages) && void 0 !== rt ? rt : []).map((tt => {
```

#### 2233. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24381-L24382` → after: `L24381-L24382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24381-L24382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24381-L24382) · [Before (L24381-L24382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24381-L24382)

```diff
-       })), null !== (sb = null === Mb || void 0 === Mb ? void 0 : Mb.gameText) && void 0 !== sb ? sb : ""].join("\n"),
-       eb = ["exit", "finish line", "finish"].filter((wb => !new RegExp(`\\b${wb.split(" ")[0]}`, "i").test(bb)));
+       })), null !== (it = null === bt || void 0 === bt ? void 0 : bt.gameText) && void 0 !== it ? it : ""].join("\n"),
+       dt = ["exit", "finish line", "finish"].filter((jt => !new RegExp(`\\b${jt.split(" ")[0]}`, "i").test(tt)));
```

#### 2234. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24392` → after: `L24392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24392) · [Before (L24392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24392)

```diff
-   return 0 === Cb.length ? Vb : {
+   return 0 === Tt.length ? Wt : {
```

#### 2235. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24397` → after: `L24397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24397) · [Before (L24397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24397)

```diff
- const lG = (0, Gp.h)("\\w");
+ const IP = (0, gK.j)("\\w");
```

#### 2236. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24413` → after: `L24413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24413) · [Before (L24413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24413)

```diff
-     gb = null !== Vb && Vb.length >= 3 && !/^-?\d+$/.test(Vb) ? Vb : null,
+     Dt = null !== Wt && Wt.length >= 3 && !/^-?\d+$/.test(Wt) ? Wt : null,
```

#### 2237. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24415-L24417` → after: `L24415-L24417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24415-L24417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24415-L24417) · [Before (L24415-L24417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24415-L24417)

```diff
-     Lb = null !== (wb = null === (Mb = /(?:^|\s|:)(-?\d+)$/.exec(bb)) || void 0 === Mb ? void 0 : Mb[1]) && void 0 !== wb ? wb : null,
-     Ib = null === Lb ? "" : `|([A-Za-z][\\w-]*)\\s+${(0,Qp.j)(Lb)}(?![\\w]|\\.\\d)`,
-     Ob = `(${lb.join("|")})(?![\\w])${Ib}`,
+     Ct = null !== (jt = null === (bt = /(?:^|\s|:)(-?\d+)$/.exec(tt)) || void 0 === bt ? void 0 : bt[1]) && void 0 !== jt ? jt : null,
+     Jt = null === Ct ? "" : `|([A-Za-z][\\w-]*)\\s+${(0,uK.j)(Ct)}(?![\\w]|\\.\\d)`,
+     Vt = `(${Qt.join("|")})(?![\\w])${Jt}`,
```

#### 2238. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24422-L24424` → after: `L24422-L24424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24422-L24424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24422-L24424) · [Before (L24422-L24424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24422-L24424)

```diff
-       parts: (0, Qp.A)(bb),
-       atStart: new RegExp(`^(?:${Ob})`, "i"),
-       anywhere: new RegExp(`(?:${Ob})`, "gi")
+       parts: (0, uK.F)(tt),
+       atStart: new RegExp(`^(?:${Vt})`, "i"),
+       anywhere: new RegExp(`(?:${Vt})`, "gi")
```

#### 2239. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24457` → after: `L24457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24457) · [Before (L24457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24457)

```diff
-   for (const Mb of (0, Gp.d)(bb, wb.anywhere, lG)) {
+   for (const bt of (0, gK.f)(tt, jt.anywhere, IP)) {
```

#### 2240. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24478` → after: `L24478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24478) · [Before (L24478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24478)

```diff
-   return [bb, ...wb.flowSteps].some((wb => wb.from === bb.from && (0, Qp.A)(wb.to).some((bb => OG.test(bb)))))
+   return [tt, ...jt.flowSteps].some((jt => jt.from === tt.from && (0, uK.F)(jt.to).some((tt => oP.test(tt)))))
```

#### 2241. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24487` → after: `L24487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24487) · [Before (L24487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24487)

```diff
-   for (const Mb of (0, Gp.d)(bb, hG, (0, Gp.h)("\\w.,"))) {
+   for (const bt of (0, gK.f)(tt, vP, (0, gK.j)("\\w.,"))) {
```

#### 2242. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24524` → after: `L24524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24524) · [Before (L24524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24524)

```diff
-   }(wb, bb)))))) && void 0 !== Hb ? Hb : null : 1 === Mb.length && RG.test(wb) ? Mb[0] : null
+   }(jt, tt)))))) && void 0 !== qt ? qt : null : 1 === bt.length && mP.test(jt) ? bt[0] : null
```

#### 2243. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24557` → after: `L24557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24557) · [Before (L24557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24557)

```diff
-   return null !== wb.word && null !== bb.number && CG(wb.word, bb) ? `${wb.word} ${bb.number}` : wb.isValue && null !== bb.value ? bb.value : bb.plain
+   return null !== jt.word && null !== tt.number && RP(jt.word, tt) ? `${jt.word} ${tt.number}` : jt.isValue && null !== tt.value ? tt.value : tt.plain
```

#### 2244. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24570` → after: `L24570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24570) · [Before (L24570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24570)

```diff
-   const Vb = null === wb.to.number ? null : new RegExp(`^${(0,Qp.j)(wb.to.number)}(?![\\w]|\\.\\d)`).exec(Hb);
+   const Wt = null === jt.to.number ? null : new RegExp(`^${(0,uK.j)(jt.to.number)}(?![\\w]|\\.\\d)`).exec(qt);
```

#### 2245. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24624` → after: `L24624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24624) · [Before (L24624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24624)

```diff
-       Zb = null !== (lb = null !== (Lb = DG(Yb, hb, cb)) && void 0 !== Lb ? Lb : DG(Yb, hb, aG(cb, rb))) && void 0 !== lb ? lb : Rb && 1 === cb.length && 0 === jG(Yb).length ? cb[0] : null;
+       st = null !== (Qt = null !== (Ct = eP(ct, zt, Ht)) && void 0 !== Ct ? Ct : eP(ct, zt, kP(Ht, Ot))) && void 0 !== Qt ? Qt : St && 1 === Ht.length && 0 === HP(ct).length ? Ht[0] : null;
```

#### 2246. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24634-L24635` → after: `L24634-L24635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24634-L24635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24634-L24635) · [Before (L24634-L24635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24634-L24635)

```diff
-     })), Wb = vG(NG(null === Cb || void 0 === Cb ? void 0 : Cb.toLowerCase(), Eb, Fb), eb), Jb = sb + tb.indexOf(Fb) - (null !== (Ib = null === Xb || void 0 === Xb || null === (Ob = Xb[1]) || void 0 === Ob ? void 0 : Ob.length) && void 0 !== Ib ? Ib : 0);
-     let Sb = `${Wb} `,
+     })), Ut = EP(XP(null === Tt || void 0 === Tt ? void 0 : Tt.toLowerCase(), nt, ot), dt), Gt = it + It.indexOf(ot) - (null !== (Jt = null === Bt || void 0 === Bt || null === (Vt = Bt[1]) || void 0 === Vt ? void 0 : Vt.length) && void 0 !== Jt ? Jt : 0);
+     let xt = `${Ut} `,
```

#### 2247. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24638` → after: `L24638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24638) · [Before (L24638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24638)

```diff
-     if (null !== Ab) Sb = `${Wb} ${Ab.text} after ${Kb.slice(0,fb.length)}`, Nb = mb + jb.length + fb.length + Ab.length, vb = Nb;
+     if (null !== et) xt = `${Ut} ${et.text} after ${vt.slice(0,mt.length)}`, ht = Rt + Nt.length + mt.length + et.length, Zt = ht;
```

#### 2248. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24645` → after: `L24645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24645) · [Before (L24645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24645)

```diff
-         Sb = `${Wb} ${wb.slice(Mb[0].length,Mb[0].length+eb.length)} after ${bb}`, Nb = mb + bb.length + Mb[0].length + eb.length, vb = Nb
+         xt = `${Ut} ${jt.slice(bt[0].length,bt[0].length+dt.length)} after ${tt}`, ht = Rt + tt.length + bt[0].length + dt.length, Zt = ht
```

#### 2249. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24648` → after: `L24648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24648) · [Before (L24648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24648)

```diff
-         Sb = `${Wb} ${/^[a-z][a-z_]*$/.test(bb)&&new RegExp(`\\bthe\\s+${(0,Qp.j)(bb)}\\b`,"i").test(Yb)?"the ":""}${bb} after `, Nb = mb
+         xt = `${Ut} ${/^[a-z][a-z_]*$/.test(tt)&&new RegExp(`\\bthe\\s+${(0,uK.j)(tt)}\\b`,"i").test(ct)?"the ":""}${tt} after `, ht = Rt
```

#### 2250. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24674` → after: `L24674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24674) · [Before (L24674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24674)

```diff
-         Xb = null === mb ? DG(Fb, sb, hb) : null !== (lb = wb.find((bb => zb.some((wb => rG(wb, bb)))))) && void 0 !== lb ? lb : null;
+         Bt = null === Rt ? eP(ot, it, zt) : null !== (Qt = jt.find((tt => lt.some((jt => sP(jt, tt)))))) && void 0 !== Qt ? Qt : null;
```

#### 2251. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24677-L24679` → after: `L24677-L24679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24677-L24679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24677-L24679) · [Before (L24677-L24679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24677-L24679)

```diff
-         jb = /[_:]/.test(Xb.to.plain) ? `\`${Xb.step.to}\`` : Xb.to.plain,
-         Kb = `${vG(NG(void 0,void 0,tb),eb)} ${null===xb?jb:QG(Xb.to,xb)}`,
-         rb = Cb - (null !== (Lb = null === mb || void 0 === mb || null === (Ib = mb[1]) || void 0 === Ib ? void 0 : Ib.length) && void 0 !== Lb ? Lb : 0);
+         Nt = /[_:]/.test(Bt.to.plain) ? `\`${Bt.step.to}\`` : Bt.to.plain,
+         vt = `${EP(XP(void 0,void 0,It),dt)} ${null===Yt?Nt:FP(Bt.to,Yt)}`,
+         Ot = Tt - (null !== (Ct = null === Rt || void 0 === Rt || null === (Jt = Rt[1]) || void 0 === Jt ? void 0 : Jt.length) && void 0 !== Ct ? Ct : 0);
```

#### 2252. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24691` → after: `L24691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24691) · [Before (L24691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24691)

```diff
-     const Mb = (0, Gp.d)(bb, wb.from.anywhere, lG).at(-1);
+     const bt = (0, gK.f)(tt, jt.from.anywhere, IP).at(-1);
```

#### 2253. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24740` → after: `L24740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24740) · [Before (L24740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24740)

```diff
-   return `${wb[1]}${Mb.charAt(0).toUpperCase()}${Mb.slice(1)}`
+   return `${jt[1]}${bt.charAt(0).toUpperCase()}${bt.slice(1)}`
```

#### 2254. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24769` → after: `L24769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24769) · [Before (L24769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24769)

```diff
-           Mb.push(`- ${bb.join(" ")}`), wb++
+           bt.push(`- ${tt.join(" ")}`), jt++
```

#### 2255. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24778` → after: `L24778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24778) · [Before (L24778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24778)

```diff
-     layout: 0 === wb ? bb : {
+     layout: 0 === jt ? tt : {
```

#### 2256. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24791` → after: `L24791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24791) · [Before (L24791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24791)

```diff
-       markdown: `${Mb.join("\n")}${wb}${bb.markdown}`.trim()
+       markdown: `${bt.join("\n")}${jt}${tt.markdown}`.trim()
```

#### 2257. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24818` → after: `L24818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24818) · [Before (L24818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24818)

```diff
-   const wb = (0, Qp.o)(bb, Mq - 1),
+   const jt = (0, uK.q)(tt, au - 1),
```

#### 2258. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24820` → after: `L24820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24820) · [Before (L24820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24820)

```diff
-   return `${(Mb>Mq/2?wb.slice(0,Mb):wb).replace(/[\s,.;:!?-]+$/,"")}\u2026`
+   return `${(bt>au/2?jt.slice(0,bt):jt).replace(/[\s,.;:!?-]+$/,"")}\u2026`
```

#### 2259. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24844` → after: `L24844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24844) · [Before (L24844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24844)

```diff
-   ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:(?:at|on|for|in|during)\s+(?:the\s+(?:start|beginning)\s+of\s+)?|(?:when|as)\s+)wave(?:_start)?\s*:?\s*(\d{1,3})${pq}(?:\s+(?:starts|begins|start|begin))?|(?:when|as)\s+(?:a|each|every|the)\s+(?:new\s+)?wave\s+(?:starts|begin … [truncated]
+   ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:(?:at|on|for|in|during)\s+(?:the\s+(?:start|beginning)\s+of\s+)?|(?:when|as)\s+)wave(?:_start)?\s*:?\s*(\d{1,3})${Ju}(?:\s+(?:starts|begins|start|begin))?|(?:when|as)\s+(?:a|each|every|the)\s+(?:new\s+)?wave\s+(?:starts|begin … [truncated]
```

#### 2260. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24856` → after: `L24856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24856) · [Before (L24856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24856)

```diff
-   ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:at|on|after|upon)\s+(?:reaching\s+|saving\s+)?|when\s+${Hq}?(?:reach(?:es)?|saves?|gets?\s+to)\s+)(?:the\s+)?checkpoint\s*:?\s*(\d{1,3})${pq}(?!\w)\s*`, "i"),
+   ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:at|on|after|upon)\s+(?:reaching\s+|saving\s+)?|when\s+${Cu}?(?:reach(?:es)?|saves?|gets?\s+to)\s+)(?:the\s+)?checkpoint\s*:?\s*(\d{1,3})${Ju}(?!\w)\s*`, "i"),
```

#### 2261. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24868` → after: `L24868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24868) · [Before (L24868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24868)

```diff
-   ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${Hq}(?:dies|die)|(?:on|after|upon)\s+(?:each\s+|every\s+|a\s+|their\s+)?death|after\s+(?:they\s+)?(?:die|dying)|each\s+time\s+${Hq}dies?)(?!\w)\s*`, "i"),
+   ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${Cu}(?:dies|die)|(?:on|after|upon)\s+(?:each\s+|every\s+|a\s+|their\s+)?death|after\s+(?:they\s+)?(?:die|dying)|each\s+time\s+${Cu}dies?)(?!\w)\s*`, "i"),
```

#### 2262. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24881` → after: `L24881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24881) · [Before (L24881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24881)

```diff
-   ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:on|after|for)\s+(?:each|every|a)\s+kill|when\s+${Hq}(?:gets?\s+a\s+kill|kills?\s+(?:someone|another\s+player|a\s+player)))(?!\w)\s*`, "i"),
+   ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:on|after|for)\s+(?:each|every|a)\s+kill|when\s+${Cu}(?:gets?\s+a\s+kill|kills?\s+(?:someone|another\s+player|a\s+player)))(?!\w)\s*`, "i"),
```

#### 2263. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24893` → after: `L24893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24893) · [Before (L24893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24893)

```diff
-   ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${Hq}(?:wins?|finish(?:es)?|escapes?)|(?:on|after|at)\s+(?:the\s+)?(?:win|finish(?:\s+line)?|victory))(?!\w)\s*`, "i"),
+   ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${Cu}(?:wins?|finish(?:es)?|escapes?)|(?:on|after|at)\s+(?:the\s+)?(?:win|finish(?:\s+line)?|victory))(?!\w)\s*`, "i"),
```

#### 2264. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24905` → after: `L24905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24905) · [Before (L24905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24905)

```diff
-   ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${Hq}(?:buys?|purchases?)\s+(?:something|anything|an\s+item)|(?:on|after)\s+(?:each\s+|every\s+|a\s+)?(?:purchase|buying))(?!\w)\s*`, "i"),
+   ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${Cu}(?:buys?|purchases?)\s+(?:something|anything|an\s+item)|(?:on|after)\s+(?:each\s+|every\s+|a\s+)?(?:purchase|buying))(?!\w)\s*`, "i"),
```

#### 2265. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24915` → after: `L24915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24915) · [Before (L24915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24915)

```diff
-   return /[|&?=<>!,]/.test(wb) ? `(${wb})` : wb
+   return /[|&?=<>!,]/.test(jt) ? `(${jt})` : jt
```

#### 2266. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24921` → after: `L24921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24921) · [Before (L24921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24921)

```diff
-   return null !== (wb = null !== (Mb = null === (eb = /^(.+)\.toString\(\)$/.exec(pb)) || void 0 === eb ? void 0 : eb[1]) && void 0 !== Mb ? Mb : null === (Hb = /^String\((.+)\)$/.exec(pb)) || void 0 === Hb ? void 0 : Hb[1]) && void 0 !== wb ? wb : bb
+   return null !== (jt = null !== (bt = null === (dt = /^(.+)\.toString\(\)$/.exec(Kt)) || void 0 === dt ? void 0 : dt[1]) && void 0 !== bt ? bt : null === (qt = /^String\((.+)\)$/.exec(Kt)) || void 0 === qt ? void 0 : qt[1]) && void 0 !== jt ? jt : tt
```

#### 2267. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24931` → after: `L24931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24931) · [Before (L24931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24931)

```diff
-     return "literal" in Mb && new RegExp(String.raw`\b${wb}\s*[:#]?\s*$`, "i").test(Mb.literal) && void 0 !== Hb && "code" in Hb
+     return "literal" in bt && new RegExp(String.raw`\b${jt}\s*[:#]?\s*$`, "i").test(bt.literal) && void 0 !== qt && "code" in qt
```

#### 2268. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24956` → after: `L24956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24956) · [Before (L24956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24956)

```diff
-   if (dA(Hb) && /\p{L}{2}/u.test(Hb)) return `"${Vq(Hb)}"`;
+   if (Am(qt) && /\p{L}{2}/u.test(qt)) return `"${Vu(qt)}"`;
```

#### 2269. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24960` → after: `L24960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24960) · [Before (L24960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24960)

```diff
-   }(pb) ? `\`${pb}\`` : null
+   }(Kt) ? `\`${Kt}\`` : null
```

#### 2270. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24965` → after: `L24965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24965) · [Before (L24965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24965)

```diff
-   const Hb = (null !== (eb = bb.messages) && void 0 !== eb ? eb : []).filter((bb => wb.isMessage(bb) && (null === Mb || gq(bb.where).includes(Mb)))),
+   const qt = (null !== (dt = tt.messages) && void 0 !== dt ? dt : []).filter((tt => jt.isMessage(tt) && (null === bt || pu(tt.where).includes(bt)))),
```

#### 2271. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24987` → after: `L24987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24987) · [Before (L24987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24987)

```diff
-                   '"' === Vb || "'" === Vb ? eb = Vb : "([{".includes(Vb) ? Mb++ : ")]}".includes(Vb) ? Mb-- : "+" === Vb && 0 === Mb && (wb.push(bb.slice(Hb, pb).trim()), Hb = pb + 1)
+                   '"' === Wt || "'" === Wt ? dt = Wt : "([{".includes(Wt) ? bt++ : ")]}".includes(Wt) ? bt-- : "+" === Wt && 0 === bt && (jt.push(tt.slice(qt, Kt).trim()), qt = Kt + 1)
```

#### 2272. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24990` → after: `L24990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24990) · [Before (L24990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24990)

```diff
-               return wb.push(bb.slice(Hb).trim()), wb.every((bb => "" !== bb)) ? wb : null
+               return jt.push(tt.slice(qt).trim()), jt.every((tt => "" !== tt)) ? jt : null
```

#### 2273. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24998-L24999` → after: `L24998-L24999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24998-L24999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L24998-L24999) · [Before (L24998-L24999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L24998-L24999)

```diff
-             }))) && void 0 !== wb ? wb : null
-           }(null !== (Mb = null === eb || void 0 === eb ? void 0 : eb[1]) && void 0 !== Mb ? Mb : wb);
+             }))) && void 0 !== jt ? jt : null
+           }(null !== (bt = null === dt || void 0 === dt ? void 0 : dt[1]) && void 0 !== bt ? bt : jt);
```

#### 2274. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25011` → after: `L25011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25011) · [Before (L25011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25011)

```diff
-       } = Vb[0], Ib = eb.indexOf(gb, Hb[0].length), Ob = null !== (wb = null === (Mb = /["']/.exec(gb)) || void 0 === Mb ? void 0 : Mb[0]) && void 0 !== wb ? wb : '"';
+       } = Wt[0], Jt = dt.indexOf(Dt, qt[0].length), Vt = null !== (jt = null === (bt = /["']/.exec(Dt)) || void 0 === bt ? void 0 : bt[0]) && void 0 !== jt ? jt : '"';
```

#### 2275. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25030` → after: `L25030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25030) · [Before (L25030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25030)

```diff
-   return new Set([...bb.callbacks, ...null !== (wb = bb.functions) && void 0 !== wb ? wb : []].map((bb => {
+   return new Set([...tt.callbacks, ...null !== (jt = tt.functions) && void 0 !== jt ? jt : []].map((tt => {
```

#### 2276. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25045` → after: `L25045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25045) · [Before (L25045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25045)

```diff
-   if (null === eb || null === Hb || JW.test(null !== (Mb = Hb[1]) && void 0 !== Mb ? Mb : "") || hq.test(eb.text)) return null;
+   if (null === dt || null === qt || ue.test(null !== (bt = qt[1]) && void 0 !== bt ? bt : "") || vu.test(dt.text)) return null;
```

#### 2277. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25060` → after: `L25060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25060) · [Before (L25060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25060)

```diff
-       const Hb = null !== (wb = null === (Mb = bb.ideaPlace) || void 0 === Mb ? void 0 : Mb.exec(Vb)) && void 0 !== wb ? wb : null;
+       const qt = null !== (jt = null === (bt = tt.ideaPlace) || void 0 === bt ? void 0 : bt.exec(Wt)) && void 0 !== jt ? jt : null;
```

#### 2278. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25063` → after: `L25063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25063) · [Before (L25063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25063)

```diff
-         number: null !== (eb = Hb[1]) && void 0 !== eb ? eb : null,
+         number: null !== (dt = qt[1]) && void 0 !== dt ? dt : null,
```

#### 2279. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25081-L25083` → after: `L25081-L25083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25081-L25083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25081-L25083) · [Before (L25081-L25083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25081-L25083)

```diff
-   const Eb = null === Ub ? "" : `at ${Ob.numberWord} ${Ub} `,
-     Fb = `hange your ${Ob.noun} message (${Cb}) so ${Eb}it also ${Lb.verb} ${Lb.after}`;
-   return `${eb.head}${/^[A-Z]/.test(eb.text)?"C":"c"}${Fb}`
+   const nt = null === pt ? "" : `at ${Vt.numberWord} ${pt} `,
+     ot = `hange your ${Vt.noun} message (${Tt}) so ${nt}it also ${Ct.verb} ${Ct.after}`;
+   return `${dt.head}${/^[A-Z]/.test(dt.text)?"C":"c"}${ot}`
```

#### 2280. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25143` → after: `L25143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25143) · [Before (L25143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25143)

```diff
-         player: "broadcastMessage" === pb[3] ? null : null !== (wb = Vb[0]) && void 0 !== wb ? wb : null,
+         player: "broadcastMessage" === Kt[3] ? null : null !== (jt = Wt[0]) && void 0 !== jt ? jt : null,
```

#### 2281. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25145` → after: `L25145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25145) · [Before (L25145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25145)

```diff
-         condition: null !== (Mb = pb[2]) && void 0 !== Mb ? Mb : null,
+         condition: null !== (bt = Kt[2]) && void 0 !== bt ? bt : null,
```

#### 2282. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25154-L25155` → after: `L25154-L25155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25154-L25155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25154-L25155) · [Before (L25154-L25155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25154-L25155)

```diff
-       const eb = null === bb.mention ? "join" === bb.kind && "onPlayerJoin" === Eb : bb.mention.test(Fb),
-         Hb = (null !== (Mb = wb.messages) && void 0 !== Mb ? Mb : []).filter((wb => bb.isMessage(wb) && gq(wb.where).includes(Eb)));
+       const dt = null === tt.mention ? "join" === tt.kind && "onPlayerJoin" === nt : tt.mention.test(ot),
+         qt = (null !== (bt = jt.messages) && void 0 !== bt ? bt : []).filter((jt => tt.isMessage(jt) && pu(jt.where).includes(nt)));
```

#### 2283. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25179-L25180` → after: `L25179-L25180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25179-L25180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25179-L25180) · [Before (L25179-L25180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25179-L25180)

```diff
-     Kb = null !== mb.numberWord && new RegExp(String.raw`\b(?:each|every|all)\s+(?:new\s+)?${mb.numberWord}s?\b`, "i").test(Fb),
-     rb = null === mb.numberWord || Kb ? new Set : new Set((0, Qp.r)(Fb).filter((bb => !/\d\s*%/.test(bb))).flatMap((bb => [...bb.matchAll(new RegExp(String.raw`\b${mb.numberWord}\s*:?\s*(\d{1,3})\b${pq}`, "gi"))].map((bb => bb[1])))));
+     vt = null !== Rt.numberWord && new RegExp(String.raw`\b(?:each|every|all)\s+(?:new\s+)?${Rt.numberWord}s?\b`, "i").test(ot),
+     Ot = null === Rt.numberWord || vt ? new Set : new Set((0, uK.t)(ot).filter((tt => !/\d\s*%/.test(tt))).flatMap((tt => [...tt.matchAll(new RegExp(String.raw`\b${Rt.numberWord}\s*:?\s*(\d{1,3})\b${Ju}`, "gi"))].map((tt => tt[1])))));
```

#### 2284. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25182` → after: `L25182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25182) · [Before (L25182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25182)

```diff
-   const Rb = null !== (Mb = null === jb || void 0 === jb ? void 0 : jb[2]) && void 0 !== Mb ? Mb : 1 === rb.size ? [...rb][0] : null;
+   const St = null !== (bt = null === Nt || void 0 === Nt ? void 0 : Nt[2]) && void 0 !== bt ? bt : 1 === Ot.size ? [...Ot][0] : null;
```

#### 2285. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25191` → after: `L25191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25191) · [Before (L25191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25191)

```diff
-   })) && Kq.test(bb), fb = null !== (eb = mb.mention) && void 0 !== eb ? eb : /\bjoin(?:s|ed|ing)?\b|\bonPlayerJoin\b/i;
+   })) && cu.test(tt), mt = null !== (dt = Rt.mention) && void 0 !== dt ? dt : /\bjoin(?:s|ed|ing)?\b|\bonPlayerJoin\b/i;
```

#### 2286. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25195-L25197` → after: `L25195-L25197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25195-L25197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25195-L25197) · [Before (L25195-L25197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25195-L25197)

```diff
-         Mb = null === wb ? bb : bb.slice(wb[0].length),
-         eb = (null === wb ? (0, Gp.v)(Mb, /\s+(?=[A-Z`"])/g, (0, Gp.q)(".!?")) : [Mb]).some((bb => {
-           const wb = /^(?:at|in|inside)\s+(?:that|this|the\s+same)\b/i.test(bb) ? `${Ab} ${bb}` : bb;
+         bt = null === jt ? tt : tt.slice(jt[0].length),
+         dt = (null === jt ? (0, gK.x)(bt, /\s+(?=[A-Z`"])/g, (0, gK.r)(".!?")) : [bt]).some((tt => {
+           const jt = /^(?:at|in|inside)\s+(?:that|this|the\s+same)\b/i.test(tt) ? `${et} ${tt}` : tt;
```

#### 2287. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25211` → after: `L25211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25211) · [Before (L25211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25211)

```diff
-           literal: `${eb}${/[.!?]$/.test(eb)||""===eb?" ":". "}${wb}`
+           literal: `${dt}${/[.!?]$/.test(dt)||""===dt?" ":". "}${jt}`
```

#### 2288. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25215` → after: `L25215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25215) · [Before (L25215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25215)

```diff
-         literal: `. ${wb}`
+         literal: `. ${jt}`
```

#### 2289. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25226` → after: `L25226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25226) · [Before (L25226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25226)

```diff
-       return Mb.map((bb => "literal" in bb ? (0, Qp.U)(bb.literal, wb) : bb.code)).join(" + ")
+       return bt.map((tt => "literal" in tt ? (0, uK.S)(tt.literal, jt) : tt.code)).join(" + ")
```

#### 2290. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25228-L25229` → after: `L25228-L25229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25228-L25229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25228-L25229) · [Before (L25228-L25229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25228-L25229)

```diff
-     vb = `${cb.line.slice(0,cb.start)}${cb.isList?`[${Nb}]`:Nb}${cb.line.slice(cb.end)}`,
-     Qb = null === Rb ? tb.map((bb => bb === Cb.line ? `${Cb.indent}${vb}` : bb)) : [`${Cb.indent}if (${null!==(Hb=null===(pb=Cb.condition)||void 0===pb?void 0:pb.trim())&&void 0!==Hb?Hb:`${Iq(Oq(xb))} === ${Rb}`}) ${vb}`, `${Cb.indent}else ${cb.line}`],
+     Zt = `${Ht.line.slice(0,Ht.start)}${Ht.isList?`[${ht}]`:ht}${Ht.line.slice(Ht.end)}`,
+     Pt = null === St ? It.map((tt => tt === Tt.line ? `${Tt.indent}${Zt}` : tt)) : [`${Tt.indent}if (${null!==(qt=null===(Kt=Tt.condition)||void 0===Kt?void 0:Kt.trim())&&void 0!==qt?qt:`${nu(ou(Yt))} === ${St}`}) ${Zt}`, `${Tt.indent}else ${Ht.line}`],
```

#### 2291. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25231` → after: `L25231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25231) · [Before (L25231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25231)

```diff
-     qb = Wb ? `Change your ${mb.noun} message (${Db}) to "${Cb.words}"${Gb}` : `Change your ${mb.noun} message (${Db}) so ${null===Rb?"":`at ${mb.numberWord} ${Rb} `}it also says "${Cb.words}"${Gb}`,
+     gt = Ut ? `Change your ${Rt.noun} message (${Mt}) to "${Tt.words}"${ut}` : `Change your ${Rt.noun} message (${Mt}) so ${null===St?"":`at ${Rt.numberWord} ${St} `}it also says "${Tt.words}"${ut}`,
```

#### 2292. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25250` → after: `L25250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25250) · [Before (L25250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25250)

```diff
-   const eb = null !== (Mb = null === wb || void 0 === wb ? void 0 : wb.messages) && void 0 !== Mb ? Mb : [];
+   const dt = null !== (bt = null === jt || void 0 === jt ? void 0 : jt.messages) && void 0 !== bt ? bt : [];
```

#### 2293. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25275` → after: `L25275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25275) · [Before (L25275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25275)

```diff
-     return Zq(null !== Hb && void 0 !== Hb ? Hb : pb, void 0 === Vb ? lb ? "players coming back" : "keeping players" : lb ? "how many players come back" : "how many players stay")
+     return xu(null !== qt && void 0 !== qt ? qt : Kt, void 0 === Wt ? Qt ? "players coming back" : "keeping players" : Qt ? "how many players come back" : "how many players stay")
```

#### 2294. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25289-L25290` → after: `L25289-L25290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25289-L25290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25289-L25290) · [Before (L25289-L25290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25289-L25290)

```diff
-       const Hb = null !== (Mb = bb.match(Jq)) && void 0 !== Mb ? Mb : [],
-         pb = null !== (eb = wb.match(Jq)) && void 0 !== eb ? eb : [],
+       const qt = null !== (bt = tt.match(uu)) && void 0 !== bt ? bt : [],
+         Kt = null !== (dt = jt.match(uu)) && void 0 !== dt ? dt : [],
```

#### 2295. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25303` → after: `L25303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25303) · [Before (L25303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25303)

```diff
-       return "" === lb ? gb : [...gb, lb]
+       return "" === Qt ? Dt : [...Dt, Qt]
```

#### 2296. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25328` → after: `L25328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25328) · [Before (L25328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25328)

```diff
-       Hb.set(Ib.name, (null !== (pb = Hb.get(Ib.name)) && void 0 !== pb ? pb : 0) + 1)
+       qt.set(Jt.name, (null !== (Kt = qt.get(Jt.name)) && void 0 !== Kt ? Kt : 0) + 1)
```

#### 2297. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25335-L25337` → after: `L25335-L25337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25335-L25337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25335-L25337) · [Before (L25335-L25337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25335-L25337)

```diff
-         Ob = (0, Qp.x)(Ib.name),
-         Ub = null !== (Vb = Ib.usedIn) && void 0 !== Vb ? Vb : "",
-         tb = void 0 === pb ? null : null !== (gb = BU(pb)) && void 0 !== gb ? gb : null;
+         Vt = (0, uK.z)(Jt.name),
+         pt = null !== (Wt = Jt.usedIn) && void 0 !== Wt ? Wt : "",
+         It = void 0 === Kt ? null : null !== (Dt = rV(Kt)) && void 0 !== Dt ? Dt : null;
```

#### 2298. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25344` → after: `L25344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25344) · [Before (L25344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25344)

```diff
-         value: null !== (lb = null === pb || void 0 === pb ? void 0 : pb.value) && void 0 !== lb ? lb : bb,
+         value: null !== (Qt = null === Kt || void 0 === Kt ? void 0 : Kt.value) && void 0 !== Qt ? Qt : tt,
```

#### 2299. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25346` → after: `L25346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25346) · [Before (L25346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25346)

```diff
-         codeKind: null === Eb ? tb : null,
+         codeKind: null === nt ? It : null,
```

#### 2300. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25348` → after: `L25348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25348) · [Before (L25348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25348)

```diff
-         hazard: null !== (Lb = null === Eb || void 0 === Eb ? void 0 : Eb.hazard) && void 0 !== Lb ? Lb : null,
+         hazard: null !== (Ct = null === nt || void 0 === nt ? void 0 : nt.hazard) && void 0 !== Ct ? Ct : null,
```

#### 2301. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25356` → after: `L25356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25356) · [Before (L25356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25356)

```diff
-   }(pb), Eb), sb = nU(OR(pb), Eb), mb = null !== (Mb = null === Vb || void 0 === Vb ? void 0 : Vb.places) && void 0 !== Mb ? Mb : Wq, hb = null !== (eb = null === lb || void 0 === lb ? void 0 : lb.grounds) && void 0 !== eb ? eb : null, zb = (() => {
+   }(Kt), nt), it = kV(nO(Kt), nt), Rt = null !== (bt = null === Wt || void 0 === Wt ? void 0 : Wt.places) && void 0 !== bt ? bt : Pu, zt = null !== (dt = null === Qt || void 0 === Qt ? void 0 : Qt.grounds) && void 0 !== dt ? dt : null, lt = (() => {
```

#### 2302. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25377` → after: `L25377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25377) · [Before (L25377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25377)

```diff
-             const wb = (null !== (Hb = eb.get(bb.name)) && void 0 !== Hb ? Hb : []).filter((bb => JSON.stringify(bb.selection) !== JSON.stringify(Fb.selection)));
+             const jt = (null !== (qt = dt.get(tt.name)) && void 0 !== qt ? qt : []).filter((tt => JSON.stringify(tt.selection) !== JSON.stringify(ot.selection)));
```

#### 2303. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25389` → after: `L25389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25389) · [Before (L25389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25389)

```diff
-         const [Vb, [gb]] = pb[0], lb = new RegExp(`${(0,Qp.j)(Vb)}(?![\\w$])`);
+         const [Wt, [Dt]] = Kt[0], Qt = new RegExp(`${(0,uK.j)(Wt)}(?![\\w$])`);
```

#### 2304. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25403` → after: `L25403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25403) · [Before (L25403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25403)

```diff
-           if (Lb || !Ib || /^\s*[#|]/.test(Bb) || hs.test(Bb) || 0 === (0, Gp.d)(Bb.replace(/\[\[[^\]\n]+\]\]/g, " "), lb, Gp.i).length) continue;
+           if (Ct || !Jt || /^\s*[#|]/.test(rt) || vr.test(rt) || 0 === (0, gK.f)(rt.replace(/\[\[[^\]\n]+\]\]/g, " "), Qt, gK.n).length) continue;
```

#### 2305. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25408` → after: `L25408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25408) · [Before (L25408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25408)

```diff
-           const wb = null !== (Ub = null === (tb = ms.exec(Bb)) || void 0 === tb ? void 0 : tb[0].length) && void 0 !== Ub ? Ub : 0,
+           const jt = null !== (pt = null === (It = Nr.exec(rt)) || void 0 === It ? void 0 : It[0].length) && void 0 !== pt ? pt : 0,
```

#### 2306. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25416` → after: `L25416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25416) · [Before (L25416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25416)

```diff
-             pb = Hb + (null !== (Cb = null === (Eb = Rr.exec(Bb.slice(Hb))) || void 0 === Eb ? void 0 : Eb[0].length) && void 0 !== Cb ? Cb : 0),
+             Kt = qt + (null !== (Tt = null === (nt = sv.exec(rt.slice(qt))) || void 0 === nt ? void 0 : nt[0].length) && void 0 !== Tt ? Tt : 0),
```

#### 2307. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25418-L25419` → after: `L25418-L25419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25418-L25419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25418-L25419) · [Before (L25418-L25419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25418-L25419)

```diff
-             sb = `${Dr(gb)} [[Heatmap]].`;
-           return Ob[Fb] = `${Bb.slice(0,pb)}${Vb} ${sb}${Bb.slice(pb)}`, {
+             it = `${mv(Dt)} [[Heatmap]].`;
+           return Vt[ot] = `${rt.slice(0,Kt)}${Wt} ${it}${rt.slice(Kt)}`, {
```

#### 2308. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25435` → after: `L25435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25435) · [Before (L25435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25435)

```diff
-       }(lb.markdown, [...null !== Ub && void 0 !== Ub ? Ub : [], ...null !== tb && void 0 !== tb ? tb : []], pb);
+       }(Qt.markdown, [...null !== pt && void 0 !== pt ? pt : [], ...null !== It && void 0 !== It ? It : []], Kt);
```

#### 2309. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25443-L25445` → after: `L25443-L25445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25443-L25445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25443-L25445) · [Before (L25443-L25445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25443-L25445)

```diff
-     const bb = [...(null !== Ob && void 0 !== Ob ? Ob : []).flatMap((bb => [bb.reason, bb.typical])), ...zb.repairs.map((bb => bb.to))];
-     return fB(Lb, null === Ib ? bb : [Ib.change, ...bb])
-   })(), xb = new Set((null !== Ob && void 0 !== Ob ? Ob : []).flatMap((bb => "good" === bb.verdict ? [bb.key] : []))), jb = zF(gb), Kb = JK(hb, pb), rb = zb.markdown, Rb = null === lb ? rb : Tv(rb, lb, xb, "young" === gb, Xb).markdown, Db = jb ? IK(Rb, (cb = Vb, null === cb ? []  … [truncated]
+     const tt = [...(null !== Vt && void 0 !== Vt ? Vt : []).flatMap((tt => [tt.reason, tt.typical])), ...lt.repairs.map((tt => tt.to))];
+     return ho(Ct, null === Jt ? tt : [Jt.change, ...tt])
+   })(), Yt = new Set((null !== Vt && void 0 !== Vt ? Vt : []).flatMap((tt => "good" === tt.verdict ? [tt.key] : []))), Nt = Nn(Dt), vt = PN(zt, Kt), Ot = lt.markdown, St = null === Qt ? Ot : qZ(Ot, Qt, Yt, "young" === Dt, Bt).markdown, Mt = Nt ? TN(St, (Ht = Wt, null === Ht ? []  … [truncated]
```

#### 2310. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25464` → after: `L25464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25464) · [Before (L25464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25464)

```diff
-         markdown: 0 === Hb.length ? bb : pb,
+         markdown: 0 === qt.length ? tt : Kt,
```

#### 2311. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25493` → after: `L25493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25493) · [Before (L25493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25493)

```diff
-         return `${bb.slice(0,Hb.end)}${Vb}${bb.slice(pb)}`
+         return `${tt.slice(0,qt.end)}${Wt}${tt.slice(Kt)}`
```

#### 2312. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25531` → after: `L25531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25531) · [Before (L25531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25531)

```diff
-         markdown: 0 === wb.length ? bb : Mb,
+         markdown: 0 === jt.length ? tt : bt,
```

#### 2313. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25548` → after: `L25548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25548) · [Before (L25548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25548)

```diff
-           const wb = `the ${bb}`;
+           const jt = `the ${tt}`;
```

#### 2314. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25559` → after: `L25559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25559) · [Before (L25559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25559)

```diff
-         of Mb) Hb = (0, Gp.t)(Hb, new RegExp(`(${(0,Qp.j)(pb)})(?![\\w-])`, "gi"), (0, Gp.h)("\\w-"), (bb => {
+         of bt) qt = (0, gK.t)(qt, new RegExp(`(${(0,uK.j)(Kt)})(?![\\w-])`, "gi"), (0, gK.j)("\\w-"), (tt => {
```

#### 2315. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25561` → after: `L25561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25561) · [Before (L25561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25561)

```diff
-         return /^T/.test(wb) ? `T${Vb.slice(1)}` : Vb
+         return /^T/.test(jt) ? `T${Wt.slice(1)}` : Wt
```

#### 2316. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25568` → after: `L25568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25568) · [Before (L25568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25568)

```diff
-     Jb = [...null !== Ub && void 0 !== Ub ? Ub : [], ...null !== tb && void 0 !== tb ? tb : []].flatMap((bb => "deaths" === bb.kind ? [bb.square] : [])),
+     Gt = [...null !== pt && void 0 !== pt ? pt : [], ...null !== It && void 0 !== It ? It : []].flatMap((tt => "deaths" === tt.kind ? [tt.square] : [])),
```

#### 2317. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25571` → after: `L25571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25571) · [Before (L25571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25571)

```diff
-       if (null === wb || void 0 === wb || bb.length > Qp.u) return {
+       if (null === jt || void 0 === jt || tt.length > uK.v) return {
```

#### 2318. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25573` → after: `L25573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25573) · [Before (L25573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25573)

```diff
-         nI: []
+         tJ: []
```

#### 2319. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25599` → after: `L25599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25599) · [Before (L25599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25599)

```diff
-         nI: []
+         tJ: []
```

#### 2320. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25602` → after: `L25602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25602) · [Before (L25602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25602)

```diff
-         nI: eb
+         tJ: dt
```

#### 2321. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25615` → after: `L25615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25615) · [Before (L25615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25615)

```diff
-       if (null === wb || void 0 === wb || bb.length > Qp.u) return {
+       if (null === jt || void 0 === jt || tt.length > uK.v) return {
```

#### 2322. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25626` → after: `L25626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25626) · [Before (L25626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25626)

```diff
-         gb = `${null!==Mb&&void 0!==Mb?Mb:""}\n${Vb}\n${Vb.replace(/([a-z])([A-Z])/g,"$1 $2")}`,
+         Dt = `${null!==bt&&void 0!==bt?bt:""}\n${Wt}\n${Wt.replace(/([a-z])([A-Z])/g,"$1 $2")}`,
```

#### 2323. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25635` → after: `L25635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25635) · [Before (L25635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25635)

```diff
-     }(Nb, pb, null !== (Hb = null === Kb || void 0 === Kb ? void 0 : Kb.text) && void 0 !== Hb ? Hb : null, vb).markdown,
+     }(ht, Kt, null !== (qt = null === vt || void 0 === vt ? void 0 : vt.text) && void 0 !== qt ? qt : null, Zt).markdown,
```

#### 2324. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25639` → after: `L25639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25639) · [Before (L25639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25639)

```diff
-           if (null === wb || void 0 === wb || bb.length > Qp.u || 0 === (null !== (Mb = wb.messages) && void 0 !== Mb ? Mb : []).length) return {
+           if (null === jt || void 0 === jt || tt.length > uK.v || 0 === (null !== (bt = jt.messages) && void 0 !== bt ? bt : []).length) return {
```

#### 2325. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25677` → after: `L25677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25677) · [Before (L25677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25677)

```diff
-         Hb = null === eb || null === pb ? eb : {
+         qt = null === dt || null === Kt ? dt : {
```

#### 2326. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25681` → after: `L25681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25681) · [Before (L25681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25681)

```diff
-             const wb = Mf(bb.markdown, pb).markdown;
+             const jt = as(tt.markdown, Kt).markdown;
```

#### 2327. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25702` → after: `L25702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25702) · [Before (L25702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25702)

```diff
-           return null === bb || 0 === Mb.length ? bb : {
+           return null === tt || 0 === bt.length ? tt : {
```

#### 2328. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25706` → after: `L25706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25706) · [Before (L25706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25706)

```diff
-         }(null !== (bb = null === lb || void 0 === lb ? void 0 : lb.grounds) && void 0 !== bb ? bb : null, zb.repairs),
+         }(null !== (tt = null === Qt || void 0 === Qt ? void 0 : Qt.grounds) && void 0 !== tt ? tt : null, lt.repairs),
```

#### 2329. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25714` → after: `L25714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25714) · [Before (L25714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25714)

```diff
-             Mb = null === Vb ? wb : Vm(wb, Vb, Xb).markdown;
+             bt = null === Wt ? jt : Ci(jt, Wt, Bt).markdown;
```

#### 2330. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25752` → after: `L25752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25752) · [Before (L25752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25752)

```diff
-         layout: 0 === wb ? Gb : {
+         layout: 0 === jt ? ut : {
```

#### 2331. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25787` → after: `L25787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25787) · [Before (L25787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25787)

```diff
-     Tb = null === Xb || null === ub || null === yb || yb === ub ? Xb : fB(Xb, Sq(ub, yb));
+     At = null === Bt || null === Ft || null === ft || ft === Ft ? Bt : ho(Bt, gu(Ft, ft));
```

#### 2332. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25831` → after: `L25831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25831) · [Before (L25831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25831)

```diff
-   return new RegExp(`(?:^|[^\\w$])${(0,Qp.j)(wb)}(?![\\w$])`, "i").test(bb)
+   return new RegExp(`(?:^|[^\\w$])${(0,uK.j)(jt)}(?![\\w$])`, "i").test(tt)
```

#### 2333. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25839` → after: `L25839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25839) · [Before (L25839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25839)

```diff
-   return (0, Gp.d)(bb, /[A-Za-z_$][\w$]*(?![\w$])/g, Gp.i).map((bb => {
+   return (0, gK.f)(tt, /[A-Za-z_$][\w$]*(?![\w$])/g, gK.n).map((tt => {
```

#### 2334. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25848` → after: `L25848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25848) · [Before (L25848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25848)

```diff
-     eb = null !== (wb = new RegExp(String.raw`^\s*${Mb}\s*===?\s*(-?\d+)\s*$`).exec(bb)) && void 0 !== wb ? wb : new RegExp(String.raw`^\s*(-?\d+)\s*===?\s*${Mb}\s*$`).exec(bb);
+     dt = null !== (jt = new RegExp(String.raw`^\s*${bt}\s*===?\s*(-?\d+)\s*$`).exec(tt)) && void 0 !== jt ? jt : new RegExp(String.raw`^\s*(-?\d+)\s*===?\s*${bt}\s*$`).exec(tt);
```

#### 2335. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25859` → after: `L25859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25859) · [Before (L25859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25859)

```diff
-   const eb = new Set([...wb.callbacks, ...null !== (Mb = wb.functions) && void 0 !== Mb ? Mb : []].map((bb => {
+   const dt = new Set([...jt.callbacks, ...null !== (bt = jt.functions) && void 0 !== bt ? bt : []].map((tt => {
```

#### 2336. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25877` → after: `L25877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25877) · [Before (L25877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25877)

```diff
-         const pb = new RegExp(`^${(0,Qp.j)(wb)} (\\d{1,4})$`).exec(bb);
+         const Kt = new RegExp(`^${(0,uK.j)(jt)} (\\d{1,4})$`).exec(tt);
```

#### 2337. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25884` → after: `L25884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25884) · [Before (L25884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25884)

```diff
-         else if (bb.startsWith(`${wb}: `) && bb.length > wb.length + 2) {
+         else if (tt.startsWith(`${jt}: `) && tt.length > jt.length + 2) {
```

#### 2338. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25914` → after: `L25914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25914) · [Before (L25914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25914)

```diff
-   if (null === bb || null === wb || null === eb || void 0 === eb || bb.length > Qp.w || "" === bb.trim()) return null;
+   if (null === tt || null === jt || null === dt || void 0 === dt || tt.length > uK.y || "" === tt.trim()) return null;
```

#### 2339. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25916` → after: `L25916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25916) · [Before (L25916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25916)

```diff
-   const Vb = ga(Hb, `${Mb}\n${wb}`, eb)[0],
+   const Wt = pg(qt, `${bt}\n${jt}`, dt)[0],
```

#### 2340. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25924` → after: `L25924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25924) · [Before (L25924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25924)

```diff
-       const eb = [...wb.callbacks, ...null !== (Mb = wb.functions) && void 0 !== Mb ? Mb : []].filter((wb => wb.name === bb));
+       const dt = [...jt.callbacks, ...null !== (bt = jt.functions) && void 0 !== bt ? bt : []].filter((jt => jt.name === tt));
```

#### 2341. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25952` → after: `L25952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25952) · [Before (L25952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25952)

```diff
-       const Lb = null !== (eb = null === (Hb = bb.valueExpression) || void 0 === Hb ? void 0 : Hb.trim()) && void 0 !== eb ? eb : null;
+       const Ct = null !== (dt = null === (qt = tt.valueExpression) || void 0 === qt ? void 0 : qt.trim()) && void 0 !== dt ? dt : null;
```

#### 2342. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25958` → after: `L25958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25958) · [Before (L25958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25958)

```diff
-             Hb = Fb === dq[0] || Fb === dq[3] || eb !== Mb || /^[A-Za-z_$][\w$.]*$/.test(null !== Mb && void 0 !== Mb ? Mb : "");
+             qt = ot === Au[0] || ot === Au[3] || dt !== bt || /^[A-Za-z_$][\w$.]*$/.test(null !== bt && void 0 !== bt ? bt : "");
```

#### 2343. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25960` → after: `L25960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25960) · [Before (L25960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25960)

```diff
-             lb = `${eb} === ${Number(wb)}`;
+             Qt = `${dt} === ${Number(jt)}`;
```

#### 2344. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25965-L25966` → after: `L25965-L25966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25965-L25966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25965-L25966) · [Before (L25965-L25966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25965-L25966)

```diff
-         Ob = null === Ib ? null : null !== (pb = null !== (Vb = null !== (gb = Ib[1]) && void 0 !== gb ? gb : Ib[2]) && void 0 !== Vb ? Vb : Ib[3]) && void 0 !== pb ? pb : null,
-         Ub = null !== Ob && void 0 !== Ob ? Ob : bb.numberExpression,
+         Vt = null === Jt ? null : null !== (Kt = null !== (Wt = null !== (Dt = Jt[1]) && void 0 !== Dt ? Dt : Jt[2]) && void 0 !== Wt ? Wt : Jt[3]) && void 0 !== Kt ? Kt : null,
+         pt = null !== Vt && void 0 !== Vt ? Vt : tt.numberExpression,
```

#### 2345. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25973-L25974` → after: `L25973-L25974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25973-L25974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25973-L25974) · [Before (L25973-L25974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25973-L25974)

```diff
-           eb = new RegExp(`\\[(?:[^\\]]*[^\\]\\w$.])?${(0,Qp.j)(bb)}(?![\\w$])`).test(Lb);
-         Ha(Lb).includes(bb) && Mb >= 0 && (null !== Ob || !eb) && (lb = `${bb} === ${Mb}`)
+           dt = new RegExp(`\\[(?:[^\\]]*[^\\]\\w$.])?${(0,uK.j)(tt)}(?![\\w$])`).test(Ct);
+         Cg(Ct).includes(tt) && bt >= 0 && (null !== Vt || !dt) && (Qt = `${tt} === ${bt}`)
```

#### 2346. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25977` → after: `L25977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25977) · [Before (L25977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25977)

```diff
-       return null !== lb && Ha(lb).every((bb => Eb.has(bb))) ? lb : null
+       return null !== Qt && Cg(Qt).every((tt => nt.has(tt))) ? Qt : null
```

#### 2347. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25992` → after: `L25992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25992) · [Before (L25992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25992)

```diff
-   const xb = (null !== (pb = eb.messages) && void 0 !== pb ? pb : []).filter((bb => {
+   const Yt = (null !== (Kt = dt.messages) && void 0 !== Kt ? Kt : []).filter((tt => {
```

#### 2348. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25996` → after: `L25996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L25996) · [Before (L25996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L25996)

```diff
-     jb = 1 !== xb.length || Qq.test(`${Mb}\n${wb}`) ? gb : xb[0].at;
+     Nt = 1 !== Yt.length || Fu.test(`${bt}\n${jt}`) ? Dt : Yt[0].at;
```

#### 2349. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26010` → after: `L26010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26010) · [Before (L26010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26010)

```diff
-   return new RegExp(`\\b(?:function\\s*\\*?\\s*|class\\s+|(?:const|let|var)\\s+)${Mb}(?![\\w$])`).test(bb) || (0, Gp.d)(bb, new RegExp(`${Mb}\\s*=(?![=>])`), Gp.i).length > 0 || dt(bb, wb) || new RegExp(`(?:^|[{,])\\s*(?:async\\s+)?${Mb}\\s*\\([^()]*\\)\\s*\\{`, "m").test(bb)
+   return new RegExp(`\\b(?:function\\s*\\*?\\s*|class\\s+|(?:const|let|var)\\s+)${bt}(?![\\w$])`).test(tt) || (0, gK.f)(tt, new RegExp(`${bt}\\s*=(?![=>])`), gK.n).length > 0 || yp(tt, jt) || new RegExp(`(?:^|[{,])\\s*(?:async\\s+)?${bt}\\s*\\([^()]*\\)\\s*\\{`, "m").test(tt)
```

#### 2350. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26014` → after: `L26014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26014) · [Before (L26014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26014)

```diff
-   if (null === bb || null === wb || void 0 === wb || void 0 === wb.declaredNames || bb.length > Qp.w) return [];
+   if (null === tt || null === jt || void 0 === jt || void 0 === jt.declaredNames || tt.length > uK.y) return [];
```

#### 2351. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26019` → after: `L26019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26019) · [Before (L26019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26019)

```diff
-   for (const [, pb] of(0, Gp.d)(eb, Oa, Gp.i)) {
+   for (const [, Kt] of(0, gK.f)(dt, og, gK.n)) {
```

#### 2352. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26030` → after: `L26030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26030) · [Before (L26030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26030)

```diff
-   if (null === bb || null === wb || void 0 === wb || bb.length > Qp.w || !bb.includes("/") || ! function(bb) {
+   if (null === tt || null === jt || void 0 === jt || tt.length > uK.y || !tt.includes("/") || ! function(tt) {
```

#### 2353. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26040` → after: `L26040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26040) · [Before (L26040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26040)

```diff
-   const eb = [...wb.playerText, ...(null !== (Mb = wb.messages) && void 0 !== Mb ? Mb : []).map((bb => {
+   const dt = [...jt.playerText, ...(null !== (bt = jt.messages) && void 0 !== bt ? bt : []).map((tt => {
```

#### 2354. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26049-L26050` → after: `L26049-L26050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26049-L26050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26049-L26050) · [Before (L26049-L26050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26049-L26050)

```diff
-     const bb = null !== (pb = null !== (Vb = null !== (gb = lb[1]) && void 0 !== gb ? gb : lb[2]) && void 0 !== Vb ? Vb : lb[3]) && void 0 !== pb ? pb : lb[4];
-     for (const [wb] of(0, Gp.d)(bb, Ea, (0, Gp.h)("\\w/:."))) {
+     const tt = null !== (Kt = null !== (Wt = null !== (Dt = Qt[1]) && void 0 !== Dt ? Dt : Qt[2]) && void 0 !== Wt ? Wt : Qt[3]) && void 0 !== Kt ? Kt : Qt[4];
+     for (const [jt] of(0, gK.f)(tt, zg, (0, gK.j)("\\w/:."))) {
```

#### 2355. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26081` → after: `L26081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26081) · [Before (L26081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26081)

```diff
-     for (const gb of (0, Gp.d)(bb, wz, Gp.i)) gz(gb[0], wb, Mb, eb) || (gb.index > Vb && pb.push({
+     for (const Dt of (0, gK.f)(tt, Wz, gK.n)) Vz(Dt[0], jt, bt, dt) || (Dt.index > Wt && Kt.push({
```

#### 2356. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26091` → after: `L26091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26091) · [Before (L26091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26091)

```diff
-     title: !0 === bb.isApiCall ? gb : Vb("Not found in your code"),
+     title: !0 === tt.isApiCall ? Dt : Wt("Not found in your code"),
```

#### 2357. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26093` → after: `L26093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26093) · [Before (L26093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26093)

```diff
-   }, `${wb}-name-${Mb}`) : bb.text))
+   }, `${jt}-name-${bt}`) : tt.text))
```

#### 2358. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26120` → after: `L26120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26120) · [Before (L26120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26120)

```diff
-   }, `${Mb}-number-${wb}`)] : ha(bb.text, `${Mb}-${wb}`, eb)))
+   }, `${bt}-number-${jt}`)] : vg(tt.text, `${bt}-${jt}`, dt)))
```

#### 2359. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26124` → after: `L26124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26124) · [Before (L26124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26124)

```diff
-   return null === bb.suggestion ? wb("Not a Bloxd item") : `${wb("Not a Bloxd item")}: ${wb("Bloxd writes it")} "${bb.suggestion}"`
+   return null === tt.suggestion ? jt("Not a Bloxd item") : `${jt("Not a Bloxd item")}: ${jt("Bloxd writes it")} "${tt.suggestion}"`
```

#### 2360. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26135` → after: `L26135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26135) · [Before (L26135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26135)

```diff
-   for (const Lb of Vb) gb.push(...ha(bb.slice(lb, Lb.start), `${wb}-${lb}`, Mb, eb)), gb.push((0, cb.jsx)("span", {
+   for (const Ct of Wt) Dt.push(...vg(tt.slice(Qt, Ct.start), `${jt}-${Qt}`, bt, dt)), Dt.push((0, Ht.jsx)("span", {
```

#### 2361. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26139-L26140` → after: `L26139-L26140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26139-L26140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26139-L26140) · [Before (L26139-L26140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26139-L26140)

```diff
-   }, `${wb}-item-${Lb.start}`)), lb = Lb.end;
-   return gb.push(...ha(bb.slice(lb), `${wb}-${lb}`, Mb, eb)), gb
+   }, `${jt}-item-${Ct.start}`)), Qt = Ct.end;
+   return Dt.push(...vg(tt.slice(Qt), `${jt}-${Qt}`, bt, dt)), Dt
```

#### 2362. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26155` → after: `L26155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26155) · [Before (L26155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26155)

```diff
-     Ub <= pb || (pb > gb && Vb.push(...za(bb.slice(gb, pb), wb + bb.slice(0, gb), `${eb}-${gb}`, Hb)), Vb.push((0, cb.jsx)("span", {
+     pt <= Kt || (Kt > Dt && Wt.push(...Og(tt.slice(Dt, Kt), jt + tt.slice(0, Dt), `${dt}-${Dt}`, qt)), Wt.push((0, Ht.jsx)("span", {
```

#### 2363. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26159` → after: `L26159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26159) · [Before (L26159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26159)

```diff
-     }, `${eb}-marked-${pb}`)), gb = Ub)
+     }, `${dt}-marked-${Kt}`)), Dt = pt)
```

#### 2364. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26161` → after: `L26161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26161) · [Before (L26161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26161)

```diff
-   return 0 === gb ? za(bb, wb, eb, Hb) : (gb < bb.length && Vb.push(...za(bb.slice(gb), wb + bb.slice(0, gb), `${eb}-${gb}`, Hb)), Vb)
+   return 0 === Dt ? Og(tt, jt, dt, qt) : (Dt < tt.length && Wt.push(...Og(tt.slice(Dt), jt + tt.slice(0, Dt), `${dt}-${Dt}`, qt)), Wt)
```

#### 2365. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26172` → after: `L26172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26172) · [Before (L26172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26172)

```diff
-     title: `${Mb("What your code says")}: ${wb.hint}`,
+     title: `${bt("What your code says")}: ${jt.hint}`,
```

#### 2366. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26186` → after: `L26186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26186) · [Before (L26186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26186)

```diff
-     title: `${Mb("Worked out by Studio from your code")}:\n${wb.hint}`,
+     title: `${bt("Worked out by Studio from your code")}:\n${jt.hint}`,
```

#### 2367. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26226` → after: `L26226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26226) · [Before (L26226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26226)

```diff
-       }, `${wb}-note-${Vb}`))
+       }, `${jt}-note-${Wt}`))
```

#### 2368. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26232-L26233` → after: `L26232-L26233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26232-L26233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26232-L26233) · [Before (L26232-L26233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26232-L26233)

```diff
-         const lb = Math.min(Lb, Math.max(Ib, null !== (Ob = null === (Ub = pb[Vb]) || void 0 === Ub ? void 0 : Ub.end) && void 0 !== Ob ? Ob : Lb));
-         lb > Ib && eb.push(...ja(bb.slice(Ib, lb), bb.slice(0, Ib), Ib, `${wb}-${Ib}`, Mb, Hb)), Ib = lb, gb(Ib)
+         const Qt = Math.min(Ct, Math.max(Jt, null !== (Vt = null === (pt = Kt[Wt]) || void 0 === pt ? void 0 : pt.end) && void 0 !== Vt ? Vt : Ct));
+         Qt > Jt && dt.push(...Hg(tt.slice(Jt, Qt), tt.slice(0, Jt), Jt, `${jt}-${Jt}`, bt, qt)), Jt = Qt, Dt(Jt)
```

#### 2369. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26237` → after: `L26237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26237) · [Before (L26237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26237)

```diff
-   for (const tb of bb.matchAll(qZ.g)) {
+   for (const It of tt.matchAll(yc.f)) {
```

#### 2370. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26239-L26240` → after: `L26239-L26240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26239-L26240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26239-L26240) · [Before (L26239-L26240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26239-L26240)

```diff
-     const [, pb, Vb, Cb, Eb, Fb, Bb] = tb, sb = `${wb}-${tb.index}`, mb = bb.slice(0, tb.index);
-     if (void 0 !== pb) eb.push((0, qZ.j)(pb, Vb));
+     const [, Kt, Wt, Tt, nt, ot, rt] = It, it = `${jt}-${It.index}`, Rt = tt.slice(0, It.index);
+     if (void 0 !== Kt) dt.push((0, yc.g)(Kt, Wt));
```

#### 2371. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26244` → after: `L26244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26244) · [Before (L26244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26244)

```diff
-         children: ja(null !== (Ib = null !== Cb && void 0 !== Cb ? Cb : Eb) && void 0 !== Ib ? Ib : "", mb, tb.index + 2, sb, Mb, Hb)
+         children: Hg(null !== (Jt = null !== Tt && void 0 !== Tt ? Tt : nt) && void 0 !== Jt ? Jt : "", Rt, It.index + 2, it, bt, qt)
```

#### 2372. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26258` → after: `L26258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26258) · [Before (L26258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26258)

```diff
-           children: xa(null !== Bb && void 0 !== Bb ? Bb : "", sb, Mb, "code")
+           children: Mg(null !== rt && void 0 !== rt ? rt : "", it, bt, "code")
```

#### 2373. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26260` → after: `L26260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26260) · [Before (L26260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26260)

```diff
-         pb = void 0 === bb ? Wt(null !== Bb && void 0 !== Bb ? Bb : "") : null;
+         Kt = void 0 === tt ? Up(null !== rt && void 0 !== rt ? rt : "") : null;
```

#### 2374. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26263` → after: `L26263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26263) · [Before (L26263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26263)

```diff
-         title: (Ob = pb, Ub = Mb.t, `${Ub("World Code has no")} ${Ob}, ${Ub("so this code won't run")}`),
+         title: (Vt = Kt, pt = bt.t, `${pt("World Code has no")} ${Vt}, ${pt("so this code won't run")}`),
```

#### 2375. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26265` → after: `L26265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26265) · [Before (L26265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26265)

```diff
-       }, sb) : void 0 === bb ? wb : (0, cb.jsx)("span", {
+       }, it) : void 0 === tt ? jt : (0, Ht.jsx)("span", {
```

#### 2376. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26290` → after: `L26290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26290) · [Before (L26290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26290)

```diff
-     children: [(0, cb.jsx)(hb.b, {
+     children: [(0, Ht.jsx)(zt.d, {
```

#### 2377. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26293` → after: `L26293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26293) · [Before (L26293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26293)

```diff
-     }), void 0 === lb ? gb : (0, cb.jsxs)(cb.Fragment, {
+     }), void 0 === Qt ? Dt : (0, Ht.jsxs)(Ht.Fragment, {
```

#### 2378. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26316` → after: `L26316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26316) · [Before (L26316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26316)

```diff
-   Aa = new RegExp(`${Za}([${String.fromCharCode(fa)}-${String.fromCharCode(63743)}])`, "g");
+   Zg = new RegExp(`${xg}([${String.fromCharCode(hg)}-${String.fromCharCode(63743)}])`, "g");
```

#### 2379. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26320` → after: `L26320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26320) · [Before (L26320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26320)

```diff
-     eb = bb.replace(ca, ((bb, wb) => Ya.test(wb) ? bb : wb.startsWith("[[") && wb.endsWith("]]") && null !== YM(wb.slice(2, -2)) ? wb : (Mb.push(bb), Za + String.fromCharCode(fa + Mb.length - 1)))),
+     dt = tt.replace(Ug, ((tt, jt) => Gg.test(jt) ? tt : jt.startsWith("[[") && jt.endsWith("]]") && null !== Hb(jt.slice(2, -2)) ? jt : (bt.push(tt), xg + String.fromCharCode(hg + bt.length - 1)))),
```

#### 2380. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26327` → after: `L26327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26327) · [Before (L26327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26327)

```diff
-         "" !== bb && ("text" === (null === Mb || void 0 === Mb ? void 0 : Mb.kind) ? Mb.text += bb : wb.push({
+         "" !== tt && ("text" === (null === bt || void 0 === bt ? void 0 : bt.kind) ? bt.text += tt : jt.push({
```

#### 2381. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26345` → after: `L26345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26345) · [Before (L26345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26345)

```diff
-         const Ub = null !== (pb = null === (Vb = fM.exec(bb.slice(eb))) || void 0 === Vb ? void 0 : Vb[0]) && void 0 !== pb ? pb : "";
+         const pt = null !== (Kt = null === (Wt = sb.exec(tt.slice(dt))) || void 0 === Wt ? void 0 : Wt[0]) && void 0 !== Kt ? Kt : "";
```

#### 2382. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26369` → after: `L26369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26369) · [Before (L26369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26369)

```diff
-       const tb = NO(Number((null !== (Ub = null !== Hb && void 0 !== Hb ? Hb : Vb) && void 0 !== Ub ? Ub : "").replace(/,/g, "")), null !== pb && void 0 !== pb ? pb : gb, Number(lb.replace(/,/g, "")), Lb);
+       const It = hJ(Number((null !== (pt = null !== qt && void 0 !== qt ? qt : Wt) && void 0 !== pt ? pt : "").replace(/,/g, "")), null !== Kt && void 0 !== Kt ? Kt : Dt, Number(Qt.replace(/,/g, "")), Ct);
```

#### 2383. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26374` → after: `L26374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26374) · [Before (L26374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26374)

```diff
-       return void 0 === Bb ? bb : `${QO(Bb,wb)}${bb.slice(wb.length)}`
+       return void 0 === rt ? tt : `${PJ(rt,jt)}${tt.slice(jt.length)}`
```

#### 2384. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26393` → after: `L26393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26393) · [Before (L26393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26393)

```diff
-   return void 0 === bb[3] || !(0, Gp.c)(bb, "*\\w")
+   return void 0 === tt[3] || !(0, gK.d)(tt, "*\\w")
```

#### 2385. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26409-L26410` → after: `L26409-L26410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26409-L26410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26409-L26410) · [Before (L26409-L26410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26409-L26410)

```diff
-       const Vb = null !== eb && void 0 !== eb ? eb : "*";
-       return (null !== Hb && void 0 !== Hb ? Hb : pb).split(/(\[\[[^\]\n]+\]\])/).map(((bb, wb) => {
+       const Wt = null !== dt && void 0 !== dt ? dt : "*";
+       return (null !== qt && void 0 !== qt ? qt : Kt).split(/(\[\[[^\]\n]+\]\])/).map(((tt, jt) => {
```

#### 2386. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26414` → after: `L26414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26414) · [Before (L26414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26414)

```diff
-         return `${Mb}${Vb}${bb.trim()}${Vb}${eb}`
+         return `${bt}${Wt}${tt.trim()}${Wt}${dt}`
```

#### 2387. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26427-L26428` → after: `L26427-L26428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26427-L26428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26427-L26428) · [Before (L26427-L26428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26427-L26428)

```diff
-         tb = null === Ub || "heatmap" !== bb.link.key ? Ub : kp(MV(Ub, null === (Lb = Mb.checkData) || void 0 === Lb ? void 0 : Lb.heatmapEvents), Ob),
-         Cb = null !== tb || "heatmap" !== bb.link.key ? tb : gZ(HV(gb(eb), Vb(eb + 1, pb.length) + Hb), {
+         It = null === pt || "heatmap" !== tt.link.key ? pt : tW(dW(pt, null === (Ct = bt.checkData) || void 0 === Ct ? void 0 : Ct.heatmapEvents), Vt),
+         Tt = null !== It || "heatmap" !== tt.link.key ? It : Vc(KW(Dt(dt), Wt(dt + 1, Kt.length) + qt), {
```

#### 2388. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26436` → after: `L26436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26436) · [Before (L26436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26436)

```diff
-       }, `${wb}stat-${eb}`)]
+       }, `${jt}stat-${dt}`)]
```

#### 2389. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26438` → after: `L26438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26438) · [Before (L26438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26438)

```diff
-     return Ra(bb.text, `${wb}${eb}`, Mb)
+     return mg(tt.text, `${jt}${dt}`, bt)
```

#### 2390. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26450` → after: `L26450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26450) · [Before (L26450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26450)

```diff
-     children: [(0, cb.jsx)(hb.b, {
+     children: [(0, Ht.jsx)(zt.d, {
```

#### 2391. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26453` → after: `L26453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26453) · [Before (L26453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26453)

```diff
-     }), null === wb ? Mb("Studio has no data on this: a guess") : `${Mb("Only")} ${wb} ${Mb("players so far: a guess")}`]
+     }), null === jt ? bt("Studio has no data on this: a guess") : `${bt("Only")} ${jt} ${bt("players so far: a guess")}`]
```

#### 2392. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26466-L26467` → after: `L26466-L26467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26466-L26467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26466-L26467) · [Before (L26466-L26467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26466-L26467)

```diff
-     title: `${Mb("What your code says")}: ${wb.hint}`,
-     children: [(0, cb.jsx)(hb.b, {
+     title: `${bt("What your code says")}: ${jt.hint}`,
+     children: [(0, Ht.jsx)(zt.d, {
```

#### 2393. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26495` → after: `L26495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26495) · [Before (L26495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26495)

```diff
-         }), " ", Mb("events"), "" === bb.category ? "" : ` ${Mb("in")} ${bb.category}`, " ", Mb("are at"), " ", bb.text]
+         }), " ", bt("events"), "" === tt.category ? "" : ` ${bt("in")} ${tt.category}`, " ", bt("are at"), " ", tt.text]
```

#### 2394. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26502` → after: `L26502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26502) · [Before (L26502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26502)

```diff
-     children: [(0, cb.jsx)(hb.b, {
+     children: [(0, Ht.jsx)(zt.d, {
```

#### 2395. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26524` → after: `L26524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26524) · [Before (L26524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26524)

```diff
-     children: [(0, cb.jsx)(hb.b, {
+     children: [(0, Ht.jsx)(zt.d, {
```

#### 2396. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26527` → after: `L26527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26527) · [Before (L26527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26527)

```diff
-     }), Mb ? `${wb.from} ${eb("also leads to")} ${wb.other}, ${eb("so players who didn't get to")} ${wb.to} ${eb("may have gone there instead")}.` : `${wb.from} ${eb("also leads on to")} ${wb.other} (${wb.otherShare}% ${eb("of its players")}), ${eb("so the")} ${wb.notTakenShare}% … [truncated]
+     }), bt ? `${jt.from} ${dt("also leads to")} ${jt.other}, ${dt("so players who didn't get to")} ${jt.to} ${dt("may have gone there instead")}.` : `${jt.from} ${dt("also leads on to")} ${jt.other} (${jt.otherShare}% ${dt("of its players")}), ${dt("so the")} ${jt.notTakenShare}% … [truncated]
```

#### 2397. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26548` → after: `L26548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26548) · [Before (L26548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26548)

```diff
-           Ob = (0, Qp.Q)(bb, pb.end);
+           Vt = (0, uK.R)(tt, Kt.end);
```

#### 2398. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26553-L26554` → after: `L26553-L26554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26553-L26554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26553-L26554) · [Before (L26553-L26554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26553-L26554)

```diff
-           text: "turned" === Lb ? `Studio turned this round: in your code ${Ib}.` : `${eb?"Careful":"Check the direction"}: in your code ${Ib}.`,
-           hint: "" === wb.usedIn ? `its name, ${wb.name}` : wb.usedIn
+           text: "turned" === Ct ? `Studio turned this round: in your code ${Jt}.` : `${dt?"Careful":"Check the direction"}: in your code ${Jt}.`,
+           hint: "" === jt.usedIn ? `its name, ${jt.name}` : jt.usedIn
```

#### 2399. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26573` → after: `L26573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26573) · [Before (L26573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26573)

```diff
-         }, `bump-${Hb}`)
+         }, `bump-${qt}`)
```

#### 2400. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26580` → after: `L26580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26580) · [Before (L26580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26580)

```diff
-       }, `guess-${Mb}`)
+       }, `guess-${bt}`)
```

#### 2401. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26586` → after: `L26586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26586) · [Before (L26586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26586)

```diff
-       }, `place-${Mb}`)
+       }, `place-${bt}`)
```

#### 2402. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26593` → after: `L26593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26593) · [Before (L26593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26593)

```diff
-       }, `branch-${Mb}`)
+       }, `branch-${bt}`)
```

#### 2403. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26599` → after: `L26599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26599) · [Before (L26599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26599)

```diff
-       }, `constant-${Mb}`)
+       }, `constant-${bt}`)
```

#### 2404. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26605` → after: `L26605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26605) · [Before (L26605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26605)

```diff
-       }, `goal-${Mb}`)
+       }, `goal-${bt}`)
```

#### 2405. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26608` → after: `L26608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26608) · [Before (L26608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26608)

```diff
-   for (const eb of bb.matchAll(qZ.g)) {
+   for (const dt of tt.matchAll(yc.f)) {
```

#### 2406. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26623` → after: `L26623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26623) · [Before (L26623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26623)

```diff
-     const pb = va(lb(Lb, eb), `g${Mb}-`, wb, Ja(lb(0, Lb)), Ja(lb(eb)));
+     const Kt = Eg(Qt(Ct, dt), `g${bt}-`, jt, ug(Qt(0, Ct)), ug(Qt(dt)));
```

#### 2407. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26625` → after: `L26625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26625) · [Before (L26625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26625)

```diff
-   })), ...va(lb(Lb), `g${gb.length}-`, wb, Ja(lb(0, Lb)))]
+   })), ...Eg(Qt(Ct), `g${Dt.length}-`, jt, ug(Qt(0, Ct)))]
```

#### 2408. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26668` → after: `L26668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26668) · [Before (L26668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26668)

```diff
-       children: [(0, cb.jsx)(hb.b, {
+       children: [(0, Ht.jsx)(zt.d, {
```

#### 2409. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26701` → after: `L26701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26701) · [Before (L26701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26701)

```diff
-     children: [(0, cb.jsx)(hb.b, {
+     children: [(0, Ht.jsx)(zt.d, {
```

#### 2410. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26719-L26720` → after: `L26719-L26720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26719-L26720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26719-L26720) · [Before (L26719-L26720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26719-L26720)

```diff
-     title: null !== (wb = Mb.line) && void 0 !== wb ? wb : `"${Mb.text}"`,
-     children: [(0, cb.jsx)(hb.b, {
+     title: null !== (jt = bt.line) && void 0 !== jt ? jt : `"${bt.text}"`,
+     children: [(0, Ht.jsx)(zt.d, {
```

#### 2411. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26739` → after: `L26739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26739) · [Before (L26739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26739)

```diff
-       return `"${wb}"`
+       return `"${jt}"`
```

#### 2412. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26750` → after: `L26750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26750) · [Before (L26750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26750)

```diff
-     children: [(0, cb.jsx)(hb.b, {
+     children: [(0, Ht.jsx)(zt.d, {
```

#### 2413. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26753` → after: `L26753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26753) · [Before (L26753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26753)

```diff
-     }), " ", Mb ? `${eb("Studio can't find")} ${Hb} ${eb("in your game")}: ${eb(pb?"use your own place's name":"use one your game has")}.` : `${eb("Is")} ${Hb} ${eb("in your game? If not, use one that is.")}`]
+     }), " ", bt ? `${dt("Studio can't find")} ${qt} ${dt("in your game")}: ${dt(Kt?"use your own place's name":"use one your game has")}.` : `${dt("Is")} ${qt} ${dt("in your game? If not, use one that is.")}`]
```

#### 2414. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26763` → after: `L26763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26763) · [Before (L26763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26763)

```diff
-   const Hb = Mb ? "badge" === wb.kind ? `${eb("Your game already has the")} "${wb.name}" ${eb("badge")}` : `${eb("Your game already sends")} "${wb.name}"` : "badge" === wb.kind ? eb("You already have this badge.") : eb("You already have this message.");
+   const qt = bt ? "badge" === jt.kind ? `${dt("Your game already has the")} "${jt.name}" ${dt("badge")}` : `${dt("Your game already sends")} "${jt.name}"` : "badge" === jt.kind ? dt("You already have this badge.") : dt("You already have this message.");
```

#### 2415. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26766` → after: `L26766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26766) · [Before (L26766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26766)

```diff
-     children: [(0, cb.jsx)(hb.b, {
+     children: [(0, Ht.jsx)(zt.d, {
```

#### 2416. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26863` → after: `L26863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26863) · [Before (L26863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26863)

```diff
-   return Mi((0, vB.E)(bb), wb)
+   return aX((0, Eo.D)(tt), jt)
```

#### 2417. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26874` → after: `L26874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26874) · [Before (L26874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26874)

```diff
-     children: [Mb.includes(wb.counts) ? "" : `${wb.counts}. `, eb("Why this number"), ": ", wb.basis]
+     children: [bt.includes(jt.counts) ? "" : `${jt.counts}. `, dt("Why this number"), ": ", jt.basis]
```

#### 2418. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26879` → after: `L26879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26879) · [Before (L26879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26879)

```diff
-   return `${wb("Target")}: ${bb.change} ${bb.counts}`
+   return `${jt("Target")}: ${tt.change} ${tt.counts}`
```

#### 2419. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26911` → after: `L26911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26911) · [Before (L26911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26911)

```diff
-       children: [(0, cb.jsx)(hb.b, {
+       children: [(0, Ht.jsx)(zt.d, {
```

#### 2420. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26942` → after: `L26942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26942) · [Before (L26942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26942)

```diff
-       Lb = bb => `${bb}%`,
+       Ct = tt => `${tt}%`,
```

#### 2421. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26948` → after: `L26948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26948) · [Before (L26948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26948)

```diff
-         Ub = [`${Lb(pb)} ${Mb("of sessions")} ${uh(Hb.minutes,Mb)}`], tb = Lb;
+         pt = [`${Ct(Kt)} ${bt("of sessions")} ${fR(qt.minutes,bt)}`], It = Ct;
```

#### 2422. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26951` → after: `L26951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26951) · [Before (L26951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26951)

```diff
-         Ub = [`${Lb(pb)} ${Mb("of players at")} `, {
+         pt = [`${Ct(Kt)} ${bt("of players at")} `, {
```

#### 2423. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26953` → after: `L26953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26953) · [Before (L26953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26953)

```diff
-         }, ` ${Mb("reach")} `, {
+         }, ` ${bt("reach")} `, {
```

#### 2424. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26955` → after: `L26955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26955) · [Before (L26955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26955)

```diff
-         }, Hb.isOrLater ? ` ${Mb("or a later one")}` : ""], tb = Lb;
+         }, qt.isOrLater ? ` ${bt("or a later one")}` : ""], It = Ct;
```

#### 2425. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26958` → after: `L26958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26958) · [Before (L26958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26958)

```diff
-         Ub = [`${ih(Hb.toPlayers)} ${Mb("of the")} ${ih(Hb.fromPlayers)} ${Mb("players who reached")} ${Hb.from} ${Mb("also reached")} ${Hb.to} (${Lb(pb)})`], tb = Lb;
+         pt = [`${kR(qt.toPlayers)} ${bt("of the")} ${kR(qt.fromPlayers)} ${bt("players who reached")} ${qt.from} ${bt("also reached")} ${qt.to} (${Ct(Kt)})`], It = Ct;
```

#### 2426. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26961` → after: `L26961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26961) · [Before (L26961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26961)

```diff
-         Ub = [`${ih(pb)} ${Mb("plays a day")}`], tb = bb => `${ih(bb)} ${Mb("plays a day")}`;
+         pt = [`${kR(Kt)} ${bt("plays a day")}`], It = tt => `${kR(tt)} ${bt("plays a day")}`;
```

#### 2427. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26964` → after: `L26964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26964) · [Before (L26964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26964)

```diff
-         Ub = [`${Mb("an average session lasts")} ${ih(pb)} ${Mb("minutes")}`], tb = bb => `${ih(bb)} ${Mb("minutes")}`;
+         pt = [`${bt("an average session lasts")} ${kR(Kt)} ${bt("minutes")}`], It = tt => `${kR(tt)} ${bt("minutes")}`;
```

#### 2428. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26967` → after: `L26967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26967) · [Before (L26967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26967)

```diff
-         Ub = [`${Mb("each player plays")} ${ih(pb)} ${Mb("times in")} ${Hb.days} ${Mb("days")}`], tb = bb => `${ih(bb)} ${Mb("times")}`
+         pt = [`${bt("each player plays")} ${kR(Kt)} ${bt("times in")} ${qt.days} ${bt("days")}`], It = tt => `${kR(tt)} ${bt("times")}`
```

#### 2429. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26970` → after: `L26970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26970) · [Before (L26970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26970)

```diff
-       Eb = eb ? "" : `${Mb("now")} ${tb(pb)}`;
+       nt = dt ? "" : `${bt("now")} ${It(Kt)}`;
```

#### 2430. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26973-L26975` → after: `L26973-L26975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26973-L26975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26973-L26975) · [Before (L26973-L26975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26973-L26975)

```diff
-       const bb = eb ? "" : `, ${Eb}`,
-         wb = Ib ? `, ${Mb("the goal")}` : null === gb ? "" : `; ${Mb("the goal is")} ${Lb(gb)}`;
-       Fb = `${lb.helpedAt} ${Mb("above")} ${ih(lb.helpedPlayers)} (${Lb(Vb)} ${Mb("of the new players")}${bb}${wb}) ${Ob}.`
+       const tt = dt ? "" : `, ${nt}`,
+         jt = Jt ? `, ${bt("the goal")}` : null === Dt ? "" : `; ${bt("the goal is")} ${Ct(Dt)}`;
+       ot = `${Qt.helpedAt} ${bt("above")} ${kR(Qt.helpedPlayers)} (${Ct(Wt)} ${bt("of the new players")}${tt}${jt}) ${Vt}.`
```

#### 2431. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26977-L26978` → after: `L26977-L26978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26977-L26978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26977-L26978) · [Before (L26977-L26978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26977-L26978)

```diff
-       const bb = Cb ? ` ${Mb("over those")} ${lb.days} ${Mb("days")}` : "";
-       Fb = `${Ib?`${Mb(Cb?"an average of":"reaching")} ${tb(Vb)}${bb} (${Mb("the goal")}${eb?"":`; ${Eb}`})`:`${Mb(Cb?"an average above":"above")} ${tb(Vb)}${bb}${eb?"":` (${Eb})`}`} ${Ob}${Ib||null===gb?"":` (${Mb("the goal is")} ${tb(gb)})`}.`
+       const tt = Tt ? ` ${bt("over those")} ${Qt.days} ${bt("days")}` : "";
+       ot = `${Jt?`${bt(Tt?"an average of":"reaching")} ${It(Wt)}${tt} (${bt("the goal")}${dt?"":`; ${nt}`})`:`${bt(Tt?"an average above":"above")} ${It(Wt)}${tt}${dt?"":` (${nt})`}`} ${Vt}${Jt||null===Dt?"":` (${bt("the goal is")} ${It(Dt)})`}.`
```

#### 2432. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26981` → after: `L26981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26981) · [Before (L26981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26981)

```diff
-       sb = null !== Bb && Bb.high >= Vb ? ` ${Mb("In the last")} ${Uh} ${Mb("days, single days went from")} ${ih(Bb.low)} ${Mb("to")} ${tb(Bb.high)}, ${Mb("so go by the average")}.` : "";
+       it = null !== rt && rt.high >= Wt ? ` ${bt("In the last")} ${oR} ${bt("days, single days went from")} ${kR(rt.low)} ${bt("to")} ${It(rt.high)}, ${bt("so go by the average")}.` : "";
```

#### 2433. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26986` → after: `L26986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26986) · [Before (L26986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26986)

```diff
-         mb = [`${Mb("In")} ${lb.days} ${Mb("days")}, ${Mb("check")} `, dh(bb), "days" !== lb.kind || Cb ? "" : ` ${Mb("over those days")}`, `: ${Mb("now")} `, ...Ub, `, ${Mb("and")} ${Fb}`];
+         Rt = [`${bt("In")} ${Qt.days} ${bt("days")}, ${bt("check")} `, wR(tt), "days" !== Qt.kind || Tt ? "" : ` ${bt("over those days")}`, `: ${bt("now")} `, ...pt, `, ${bt("and")} ${ot}`];
```

#### 2434. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26989` → after: `L26989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26989) · [Before (L26989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26989)

```diff
-         mb = [`${Mb("When")} ${lb.at} ${Mb("has about")} ${ih(lb.players)} ${Mb("players")}, ${Mb("check")} `, dh(bb), `: ${Fb}`]
+         Rt = [`${bt("When")} ${Qt.at} ${bt("has about")} ${kR(Qt.players)} ${bt("players")}, ${bt("check")} `, wR(tt), `: ${ot}`]
```

#### 2435. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26994` → after: `L26994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26994) · [Before (L26994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26994)

```diff
-           wb = [`${Mb("After your change, wait")} ${lb.days} ${Mb("days")} (${Mb("about")} ${ih(lb.count)} `, "plays" === lb.counts ? Mb("new plays") : Mb("new players at that step"), `), ${Mb("for the chart to count only those, then check")} `, dh(bb), ": "];
+           jt = [`${bt("After your change, wait")} ${Qt.days} ${bt("days")} (${bt("about")} ${kR(Qt.count)} `, "plays" === Qt.counts ? bt("new plays") : bt("new players at that step"), `), ${bt("for the chart to count only those, then check")} `, wR(tt), ": "];
```

#### 2436. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26997` → after: `L26997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L26997) · [Before (L26997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L26997)

```diff
-           wb = [`${Mb("After your change, wait")} ${lb.days} ${Mb("days, then check")} `, dh(bb), Cb ? ": " : ` ${Mb("over those days")}: `];
+           jt = [`${bt("After your change, wait")} ${Qt.days} ${bt("days, then check")} `, wR(tt), Tt ? ": " : ` ${bt("over those days")}: `];
```

#### 2437. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27000` → after: `L27000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27000) · [Before (L27000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27000)

```diff
-           wb = [`${Mb("After your change, wait until")} ${lb.at} ${Mb("has about")} ${ih(lb.players)} ${Mb("players")} (${ih(lb.more)} ${Mb("more")}), ${Mb("then check")} `, dh(bb), ": "]
+           jt = [`${bt("After your change, wait until")} ${Qt.at} ${bt("has about")} ${kR(Qt.players)} ${bt("players")} (${kR(Qt.more)} ${bt("more")}), ${bt("then check")} `, wR(tt), ": "]
```

#### 2438. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27002` → after: `L27002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27002) · [Before (L27002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27002)

```diff
-       mb = [`${"sessionsLasting"===Hb.kind&&void 0!==Hb.after?`${Mb("Your change starts at")} ${Hb.after} ${Mb("minutes, so this checks the")} ${Hb.minutes}${Mb("-minute mark")}. `:""}${Mb("Now")}: `, ...Ub, ". ", ...wb, Fb, sb]
+       Rt = [`${"sessionsLasting"===qt.kind&&void 0!==qt.after?`${bt("Your change starts at")} ${qt.after} ${bt("minutes, so this checks the")} ${qt.minutes}${bt("-minute mark")}. `:""}${bt("Now")}: `, ...pt, ". ", ...jt, ot, it]
```

#### 2439. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27007` → after: `L27007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27007) · [Before (L27007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27007)

```diff
-       undo: null === bb.undo ? null : [`${Mb("If it got worse, put back")} `, {
+       undo: null === tt.undo ? null : [`${bt("If it got worse, put back")} `, {
```

#### 2440. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27009` → after: `L27009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27009) · [Before (L27009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27009)

```diff
-       }, ...null === bb.undo.inside ? [] : [` ${Mb("inside")} `, {
+       }, ...null === tt.undo.inside ? [] : [` ${bt("inside")} `, {
```

#### 2441. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27023` → after: `L27023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27023) · [Before (L27023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27023)

```diff
-       children: [(0, cb.jsx)(hb.b, {
+       children: [(0, Ht.jsx)(zt.d, {
```

#### 2442. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27058` → after: `L27058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27058) · [Before (L27058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27058)

```diff
-   } = (0, tb.C)(), Cb = null === gb ? null : Gh(Mb, gb, pb, Ob.constantLines), Eb = function(bb, wb) {
+   } = (0, It.J)(), Tt = null === Dt ? null : FR(bt, Dt, Kt, Vt.constantLines), nt = function(tt, jt) {
```

#### 2443. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27064` → after: `L27064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27064) · [Before (L27064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27064)

```diff
-   }(Cb, gb).join("\n"), Fb = (0, eb.useMemo)((() => "" === Eb ? Oi : Eb.split("\n")), [Eb]), Bb = null !== Cb && null !== gb && Ob.isOlder ? Ic(Cb, gb, lb) : null, {
+   }(Tt, Dt).join("\n"), ot = (0, dt.useMemo)((() => "" === nt ? nX : nt.split("\n")), [nt]), rt = null !== Tt && null !== Dt && Vt.isOlder ? TM(Tt, Dt, Qt) : null, {
```

#### 2444. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27129` → after: `L27129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27129) · [Before (L27129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27129)

```diff
-   }(null !== (wb = null === Xb || void 0 === Xb ? void 0 : Xb.nextChange) && void 0 !== wb ? wb : zb) : {
+   }(null !== (jt = null === Bt || void 0 === Bt ? void 0 : Bt.nextChange) && void 0 !== jt ? jt : lt) : {
```

#### 2445. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27134-L27135` → after: `L27134-L27135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27134-L27135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27134-L27135) · [Before (L27134-L27135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27134-L27135)

```diff
-     return Mb.steps.indexOf(null !== (wb = jb.get(bb)) && void 0 !== wb ? wb : bb)
-   }, Db = xb.steps.length, Yb = xb.steps.filter((bb => Kb.includes(Rb(bb)))).length, Zb = null !== pb && null !== xb.target && Is(xb.target, pb.change), fb = null !== pb && (null === Cb ? zb : Mb).blocks.some((bb => "list" === bb.kind ? bb.items.some((bb => Is(bb.text, pb.change) … [truncated]
+     return bt.steps.indexOf(null !== (jt = Nt.get(tt)) && void 0 !== jt ? jt : tt)
+   }, Mt = Yt.steps.length, ct = Yt.steps.filter((tt => vt.includes(St(tt)))).length, st = null !== Kt && null !== Yt.target && nr(Yt.target, Kt.change), mt = null !== Kt && (null === Tt ? lt : bt).blocks.some((tt => "list" === tt.kind ? tt.items.some((tt => nr(tt.text, Kt.change) … [truncated]
```

#### 2446. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27179` → after: `L27179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27179) · [Before (L27179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27179)

```diff
-       children: [(0, cb.jsx)(hb.b, {
+       children: [(0, Ht.jsx)(zt.d, {
```

#### 2447. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27184` → after: `L27184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27184) · [Before (L27184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27184)

```diff
-         children: [null === xb.title ? Ub(jI) : `${Ub(jI)}:`, null !== xb.title && (0, cb.jsxs)("span", {
+         children: [null === Yt.title ? pt(NC) : `${pt(NC)}:`, null !== Yt.title && (0, Ht.jsxs)("span", {
```

#### 2448. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27192` → after: `L27192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27192) · [Before (L27192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27192)

```diff
-         children: `${Yb}/${Db}`
+         children: `${ct}/${Mt}`
```

#### 2449. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27207` → after: `L27207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27207) · [Before (L27207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27207)

```diff
-       children: [(0, cb.jsx)(hb.b, {
+       children: [(0, Ht.jsx)(zt.d, {
```

#### 2450. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27226` → after: `L27226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27226) · [Before (L27226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27226)

```diff
-       children: [(0, cb.jsx)(hb.b, {
+       children: [(0, Ht.jsx)(zt.d, {
```

#### 2451. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27242` → after: `L27242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27242) · [Before (L27242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27242)

```diff
-       children: [(0, cb.jsx)(hb.b, {
+       children: [(0, Ht.jsx)(zt.d, {
```

#### 2452. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27261` → after: `L27261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27261) · [Before (L27261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27261)

```diff
-     pb = 1 === Hb ? eb("in the first minute") : Hb < 1 ? eb("this early") : `${eb("in the first")} ${Hb} ${eb("minutes")}`,
+     Kt = 1 === qt ? dt("in the first minute") : qt < 1 ? dt("this early") : `${dt("in the first")} ${qt} ${dt("minutes")}`,
```

#### 2453. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27266` → after: `L27266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27266) · [Before (L27266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27266)

```diff
-     children: Mb ? `${eb("Nobody dies")} ${pb} ${eb("in your game, so this may not help")}.` : `${eb("Studio sees no deaths")} ${pb} (${eb("the earliest")}, ${wb.earliest.name}, ${eb("comes at")} ${Vb} ${eb("min on average")}), ${eb("so this may not be why players leave")}.`
+     children: bt ? `${dt("Nobody dies")} ${Kt} ${dt("in your game, so this may not help")}.` : `${dt("Studio sees no deaths")} ${Kt} (${dt("the earliest")}, ${jt.earliest.name}, ${dt("comes at")} ${Wt} ${dt("min on average")}), ${dt("so this may not be why players leave")}.`
```

#### 2454. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27279` → after: `L27279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27279) · [Before (L27279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27279)

```diff
-   } = (0, tb.C)(), Lb = pb.blocks.flatMap((bb => {
+   } = (0, It.J)(), Ct = Kt.blocks.flatMap((tt => {
```

#### 2455. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27281-L27282` → after: `L27281-L27282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27281-L27282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27281-L27282) · [Before (L27281-L27282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27281-L27282)

```diff
-     return "list" === bb.kind ? [null !== (wb = null === (Mb = bb.items[0]) || void 0 === Mb ? void 0 : Mb.text) && void 0 !== wb ? wb : ""] : "paragraph" === bb.kind ? [bb.text] : []
-   }))[0], Ib = null !== (wb = null !== (Mb = null !== (eb = null !== (Hb = pb.title) && void 0 !== Hb ? Hb : null === Vb ? null : Vi(Vb, lb)) && void 0 !== eb ? eb : pb.target) && void 0 !== Mb ? Mb : Lb) && void 0 !== wb ? wb : null;
+     return "list" === tt.kind ? [null !== (jt = null === (bt = tt.items[0]) || void 0 === bt ? void 0 : bt.text) && void 0 !== jt ? jt : ""] : "paragraph" === tt.kind ? [tt.text] : []
+   }))[0], Jt = null !== (jt = null !== (bt = null !== (dt = null !== (qt = Kt.title) && void 0 !== qt ? qt : null === Wt ? null : JX(Wt, Qt)) && void 0 !== dt ? dt : Kt.target) && void 0 !== bt ? bt : Ct) && void 0 !== jt ? jt : null;
```

#### 2456. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27285` → after: `L27285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27285) · [Before (L27285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27285)

```diff
-     children: [(0, cb.jsx)(hb.b, {
+     children: [(0, Ht.jsx)(zt.d, {
```

#### 2457. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27322` → after: `L27322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27322) · [Before (L27322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27322)

```diff
-     children: [(0, cb.jsx)(hb.b, {
+     children: [(0, Ht.jsx)(zt.d, {
```

#### 2458. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27380` → after: `L27380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27380) · [Before (L27380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27380)

```diff
-     return null !== (bb = cj(Eb, Fb, rb)) && void 0 !== bb ? bb : function(bb, wb, Mb, eb) {
+     return null !== (tt = eY(nt, ot, Ot)) && void 0 !== tt ? tt : function(tt, jt, bt, dt) {
```

#### 2459. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27384` → after: `L27384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27384) · [Before (L27384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27384)

```diff
-       const gb = null !== (Hb = Tq[Vb[1].toLowerCase()]) && void 0 !== Hb ? Hb : Number(Vb[1]),
+       const Dt = null !== (qt = qg[Wt[1].toLowerCase()]) && void 0 !== qt ? qt : Number(Wt[1]),
```

#### 2460. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27386` → after: `L27386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27386) · [Before (L27386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27386)

```diff
-       if (gb < 1 || bb.length > Qp.w || Gq.test(wb) || /\b(?:if|for|while|now|function|setTimeout|setInterval)\b|=>/.test(lb)) return null;
+       if (Dt < 1 || tt.length > uK.y || yu.test(jt) || /\b(?:if|for|while|now|function|setTimeout|setInterval)\b|=>/.test(Qt)) return null;
```

#### 2461. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27390` → after: `L27390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27390) · [Before (L27390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27390)

```diff
-           return null !== (wb = null === (Mb = kq.exec(bb)) || void 0 === Mb ? void 0 : Mb[1]) && void 0 !== wb ? wb : null
+           return null !== (jt = null === (bt = Kg.exec(tt)) || void 0 === bt ? void 0 : bt[1]) && void 0 !== jt ? jt : null
```

#### 2462. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27394` → after: `L27394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27394) · [Before (L27394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27394)

```diff
-         tb = null !== (pb = wb.match(/\b(?:on[A-Z]\w*|tick)\b/g)) && void 0 !== pb ? pb : [],
+         It = null !== (Kt = jt.match(/\b(?:on[A-Z]\w*|tick)\b/g)) && void 0 !== Kt ? Kt : [],
```

#### 2463. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27397` → after: `L27397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27397) · [Before (L27397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27397)

```diff
-       return null !== Ob && 0 !== Lb.length && Cb && void 0 !== Eb ? cj([`if (Date.now() - ${Eb}[${Ob}] >= ${6e4*gb}) {`, ...Lb.map((bb => `  ${bb}`)), "}"].join("\n"), "onPlayerJoin", eb) : null
+       return null !== Vt && 0 !== Ct.length && Tt && void 0 !== nt ? eY([`if (Date.now() - ${nt}[${Vt}] >= ${6e4*Dt}) {`, ...Ct.map((tt => `  ${tt}`)), "}"].join("\n"), "onPlayerJoin", dt) : null
```

#### 2464. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27413` → after: `L27413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27413) · [Before (L27413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27413)

```diff
-         }))).size ? wb[0] : null !== (Ob = null === (Ub = ga(eb, bb, Mb)[0]) || void 0 === Ub ? void 0 : Ub.event) && void 0 !== Ob ? Ob : null,
+         }))).size ? jt[0] : null !== (Vt = null === (pt = pg(dt, tt, bt)[0]) || void 0 === pt ? void 0 : pt.event) && void 0 !== Vt ? Vt : null,
```

#### 2465. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27427` → after: `L27427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27427) · [Before (L27427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27427)

```diff
-     if (void 0 === Cb || null === wb || wb.length > Qp.w) return null;
+     if (void 0 === Tt || null === jt || jt.length > uK.y) return null;
```

#### 2466. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27429` → after: `L27429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27429) · [Before (L27429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27429)

```diff
-       Fb = new Set([...null !== (pb = Cb.params) && void 0 !== pb ? pb : [], ...null !== (Vb = Cb.idNames) && void 0 !== Vb ? Vb : [], ...null !== (gb = null === (lb = Cb.body) || void 0 === lb ? void 0 : lb.locals) && void 0 !== gb ? gb : []]),
+       ot = new Set([...null !== (Kt = Tt.params) && void 0 !== Kt ? Kt : [], ...null !== (Wt = Tt.idNames) && void 0 !== Wt ? Wt : [], ...null !== (Dt = null === (Qt = Tt.body) || void 0 === Qt ? void 0 : Qt.locals) && void 0 !== Dt ? Dt : []]),
```

#### 2467. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27433-L27434` → after: `L27433-L27434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27433-L27434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27433-L27434) · [Before (L27433-L27434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27433-L27434)

```diff
-           Vb = null !== (wb = null === (eb = bb.numberExpression) || void 0 === eb ? void 0 : eb.trim()) && void 0 !== wb ? wb : "",
-           gb = null === pb ? void 0 : (null !== (Hb = Mb.functions) && void 0 !== Hb ? Hb : []).find((bb => bb.name === pb[pb.length - 1])),
+           Wt = null !== (jt = null === (dt = tt.numberExpression) || void 0 === dt ? void 0 : dt.trim()) && void 0 !== jt ? jt : "",
+           Dt = null === Kt ? void 0 : (null !== (qt = bt.functions) && void 0 !== qt ? qt : []).find((tt => tt.name === Kt[Kt.length - 1])),
```

#### 2468. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27447` → after: `L27447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27447) · [Before (L27447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27447)

```diff
-   }(Fb, Eb, rb, mb) : null), [Yb, Fb, Eb, rb, mb]), fb = null !== (wb = null === Yb || void 0 === Yb ? void 0 : Yb.code) && void 0 !== wb ? wb : Eb, Ab = null !== (Mb = null !== (Hb = null === Yb || void 0 === Yb ? void 0 : Yb.where) && void 0 !== Hb ? Hb : null === Zb || void 0  … [truncated]
+   }(ot, nt, Ot, Rt) : null), [ct, ot, nt, Ot, Rt]), mt = null !== (jt = null === ct || void 0 === ct ? void 0 : ct.code) && void 0 !== jt ? jt : nt, et = null !== (bt = null !== (qt = null === ct || void 0 === ct ? void 0 : ct.where) && void 0 !== qt ? qt : null === st || void 0  … [truncated]
```

#### 2469. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27452` → after: `L27452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27452) · [Before (L27452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27452)

```diff
-     const wb = null === Wb ? fb : Wb.code;
+     const jt = null === Ut ? mt : Ut.code;
```

#### 2470. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27456` → after: `L27456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27456) · [Before (L27456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27456)

```diff
-       runnable: null === Mb || null === eb ? Mb : {
+       runnable: null === bt || null === dt ? bt : {
```

#### 2471. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27462-L27463` → after: `L27462-L27463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27462-L27463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27462-L27463) · [Before (L27462-L27463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27462-L27463)

```diff
-   }), [Wb, fb, Ab, rb, Rb, Db]), Nb = null !== (pb = null === Jb || void 0 === Jb ? void 0 : Jb.code) && void 0 !== pb ? pb : null, vb = (0, eb.useMemo)((() => null === (null === Jb || void 0 === Jb ? void 0 : Jb.once) || null === Jb ? [] : [Jb.once.name]), [Jb]), Qb = (0, eb.use … [truncated]
-     return !(null === bb || bb.length > Qp.w) && Ac(bb).split("\n").some((bb => Rc.test(bb) && Yc.test(bb)))
+   }), [Ut, mt, et, Ot, St, Mt]), ht = null !== (Kt = null === Gt || void 0 === Gt ? void 0 : Gt.code) && void 0 !== Kt ? Kt : null, Zt = (0, dt.useMemo)((() => null === (null === Gt || void 0 === Gt ? void 0 : Gt.once) || null === Gt ? [] : [Gt.once.name]), [Gt]), Pt = (0, dt.use … [truncated]
+     return !(null === tt || tt.length > uK.y) && hM(tt).split("\n").some((tt => sM.test(tt) && UM.test(tt)))
```

#### 2472. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27467` → after: `L27467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27467) · [Before (L27467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27467)

```diff
-     const bb = [...iK(null !== fb && void 0 !== fb ? fb : "", yb, !0), ...iK(sb, yb)];
+     const tt = [...kN(null !== mt && void 0 !== mt ? mt : "", ft, !0), ...kN(it, ft)];
```

#### 2473. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27489` → after: `L27489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27489) · [Before (L27489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27489)

```diff
-       const [, Ob, Ub, tb] = Ib, Cb = FL(Ub), Eb = null !== (Hb = null === Cb || void 0 === Cb ? void 0 : Cb.key) && void 0 !== Hb ? Hb : Ub, Fb = `${Eb}: ${tb.trim()},`, Bb = null === wb || null === (pb = RL.exec(wb)) || void 0 === pb ? void 0 : pb[1];
+       const [, Vt, pt, It] = Jt, Tt = oQ(pt), nt = null !== (qt = null === Tt || void 0 === Tt ? void 0 : Tt.key) && void 0 !== qt ? qt : pt, ot = `${nt}: ${It.trim()},`, rt = null === jt || null === (Kt = SQ.exec(jt)) || void 0 === Kt ? void 0 : Kt[1];
```

#### 2474. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27500` → after: `L27500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27500) · [Before (L27500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27500)

```diff
-         code: `${sb[1]} ${Ub} = ${tb.trim()}`,
+         code: `${it[1]} ${pt} = ${It.trim()}`,
```

#### 2475. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27516` → after: `L27516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27516) · [Before (L27516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27516)

```diff
-         zb = void 0 !== mb && mb.startsWith(`${Eb}:`) ? mb : null !== hb && hb[1] === Ub ? `${Eb}: ${hb[2].trim()},` : null;
+         lt = void 0 !== Rt && Rt.startsWith(`${nt}:`) ? Rt : null !== zt && zt[1] === pt ? `${nt}: ${zt[2].trim()},` : null;
```

#### 2476. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27519` → after: `L27519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27519) · [Before (L27519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27519)

```diff
-         where: `${eb("Replace the line")} \`${zb}\` ${eb("inside")} \`${Cb.object}\``
+         where: `${dt("Replace the line")} \`${lt}\` ${dt("inside")} \`${Tt.object}\``
```

#### 2477. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27522` → after: `L27522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27522) · [Before (L27522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27522)

```diff
-         where: void 0 === Bb ? `${eb("Replace the line starting")} \`${Eb}:\` ${eb("inside")} \`${Cb.object}\`` : wb
+         where: void 0 === rt ? `${dt("Replace the line starting")} \`${nt}:\` ${dt("inside")} \`${Tt.object}\`` : jt
```

#### 2478. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27533` → after: `L27533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27533) · [Before (L27533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27533)

```diff
-         Vb = null === pb ? void 0 : null !== (Mb = wb.get(pb[1])) && void 0 !== Mb ? Mb : wb.get(null !== (eb = null === (Hb = FL(pb[1])) || void 0 === Hb ? void 0 : Hb.key) && void 0 !== eb ? eb : ""),
+         Wt = null === Kt ? void 0 : null !== (bt = jt.get(Kt[1])) && void 0 !== bt ? bt : jt.get(null !== (dt = null === (qt = oQ(Kt[1])) || void 0 === qt ? void 0 : qt.key) && void 0 !== dt ? dt : ""),
```

#### 2479. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27543` → after: `L27543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27543) · [Before (L27543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27543)

```diff
-     if (null !== Sb) return null !== (bb = Sb.added) && void 0 !== bb ? bb : {
+     if (null !== xt) return null !== (tt = xt.added) && void 0 !== tt ? tt : {
```

#### 2480. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27566` → after: `L27566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27566) · [Before (L27566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27566)

```diff
-   }), [Sb, Jb, Nb, Ab, rb, vb]), Hw = null === ww ? kb : 0 === ew.top.length ? Xb("Paste at the bottom of your World Code") : ew.join.length > 0 ? Xb("Paste the lines above where they say, and this at the bottom of your World Code") : 1 === ew.top.length ? Xb("Paste the line abov … [truncated]
+   }), [xt, Gt, ht, et, Ot, Zt]), Kj = null === bj ? tj : 0 === qj.top.length ? Bt("Paste at the bottom of your World Code") : qj.join.length > 0 ? Bt("Paste the lines above where they say, and this at the bottom of your World Code") : 1 === qj.top.length ? Bt("Paste the line abov … [truncated]
```

#### 2481. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27568-L27569` → after: `L27568-L27569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27568-L27569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27568-L27569) · [Before (L27568-L27569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27568-L27569)

```diff
-     return null === ww ? bb : bb.filter((bb => !ww.params.includes(bb)))
-   }), [Sb, Nb, Ab, rb, vb, ww]), Vw = null === ib && null === ub && 0 === Pb.length && 0 === db.length && (null !== Sb || 0 === pw.length) && !qb, gw = Vw && (null === (null === Jb || void 0 === Jb ? void 0 : Jb.once) || null !== (null === Jb || void 0 === Jb ? void 0 : Jb.loopNa … [truncated]
+     return null === bj ? tt : tt.filter((tt => !bj.params.includes(tt)))
+   }), [xt, ht, et, Ot, Zt, bj]), Dj = null === Et && null === Ft && 0 === Lt.length && 0 === yt.length && (null !== xt || 0 === Wj.length) && !gt, aj = Dj && (null === (null === Gt || void 0 === Gt ? void 0 : Gt.once) || null !== (null === Gt || void 0 === Gt ? void 0 : Gt.loopNa … [truncated]
```

#### 2482. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27576` → after: `L27576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27576) · [Before (L27576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27576)

```diff
-       return `${bb.slice(0,pb)}${wb.test} && ${eb.cond}${bb.slice(pb+eb.cond.length)}`
+       return `${tt.slice(0,Kt)}${jt.test} && ${dt.cond}${tt.slice(Kt+dt.cond.length)}`
```

#### 2483. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27580` → after: `L27580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27580) · [Before (L27580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27580)

```diff
-     return null === pb || /^(?:const|let|var|class|function)\b/.test(pb) || /;\s*\S/.test(ax(pb)) ? [`if (${wb.test}) {`, ...Hb.map((bb => `  ${bb}`)), "}"].join("\n") : `if (${wb.test}) ${pb}`
+     return null === Kt || /^(?:const|let|var|class|function)\b/.test(Kt) || /;\s*\S/.test(LB(Kt)) ? [`if (${jt.test}) {`, ...qt.map((tt => `  ${tt}`)), "}"].join("\n") : `if (${jt.test}) ${Kt}`
```

#### 2484. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27588` → after: `L27588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27588) · [Before (L27588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27588)

```diff
-   }(lw.after, Lw) : Iw ? null : gw && null === ww ? dc(Or(Tb, kb, rb, sb), sb, rb) : null), [lw, Lw, Iw, gw, ww, Tb, kb, rb, sb]), Uw = null !== (Vb = null === Sb || void 0 === Sb ? void 0 : Sb.added) && void 0 !== Vb ? Vb : null, tw = (0, eb.useMemo)((() => null === Uw ? null :  … [truncated]
+   }(Qj.after, Cj) : Jj ? null : aj && null === bj ? wM(nv(At, tj, Ot, it), it, Ot) : null), [Qj, Cj, Jj, aj, bj, At, tj, Ot, it]), pj = null !== (Wt = null === xt || void 0 === xt ? void 0 : xt.added) && void 0 !== Wt ? Wt : null, Ij = (0, dt.useMemo)((() => null === pj ? null :  … [truncated]
```

#### 2485. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27599` → after: `L27599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27599) · [Before (L27599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27599)

```diff
-     ["leftOut", (null !== (gb = null === Wb || void 0 === Wb ? void 0 : Wb.leftOut.length) && void 0 !== gb ? gb : 0) > 0],
+     ["leftOut", (null !== (Dt = null === Ut || void 0 === Ut ? void 0 : Ut.leftOut.length) && void 0 !== Dt ? Dt : 0) > 0],
```

#### 2486. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27605` → after: `L27605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27605) · [Before (L27605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27605)

```diff
-   }))) || void 0 === Lb ? void 0 : Lb[0]) && void 0 !== lb ? lb : null, Ew = bb => !Rb || Cw === bb, Fw = Ew("leftOut") ? zi(null !== (Ib = null === Wb || void 0 === Wb ? void 0 : Wb.leftOut) && void 0 !== Ib ? Ib : [], Rb) : [], Bw = (0, eb.useMemo)((() => null !== lw ? {
+   }))) || void 0 === Ct ? void 0 : Ct[0]) && void 0 !== Qt ? Qt : null, nj = tt => !St || Tj === tt, oj = nj("leftOut") ? NX(null !== (Jt = null === Ut || void 0 === Ut ? void 0 : Ut.leftOut) && void 0 !== Jt ? Jt : [], St) : [], rj = (0, dt.useMemo)((() => null !== Qj ? {
```

#### 2487. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27612` → after: `L27612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27612) · [Before (L27612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27612)

```diff
-     if ((null !== (eb = wb.match(/\([^()]*\)/g)) && void 0 !== eb ? eb : []).some((bb => !sZ.test(bb))) || BZ.test(wb) || Ir(bb)) return null;
+     if ((null !== (dt = jt.match(/\([^()]*\)/g)) && void 0 !== dt ? dt : []).some((tt => !Bc.test(tt))) || lc.test(jt) || Tv(tt)) return null;
```

#### 2488. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27617` → after: `L27617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27617) · [Before (L27617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27617)

```diff
-     return (0, Gp.d)(Vb, /return(?![\w$])/, Gp.i).length > 0 || Hb.body.locals.some((bb => Pt(Vb, bb) && !dt(Vb, bb))) ? null : {
+     return (0, gK.f)(Wt, /return(?![\w$])/, gK.n).length > 0 || qt.body.locals.some((tt => Lp(Wt, tt) && !yp(Wt, tt))) ? null : {
```

#### 2489. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27623-L27624` → after: `L27623-L27624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27623-L27624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27623-L27624) · [Before (L27623-L27624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27623-L27624)

```diff
-     const wb = bb === kb ? Bw : null,
-       Mb = bb === kb && null !== Zb && kb === Zb.name ? Zb : null;
+     const jt = tt === tj ? rj : null,
+       bt = tt === tj && null !== st && tj === st.name ? st : null;
```

#### 2490. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27639` → after: `L27639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27639) · [Before (L27639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27639)

```diff
-           title: `${wb.after.source}, ${Xb("line")} ${wb.after.line}: ${wb.after.text}`,
+           title: `${jt.after.source}, ${Bt("line")} ${jt.after.line}: ${jt.after.text}`,
```

#### 2491. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27665` → after: `L27665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27665) · [Before (L27665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27665)

```diff
-           children: [(0, cb.jsx)(hb.b, {
+           children: [(0, Ht.jsx)(zt.d, {
```

#### 2492. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27670` → after: `L27670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27670) · [Before (L27670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27670)

```diff
-           code: null !== (Ob = null !== (Ub = null === ww || void 0 === ww ? void 0 : ww.code) && void 0 !== Ub ? Ub : Lw) && void 0 !== Ob ? Ob : Tb,
+           code: null !== (Vt = null !== (pt = null === bj || void 0 === bj ? void 0 : bj.code) && void 0 !== pt ? pt : Cj) && void 0 !== Vt ? Vt : At,
```

#### 2493. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27675` → after: `L27675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27675) · [Before (L27675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27675)

```diff
-           children: xa(null !== (tb = null !== (Cb = null === ww || void 0 === ww ? void 0 : ww.code) && void 0 !== Cb ? Cb : Lw) && void 0 !== tb ? tb : Tb, "next-change-code", zb, "pasteCode")
+           children: Mg(null !== (It = null !== (Tt = null === bj || void 0 === bj ? void 0 : bj.code) && void 0 !== Tt ? Tt : Cj) && void 0 !== It ? It : At, "next-change-code", lt, "pasteCode")
```

#### 2494. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27714` → after: `L27714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27714) · [Before (L27714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27714)

```diff
-         }), "):", " ", null === Qb.line ? `"${Qb.text}"` : (0, cb.jsx)("code", {
+         }), "):", " ", null === Pt.line ? `"${Pt.text}"` : (0, Ht.jsx)("code", {
```

#### 2495. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27797` → after: `L27797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27797) · [Before (L27797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27797)

```diff
-     children: [(0, cb.jsx)(hb.b, {
+     children: [(0, Ht.jsx)(zt.d, {
```

#### 2496. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27815` → after: `L27815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27815) · [Before (L27815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27815)

```diff
-       children: [Hb > 0 && (Hb === wb.length - 1 ? ` ${Mb("and")} ` : ", "), (0, cb.jsx)("code", {
+       children: [qt > 0 && (qt === jt.length - 1 ? ` ${bt("and")} ` : ", "), (0, Ht.jsx)("code", {
```

#### 2497. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27824` → after: `L27824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27824) · [Before (L27824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27824)

```diff
-   return bb.length <= 1 ? null !== (Mb = bb[0]) && void 0 !== Mb ? Mb : "" : `${bb.slice(0,-1).join(", ")} ${wb("and")} ${bb[bb.length-1]}`
+   return tt.length <= 1 ? null !== (bt = tt[0]) && void 0 !== bt ? bt : "" : `${tt.slice(0,-1).join(", ")} ${jt("and")} ${tt[tt.length-1]}`
```

#### 2498. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27837` → after: `L27837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27837) · [Before (L27837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27837)

```diff
-       children: "gives" === wb.kind ? `${eb("You already give")} ${xi(wb.items,eb)}.` : eb(bb ? "You already have this welcome message." : "You already have this message.")
+       children: "gives" === jt.kind ? `${dt("You already give")} ${OX(jt.items,dt)}.` : dt(tt ? "You already have this welcome message." : "You already have this message.")
```

#### 2499. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27849` → after: `L27849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27849) · [Before (L27849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27849)

```diff
-       }), "): ", null === wb.line ? `"${wb.text}"` : (0, cb.jsx)("code", {
+       }), "): ", null === jt.line ? `"${jt.text}"` : (0, Ht.jsx)("code", {
```

#### 2500. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27865` → after: `L27865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27865) · [Before (L27865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27865)

```diff
-       children: `api.${wb}`
+       children: `api.${jt}`
```

#### 2501. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27880` → after: `L27880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27880) · [Before (L27880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27880)

```diff
-       children: `const ${wb} = ${Mb}`
+       children: `const ${jt} = ${bt}`
```

#### 2502. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27907` → after: `L27907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27907) · [Before (L27907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27907)

```diff
-     of null !== (Ob = null === Mb || void 0 === Mb ? void 0 : Mb.renames) && void 0 !== Ob ? Ob : []) {
+     of null !== (Vt = null === bt || void 0 === bt ? void 0 : bt.renames) && void 0 !== Vt ? Vt : []) {
```

#### 2503. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27913` → after: `L27913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27913) · [Before (L27913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27913)

```diff
-     }, `young-${Ub}`))
+     }, `young-${pt}`))
```

#### 2504. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27931` → after: `L27931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27931) · [Before (L27931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27931)

```diff
-     children: [(0, cb.jsx)(hb.b, {
+     children: [(0, Ht.jsx)(zt.d, {
```

#### 2505. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27942` → after: `L27942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27942) · [Before (L27942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27942)

```diff
-   return 1 === Mb.length ? `${wb("line")} ${Mb[0]}` : `${wb("lines")} ${xi(Mb.map(String),wb)}`
+   return 1 === bt.length ? `${jt("line")} ${bt[0]}` : `${jt("lines")} ${OX(bt.map(String),jt)}`
```

#### 2506. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27958` → after: `L27958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L27958) · [Before (L27958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L27958)

```diff
-       children: [(0, cb.jsx)(hb.b, {
+       children: [(0, Ht.jsx)(zt.d, {
```

#### 2507. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28021` → after: `L28021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L28021) · [Before (L28021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L28021)

```diff
-     }), " ", eb ? Vb : gb]
+     }), " ", dt ? Wt : Dt]
```

#### 2508. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28054` → after: `L28054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L28054) · [Before (L28054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L28054)

```diff
-         children: [(0, cb.jsx)(hb.b, {
+         children: [(0, Ht.jsx)(zt.d, {
```

#### 2509. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28100` → after: `L28100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L28100) · [Before (L28100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L28100)

```diff
-       children: [(0, cb.jsx)(hb.b, {
+       children: [(0, Ht.jsx)(zt.d, {
```

#### 2510. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28144` → after: `L28144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L28144) · [Before (L28144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L28144)

```diff
-         children: "insert" === wb.kind ? `  ${bb}` : bb
+         children: "insert" === jt.kind ? `  ${tt}` : tt
```

#### 2511. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28146` → after: `L28146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L28146) · [Before (L28146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L28146)

```diff
-     }, `added-${Mb}`))), "insert" === wb.kind && wb.next.map(((bb, wb) => (0, cb.jsxs)("span", {
+     }, `added-${bt}`))), "insert" === jt.kind && jt.next.map(((tt, jt) => (0, Ht.jsxs)("span", {
```

#### 2512. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28152` → after: `L28152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L28152) · [Before (L28152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L28152)

```diff
-         children: `  ${bb}`
+         children: `  ${tt}`
```

#### 2513. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28154` → after: `L28154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L28154) · [Before (L28154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L28154)

```diff
-     }, `next-${wb}`))), "insert" === wb.kind && wb.next.length >= Ai && (0, cb.jsxs)("span", {
+     }, `next-${jt}`))), "insert" === jt.kind && jt.next.length >= xX && (0, Ht.jsxs)("span", {
```

#### 2514. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28186` → after: `L28186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L28186) · [Before (L28186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L28186)

```diff
-       children: [(0, cb.jsx)(hb.b, {
+       children: [(0, Ht.jsx)(zt.d, {
```

#### 2515. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28246` → after: `L28246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/119.js#L28246) · [Before (L28246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/119.js#L28246)

```diff
-   return [bb, ...wb.map((bb => "string" === typeof bb ? bb : "code" in bb ? bb.code : ""))].join(" ")
+   return [tt, ...jt.map((tt => "string" === typeof tt ? tt : "code" in tt ? tt.code : ""))].join(" ")
```
